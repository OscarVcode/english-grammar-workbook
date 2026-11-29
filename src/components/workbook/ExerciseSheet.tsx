import React from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCheck,
  Eraser,
  HelpCircle,
  X,
} from 'lucide-react';
import { countCambridgeWords } from '../../engine/answerEvaluator';
import { useWorkbook } from '../../context/WorkbookContext';
import type { EvaluationResult, ExerciseGroup, ExerciseItem, WorkbookUnit } from '../../types/workbook';

interface ExerciseSheetProps {
  unit: WorkbookUnit;
  onJumpToSection: (sectionId: string) => void;
}

const GROUP_BADGES: Record<ExerciseGroup['type'], string> = {
  gap_fill: 'Gap-Fill',
  key_word_transformation: 'Key Word Transformation',
  word_formation: 'Word Formation',
  error_correction: 'Error Correction',
  multiple_choice: 'Multiple Choice',
};

export function ExerciseSheet({ unit, onJumpToSection }: ExerciseSheetProps) {
  const {
    progressMap,
    updateDraft,
    checkItem,
    checkGroup,
    checkUnit,
    eraseGroup,
    eraseUnit,
  } = useWorkbook();

  const unitProgress = progressMap[unit.id];
  const drafts = unitProgress?.drafts ?? {};
  const evaluations = unitProgress?.evaluations ?? {};

  return (
    <div className="space-y-6">
      {unit.exerciseGroups.map((group) => (
        <section
          key={group.id}
          className="rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]"
        >
          {/* Exercise Group Header */}
          <div className="flex flex-col gap-3 border-b border-[#E6E1D6] bg-[#FAF8F5]/80 px-5 py-4 rounded-t-2xl sm:flex-row sm:items-center sm:justify-between dark:border-[#283349] dark:bg-[#121826]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#1B2A4A] px-2 py-0.5 text-xs font-bold text-white dark:bg-amber-600">
                  {group.id}
                </span>
                <span className="rounded-md border border-[#E6E1D6] bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-[#283349] dark:bg-[#1A2234] dark:text-slate-300">
                  {GROUP_BADGES[group.type]}
                </span>
              </div>
              <h3 className="mt-1.5 font-serif text-base font-bold text-[#1B2A4A] dark:text-white">
                {group.title}
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{group.instructions}</p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => eraseGroup(unit, group)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D6] bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 dark:border-[#283349] dark:bg-[#1A2234] dark:text-slate-300"
              >
                <Eraser className="h-3.5 w-3.5" />
                Erase
              </button>
              <button
                type="button"
                onClick={() => checkGroup(unit, group)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B2A4A] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Check {group.id}
              </button>
            </div>
          </div>

          {/* Items */}
          <div className="divide-y divide-[#F0ECE3] px-5 py-2 dark:divide-[#232D42]">
            {group.items.map((item, idx) => (
              <ExerciseItemRow
                key={item.id}
                index={idx + 1}
                group={group}
                item={item}
                value={drafts[item.id] ?? ''}
                evaluation={evaluations[item.id]}
                onChange={(val) => updateDraft(unit.id, item.id, val)}
                onCheck={(override) => checkItem(unit, group, item.id, override)}
                onJumpToSection={onJumpToSection}
              />
            ))}
          </div>
        </section>
      ))}

      {/* Unit-wide Footer Controls */}
      <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:flex-row sm:items-center dark:border-[#283349] dark:bg-[#161D2C]">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Your pencil drafts save automatically offline on this device.
        </p>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => eraseUnit(unit)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:flex-initial dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
          >
            <Eraser className="h-4 w-4" />
            Erase Whole Unit
          </button>
          <button
            type="button"
            onClick={() => checkUnit(unit)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1B2A4A] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#273B66] sm:flex-initial dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            <CheckCheck className="h-4 w-4" />
            Check All Answers
          </button>
        </div>
      </div>
    </div>
  );
}

export function ExerciseItemRow({
  index,
  group,
  item,
  value,
  evaluation,
  onChange,
  onCheck,
  onJumpToSection,
  hideCheckButton = false,
  disabled = false,
  onOpenSourceUnit,
}: {
  index: number;
  group: ExerciseGroup;
  item: ExerciseItem;
  value: string;
  evaluation?: EvaluationResult;
  onChange: (val: string) => void;
  onCheck: (override?: string) => void;
  onJumpToSection?: (sectionId: string) => void;
  hideCheckButton?: boolean;
  disabled?: boolean;
  onOpenSourceUnit?: (unitId: string) => void;
}) {
  const inputRingClass =
    evaluation?.status === 'correct'
      ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950 dark:bg-emerald-950/30 dark:text-emerald-200'
      : evaluation?.status === 'partial'
        ? 'border-amber-500 bg-amber-50/50 text-amber-950 dark:bg-amber-950/30 dark:text-amber-200'
        : evaluation?.status === 'incorrect'
          ? 'border-rose-500 bg-rose-50/50 text-rose-950 dark:bg-rose-950/30 dark:text-rose-200'
          : 'border-slate-300 bg-[#FAF8F5] text-slate-900 focus:border-[#1B2A4A] dark:border-slate-600 dark:bg-[#0F141F] dark:text-slate-100 dark:focus:border-amber-400';

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !hideCheckButton && !disabled) {
      e.preventDefault();
      onCheck();
    }
  };

  const renderInlineBlankPrompt = () => {
    const parts = item.prompt.split('{{blank}}');
    const before = parts[0] ?? item.prompt;
    const after = parts.slice(1).join(' ');

    return (
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
        <span>{before}</span>
        <input
          type="text"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type answer..."
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={`Question ${index} answer`}
          className={`min-w-[140px] max-w-full flex-1 sm:flex-initial sm:w-52 rounded-md border-b-2 px-2.5 py-1 text-sm font-medium outline-none transition disabled:opacity-80 ${inputRingClass}`}
        />
        {after && <span>{after}</span>}
        {item.hintWord && (
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {item.hintWord}
          </span>
        )}
      </div>
    );
  };

  const wordCount = group.type === 'key_word_transformation' ? countCambridgeWords(value) : 0;
  const wordLimitOk =
    group.type === 'key_word_transformation' &&
    typeof item.minWords === 'number' &&
    typeof item.maxWords === 'number' &&
    wordCount >= item.minWords &&
    wordCount <= item.maxWords;

  return (
    <div className="py-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FAF8F5] text-xs font-bold text-[#1B2A4A] border border-[#E6E1D6] dark:bg-[#0F141F] dark:border-[#283349] dark:text-slate-300">
          {index}
        </span>

        <div className="min-w-0 flex-1 space-y-2.5">
          {/* Type-specific Question Renderer */}
          {(group.type === 'gap_fill' || group.type === 'word_formation') && (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">{renderInlineBlankPrompt()}</div>
              {item.rootWord && (
                <span className="self-start rounded-md border border-[#1B2A4A]/20 bg-[#1B2A4A]/5 px-2.5 py-1 font-mono text-xs font-bold tracking-widest text-[#1B2A4A] dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                  {item.rootWord}
                </span>
              )}
            </div>
          )}

          {group.type === 'key_word_transformation' && (
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.prompt}</p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#1B2A4A] px-2.5 py-0.5 font-mono text-xs font-bold tracking-widest text-white dark:bg-amber-600">
                  {item.keyWord}
                </span>
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {item.minWords}–{item.maxWords} words
                </span>
                {value.trim().length > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      wordLimitOk
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {wordCount} {wordCount === 1 ? 'word' : 'words'}
                  </span>
                )}
              </div>

              <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5]/70 p-3 dark:border-[#283349] dark:bg-[#0F141F]/60">
                <div className="flex flex-wrap items-baseline gap-2 text-sm leading-relaxed text-slate-800 dark:text-slate-100">
                  {item.contextLeadIn && <span>{item.contextLeadIn}</span>}
                  <input
                    type="text"
                    value={value}
                    disabled={disabled}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="transform using key word..."
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    aria-label={`Question ${index} transformation`}
                    className={`min-w-[200px] flex-1 rounded-md border-b-2 px-2.5 py-1 text-sm font-medium outline-none transition disabled:opacity-80 ${inputRingClass}`}
                  />
                  {item.contextEnding && <span>{item.contextEnding}</span>}
                </div>
              </div>
            </div>
          )}

          {group.type === 'error_correction' && (
            <div className="space-y-2.5">
              <p className="rounded-lg bg-[#FAF8F5] px-3 py-2 text-sm font-medium text-slate-800 border border-[#EAE5DA] dark:bg-[#0F141F] dark:border-[#283349] dark:text-slate-100">
                {item.prompt}
              </p>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    onChange('OK');
                    if (!hideCheckButton) onCheck('OK');
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-80 ${
                    value.trim().toUpperCase() === 'OK'
                      ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white dark:border-amber-500 dark:bg-amber-600'
                      : 'border-[#E6E1D6] bg-white text-slate-700 hover:bg-slate-50 dark:border-[#283349] dark:bg-[#1A2234] dark:text-slate-200'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  Correct (OK)
                </button>
                <input
                  type="text"
                  value={value}
                  disabled={disabled}
                  onChange={(e) => onChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Or write the corrected phrase / sentence..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label={`Question ${index} correction`}
                  className={`flex-1 rounded-md border-b-2 px-3 py-1.5 text-sm outline-none transition disabled:opacity-80 ${inputRingClass}`}
                />
              </div>
            </div>
          )}

          {group.type === 'multiple_choice' && (
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {item.prompt.replace('{{blank}}', value ? `[ ${value} ]` : '________')}
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {(item.options ?? []).map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const selected = value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        onChange(opt);
                        if (!hideCheckButton) onCheck(opt);
                      }}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-medium transition disabled:opacity-80 ${
                        selected
                          ? 'border-[#1B2A4A] bg-[#1B2A4A]/10 text-[#1B2A4A] dark:border-amber-500 dark:bg-amber-500/15 dark:text-amber-200'
                          : 'border-[#E6E1D6] bg-[#FAF8F5] text-slate-700 hover:border-slate-300 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                          selected
                            ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                            : 'bg-white text-slate-500 border border-[#E6E1D6] dark:bg-[#161D2C] dark:border-[#283349]'
                        }`}
                      >
                        {letter}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action + Feedback Bar */}
          {!hideCheckButton && group.type !== 'multiple_choice' && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={disabled}
                onClick={() => onCheck()}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6E1D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#1B2A4A] transition hover:bg-[#FAF8F5] dark:border-[#283349] dark:bg-[#1A2234] dark:text-amber-300 dark:hover:bg-[#232D44]"
              >
                <Check className="h-3.5 w-3.5" />
                Check
              </button>
            </div>
          )}

          {evaluation && evaluation.status !== 'empty' && (
            <div
              className={`rounded-xl border p-3 text-xs leading-relaxed ${
                evaluation.status === 'correct'
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                  : evaluation.status === 'partial'
                    ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200'
                    : 'border-rose-200 bg-rose-50/70 text-rose-950 dark:border-rose-800/60 dark:bg-rose-950/30 dark:text-rose-200'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-bold">
                  {evaluation.status === 'correct' ? (
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : evaluation.status === 'partial' ? (
                    <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  ) : (
                    <X className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                  )}
                  <span>
                    {evaluation.status === 'correct'
                      ? group.type === 'key_word_transformation'
                        ? 'Correct (2/2 marks)'
                        : 'Correct'
                      : evaluation.status === 'partial'
                        ? 'Partial Credit (1/2 marks)'
                        : 'Incorrect'}
                  </span>
                </div>

                {item.studySectionRef && onJumpToSection && (
                  <button
                    type="button"
                    onClick={() => onJumpToSection(item.studySectionRef!)}
                    className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-[#1B2A4A] underline-offset-2 hover:underline dark:bg-[#0F141F]/60 dark:text-amber-300"
                  >
                    <BookOpen className="h-3 w-3" />
                    See Section {item.studySectionRef}
                  </button>
                )}

                {item.sourceUnitId && onOpenSourceUnit && (
                  <button
                    type="button"
                    onClick={() => onOpenSourceUnit(item.sourceUnitId!)}
                    className="inline-flex items-center gap-1 rounded-md bg-white/80 px-2 py-0.5 text-[11px] font-semibold text-[#1B2A4A] underline-offset-2 hover:underline dark:bg-[#0F141F]/60 dark:text-amber-300"
                  >
                    <BookOpen className="h-3 w-3" />
                    Review Unit
                  </button>
                )}
              </div>

              {evaluation.feedbackMessage && evaluation.status !== 'correct' && (
                <p className="mt-1 font-medium">{evaluation.feedbackMessage}</p>
              )}

              {!evaluation.isCorrect && (
                <p className="mt-1">
                  <span className="font-semibold">Accepted answer: </span>
                  <span className="font-mono font-bold">{evaluation.canonicalDisplay}</span>
                </p>
              )}

              <p className="mt-1.5 flex items-start gap-1.5 text-[11px] opacity-90">
                <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{item.explanation}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
