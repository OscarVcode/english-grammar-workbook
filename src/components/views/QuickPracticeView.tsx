import { useMemo, useState } from 'react';
import { RefreshCw, Shuffle } from 'lucide-react';
import { LEVEL_METADATA } from '../../data/curriculum';
import { evaluateAnswer } from '../../engine/answerEvaluator';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel, EvaluationResult, ExerciseGroup, ExerciseItem, ExerciseType } from '../../types/workbook';
import { ExerciseItemRow } from '../workbook/ExerciseSheet';

interface QuickPracticeViewProps {
  onOpenUnit: (unitId: string) => void;
}

interface PracticeSlot {
  unitId: string;
  unitNumber: number;
  level: CEFRLevel;
  group: ExerciseGroup;
  item: ExerciseItem;
}

const EXERCISE_TYPES: { id: ExerciseType; label: string }[] = [
  { id: 'gap_fill', label: 'Gap-Fill' },
  { id: 'key_word_transformation', label: 'Key Word Transformations' },
  { id: 'word_formation', label: 'Word Formation' },
  { id: 'error_correction', label: 'Error Correction' },
  { id: 'multiple_choice', label: 'Multiple Choice' },
];

export function QuickPracticeView({ onOpenUnit }: QuickPracticeViewProps) {
  const { units, checkItem } = useWorkbook();
  const [selectedLevels, setSelectedLevels] = useState<CEFRLevel[]>(['B2', 'C1']);
  const [selectedTypes, setSelectedTypes] = useState<ExerciseType[]>([
    'gap_fill',
    'key_word_transformation',
    'word_formation',
    'error_correction',
    'multiple_choice',
  ]);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [seed, setSeed] = useState<number>(1);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, EvaluationResult>>({});

  const pool = useMemo(() => {
    const slots: PracticeSlot[] = [];
    for (const unit of units) {
      if (!selectedLevels.includes(unit.level)) continue;
      for (const group of unit.exerciseGroups) {
        if (!selectedTypes.includes(group.type)) continue;
        for (const item of group.items) {
          slots.push({
            unitId: unit.id,
            unitNumber: unit.unitNumber,
            level: unit.level,
            group,
            item,
          });
        }
      }
    }
    return slots;
  }, [units, selectedLevels, selectedTypes]);

  const worksheet = useMemo(() => {
    const copy = [...pool];
    // Deterministic Fisher-Yates shuffle seeded by `seed`
    let s = seed * 9301 + 49297;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, questionCount);
  }, [pool, questionCount, seed]);

  const regenerate = () => {
    setSeed((n) => n + 1);
    setAnswers({});
    setResults({});
  };

  const toggleLevel = (lvl: CEFRLevel) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? (prev.length > 1 ? prev.filter((l) => l !== lvl) : prev) : [...prev, lvl]
    );
  };

  const toggleType = (type: ExerciseType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? (prev.length > 1 ? prev.filter((t) => t !== type) : prev) : [...prev, type]
    );
  };

  const handleCheckSlot = (slot: PracticeSlot, override?: string) => {
    const val = override !== undefined ? override : answers[slot.item.id] ?? '';
    if (override !== undefined) {
      setAnswers((prev) => ({ ...prev, [slot.item.id]: override }));
    }
    const unit = units.find((u) => u.id === slot.unitId);
    const ev = unit
      ? checkItem(unit, slot.group, slot.item.id, val)
      : evaluateAnswer(slot.item, val, slot.group.type);
    setResults((prev) => ({ ...prev, [slot.item.id]: ev }));
  };

  const checkedList = Object.values(results).filter((r) => r.status !== 'empty');
  const totalScore = checkedList.reduce((sum, r) => sum + r.score, 0);
  const maxPossible = worksheet.reduce(
    (sum, s) => sum + (s.group.type === 'key_word_transformation' ? 2 : 1),
    0
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[#1B2A4A] dark:text-white">
              Quick Mixed Worksheet
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Generate an instant mixed Cambridge-style practice sheet across your chosen CEFR levels and exercise formats.
            </p>
          </div>
          <button
            type="button"
            onClick={regenerate}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B2A4A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            <Shuffle className="h-4 w-4" />
            New Mix ({Math.min(questionCount, pool.length)} items)
          </button>
        </div>

        <div className="mt-4 grid gap-4 border-t border-[#E6E1D6] pt-4 sm:grid-cols-2 dark:border-[#283349]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              CEFR Levels
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['B1', 'B2', 'C1', 'C2'] as CEFRLevel[]).map((lvl) => {
                const active = selectedLevels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => toggleLevel(lvl)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white dark:border-amber-500 dark:bg-amber-600'
                        : 'border-[#E6E1D6] bg-[#FAF8F5] text-slate-600 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Worksheet Length
            </p>
            <div className="flex gap-1.5">
              {[10, 15, 20].map((len) => (
                <button
                  key={len}
                  type="button"
                  onClick={() => setQuestionCount(len)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    questionCount === len
                      ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-[#E6E1D6] bg-[#FAF8F5] text-slate-600 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300'
                  }`}
                >
                  {len} Questions
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Exercise Formats ({pool.length} matching items available)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {EXERCISE_TYPES.map((t) => {
                const active = selectedTypes.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleType(t.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                      active
                        ? 'border-[#1B2A4A]/40 bg-[#1B2A4A]/10 text-[#1B2A4A] dark:border-amber-500/40 dark:bg-amber-500/15 dark:text-amber-200'
                        : 'border-[#E6E1D6] bg-[#FAF8F5] text-slate-500 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-400'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Worksheet Items */}
      <div className="rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex items-center justify-between border-b border-[#E6E1D6] bg-[#FAF8F5]/80 px-5 py-3.5 rounded-t-2xl dark:border-[#283349] dark:bg-[#121826]">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Score: <strong className="text-[#1B2A4A] dark:text-white">{totalScore}</strong> / {maxPossible} pts
          </span>
          <button
            type="button"
            onClick={() => worksheet.forEach((s) => handleCheckSlot(s))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B2A4A] px-3 py-1.5 text-xs font-semibold text-white dark:bg-amber-600"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Check Worksheet
          </button>
        </div>

        <div className="divide-y divide-[#F0ECE3] px-5 dark:divide-[#232D42]">
          {worksheet.map((slot, idx) => (
            <div key={slot.item.id} className="pt-2">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className={`rounded border px-1.5 py-0.5 font-bold ${LEVEL_METADATA[slot.level].badgeClass}`}>
                  {slot.level} · Unit {slot.unitNumber}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenUnit(slot.unitId)}
                  className="font-semibold text-[#1B2A4A] hover:underline dark:text-amber-400"
                >
                  Open full unit →
                </button>
              </div>
              <ExerciseItemRow
                index={idx + 1}
                group={slot.group}
                item={slot.item}
                value={answers[slot.item.id] ?? ''}
                evaluation={results[slot.item.id]}
                onChange={(val) => setAnswers((prev) => ({ ...prev, [slot.item.id]: val }))}
                onCheck={(override) => handleCheckSlot(slot, override)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
