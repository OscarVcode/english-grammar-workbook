import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Clock,
  FileCheck2,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';
import { getUnitMaxScore, getUnitTotalItems, LEVEL_METADATA } from '../../data/curriculum';
import { getBlockExamForSection, getLevelExam } from '../../data/exams';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel, ExerciseType, WorkbookUnit } from '../../types/workbook';

interface SyllabusViewProps {
  onOpenUnit: (unitId: string) => void;
  onOpenExam: (examId: string) => void;
}

const LEVELS: ('ALL' | CEFRLevel)[] = ['ALL', 'B1', 'B2', 'C1', 'C2'];

const TYPE_LABELS: Record<ExerciseType, string> = {
  gap_fill: 'Gap-Fill',
  key_word_transformation: 'Key Word Transf.',
  word_formation: 'Word Formation',
  error_correction: 'Error Check',
  multiple_choice: 'Multiple Choice',
};

export function SyllabusView({ onOpenUnit, onOpenExam }: SyllabusViewProps) {
  const {
    units,
    progressMap,
    getLevelStats,
    settings,
    toggleSectionCollapsed,
    setAllSectionsCollapsed,
    examAttemptsMap,
  } = useWorkbook();

  const [selectedLevel, setSelectedLevel] = useState<'ALL' | CEFRLevel>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'in_progress' | 'done'>('all');
  const [query, setQuery] = useState('');

  const availableCategories = useMemo(() => {
    const cats: string[] = [];
    for (const u of units) {
      if (selectedLevel !== 'ALL' && u.level !== selectedLevel) continue;
      if (!cats.includes(u.category)) cats.push(u.category);
    }
    return cats;
  }, [units, selectedLevel]);

  const handleSelectLevel = (lvl: 'ALL' | CEFRLevel) => {
    setSelectedLevel(lvl);
    setSelectedCategory('ALL');
  };

  const filteredUnits = useMemo(() => {
    const q = query.trim().toLowerCase();
    return units.filter((u) => {
      if (selectedLevel !== 'ALL' && u.level !== selectedLevel) return false;
      if (selectedCategory !== 'ALL' && u.category !== selectedCategory) return false;
      if (q) {
        const hay = `${u.title} ${u.subtitle} ${u.category} ${u.level}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      const prog = progressMap[u.id];
      const total = getUnitTotalItems(u);
      const checked = Object.values(prog?.evaluations ?? {}).filter((e) => e.status !== 'empty').length;

      if (statusFilter === 'todo' && checked > 0) return false;
      if (statusFilter === 'in_progress' && (checked === 0 || checked === total)) return false;
      if (statusFilter === 'done' && checked < total) return false;

      return true;
    });
  }, [units, selectedLevel, selectedCategory, statusFilter, query, progressMap]);

  const groupedSections = useMemo(() => {
    const groups: { key: string; level: CEFRLevel; category: string; units: WorkbookUnit[] }[] = [];
    const byKey = new Map<string, (typeof groups)[number]>();
    for (const u of filteredUnits) {
      const key = `${u.level}::${u.category}`;
      let group = byKey.get(key);
      if (!group) {
        group = { key, level: u.level, category: u.category, units: [] };
        byKey.set(key, group);
        groups.push(group);
      }
      group.units.push(u);
    }
    return groups;
  }, [filteredUnits]);

  const collapsedSet = useMemo(
    () => new Set(settings.collapsedSections ?? []),
    [settings.collapsedSections]
  );

  const hasActiveSearch = query.trim().length > 0;
  const sectionKeys = useMemo(() => groupedSections.map((g) => g.key), [groupedSections]);

  // Identify the final block index of each CEFR level to place its Full Level Mock Exam banner cleanly
  const lastGroupKeyByLevel = useMemo(() => {
    const map = new Map<CEFRLevel, string>();
    for (const g of groupedSections) {
      map.set(g.level, g.key);
    }
    return map;
  }, [groupedSections]);

  const showFullLevelExams = selectedCategory === 'ALL' && statusFilter === 'all' && !hasActiveSearch;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="mb-6 rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B2A4A]/10 px-3 py-1 text-xs font-semibold text-[#1B2A4A] dark:bg-amber-500/15 dark:text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Structured Grammar Reference + Block & Level Exams
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold tracking-tight text-[#1B2A4A] sm:text-3xl dark:text-white">
              English Grammar Workbook
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Single-focus atomic lessons, end-of-block consolidation tests, and full CEFR mock exams from B1 to C2.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {(['B1', 'B2', 'C1', 'C2'] as CEFRLevel[]).map((lvl) => {
              const stats = getLevelStats(lvl);
              const meta = LEVEL_METADATA[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => handleSelectLevel(lvl === selectedLevel ? 'ALL' : lvl)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    selectedLevel === lvl
                      ? 'border-[#1B2A4A] bg-[#1B2A4A]/5 ring-1 ring-[#1B2A4A] dark:border-amber-500 dark:bg-amber-500/10 dark:ring-amber-500'
                      : 'border-[#E6E1D6] bg-[#FAF8F5] hover:border-slate-300 dark:border-[#283349] dark:bg-[#0F141F]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1B2A4A] dark:text-white">{lvl}</span>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {stats.percent}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className={`h-full rounded-full ${meta.barClass}`} style={{ width: `${stats.percent}%` }} />
                  </div>
                  <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                    {stats.unitsCompleted}/{stats.totalUnits} units
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search & Filters */}
        <div className="mt-5 flex flex-col gap-3 border-t border-[#E6E1D6] pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#283349]">
          <div className="flex flex-wrap gap-1.5">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectLevel(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  selectedLevel === lvl
                    ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                    : 'bg-[#FAF8F5] text-slate-600 hover:bg-slate-200/70 dark:bg-[#0F141F] dark:text-slate-300 dark:hover:bg-[#1E273B]'
                }`}
              >
                {lvl === 'ALL' ? 'All Levels' : lvl}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <select
              aria-label="Filter by completion status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
              className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-[#1B2A4A] dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
            >
              <option value="all">All Statuses</option>
              <option value="todo">Not Started</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Completed</option>
            </select>

            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search inversion, wish, passive..."
                className="w-full rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#1B2A4A] sm:w-60 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Thematic Category Pills */}
        {availableCategories.length > 1 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                selectedCategory === 'ALL'
                  ? 'bg-[#1B2A4A]/15 text-[#1B2A4A] font-semibold dark:bg-amber-500/20 dark:text-amber-300'
                  : 'bg-[#FAF8F5] text-slate-500 hover:text-slate-800 dark:bg-[#0F141F] dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              All Topics ({filteredUnits.length})
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat === selectedCategory ? 'ALL' : cat)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-[#1B2A4A]/15 text-[#1B2A4A] font-semibold dark:bg-amber-500/20 dark:text-amber-300'
                    : 'bg-[#FAF8F5] text-slate-500 hover:text-slate-800 dark:bg-[#0F141F] dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Expand / Collapse Controls */}
      {groupedSections.length > 0 && !hasActiveSearch && (
        <div className="mb-4 flex items-center justify-between px-1">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {groupedSections.length} thematic {groupedSections.length === 1 ? 'section' : 'sections'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAllSectionsCollapsed(sectionKeys, false)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D6] bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200"
            >
              <ChevronsUpDown className="h-3.5 w-3.5" />
              Expand all
            </button>
            <button
              type="button"
              onClick={() => setAllSectionsCollapsed(sectionKeys, true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D6] bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200"
            >
              <ChevronsDownUp className="h-3.5 w-3.5" />
              Collapse all
            </button>
          </div>
        </div>
      )}

      {/* Collapsible Grouped Sections */}
      {groupedSections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E6E1D6] bg-white p-10 text-center dark:border-[#283349] dark:bg-[#161D2C]">
          <p className="font-medium text-slate-700 dark:text-slate-300">No units match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedLevel('ALL');
              setSelectedCategory('ALL');
              setStatusFilter('all');
              setQuery('');
            }}
            className="mt-3 text-xs font-semibold text-[#1B2A4A] underline dark:text-amber-400"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {groupedSections.map((group) => {
            const isCollapsed = !hasActiveSearch && collapsedSet.has(group.key);
            const doneInBlock = group.units.filter((u) => {
              const prog = progressMap[u.id];
              const total = getUnitTotalItems(u);
              const checked = Object.values(prog?.evaluations ?? {}).filter((e) => e.status !== 'empty').length;
              return total > 0 && checked === total;
            }).length;
            const blockPct =
              group.units.length > 0 ? Math.round((doneInBlock / group.units.length) * 100) : 0;

            const blockExam = getBlockExamForSection(group.level, group.category);
            const blockAttempt = blockExam ? examAttemptsMap[blockExam.id] : undefined;
            const showLevelExamAfter =
              showFullLevelExams && lastGroupKeyByLevel.get(group.level) === group.key;
            const levelExam = showLevelExamAfter ? getLevelExam(group.level) : null;
            const levelAttempt = levelExam ? examAttemptsMap[levelExam.id] : undefined;

            return (
              <div key={group.key} className="space-y-4">
                <section className="rounded-2xl border border-[#E6E1D6] bg-white/70 shadow-2xs dark:border-[#283349] dark:bg-[#131A28]/70">
                  {/* Clickable Accordion Header */}
                  <button
                    type="button"
                    aria-expanded={!isCollapsed}
                    onClick={() => toggleSectionCollapsed(group.key)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white rounded-2xl sm:px-5 dark:hover:bg-[#161D2C]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {isCollapsed ? (
                        <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#1B2A4A] dark:text-amber-400" />
                      )}
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-bold ${LEVEL_METADATA[group.level].badgeClass}`}
                      >
                        {group.level}
                      </span>
                      <h3 className="truncate font-serif text-base font-bold text-[#1B2A4A] sm:text-lg dark:text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      {blockAttempt?.passed && (
                        <span className="hidden items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 sm:inline-flex dark:bg-emerald-950/60 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Exam {blockAttempt.bestPercent}%
                        </span>
                      )}
                      <div className="hidden items-center gap-2 sm:flex">
                        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                          <div
                            className={`h-full rounded-full ${LEVEL_METADATA[group.level].barClass}`}
                            style={{ width: `${blockPct}%` }}
                          />
                        </div>
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {doneInBlock}/{group.units.length} units
                      </span>
                    </div>
                  </button>

                  {/* Collapsible Body */}
                  {!isCollapsed && (
                    <div className="border-t border-[#E6E1D6] p-4 sm:p-5 space-y-5 dark:border-[#283349]">
                      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {group.units.map((unit) => (
                          <UnitCard
                            key={unit.id}
                            unit={unit}
                            progress={progressMap[unit.id]}
                            onOpen={() => onOpenUnit(unit.id)}
                          />
                        ))}
                      </div>

                      {/* End-of-Block Exam Card */}
                      {blockExam && (
                        <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#1B2A4A]/20 bg-[#FAF8F5] p-4 sm:flex-row sm:items-center dark:border-amber-500/30 dark:bg-[#0F141F]">
                          <div className="flex items-start gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B2A4A] text-white dark:bg-amber-600">
                              <FileCheck2 className="h-5 w-5" />
                            </div>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1B2A4A] dark:text-amber-300">
                                  End-of-Block Assessment · {blockExam.coveredUnitIds.length} Units
                                </span>
                                {blockAttempt?.submitted && (
                                  <span
                                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                      blockAttempt.passed
                                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                    }`}
                                  >
                                    Best: {blockAttempt.bestPercent}% {blockAttempt.passed ? '(Passed)' : ''}
                                  </span>
                                )}
                              </div>
                              <h4 className="mt-0.5 font-serif text-sm font-bold text-[#1B2A4A] sm:text-base dark:text-white">
                                {blockExam.title}
                              </h4>
                              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                                {blockExam.groups.reduce((acc, g) => acc + g.items.length, 0)} exam questions ·{' '}
                                {blockExam.recommendedMinutes} min recommended · Unit-by-unit diagnostic
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onOpenExam(blockExam.id)}
                            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1B2A4A] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
                          >
                            {blockAttempt?.submitted ? 'Review / Retake Exam' : 'Take Block Exam'}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </section>

                {/* Full Level Mock Exam Banner at the end of each CEFR level */}
                {levelExam && (
                  <div className="rounded-2xl border-2 border-[#1B2A4A]/25 bg-gradient-to-r from-[#1B2A4A] to-[#273D6B] p-5 text-white shadow-sm sm:p-6 dark:border-amber-500/40 dark:from-[#1B2436] dark:to-[#243049]">
                    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-amber-300">
                          <GraduationCap className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                              Full {levelExam.level} Written Mock Exam (No Listening)
                            </span>
                            {levelAttempt?.submitted && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">
                                <Award className="h-3.5 w-3.5" />
                                Best: {levelAttempt.bestPercent}%
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-serif text-lg font-bold sm:text-xl">
                            {levelExam.title}
                          </h3>
                          <p className="mt-1 text-xs text-slate-200">
                            4 Official-Style Written Papers: Reading Comprehension · Use of English · Written Mediation · Writing Production (Coproduction + Essay/Article) with 100% offline smart grading.
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenExam(levelExam.id)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-400"
                      >
                        {levelAttempt?.submitted ? `Open ${levelExam.level} Mock Exam` : `Start Full ${levelExam.level} Exam`}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function UnitCard({
  unit,
  progress,
  onOpen,
}: {
  unit: WorkbookUnit;
  progress: ReturnType<typeof useWorkbook>['progressMap'][string] | undefined;
  onOpen: () => void;
}) {
  const totalItems = getUnitTotalItems(unit);
  const maxScore = getUnitMaxScore(unit);
  const evals = Object.values(progress?.evaluations ?? {}).filter((e) => e.status !== 'empty');
  const checkedCount = evals.length;
  const currentScore = evals.reduce((sum, e) => sum + e.score, 0);
  const pct = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0;
  const isComplete = totalItems > 0 && checkedCount === totalItems;

  const uniqueTypes = Array.from(new Set(unit.exerciseGroups.map((g) => g.type)));
  const levelStyle = LEVEL_METADATA[unit.level];

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#1B2A4A]/40 hover:shadow-md dark:border-[#283349] dark:bg-[#161D2C] dark:hover:border-amber-500/40"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${levelStyle.badgeClass}`}>
              {unit.level}
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Unit {unit.unitNumber}
            </span>
            {unit.packId && (
              <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-semibold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                Custom Pack
              </span>
            )}
          </div>
          {isComplete ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              {currentScore}/{maxScore}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" />
              {unit.estimatedMinutes}m
            </span>
          )}
        </div>

        <h3 className="mt-2.5 font-serif text-lg font-bold leading-snug text-[#1B2A4A] group-hover:underline dark:text-white">
          {unit.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {unit.subtitle}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#F0ECE3] dark:border-[#232D42]">
        <div className="mb-3 flex flex-wrap gap-1">
          {uniqueTypes.map((t) => (
            <span
              key={t}
              className="rounded bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-[#0F141F] dark:text-slate-300"
            >
              {TYPE_LABELS[t]}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all ${levelStyle.barClass}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {checkedCount}/{totalItems}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1B2A4A] dark:text-amber-400">
            Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </button>
  );
}
