import { useMemo, useState } from 'react';
import { ArrowRight, Award, CheckCircle2, Clock, FileCheck2, GraduationCap } from 'lucide-react';
import { LEVEL_METADATA } from '../../data/curriculum';
import { BLOCK_EXAMS, LEVEL_EXAMS } from '../../data/exams';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel } from '../../types/workbook';

interface ExamsHubViewProps {
  onOpenExam: (examId: string) => void;
}

const LEVELS: ('ALL' | CEFRLevel)[] = ['ALL', 'B1', 'B2', 'C1', 'C2'];

export function ExamsHubView({ onOpenExam }: ExamsHubViewProps) {
  const { examAttemptsMap } = useWorkbook();
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | CEFRLevel>('ALL');

  const filteredLevelExams = useMemo(
    () => LEVEL_EXAMS.filter((ex) => selectedLevel === 'ALL' || ex.level === selectedLevel),
    [selectedLevel]
  );

  const filteredBlockExams = useMemo(
    () => BLOCK_EXAMS.filter((ex) => selectedLevel === 'ALL' || ex.level === selectedLevel),
    [selectedLevel]
  );

  const passedTotal = useMemo(
    () => Object.values(examAttemptsMap).filter((a) => a.passed).length,
    [examAttemptsMap]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B2A4A]/10 px-3 py-1 text-xs font-semibold text-[#1B2A4A] dark:bg-amber-500/15 dark:text-amber-300">
              <GraduationCap className="h-3.5 w-3.5" />
              Official-Style Written Mock Exams & Block Tests
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#1B2A4A] sm:text-3xl dark:text-white">
              Exams & Mock Tests
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              13 cumulative Block Consolidation Exams plus 4 full CEFR Level Exams (Reading, Use of English, Written Mediation & Writing — 100% offline grading).
            </p>
          </div>
          <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-3 text-right dark:border-[#283349] dark:bg-[#0F141F]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Exams Passed</p>
            <p className="mt-0.5 font-serif text-2xl font-bold text-[#1B2A4A] dark:text-amber-300">
              {passedTotal} / {LEVEL_EXAMS.length + BLOCK_EXAMS.length}
            </p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                selectedLevel === lvl
                  ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                  : 'bg-[#FAF8F5] text-slate-600 hover:bg-slate-200/70 dark:bg-[#0F141F] dark:text-slate-300'
              }`}
            >
              {lvl === 'ALL' ? 'All Levels (B1–C2)' : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Full Level Mock Exams */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
            Full Level Mock Exams (Reading · Use of English · Written Mediation · Writing)
          </h3>
          <span className="text-xs font-medium text-slate-500">{filteredLevelExams.length} exams</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredLevelExams.map((exam) => {
            const attempt = examAttemptsMap[exam.id];
            const meta = LEVEL_METADATA[exam.level];
            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}>
                      {exam.level} Full Exam
                    </span>
                    {attempt?.submitted ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          attempt.passed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        <Award className="h-3.5 w-3.5" />
                        Best: {attempt.bestPercent}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {exam.recommendedMinutes}m
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2.5 font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
                    {exam.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {exam.subtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                    <span className="rounded bg-[#FAF8F5] px-2 py-0.5 dark:bg-[#0F141F]">2 Reading Texts</span>
                    <span className="rounded bg-[#FAF8F5] px-2 py-0.5 dark:bg-[#0F141F]">24 Use of English</span>
                    <span className="rounded bg-[#FAF8F5] px-2 py-0.5 dark:bg-[#0F141F]">1 Mediation</span>
                    <span className="rounded bg-[#FAF8F5] px-2 py-0.5 dark:bg-[#0F141F]">2 Writing Tasks</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0ECE3] flex justify-end dark:border-[#232D42]">
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
                  >
                    {attempt?.submitted ? 'Review / Retake Full Exam' : `Start ${exam.level} Mock Exam`}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Block Consolidation Exams */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
            Block Consolidation Exams (Cumulative Grammar Checkpoints)
          </h3>
          <span className="text-xs font-medium text-slate-500">{filteredBlockExams.length} exams</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredBlockExams.map((exam) => {
            const attempt = examAttemptsMap[exam.id];
            const meta = LEVEL_METADATA[exam.level];
            const totalItems = exam.groups.reduce((acc, g) => acc + g.items.length, 0);
            return (
              <div
                key={exam.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}>
                      {exam.level} · {exam.category}
                    </span>
                    {attempt?.passed ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-4 w-4" />
                        {attempt.bestPercent}%
                      </span>
                    ) : attempt?.submitted ? (
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                        Best: {attempt.bestPercent}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {exam.recommendedMinutes}m
                      </span>
                    )}
                  </div>

                  <h4 className="mt-2.5 font-serif text-base font-bold text-[#1B2A4A] dark:text-white">
                    {exam.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-300">
                    {exam.subtitle}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F0ECE3] flex items-center justify-between dark:border-[#232D42]">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    <FileCheck2 className="h-3.5 w-3.5" />
                    {exam.coveredUnitIds.length} units · {totalItems} items
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenExam(exam.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1B2A4A] hover:underline dark:text-amber-400"
                  >
                    {attempt?.submitted ? 'Review' : 'Start'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
