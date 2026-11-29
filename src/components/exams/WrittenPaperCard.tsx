import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  Info,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { combineWritingScore, countEssayWords } from '../../engine/writingEvaluator';
import type {
  MediationTaskSpec,
  RubricBandScores,
  WritingAutoEvaluation,
  WritingTaskSpec,
} from '../../types/workbook';

interface WrittenPaperCardProps {
  spec: MediationTaskSpec | WritingTaskSpec;
  draft: string;
  onChangeDraft: (val: string) => void;
  submitted: boolean;
  autoEval?: WritingAutoEvaluation;
  rubric?: RubricBandScores;
  onChangeRubric: (next: RubricBandScores) => void;
}

const RUBRIC_CRITERIA: { key: keyof RubricBandScores; label: string; desc: string }[] = [
  {
    key: 'taskFulfillment',
    label: 'Task Fulfillment & Content',
    desc: 'Every required point / source fact is addressed clearly and accurately.',
  },
  {
    key: 'registerAndTone',
    label: 'Communicative Register & Format',
    desc: 'Tone, greeting/sign-off, and genre conventions suit the target reader.',
  },
  {
    key: 'cohesionAndOrganization',
    label: 'Cohesion & Organisation',
    desc: 'Logical paragraphing and natural use of linking devices.',
  },
  {
    key: 'rangeAndAccuracy',
    label: 'Grammatical & Lexical Range',
    desc: 'Control of level-appropriate structures and precise vocabulary.',
  },
];

function isMediationSpec(spec: MediationTaskSpec | WritingTaskSpec): spec is MediationTaskSpec {
  return 'sourceItems' in spec;
}

export function WrittenPaperCard({
  spec,
  draft,
  onChangeDraft,
  submitted,
  autoEval,
  rubric,
  onChangeRubric,
}: WrittenPaperCardProps) {
  const [showModel, setShowModel] = useState(false);
  const wordCount = countEssayWords(draft);
  const inRange = wordCount >= spec.minWords && wordCount <= spec.maxWords;
  const activeRubric: RubricBandScores = rubric ??
    autoEval?.suggestedRubric ?? {
      taskFulfillment: 0,
      registerAndTone: 0,
      cohesionAndOrganization: 0,
      rangeAndAccuracy: 0,
    };

  const combined = autoEval ? combineWritingScore(autoEval, activeRubric) : null;

  return (
    <section className="rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
      {/* Header */}
      <div className="border-b border-[#E6E1D6] bg-[#FAF8F5]/80 px-5 py-4 rounded-t-2xl dark:border-[#283349] dark:bg-[#121826]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[#1B2A4A] px-2.5 py-0.5 text-xs font-bold text-white dark:bg-amber-600">
              {isMediationSpec(spec)
                ? 'Written Mediation'
                : `Writing Task ${spec.taskNumber} · ${spec.genre.replace('_', ' ').toUpperCase()}`}
            </span>
            <span className="rounded-md border border-[#E6E1D6] bg-white px-2.5 py-0.5 text-[11px] font-semibold capitalize text-slate-600 dark:border-[#283349] dark:bg-[#1A2234] dark:text-slate-300">
              Register: {spec.targetRegister}
            </span>
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-bold ${
              inRange
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : wordCount > 0
                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {wordCount} / {spec.minWords}–{spec.maxWords} words
          </span>
        </div>

        <h3 className="mt-2 font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
          {spec.title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          {spec.scenario}
        </p>
      </div>

      {/* Prompt / Source Body */}
      <div className="space-y-4 p-5">
        {isMediationSpec(spec) ? (
          <div className="space-y-4">
            {/* Source infographic / notes */}
            <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-4 dark:border-sky-900/50 dark:bg-sky-950/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-900 dark:text-sky-300">
                <FileText className="h-4 w-4" />
                Source Material · {spec.sourceTitle}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {spec.sourceItems.map((group) => (
                  <div
                    key={group.heading}
                    className="rounded-lg border border-sky-200/80 bg-white p-3 dark:border-[#283349] dark:bg-[#0F141F]"
                  >
                    <h4 className="text-xs font-bold text-[#1B2A4A] dark:text-amber-300">
                      {group.heading}
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {group.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-500" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-3.5 dark:border-[#283349] dark:bg-[#0F141F]">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Your Mediation Brief
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {spec.instructions.map((ins) => (
                  <li key={ins} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B2A4A] dark:bg-amber-400" />
                    <span>{ins}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {spec.stimulusText && (
              <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 text-xs leading-relaxed text-slate-700 italic dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300">
                <p className="not-italic mb-1 font-bold uppercase tracking-wider text-[10px] text-slate-500">
                  Input Text / Prompt Stimulus
                </p>
                {spec.stimulusText}
              </div>
            )}
            <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5]/70 p-3.5 dark:border-[#283349] dark:bg-[#0F141F]/60">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Required Points to Cover
              </p>
              <ul className="mt-1.5 space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {spec.bulletPrompts.map((bp) => (
                  <li key={bp} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B2A4A] dark:bg-amber-400" />
                    <span>{bp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Editor */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-600 dark:text-slate-300">
            Your Written Response (separate paragraphs with a blank line)
          </label>
          <textarea
            rows={10}
            value={draft}
            onChange={(e) => onChangeDraft(e.target.value)}
            placeholder={`Write ${spec.minWords}–${spec.maxWords} words in clean paragraphs...`}
            className="w-full rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 text-sm leading-relaxed text-slate-900 outline-none focus:border-[#1B2A4A] dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100 dark:focus:border-amber-400"
          />
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <span>Target structures: {spec.expectedStructures.join(' · ')}</span>
            <span>{wordCount} words typed (offline autosaved)</span>
          </div>
        </div>

        {/* Post-submission Local Smart Evaluation + Rubric + Model Answer */}
        {submitted && autoEval && combined && (
          <div className="space-y-4 border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
            <div className="rounded-xl border border-[#1B2A4A]/20 bg-[#1B2A4A]/5 p-4 dark:border-amber-500/30 dark:bg-amber-500/10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#1B2A4A] dark:text-amber-400" />
                  <span className="text-sm font-bold text-[#1B2A4A] dark:text-white">
                    Local Smart Writing Assessment (100% Offline)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#1B2A4A] dark:bg-[#0F141F] dark:text-amber-300">
                    Auto Diagnostic: {autoEval.autoScoreOutOf20}/20
                  </span>
                  <span className="rounded-lg bg-[#1B2A4A] px-2.5 py-1 text-xs font-bold text-white dark:bg-amber-600">
                    Combined: {combined.score}/40 ({combined.percent}%)
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                <div className="rounded-lg bg-white/90 p-2.5 text-xs dark:bg-[#0F141F]">
                  <p className="text-[10px] font-semibold uppercase text-slate-500">Length</p>
                  <p className="mt-0.5 font-bold text-slate-800 dark:text-slate-100">
                    {autoEval.wordCount} words ({autoEval.wordCountStatus})
                  </p>
                </div>
                <div className="rounded-lg bg-white/90 p-2.5 text-xs dark:bg-[#0F141F]">
                  <p className="text-[10px] font-semibold uppercase text-slate-500">Paragraphs</p>
                  <p className="mt-0.5 font-bold text-slate-800 dark:text-slate-100">
                    {autoEval.paragraphCount} · {autoEval.hasExpectedFormatting ? 'Format OK' : 'Check layout'}
                  </p>
                </div>
                <div className="rounded-lg bg-white/90 p-2.5 text-xs dark:bg-[#0F141F]">
                  <p className="text-[10px] font-semibold uppercase text-slate-500">Checkpoints</p>
                  <p className="mt-0.5 font-bold text-slate-800 dark:text-slate-100">
                    {autoEval.coveredCheckpointIds.length}/{spec.checkpoints.length} covered
                  </p>
                </div>
                <div className="rounded-lg bg-white/90 p-2.5 text-xs dark:bg-[#0F141F]">
                  <p className="text-[10px] font-semibold uppercase text-slate-500">Lexical Variety</p>
                  <p className="mt-0.5 font-bold text-slate-800 dark:text-slate-100">
                    {Math.round(autoEval.lexicalDiversityRatio * 100)}% unique words
                  </p>
                </div>
              </div>

              {/* Checkpoint Pills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {spec.checkpoints.map((cp) => {
                  const hit = autoEval.coveredCheckpointIds.includes(cp.id);
                  return (
                    <span
                      key={cp.id}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        hit
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {hit ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                      {cp.label}
                    </span>
                  );
                })}
              </div>

              {/* Diagnostic Feedback */}
              <ul className="mt-3 space-y-1 text-xs text-slate-700 dark:text-slate-200">
                {autoEval.feedbackBullets.map((fb) => (
                  <li key={fb} className="flex items-start gap-2">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B2A4A] dark:text-amber-400" />
                    <span>{fb}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive CEFR/EOI 4-Band Rubric */}
            <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-4 dark:border-[#283349] dark:bg-[#0F141F]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1B2A4A] dark:text-amber-300">
                    <Award className="h-4 w-4" />
                    Official-Style 4-Band Rubric (Self-Audit · 50% of Writing Score)
                  </h4>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    Pre-populated from the automated scan. Adjust bands (0–5) after comparing with the annotated model answer below.
                  </p>
                </div>
                <span className="text-xs font-bold text-[#1B2A4A] dark:text-amber-300">
                  {activeRubric.taskFulfillment +
                    activeRubric.registerAndTone +
                    activeRubric.cohesionAndOrganization +
                    activeRubric.rangeAndAccuracy}
                  /20
                </span>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {RUBRIC_CRITERIA.map((crit) => {
                  const val = activeRubric[crit.key];
                  return (
                    <div
                      key={crit.key}
                      className="rounded-lg border border-[#E6E1D6] bg-white p-3 dark:border-[#283349] dark:bg-[#161D2C]"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-100">
                        <span>{crit.label}</span>
                        <span className="font-mono font-bold text-[#1B2A4A] dark:text-amber-400">
                          {val}/5
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{crit.desc}</p>
                      <div className="mt-2 flex gap-1">
                        {[0, 1, 2, 3, 4, 5].map((scoreOpt) => (
                          <button
                            key={scoreOpt}
                            type="button"
                            onClick={() =>
                              onChangeRubric({
                                ...activeRubric,
                                [crit.key]: scoreOpt,
                              })
                            }
                            className={`flex-1 rounded py-1 text-xs font-bold transition ${
                              val === scoreOpt
                                ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                                : 'bg-[#FAF8F5] text-slate-600 hover:bg-slate-200/70 dark:bg-[#0F141F] dark:text-slate-300'
                            }`}
                          >
                            {scoreOpt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Collapsible Annotated Model Answer */}
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20">
              <button
                type="button"
                onClick={() => setShowModel((s) => !s)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold text-emerald-900 dark:text-emerald-300"
              >
                <span>View High-Scoring Annotated Model Answer ({countEssayWords(spec.modelAnswer)} words)</span>
                {showModel ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {showModel && (
                <div className="border-t border-emerald-200/70 px-4 py-3.5 space-y-3 dark:border-emerald-900/40">
                  <div className="whitespace-pre-line rounded-lg border border-emerald-200/70 bg-white p-3.5 text-sm leading-relaxed text-slate-800 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100">
                    {spec.modelAnswer}
                  </div>
                  {spec.modelNotes.length > 0 && (
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 dark:text-emerald-300">
                        Examiner Commentary
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-200">
                        {spec.modelNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
