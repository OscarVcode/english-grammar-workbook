import { useMemo, useState } from 'react';
import { Award, CheckCircle2, RotateCcw } from 'lucide-react';
import { findUnitItem, LEVEL_METADATA } from '../../data/curriculum';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel, EvaluationResult } from '../../types/workbook';
import { ExerciseItemRow } from '../workbook/ExerciseSheet';

interface MistakeNotebookViewProps {
  onOpenUnit: (unitId: string) => void;
}

export function MistakeNotebookView({ onOpenUnit }: MistakeNotebookViewProps) {
  const { units, mistakes, activeMistakes, retryMistake } = useWorkbook();
  const [filterLevel, setFilterLevel] = useState<'ALL' | CEFRLevel>('ALL');
  const [showMastered, setShowMastered] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [evals, setEvals] = useState<Record<string, EvaluationResult>>({});

  const list = useMemo(() => {
    const base = showMastered ? mistakes.filter((m) => m.mastered) : activeMistakes;
    return base.filter((m) => filterLevel === 'ALL' || m.level === filterLevel);
  }, [mistakes, activeMistakes, showMastered, filterLevel]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1B2A4A] dark:text-white">
              Mistake Notebook
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Every missed workbook item lands here. Answer an item correctly <strong>twice</strong> during review to graduate it as mastered.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMastered(false)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                !showMastered
                  ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                  : 'bg-[#FAF8F5] text-slate-600 dark:bg-[#0F141F] dark:text-slate-300'
              }`}
            >
              Active ({activeMistakes.length})
            </button>
            <button
              type="button"
              onClick={() => setShowMastered(true)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                showMastered
                  ? 'bg-emerald-700 text-white dark:bg-emerald-600'
                  : 'bg-[#FAF8F5] text-slate-600 dark:bg-[#0F141F] dark:text-slate-300'
              }`}
            >
              Mastered ({mistakes.filter((m) => m.mastered).length})
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E6E1D6] pt-3 dark:border-[#283349]">
          {(['ALL', 'B1', 'B2', 'C1', 'C2'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilterLevel(lvl)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                filterLevel === lvl
                  ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                  : 'bg-[#FAF8F5] text-slate-600 dark:bg-[#0F141F] dark:text-slate-300'
              }`}
            >
              {lvl === 'ALL' ? 'All Levels' : lvl}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E6E1D6] bg-white p-10 text-center dark:border-[#283349] dark:bg-[#161D2C]">
          {showMastered ? (
            <>
              <Award className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                No graduated mistakes yet — keep reviewing active mistakes!
              </p>
            </>
          ) : (
            <>
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-300">
                Your mistake queue is clean! Any wrong answer from a unit or worksheet will appear here for spaced practice.
              </p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((entry, idx) => {
            const resolved = findUnitItem(units, entry.unitId, entry.itemId);
            if (!resolved) return null;
            const group = resolved.unit.exerciseGroups.find((g) => g.id === resolved.groupId);
            if (!group) return null;

            return (
              <div
                key={entry.itemKey}
                className="rounded-2xl border border-[#E6E1D6] bg-white px-5 py-3 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0ECE3] pb-2 text-xs dark:border-[#232D42]">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${LEVEL_METADATA[entry.level].badgeClass}`}
                    >
                      {entry.level}
                    </span>
                    <span className="font-semibold text-[#1B2A4A] dark:text-slate-200">
                      Unit {resolved.unit.unitNumber}: {resolved.unit.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      <RotateCcw className="h-3 w-3" />
                      Streak: {entry.consecutiveCorrectStreak}/2
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenUnit(entry.unitId)}
                      className="text-[11px] font-semibold text-[#1B2A4A] hover:underline dark:text-amber-400"
                    >
                      Review rule →
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-[11px] text-rose-700 dark:text-rose-400">
                  Last missed answer: <span className="font-mono line-through">{entry.wrongAnswer}</span> ({entry.errorCount}× missed)
                </p>

                <ExerciseItemRow
                  index={idx + 1}
                  group={group}
                  item={resolved.item}
                  value={drafts[entry.itemKey] ?? ''}
                  evaluation={evals[entry.itemKey]}
                  onChange={(val) => setDrafts((prev) => ({ ...prev, [entry.itemKey]: val }))}
                  onCheck={(override) => {
                    const ans = override !== undefined ? override : drafts[entry.itemKey] ?? '';
                    if (override !== undefined) {
                      setDrafts((prev) => ({ ...prev, [entry.itemKey]: override }));
                    }
                    const res = retryMistake(entry, ans);
                    if (res) {
                      setEvals((prev) => ({ ...prev, [entry.itemKey]: res }));
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
