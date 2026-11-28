import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BUILT_IN_UNITS, findUnitItem, getUnitMaxScore } from '../data/curriculum';
import { evaluateAnswer } from '../engine/answerEvaluator';
import { mergeWorkbookStates, pullCloudState, pushCloudState } from '../storage/cloudSync';
import {
  buildUpdatedMistakeEntry,
  clearAllData,
  deleteCustomPack,
  deleteUnitProgress,
  exportAllData,
  importAllData,
  loadAllMistakes,
  loadAllProgress,
  loadCustomPacks,
  loadSettings,
  saveCustomPack,
  saveMistakeEntry,
  saveSettings,
  saveUnitProgress,
} from '../storage/db';
import type {
  AppSettings,
  CEFRLevel,
  EvaluationResult,
  ExerciseGroup,
  MistakeEntry,
  UnitProgressState,
  WorkbookBackupData,
  WorkbookPack,
  WorkbookUnit,
} from '../types/workbook';

export type ActiveTab = 'syllabus' | 'quick' | 'mistakes' | 'packs';
export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline' | 'error';

interface WorkbookContextValue {
  units: WorkbookUnit[];
  customPacks: WorkbookPack[];
  progressMap: Record<string, UnitProgressState>;
  mistakes: MistakeEntry[];
  activeMistakes: MistakeEntry[];
  settings: AppSettings;
  isLoaded: boolean;
  syncStatus: SyncStatus;
  updateDraft: (unitId: string, itemId: string, value: string) => void;
  checkItem: (unit: WorkbookUnit, group: ExerciseGroup, itemId: string, overrideAnswer?: string) => EvaluationResult;
  checkGroup: (unit: WorkbookUnit, group: ExerciseGroup) => void;
  checkUnit: (unit: WorkbookUnit) => void;
  eraseGroup: (unit: WorkbookUnit, group: ExerciseGroup) => void;
  eraseUnit: (unit: WorkbookUnit) => void;
  retryMistake: (entry: MistakeEntry, userAnswer: string) => EvaluationResult | null;
  addCustomPack: (pack: WorkbookPack) => Promise<void>;
  removeCustomPack: (packId: string) => Promise<void>;
  toggleTheme: () => void;
  toggleExamMode: () => void;
  exportBackup: () => Promise<WorkbookBackupData>;
  restoreBackup: (backup: WorkbookBackupData) => Promise<void>;
  resetEverything: () => Promise<void>;
  getLevelStats: (level: CEFRLevel) => { unitsCompleted: number; totalUnits: number; itemsChecked: number; totalItems: number; percent: number };
}

const WorkbookContext = createContext<WorkbookContextValue | null>(null);

function computeScoreSummary(unit: WorkbookUnit, evaluations: Record<string, EvaluationResult>) {
  let score = 0;
  let checkedCount = 0;
  let totalItems = 0;
  for (const g of unit.exerciseGroups) {
    for (const item of g.items) {
      totalItems++;
      const ev = evaluations[item.id];
      if (ev && ev.status !== 'empty') {
        checkedCount++;
        score += ev.score;
      }
    }
  }
  return {
    score,
    maxScore: getUnitMaxScore(unit),
    isComplete: totalItems > 0 && checkedCount === totalItems,
  };
}

export function WorkbookProvider({
  children,
  authenticatedUserId,
}: {
  children: React.ReactNode;
  authenticatedUserId?: string | null;
}) {
  const [progressMap, setProgressMap] = useState<Record<string, UnitProgressState>>({});
  const [mistakesMap, setMistakesMap] = useState<Record<string, MistakeEntry>>({});
  const [customPacks, setCustomPacks] = useState<WorkbookPack[]>([]);
  const [settings, setSettings] = useState<AppSettings>({ theme: 'light', examMode: false });
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const hydratedUserRef = useRef<string | null>(null);
  const suppressNextPushRef = useRef(false);

  const loadFromStorage = useCallback(async () => {
    const [progressList, mistakesList, packsList, savedSettings] = await Promise.all([
      loadAllProgress(),
      loadAllMistakes(),
      loadCustomPacks(),
      loadSettings(),
    ]);

    const pMap: Record<string, UnitProgressState> = {};
    for (const p of progressList) pMap[p.unitId] = p;

    const mMap: Record<string, MistakeEntry> = {};
    for (const m of mistakesList) mMap[m.itemKey] = m;

    setProgressMap(pMap);
    setMistakesMap(mMap);
    setCustomPacks(packsList);
    setSettings(savedSettings);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    void loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Initial pull & merge when a cloud user signs in
  useEffect(() => {
    if (!isLoaded) return;
    if (!authenticatedUserId) {
      hydratedUserRef.current = null;
      setSyncStatus('local');
      return;
    }
    if (hydratedUserRef.current === authenticatedUserId) return;

    let cancelled = false;
    const syncInitial = async () => {
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setSyncStatus('offline');
        return;
      }
      setSyncStatus('syncing');
      try {
        const [localSnapshot, remoteSnapshot] = await Promise.all([
          exportAllData(),
          pullCloudState(authenticatedUserId),
        ]);
        if (cancelled) return;

        const merged = mergeWorkbookStates(localSnapshot, remoteSnapshot);
        suppressNextPushRef.current = true;
        await importAllData(merged);
        await loadFromStorage();
        await pushCloudState(authenticatedUserId, merged);

        if (!cancelled) {
          hydratedUserRef.current = authenticatedUserId;
          setSyncStatus('synced');
        }
      } catch {
        if (!cancelled) {
          setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
        }
      }
    };

    void syncInitial();
    return () => {
      cancelled = true;
    };
  }, [authenticatedUserId, isLoaded, loadFromStorage]);

  // Debounced cloud push whenever local state mutates while signed in
  useEffect(() => {
    if (!isLoaded || !authenticatedUserId || hydratedUserRef.current !== authenticatedUserId) {
      return;
    }
    if (suppressNextPushRef.current) {
      suppressNextPushRef.current = false;
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }

    const timer = window.setTimeout(async () => {
      setSyncStatus('syncing');
      try {
        const snapshot: WorkbookBackupData = {
          schemaVersion: 1,
          exportedAt: new Date().toISOString(),
          progress: Object.values(progressMap),
          mistakes: Object.values(mistakesMap),
          packs: customPacks,
          settings,
        };
        await pushCloudState(authenticatedUserId, snapshot);
        setSyncStatus('synced');
      } catch {
        setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [authenticatedUserId, isLoaded, progressMap, mistakesMap, customPacks, settings]);

  const units = useMemo<WorkbookUnit[]>(() => {
    const extraUnits = customPacks.flatMap((pack) =>
      pack.units.map((u) => ({ ...u, packId: pack.packId }))
    );
    return [...BUILT_IN_UNITS, ...extraUnits];
  }, [customPacks]);

  const mistakes = useMemo(() => {
    const validUnitIds = new Set(units.map((u) => u.id));
    return Object.values(mistakesMap)
      .filter((m) => validUnitIds.has(m.unitId))
      .sort((a, b) => new Date(b.lastMissedAt).getTime() - new Date(a.lastMissedAt).getTime());
  }, [mistakesMap, units]);

  const activeMistakes = useMemo(() => mistakes.filter((m) => !m.mastered), [mistakes]);

  const updateDraft = useCallback(
    (unitId: string, itemId: string, value: string) => {
      const unit = units.find((u) => u.id === unitId);
      setProgressMap((prev) => {
        const current: UnitProgressState = prev[unitId] ?? {
          unitId,
          drafts: {},
          evaluations: {},
          bestScore: 0,
          maxScore: unit ? getUnitMaxScore(unit) : 0,
          updatedAt: new Date().toISOString(),
        };
        const updated: UnitProgressState = {
          ...current,
          drafts: { ...current.drafts, [itemId]: value },
          updatedAt: new Date().toISOString(),
        };
        void saveUnitProgress(updated);
        return { ...prev, [unitId]: updated };
      });
    },
    [units]
  );

  const recordMistakeUpdate = useCallback(
    (
      unitId: string,
      groupId: string,
      itemId: string,
      level: CEFRLevel,
      userAnswer: string,
      evaluation: EvaluationResult
    ) => {
      if (evaluation.status === 'empty') return;
      const itemKey = `${unitId}::${itemId}`;
      setMistakesMap((prev) => {
        const updated = buildUpdatedMistakeEntry(prev[itemKey], {
          unitId,
          groupId,
          itemId,
          level,
          userAnswer,
          evaluation,
        });
        if (!updated) return prev;
        void saveMistakeEntry(updated);
        return { ...prev, [itemKey]: updated };
      });
    },
    []
  );

  const checkItemsBatch = useCallback(
    (
      unit: WorkbookUnit,
      targets: { group: ExerciseGroup; itemId: string; overrideAnswer?: string }[]
    ): Record<string, EvaluationResult> => {
      const current: UnitProgressState = progressMap[unit.id] ?? {
        unitId: unit.id,
        drafts: {},
        evaluations: {},
        bestScore: 0,
        maxScore: getUnitMaxScore(unit),
        updatedAt: new Date().toISOString(),
      };

      const nextDrafts = { ...current.drafts };
      const nextEvaluations = { ...current.evaluations };
      const batchResults: Record<string, EvaluationResult> = {};

      for (const { group, itemId, overrideAnswer } of targets) {
        const item = group.items.find((i) => i.id === itemId);
        if (!item) continue;
        const raw = overrideAnswer !== undefined ? overrideAnswer : nextDrafts[item.id] ?? '';
        if (overrideAnswer !== undefined) {
          nextDrafts[item.id] = overrideAnswer;
        }
        const ev = evaluateAnswer(item, raw, group.type);
        nextEvaluations[item.id] = ev;
        batchResults[item.id] = ev;
        if (ev.status !== 'empty') {
          recordMistakeUpdate(unit.id, group.id, item.id, unit.level, raw, ev);
        }
      }

      const summary = computeScoreSummary(unit, nextEvaluations);
      const updated: UnitProgressState = {
        ...current,
        drafts: nextDrafts,
        evaluations: nextEvaluations,
        bestScore: Math.max(current.bestScore, summary.score),
        maxScore: summary.maxScore,
        completedAt: summary.isComplete ? current.completedAt ?? new Date().toISOString() : undefined,
        updatedAt: new Date().toISOString(),
      };

      void saveUnitProgress(updated);
      setProgressMap((prev) => ({ ...prev, [unit.id]: updated }));
      return batchResults;
    },
    [progressMap, recordMistakeUpdate]
  );

  const checkItem = useCallback(
    (unit: WorkbookUnit, group: ExerciseGroup, itemId: string, overrideAnswer?: string) => {
      const results = checkItemsBatch(unit, [{ group, itemId, overrideAnswer }]);
      return results[itemId];
    },
    [checkItemsBatch]
  );

  const checkGroup = useCallback(
    (unit: WorkbookUnit, group: ExerciseGroup) => {
      checkItemsBatch(
        unit,
        group.items.map((item) => ({ group, itemId: item.id }))
      );
    },
    [checkItemsBatch]
  );

  const checkUnit = useCallback(
    (unit: WorkbookUnit) => {
      const targets = unit.exerciseGroups.flatMap((group) =>
        group.items.map((item) => ({ group, itemId: item.id }))
      );
      checkItemsBatch(unit, targets);
    },
    [checkItemsBatch]
  );

  const eraseGroup = useCallback((unit: WorkbookUnit, group: ExerciseGroup) => {
    setProgressMap((prev) => {
      const current = prev[unit.id];
      if (!current) return prev;
      const nextDrafts = { ...current.drafts };
      const nextEvals = { ...current.evaluations };
      for (const item of group.items) {
        delete nextDrafts[item.id];
        delete nextEvals[item.id];
      }
      const updated: UnitProgressState = {
        ...current,
        drafts: nextDrafts,
        evaluations: nextEvals,
        completedAt: undefined,
        updatedAt: new Date().toISOString(),
      };
      void saveUnitProgress(updated);
      return { ...prev, [unit.id]: updated };
    });
  }, []);

  const eraseUnit = useCallback((unit: WorkbookUnit) => {
    setProgressMap((prev) => {
      const current = prev[unit.id];
      if (!current) return prev;
      const updated: UnitProgressState = {
        ...current,
        drafts: {},
        evaluations: {},
        completedAt: undefined,
        updatedAt: new Date().toISOString(),
      };
      void saveUnitProgress(updated);
      return { ...prev, [unit.id]: updated };
    });
  }, []);

  const retryMistake = useCallback(
    (entry: MistakeEntry, userAnswer: string): EvaluationResult | null => {
      const found = findUnitItem(units, entry.unitId, entry.itemId);
      if (!found) return null;
      const ev = evaluateAnswer(found.item, userAnswer, found.type);
      if (ev.status !== 'empty') {
        recordMistakeUpdate(entry.unitId, found.groupId, entry.itemId, found.unit.level, userAnswer, ev);
      }
      return ev;
    },
    [units, recordMistakeUpdate]
  );

  const addCustomPack = useCallback(async (pack: WorkbookPack) => {
    await saveCustomPack(pack);
    setCustomPacks((prev) => {
      const filtered = prev.filter((p) => p.packId !== pack.packId);
      return [...filtered, pack];
    });
  }, []);

  const removeCustomPack = useCallback(
    async (packId: string) => {
      await deleteCustomPack(packId);
      const affectedUnitIds =
        customPacks.find((p) => p.packId === packId)?.units.map((u) => u.id) ?? [];
      for (const uid of affectedUnitIds) {
        await deleteUnitProgress(uid);
      }
      setCustomPacks((prev) => prev.filter((p) => p.packId !== packId));
    },
    [customPacks]
  );

  const toggleTheme = useCallback(() => {
    setSettings((prev) => {
      const next: AppSettings = { ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' };
      void saveSettings(next);
      return next;
    });
  }, []);

  const toggleExamMode = useCallback(() => {
    setSettings((prev) => {
      const next: AppSettings = { ...prev, examMode: !prev.examMode };
      void saveSettings(next);
      return next;
    });
  }, []);

  const exportBackup = useCallback(async () => exportAllData(), []);

  const restoreBackup = useCallback(
    async (backup: WorkbookBackupData) => {
      await importAllData(backup);
      await loadFromStorage();
    },
    [loadFromStorage]
  );

  const resetEverything = useCallback(async () => {
    await clearAllData();
    await loadFromStorage();
  }, [loadFromStorage]);

  const getLevelStats = useCallback(
    (level: CEFRLevel) => {
      const levelUnits = units.filter((u) => u.level === level);
      let unitsCompleted = 0;
      let itemsChecked = 0;
      let totalItems = 0;

      for (const u of levelUnits) {
        const prog = progressMap[u.id];
        let unitDone = 0;
        let unitTotal = 0;
        for (const g of u.exerciseGroups) {
          for (const item of g.items) {
            unitTotal++;
            totalItems++;
            const ev = prog?.evaluations[item.id];
            if (ev && ev.status !== 'empty') {
              unitDone++;
              itemsChecked++;
            }
          }
        }
        if (unitTotal > 0 && unitDone === unitTotal) {
          unitsCompleted++;
        }
      }

      const percent = totalItems > 0 ? Math.round((itemsChecked / totalItems) * 100) : 0;
      return {
        unitsCompleted,
        totalUnits: levelUnits.length,
        itemsChecked,
        totalItems,
        percent,
      };
    },
    [units, progressMap]
  );

  const value: WorkbookContextValue = {
    units,
    customPacks,
    progressMap,
    mistakes,
    activeMistakes,
    settings,
    isLoaded,
    syncStatus,
    updateDraft,
    checkItem,
    checkGroup,
    checkUnit,
    eraseGroup,
    eraseUnit,
    retryMistake,
    addCustomPack,
    removeCustomPack,
    toggleTheme,
    toggleExamMode,
    exportBackup,
    restoreBackup,
    resetEverything,
    getLevelStats,
  };

  return <WorkbookContext.Provider value={value}>{children}</WorkbookContext.Provider>;
}

export function useWorkbook(): WorkbookContextValue {
  const ctx = useContext(WorkbookContext);
  if (!ctx) {
    throw new Error('useWorkbook must be used within WorkbookProvider');
  }
  return ctx;
}
