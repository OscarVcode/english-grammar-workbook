import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BUILT_IN_UNITS, findUnitItem, getUnitMaxScore } from '../data/curriculum';
import { evaluateAnswer } from '../engine/answerEvaluator';
import { computeLevelExamBreakdown, gradeBlockExam, gradeLevelMockExam } from '../engine/examScoring';
import { mergeWorkbookStates, pullCloudState, pushCloudState } from '../storage/cloudSync';
import {
  buildUpdatedMistakeEntry,
  clearAllData,
  DEFAULT_LEXICAL_MASTERY,
  deleteCustomPack,
  deleteUnitProgress,
  exportAllData,
  importAllData,
  loadAllExams,
  loadAllMistakes,
  loadAllProgress,
  loadCustomPacks,
  loadLexicalMastery,
  loadSettings,
  saveCustomPack,
  saveExamAttempt,
  saveLexicalMastery,
  saveMistakeEntry,
  saveSettings,
  saveUnitProgress,
} from '../storage/db';
import type {
  AppSettings,
  CEFRLevel,
  EvaluationResult,
  ExamAttemptState,
  ExerciseGroup,
  LevelMockExam,
  LexicalMasteryState,
  MistakeEntry,
  RubricBandScores,
  UnitProgressState,
  WorkbookBackupData,
  WorkbookExam,
  WorkbookPack,
  WorkbookUnit,
} from '../types/workbook';

export type ActiveTab = 'syllabus' | 'exams' | 'verbs' | 'vocabulary' | 'quick' | 'mistakes' | 'packs';
export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline' | 'error';

interface WorkbookContextValue {
  units: WorkbookUnit[];
  customPacks: WorkbookPack[];
  progressMap: Record<string, UnitProgressState>;
  mistakes: MistakeEntry[];
  activeMistakes: MistakeEntry[];
  settings: AppSettings;
  examAttemptsMap: Record<string, ExamAttemptState>;
  lexical: LexicalMasteryState;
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
  toggleSectionCollapsed: (sectionKey: string) => void;
  setAllSectionsCollapsed: (keys: string[], collapsed: boolean) => void;
  updateExamObjectiveDraft: (exam: WorkbookExam, itemId: string, value: string) => void;
  updateExamWrittenDraft: (exam: WorkbookExam, taskId: string, value: string) => void;
  updateExamRubric: (exam: LevelMockExam, taskId: string, rubric: RubricBandScores) => void;
  submitExam: (exam: WorkbookExam) => ExamAttemptState;
  resetExamAttempt: (exam: WorkbookExam) => void;
  toggleVerbMastered: (verbId: string) => void;
  markVerbMastered: (verbId: string, mastered: boolean) => void;
  toggleVocabMastered: (vocabId: string) => void;
  markVocabMastered: (vocabId: string, mastered: boolean) => void;
  toggleVocabReview: (vocabId: string) => void;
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

function createEmptyExamAttempt(exam: WorkbookExam): ExamAttemptState {
  return {
    examId: exam.id,
    kind: exam.kind,
    level: exam.level,
    objectiveDrafts: {},
    objectiveEvaluations: {},
    writtenDrafts: {},
    writtenAutoEvals: {},
    writtenRubrics: {},
    submitted: false,
    overallPercent: 0,
    bestPercent: 0,
    passed: false,
    updatedAt: new Date().toISOString(),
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
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'light',
    examMode: false,
    collapsedSections: [],
  });
  const [examAttemptsMap, setExamAttemptsMap] = useState<Record<string, ExamAttemptState>>({});
  const [lexical, setLexical] = useState<LexicalMasteryState>({ ...DEFAULT_LEXICAL_MASTERY });
  const [isLoaded, setIsLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const hydratedUserRef = useRef<string | null>(null);
  const suppressNextPushRef = useRef(false);

  const loadFromStorage = useCallback(async () => {
    const [progressList, mistakesList, packsList, savedSettings, examsList, savedLexical] =
      await Promise.all([
        loadAllProgress(),
        loadAllMistakes(),
        loadCustomPacks(),
        loadSettings(),
        loadAllExams(),
        loadLexicalMastery(),
      ]);

    const pMap: Record<string, UnitProgressState> = {};
    for (const p of progressList) pMap[p.unitId] = p;

    const mMap: Record<string, MistakeEntry> = {};
    for (const m of mistakesList) mMap[m.itemKey] = m;

    const eMap: Record<string, ExamAttemptState> = {};
    for (const e of examsList) eMap[e.examId] = e;

    setProgressMap(pMap);
    setMistakesMap(mMap);
    setCustomPacks(packsList);
    setSettings({
      ...savedSettings,
      collapsedSections: savedSettings.collapsedSections ?? [],
    });
    setExamAttemptsMap(eMap);
    setLexical(savedLexical);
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
          schemaVersion: 2,
          exportedAt: new Date().toISOString(),
          progress: Object.values(progressMap),
          mistakes: Object.values(mistakesMap),
          packs: customPacks,
          settings,
          exams: Object.values(examAttemptsMap),
          lexical,
        };
        await pushCloudState(authenticatedUserId, snapshot);
        setSyncStatus('synced');
      } catch {
        setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [authenticatedUserId, isLoaded, progressMap, mistakesMap, customPacks, settings, examAttemptsMap, lexical]);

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

  const toggleSectionCollapsed = useCallback((sectionKey: string) => {
    setSettings((prev) => {
      const current = new Set(prev.collapsedSections ?? []);
      if (current.has(sectionKey)) {
        current.delete(sectionKey);
      } else {
        current.add(sectionKey);
      }
      const next: AppSettings = { ...prev, collapsedSections: Array.from(current) };
      void saveSettings(next);
      return next;
    });
  }, []);

  const setAllSectionsCollapsed = useCallback((keys: string[], collapsed: boolean) => {
    setSettings((prev) => {
      const current = new Set(prev.collapsedSections ?? []);
      for (const k of keys) {
        if (collapsed) current.add(k);
        else current.delete(k);
      }
      const next: AppSettings = { ...prev, collapsedSections: Array.from(current) };
      void saveSettings(next);
      return next;
    });
  }, []);

  const updateExamObjectiveDraft = useCallback(
    (exam: WorkbookExam, itemId: string, value: string) => {
      setExamAttemptsMap((prev) => {
        const current = prev[exam.id] ?? createEmptyExamAttempt(exam);
        const updated: ExamAttemptState = {
          ...current,
          objectiveDrafts: { ...current.objectiveDrafts, [itemId]: value },
          updatedAt: new Date().toISOString(),
        };
        void saveExamAttempt(updated);
        return { ...prev, [exam.id]: updated };
      });
    },
    []
  );

  const updateExamWrittenDraft = useCallback(
    (exam: WorkbookExam, taskId: string, value: string) => {
      setExamAttemptsMap((prev) => {
        const current = prev[exam.id] ?? createEmptyExamAttempt(exam);
        const updated: ExamAttemptState = {
          ...current,
          writtenDrafts: { ...current.writtenDrafts, [taskId]: value },
          updatedAt: new Date().toISOString(),
        };
        void saveExamAttempt(updated);
        return { ...prev, [exam.id]: updated };
      });
    },
    []
  );

  const updateExamRubric = useCallback(
    (exam: LevelMockExam, taskId: string, rubric: RubricBandScores) => {
      setExamAttemptsMap((prev) => {
        const current = prev[exam.id] ?? createEmptyExamAttempt(exam);
        const nextRubrics = { ...current.writtenRubrics, [taskId]: rubric };
        let overallPercent = current.overallPercent;
        let bestPercent = current.bestPercent;
        let passed = current.passed;
        if (current.submitted) {
          const breakdown = computeLevelExamBreakdown(
            exam,
            current.objectiveEvaluations,
            current.writtenAutoEvals,
            nextRubrics
          );
          overallPercent = breakdown.overallPercent;
          bestPercent = Math.max(current.bestPercent, overallPercent);
          passed = current.passed || overallPercent >= exam.passThresholdPercent;
        }
        const updated: ExamAttemptState = {
          ...current,
          writtenRubrics: nextRubrics,
          overallPercent,
          bestPercent,
          passed,
          updatedAt: new Date().toISOString(),
        };
        void saveExamAttempt(updated);
        return { ...prev, [exam.id]: updated };
      });
    },
    []
  );

  const submitExam = useCallback(
    (exam: WorkbookExam): ExamAttemptState => {
      const current = examAttemptsMap[exam.id] ?? createEmptyExamAttempt(exam);
      const now = new Date().toISOString();

      let updated: ExamAttemptState;
      if (exam.kind === 'block') {
        const graded = gradeBlockExam(exam, current.objectiveDrafts);
        const passed = current.passed || graded.overallPercent >= exam.passThresholdPercent;
        updated = {
          ...current,
          objectiveEvaluations: graded.evaluations,
          submitted: true,
          overallPercent: graded.overallPercent,
          bestPercent: Math.max(current.bestPercent, graded.overallPercent),
          passed,
          completedAt: current.completedAt ?? now,
          updatedAt: now,
        };
      } else {
        const graded = gradeLevelMockExam(
          exam,
          current.objectiveDrafts,
          current.writtenDrafts,
          current.writtenRubrics
        );
        const overallPercent = graded.breakdown.overallPercent;
        const passed = current.passed || overallPercent >= exam.passThresholdPercent;
        updated = {
          ...current,
          objectiveEvaluations: graded.objectiveEvaluations,
          writtenAutoEvals: graded.writtenAutoEvals,
          writtenRubrics: graded.writtenRubrics,
          submitted: true,
          overallPercent,
          bestPercent: Math.max(current.bestPercent, overallPercent),
          passed,
          completedAt: current.completedAt ?? now,
          updatedAt: now,
        };
      }

      void saveExamAttempt(updated);
      setExamAttemptsMap((prev) => ({ ...prev, [exam.id]: updated }));
      return updated;
    },
    [examAttemptsMap]
  );

  const resetExamAttempt = useCallback((exam: WorkbookExam) => {
    setExamAttemptsMap((prev) => {
      const current = prev[exam.id];
      const updated: ExamAttemptState = {
        ...createEmptyExamAttempt(exam),
        bestPercent: current?.bestPercent ?? 0,
        passed: current?.passed ?? false,
        completedAt: current?.completedAt,
      };
      void saveExamAttempt(updated);
      return { ...prev, [exam.id]: updated };
    });
  }, []);

  const markVerbMastered = useCallback((verbId: string, mastered: boolean) => {
    setLexical((prev) => {
      const set = new Set(prev.masteredVerbIds);
      if (mastered) set.add(verbId);
      else set.delete(verbId);
      const next: LexicalMasteryState = {
        ...prev,
        masteredVerbIds: Array.from(set),
        updatedAt: new Date().toISOString(),
      };
      void saveLexicalMastery(next);
      return next;
    });
  }, []);

  const toggleVerbMastered = useCallback(
    (verbId: string) => {
      const isCurrentlyMastered = lexical.masteredVerbIds.includes(verbId);
      markVerbMastered(verbId, !isCurrentlyMastered);
    },
    [lexical.masteredVerbIds, markVerbMastered]
  );

  const markVocabMastered = useCallback((vocabId: string, mastered: boolean) => {
    setLexical((prev) => {
      const mSet = new Set(prev.masteredVocabIds);
      const rSet = new Set(prev.reviewVocabIds);
      if (mastered) {
        mSet.add(vocabId);
        rSet.delete(vocabId);
      } else {
        mSet.delete(vocabId);
      }
      const next: LexicalMasteryState = {
        ...prev,
        masteredVocabIds: Array.from(mSet),
        reviewVocabIds: Array.from(rSet),
        updatedAt: new Date().toISOString(),
      };
      void saveLexicalMastery(next);
      return next;
    });
  }, []);

  const toggleVocabMastered = useCallback(
    (vocabId: string) => {
      const isMastered = lexical.masteredVocabIds.includes(vocabId);
      markVocabMastered(vocabId, !isMastered);
    },
    [lexical.masteredVocabIds, markVocabMastered]
  );

  const toggleVocabReview = useCallback((vocabId: string) => {
    setLexical((prev) => {
      const mSet = new Set(prev.masteredVocabIds);
      const rSet = new Set(prev.reviewVocabIds);
      if (rSet.has(vocabId)) {
        rSet.delete(vocabId);
      } else {
        rSet.add(vocabId);
        mSet.delete(vocabId);
      }
      const next: LexicalMasteryState = {
        ...prev,
        masteredVocabIds: Array.from(mSet),
        reviewVocabIds: Array.from(rSet),
        updatedAt: new Date().toISOString(),
      };
      void saveLexicalMastery(next);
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
    examAttemptsMap,
    lexical,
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
    toggleSectionCollapsed,
    setAllSectionsCollapsed,
    updateExamObjectiveDraft,
    updateExamWrittenDraft,
    updateExamRubric,
    submitExam,
    resetExamAttempt,
    toggleVerbMastered,
    markVerbMastered,
    toggleVocabMastered,
    markVocabMastered,
    toggleVocabReview,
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
