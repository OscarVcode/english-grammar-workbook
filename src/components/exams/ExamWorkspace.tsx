import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import { LEVEL_METADATA } from '../../data/curriculum';
import {
  computeBlockUnitDiagnostics,
  computeLevelExamBreakdown,
} from '../../engine/examScoring';
import { useWorkbook } from '../../context/WorkbookContext';
import type {
  BlockExam,
  ExerciseGroup,
  LevelMockExam,
  WorkbookExam,
} from '../../types/workbook';
import { ExerciseItemRow } from '../workbook/ExerciseSheet';
import { WrittenPaperCard } from './WrittenPaperCard';

interface ExamWorkspaceProps {
  exam: WorkbookExam;
  onBack: () => void;
  onOpenUnit: (unitId: string) => void;
}

type LevelPaperTab = 'reading' | 'uoe' | 'mediation' | 'writing';

export function ExamWorkspace({ exam, onBack, onOpenUnit }: ExamWorkspaceProps) {
  const {
    units,
    examAttemptsMap,
    updateExamObjectiveDraft,
    updateExamWrittenDraft,
    updateExamRubric,
    submitExam,
    resetExamAttempt,
  } = useWorkbook();

  const attempt = examAttemptsMap[exam.id];
  const submitted = Boolean(attempt?.submitted);
  const levelStyle = LEVEL_METADATA[exam.level];

  const [paperTab, setPaperTab] = useState<LevelPaperTab>('reading');
  const [secondsLeft, setSecondsLeft] = useState(exam.recommendedMinutes * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(exam.recommendedMinutes * 60);
    setTimerRunning(false);
    setPaperTab('reading');
  }, [exam.id, exam.recommendedMinutes]);

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const formattedClock = useMemo(() => {
    const m = Math.floor(secondsLeft / 60);
    const s = secondsLeft % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }, [secondsLeft]);

  const objectiveProgress = useMemo(() => {
    const drafts = attempt?.objectiveDrafts ?? {};
    let total = 0;
    let answered = 0;
    if (exam.kind === 'block') {
      for (const g of exam.groups) {
        for (const it of g.items) {
          total++;
          if ((drafts[it.id] ?? '').trim()) answered++;
        }
      }
    } else {
      for (const p of exam.readingPassages) {
        for (const t of p.tasks) {
          for (const it of t.items) {
            total++;
            if ((drafts[it.id] ?? '').trim()) answered++;
          }
        }
      }
      for (const g of exam.useOfEnglishGroups) {
        for (const it of g.items) {
          total++;
          if ((drafts[it.id] ?? '').trim()) answered++;
        }
      }
    }
    return { answered, total };
  }, [exam, attempt?.objectiveDrafts]);

  const blockDiagnostics = useMemo(() => {
    if (exam.kind !== 'block' || !submitted || !attempt) return [];
    return computeBlockUnitDiagnostics(exam, attempt.objectiveEvaluations);
  }, [exam, submitted, attempt]);

  const levelBreakdown = useMemo(() => {
    if (exam.kind !== 'level' || !submitted || !attempt) return null;
    return computeLevelExamBreakdown(
      exam,
      attempt.objectiveEvaluations,
      attempt.writtenAutoEvals,
      attempt.writtenRubrics
    );
  }, [exam, submitted, attempt]);

  const unitById = useMemo(() => {
    const map = new Map<string, (typeof units)[number]>();
    for (const u of units) map.set(u.id, u);
    return map;
  }, [units]);

  const handleSubmit = () => {
    setTimerRunning(false);
    submitExam(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    resetExamAttempt(exam);
    setSecondsLeft(exam.recommendedMinutes * 60);
    setTimerRunning(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0F141F]">
      {/* Sticky Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E6E1D6] bg-white/95 px-4 py-3 backdrop-blur sm:px-6 dark:border-[#283349] dark:bg-[#131A28]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1B2A4A] transition hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200 dark:hover:bg-[#1C2538]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className={`rounded border px-2 py-0.5 text-[10px] font-bold ${levelStyle.badgeClass}`}>
                  {exam.level} {exam.kind === 'block' ? 'Block Exam' : 'Full Mock Exam'}
                </span>
                {attempt?.bestPercent ? (
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Best: {attempt.bestPercent}%
                  </span>
                ) : null}
              </div>
              <h1 className="truncate font-serif text-sm font-bold text-[#1B2A4A] sm:text-base dark:text-white">
                {exam.title}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Optional Timer */}
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-mono font-semibold text-slate-700 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-slate-400" />
              <span>{formattedClock}</span>
              {!submitted && (
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
                  className="ml-1 rounded bg-white px-1.5 py-0.5 text-[10px] font-sans font-bold text-[#1B2A4A] shadow-2xs dark:bg-[#1A2234] dark:text-amber-300"
                >
                  {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                </button>
              )}
            </div>

            <span className="hidden rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-slate-600 sm:inline-flex dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300">
              {objectiveProgress.answered}/{objectiveProgress.total} answered
            </span>

            {submitted ? (
              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#1B2A4A] bg-white px-3.5 py-1.5 text-xs font-bold text-[#1B2A4A] transition hover:bg-[#FAF8F5] dark:border-amber-500 dark:bg-[#1A2234] dark:text-amber-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retake Exam
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <Send className="h-3.5 w-3.5" />
                Submit Exam
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* Intro / Rules Banner when in progress */}
        {!submitted && (
          <div className="mb-6 rounded-2xl border border-[#E6E1D6] bg-white p-4 sm:p-5 dark:border-[#283349] dark:bg-[#161D2C]">
            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="text-[#1B2A4A] dark:text-white">{exam.subtitle}.</strong>{' '}
              Theory notes stay locked during exam conditions. Your drafts autosave offline as you type; answers, feedback, and diagnostics reveal together when you press <strong>Submit Exam</strong> (passing score: {exam.passThresholdPercent}%).
            </p>
          </div>
        )}

        {/* Submitted Results Summary */}
        {submitted && attempt && exam.kind === 'block' && (
          <BlockExamResultsCard
            exam={exam}
            overallPercent={attempt.overallPercent}
            bestPercent={attempt.bestPercent}
            diagnostics={blockDiagnostics}
            unitById={unitById}
            onOpenUnit={onOpenUnit}
          />
        )}

        {submitted && attempt && exam.kind === 'level' && levelBreakdown && (
          <LevelExamResultsCard
            exam={exam}
            overallPercent={levelBreakdown.overallPercent}
            bestPercent={attempt.bestPercent}
            breakdown={levelBreakdown}
          />
        )}

        {/* Exam Content */}
        {exam.kind === 'block' ? (
          <div className="space-y-6">
            {exam.groups.map((group) => (
              <ExamObjectiveGroupCard
                key={group.id}
                group={group}
                drafts={attempt?.objectiveDrafts ?? {}}
                evaluations={submitted ? attempt?.objectiveEvaluations ?? {} : {}}
                disabled={submitted}
                onChange={(itemId, val) => updateExamObjectiveDraft(exam, itemId, val)}
                onOpenSourceUnit={onOpenUnit}
              />
            ))}
          </div>
        ) : (
          <LevelMockExamPapers
            exam={exam}
            paperTab={paperTab}
            onSelectPaperTab={setPaperTab}
            attempt={attempt}
            submitted={submitted}
            onChangeObjective={(itemId, val) => updateExamObjectiveDraft(exam, itemId, val)}
            onChangeWritten={(taskId, val) => updateExamWrittenDraft(exam, taskId, val)}
            onChangeRubric={(taskId, rubric) => updateExamRubric(exam, taskId, rubric)}
          />
        )}

        {/* Footer Submit CTA */}
        {!submitted && (
          <div className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E6E1D6] bg-white p-5 sm:flex-row dark:border-[#283349] dark:bg-[#161D2C]">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {objectiveProgress.answered} of {objectiveProgress.total} objective questions answered
              {exam.kind === 'level' ? ' (plus Written Mediation & 2 Writing Tasks).' : '.'}
            </p>
            <button
              type="button"
              onClick={handleSubmit}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1B2A4A] px-6 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#273B66] sm:w-auto dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <Send className="h-4 w-4" />
              Submit Exam for Full Grading
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ExamObjectiveGroupCard({
  group,
  drafts,
  evaluations,
  disabled,
  onChange,
  onOpenSourceUnit,
}: {
  group: ExerciseGroup;
  drafts: Record<string, string>;
  evaluations: Record<string, ReturnType<typeof useWorkbook>['progressMap'][string]['evaluations'][string]>;
  disabled: boolean;
  onChange: (itemId: string, val: string) => void;
  onOpenSourceUnit?: (unitId: string) => void;
}) {
  return (
    <section className="rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
      <div className="border-b border-[#E6E1D6] bg-[#FAF8F5]/80 px-5 py-4 rounded-t-2xl dark:border-[#283349] dark:bg-[#121826]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-[#1B2A4A] px-2 py-0.5 text-xs font-bold text-white dark:bg-amber-600">
            {group.id}
          </span>
          <h3 className="font-serif text-base font-bold text-[#1B2A4A] dark:text-white">
            {group.title}
          </h3>
        </div>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{group.instructions}</p>
      </div>

      <div className="divide-y divide-[#F0ECE3] px-5 py-2 dark:divide-[#232D42]">
        {group.items.map((item, idx) => (
          <ExerciseItemRow
            key={item.id}
            index={idx + 1}
            group={group}
            item={item}
            value={drafts[item.id] ?? ''}
            evaluation={evaluations[item.id]}
            hideCheckButton={true}
            disabled={disabled}
            onChange={(val) => onChange(item.id, val)}
            onCheck={() => {}}
            onOpenSourceUnit={disabled ? onOpenSourceUnit : undefined}
          />
        ))}
      </div>
    </section>
  );
}

function LevelMockExamPapers({
  exam,
  paperTab,
  onSelectPaperTab,
  attempt,
  submitted,
  onChangeObjective,
  onChangeWritten,
  onChangeRubric,
}: {
  exam: LevelMockExam;
  paperTab: LevelPaperTab;
  onSelectPaperTab: (tab: LevelPaperTab) => void;
  attempt: ReturnType<typeof useWorkbook>['examAttemptsMap'][string] | undefined;
  submitted: boolean;
  onChangeObjective: (itemId: string, val: string) => void;
  onChangeWritten: (taskId: string, val: string) => void;
  onChangeRubric: (taskId: string, rubric: NonNullable<typeof attempt>['writtenRubrics'][string]) => void;
}) {
  const tabs: { id: LevelPaperTab; label: string; weight: string }[] = [
    { id: 'reading', label: '1. Reading', weight: '25%' },
    { id: 'uoe', label: '2. Use of English', weight: '25%' },
    { id: 'mediation', label: '3. Written Mediation', weight: '20%' },
    { id: 'writing', label: '4. Writing Tasks', weight: '30%' },
  ];

  const drafts = attempt?.objectiveDrafts ?? {};
  const evals = submitted ? attempt?.objectiveEvaluations ?? {} : {};

  return (
    <div className="space-y-6">
      {/* Paper Switcher */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onSelectPaperTab(t.id)}
            className={`rounded-xl border px-3 py-2.5 text-left transition ${
              paperTab === t.id
                ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white shadow-xs dark:border-amber-500 dark:bg-amber-600'
                : 'border-[#E6E1D6] bg-white text-slate-700 hover:bg-[#FAF8F5] dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200'
            }`}
          >
            <div className="text-xs font-bold">{t.label}</div>
            <div className={`text-[10px] ${paperTab === t.id ? 'text-white/80' : 'text-slate-400'}`}>
              Weight: {t.weight}
            </div>
          </button>
        ))}
      </div>

      {/* Paper 1: Reading Comprehension */}
      {paperTab === 'reading' && (
        <div className="space-y-6">
          {exam.readingPassages.map((passage, pIdx) => (
            <section
              key={passage.id}
              className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D6] pb-3 dark:border-[#283349]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Reading Text {pIdx + 1} · {passage.genre}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
                    {passage.title}
                  </h3>
                </div>
                <BookOpen className="h-5 w-5 text-slate-400" />
              </div>

              <div className="mt-4 space-y-3 rounded-xl border border-[#EAE5DA] bg-[#FAF8F5] p-4 text-sm leading-7 text-slate-800 sm:p-5 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200">
                {passage.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-5 space-y-5">
                {passage.tasks.map((task) => (
                  <div key={task.id} className="space-y-3">
                    <div className="rounded-xl bg-[#FAF8F5] p-3.5 dark:bg-[#0F141F]">
                      <h4 className="font-serif text-sm font-bold text-[#1B2A4A] dark:text-white">
                        {task.title}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                        {task.instructions}
                      </p>
                      {task.optionBank && task.optionBank.length > 0 && (
                        <div className="mt-3 space-y-1.5 border-t border-[#E6E1D6] pt-3 dark:border-[#283349]">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                            Extracted Sentences / Fragments Bank
                          </p>
                          {task.optionBank.map((optLine) => (
                            <p key={optLine} className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                              {optLine}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="divide-y divide-[#F0ECE3] dark:divide-[#232D42]">
                      {task.items.map((item, idx) => (
                        <ExerciseItemRow
                          key={item.id}
                          index={idx + 1}
                          group={{
                            id: task.id,
                            type: task.type,
                            title: task.title,
                            instructions: task.instructions,
                            items: task.items,
                          }}
                          item={item}
                          value={drafts[item.id] ?? ''}
                          evaluation={evals[item.id]}
                          hideCheckButton={true}
                          disabled={submitted}
                          onChange={(val) => onChangeObjective(item.id, val)}
                          onCheck={() => {}}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Paper 2: Use of English */}
      {paperTab === 'uoe' && (
        <div className="space-y-6">
          {exam.useOfEnglishGroups.map((group) => (
            <ExamObjectiveGroupCard
              key={group.id}
              group={group}
              drafts={drafts}
              evaluations={evals}
              disabled={submitted}
              onChange={onChangeObjective}
            />
          ))}
        </div>
      )}

      {/* Paper 3: Written Mediation */}
      {paperTab === 'mediation' && (
        <WrittenPaperCard
          spec={exam.mediationTask}
          draft={attempt?.writtenDrafts[exam.mediationTask.id] ?? ''}
          onChangeDraft={(val) => onChangeWritten(exam.mediationTask.id, val)}
          submitted={submitted}
          autoEval={attempt?.writtenAutoEvals[exam.mediationTask.id]}
          rubric={attempt?.writtenRubrics[exam.mediationTask.id]}
          onChangeRubric={(next) => onChangeRubric(exam.mediationTask.id, next)}
        />
      )}

      {/* Paper 4: Writing Tasks 1 & 2 */}
      {paperTab === 'writing' && (
        <div className="space-y-6">
          {exam.writingTasks.map((task) => (
            <WrittenPaperCard
              key={task.id}
              spec={task}
              draft={attempt?.writtenDrafts[task.id] ?? ''}
              onChangeDraft={(val) => onChangeWritten(task.id, val)}
              submitted={submitted}
              autoEval={attempt?.writtenAutoEvals[task.id]}
              rubric={attempt?.writtenRubrics[task.id]}
              onChangeRubric={(next) => onChangeRubric(task.id, next)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function BlockExamResultsCard({
  exam,
  overallPercent,
  bestPercent,
  diagnostics,
  unitById,
  onOpenUnit,
}: {
  exam: BlockExam;
  overallPercent: number;
  bestPercent: number;
  diagnostics: ReturnType<typeof computeBlockUnitDiagnostics>;
  unitById: Map<string, ReturnType<typeof useWorkbook>['units'][number]>;
  onOpenUnit: (unitId: string) => void;
}) {
  const passed = overallPercent >= exam.passThresholdPercent;

  return (
    <div
      className={`mb-6 rounded-2xl border p-5 shadow-xs ${
        passed
          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/30'
          : 'border-amber-300 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/30'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {passed ? (
            <Award className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="h-9 w-9 text-amber-600 dark:text-amber-400" />
          )}
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
              {passed ? 'Block Passed!' : 'Consolidation Needed'} · {overallPercent}%
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Pass mark: {exam.passThresholdPercent}% · Best score recorded: {bestPercent}%
            </p>
          </div>
        </div>
      </div>

      {diagnostics.length > 0 && (
        <div className="mt-4 border-t border-black/10 pt-4 dark:border-white/10">
          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Diagnostic Breakdown by Unit
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {diagnostics.map((d) => {
              const unit = unitById.get(d.unitId);
              const weak = d.percent < exam.passThresholdPercent;
              return (
                <div
                  key={d.unitId}
                  className="flex flex-col justify-between rounded-xl border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-500 dark:text-slate-400">
                        Unit {unit?.unitNumber ?? d.unitId}
                      </span>
                      <span className={weak ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'}>
                        {d.score}/{d.maxScore} ({d.percent}%)
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs font-semibold text-[#1B2A4A] dark:text-white">
                      {unit?.title ?? d.unitId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenUnit(d.unitId)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1B2A4A] hover:underline dark:text-amber-300"
                  >
                    <BookOpen className="h-3 w-3" />
                    {weak ? 'Review this unit' : 'Open unit'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function LevelExamResultsCard({
  exam,
  overallPercent,
  bestPercent,
  breakdown,
}: {
  exam: LevelMockExam;
  overallPercent: number;
  bestPercent: number;
  breakdown: NonNullable<ReturnType<typeof computeLevelExamBreakdown>>;
}) {
  const passed = overallPercent >= exam.passThresholdPercent;

  return (
    <div
      className={`mb-6 rounded-2xl border p-5 shadow-xs ${
        passed
          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800/60 dark:bg-emerald-950/30'
          : 'border-amber-300 bg-amber-50/70 dark:border-amber-800/60 dark:bg-amber-950/30'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {passed ? (
            <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="h-9 w-9 text-amber-600 dark:text-amber-400" />
          )}
          <div>
            <h2 className="font-serif text-xl font-bold text-[#1B2A4A] dark:text-white">
              {exam.level} Mock Exam Result: {overallPercent}% ({passed ? 'PASS' : 'NEEDS WORK'})
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Weighted written total (pass mark {exam.passThresholdPercent}% · best {bestPercent}%). Adjust rubric bands inside Papers 3 & 4 to refine your score.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]">
          <p className="text-[10px] font-bold uppercase text-slate-500">Reading (25%)</p>
          <p className="mt-0.5 text-sm font-bold text-[#1B2A4A] dark:text-white">
            {breakdown.readingScore}/{breakdown.readingMax} · {breakdown.readingPercent}%
          </p>
        </div>
        <div className="rounded-xl border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]">
          <p className="text-[10px] font-bold uppercase text-slate-500">Use of English (25%)</p>
          <p className="mt-0.5 text-sm font-bold text-[#1B2A4A] dark:text-white">
            {breakdown.useOfEnglishScore}/{breakdown.useOfEnglishMax} · {breakdown.useOfEnglishPercent}%
          </p>
        </div>
        <div className="rounded-xl border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]">
          <p className="text-[10px] font-bold uppercase text-slate-500">Mediation (20%)</p>
          <p className="mt-0.5 text-sm font-bold text-[#1B2A4A] dark:text-white">
            {breakdown.mediationPercent}%
          </p>
        </div>
        <div className="rounded-xl border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]">
          <p className="text-[10px] font-bold uppercase text-slate-500">Writing T1+T2 (30%)</p>
          <p className="mt-0.5 text-sm font-bold text-[#1B2A4A] dark:text-white">
            {breakdown.writingPercent}% ({breakdown.writingTask1Percent}% / {breakdown.writingTask2Percent}%)
          </p>
        </div>
      </div>
    </div>
  );
}
