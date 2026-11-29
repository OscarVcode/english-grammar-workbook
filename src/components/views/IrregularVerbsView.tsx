import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LEVEL_METADATA } from '../../data/curriculum';
import { IRREGULAR_VERBS } from '../../data/irregularVerbs';
import { normalizeAnswer } from '../../engine/answerEvaluator';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel, IrregularVerbEntry, IrregularVerbPattern } from '../../types/workbook';

const LEVELS: ('ALL' | CEFRLevel)[] = ['ALL', 'B1', 'B2', 'C1', 'C2'];
const PATTERNS: { id: 'ALL' | IrregularVerbPattern; label: string; desc: string }[] = [
  { id: 'ALL', label: 'All Patterns', desc: 'Every morphological group' },
  { id: 'AAA', label: 'AAA (Invariable)', desc: 'e.g. cut – cut – cut' },
  { id: 'ABB', label: 'ABB (V2 = V3)', desc: 'e.g. seek – sought – sought' },
  { id: 'ABA', label: 'ABA (Vowel Return)', desc: 'e.g. come – came – come' },
  { id: 'ABC', label: 'ABC (Three Forms)', desc: 'e.g. strive – strove – striven' },
];

export function IrregularVerbsView() {
  const { lexical, toggleVerbMastered, markVerbMastered } = useWorkbook();

  const [mode, setMode] = useState<'table' | 'drill'>('table');
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | CEFRLevel>('ALL');
  const [selectedPattern, setSelectedPattern] = useState<'ALL' | IrregularVerbPattern>('ALL');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'todo' | 'mastered'>('all');
  const [query, setQuery] = useState('');

  // Reference Table self-test toggles
  const [hideV2, setHideV2] = useState(false);
  const [hideV3, setHideV3] = useState(false);
  const [revealedCells, setRevealedCells] = useState<Record<string, boolean>>({});

  // Drill state
  const [drillSeed, setDrillSeed] = useState(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, { v2: string; v3: string }>>({});
  const [drillChecked, setDrillChecked] = useState(false);

  const masteredSet = useMemo(() => new Set(lexical.masteredVerbIds), [lexical.masteredVerbIds]);

  const filteredVerbs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return IRREGULAR_VERBS.filter((v) => {
      if (selectedLevel !== 'ALL' && v.level !== selectedLevel) return false;
      if (selectedPattern !== 'ALL' && v.pattern !== selectedPattern) return false;
      const isMastered = masteredSet.has(v.id);
      if (masteryFilter === 'todo' && isMastered) return false;
      if (masteryFilter === 'mastered' && !isMastered) return false;
      if (q) {
        const hay = `${v.base} ${v.pastSimple} ${v.pastParticiple} ${v.meaningNote} ${v.pitfall ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedLevel, selectedPattern, masteryFilter, query, masteredSet]);

  const drillVerbs = useMemo(() => {
    const pool = filteredVerbs.length > 0 ? filteredVerbs : IRREGULAR_VERBS;
    const unmasteredFirst = [
      ...pool.filter((v) => !masteredSet.has(v.id)),
      ...pool.filter((v) => masteredSet.has(v.id)),
    ];
    if (unmasteredFirst.length <= 10) return unmasteredFirst;
    const start = (drillSeed * 7) % unmasteredFirst.length;
    const rotated = [...unmasteredFirst.slice(start), ...unmasteredFirst.slice(0, start)];
    return rotated.slice(0, 10);
  }, [filteredVerbs, masteredSet, drillSeed]);

  const isFormMatch = (input: string, canonical: string, accepted?: string[]): boolean => {
    const norm = normalizeAnswer(input);
    if (!norm) return false;
    const list = accepted && accepted.length > 0 ? accepted : [canonical];
    return list.some((opt) => normalizeAnswer(opt) === norm);
  };

  const toggleCellReveal = (verbId: string, col: 'v2' | 'v3') => {
    const key = `${verbId}::${col}`;
    setRevealedCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCheckDrill = () => {
    setDrillChecked(true);
    for (const v of drillVerbs) {
      const entry = drillAnswers[v.id] ?? { v2: '', v3: '' };
      const v2Ok = isFormMatch(entry.v2, v.pastSimple, v.acceptedPastSimple);
      const v3Ok = isFormMatch(entry.v3, v.pastParticiple, v.acceptedPastParticiple);
      if (v2Ok && v3Ok) {
        markVerbMastered(v.id, true);
      }
    }
  };

  const handleNewDrillSet = () => {
    setDrillSeed((s) => s + 1);
    setDrillAnswers({});
    setDrillChecked(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B2A4A]/10 px-3 py-1 text-xs font-semibold text-[#1B2A4A] dark:bg-amber-500/15 dark:text-amber-300">
              <Languages className="h-3.5 w-3.5" />
              B1–C2 Morphological Reference & Recall Trainer
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#1B2A4A] sm:text-3xl dark:text-white">
              Irregular Verbs
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {IRREGULAR_VERBS.length} essential and high-register irregular verbs grouped by vowel pattern (AAA, ABB, ABA, ABC) with usage pitfalls and UK/US variants.
            </p>
          </div>

          <div className="flex flex-col items-stretch gap-2 sm:items-end">
            <div className="rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-4 py-2.5 text-center sm:text-right dark:border-[#283349] dark:bg-[#0F141F]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Verbs Mastered
              </span>
              <p className="font-serif text-lg font-bold text-[#1B2A4A] dark:text-amber-300">
                {lexical.masteredVerbIds.length} / {IRREGULAR_VERBS.length}
              </p>
            </div>

            <div className="flex rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-1 dark:border-[#283349] dark:bg-[#0F141F]">
              <button
                type="button"
                onClick={() => setMode('table')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  mode === 'table'
                    ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Reference Table
              </button>
              <button
                type="button"
                onClick={() => setMode('drill')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  mode === 'drill'
                    ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Interactive Drill
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mt-5 space-y-3 border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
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
                  {lvl === 'ALL' ? 'All Levels' : lvl}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <select
                aria-label="Filter by mastery"
                value={masteryFilter}
                onChange={(e) => setMasteryFilter(e.target.value as typeof masteryFilter)}
                className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
              >
                <option value="all">All Verbs</option>
                <option value="todo">Not Mastered</option>
                <option value="mastered">Mastered</option>
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search verb, V2, V3, meaning..."
                  className="w-full rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#1B2A4A] sm:w-56 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PATTERNS.map((pat) => (
              <button
                key={pat.id}
                type="button"
                title={pat.desc}
                onClick={() => setSelectedPattern(pat.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  selectedPattern === pat.id
                    ? 'bg-[#1B2A4A]/15 text-[#1B2A4A] font-semibold dark:bg-amber-500/20 dark:text-amber-300'
                    : 'bg-[#FAF8F5] text-slate-500 hover:text-slate-800 dark:bg-[#0F141F] dark:text-slate-400'
                }`}
              >
                {pat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mode 1: Reference Table + Hide Columns Self-Test */}
      {mode === 'table' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Showing {filteredVerbs.length} verbs (click a hidden cell to reveal)
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setHideV2((h) => !h);
                  setRevealedCells({});
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  hideV2
                    ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-[#E6E1D6] bg-white text-slate-700 dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200'
                }`}
              >
                {hideV2 ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {hideV2 ? 'Show V2 (Past)' : 'Hide V2 (Past)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHideV3((h) => !h);
                  setRevealedCells({});
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  hideV3
                    ? 'border-[#1B2A4A] bg-[#1B2A4A] text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-[#E6E1D6] bg-white text-slate-700 dark:border-[#283349] dark:bg-[#161D2C] dark:text-slate-200'
                }`}
              >
                {hideV3 ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                {hideV3 ? 'Show V3 (Participle)' : 'Hide V3 (Participle)'}
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E6E1D6] bg-white shadow-xs dark:border-[#283349] dark:bg-[#161D2C]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E6E1D6] bg-[#FAF8F5] text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:border-[#283349] dark:bg-[#121826] dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-3">Base (V1)</th>
                    <th className="px-4 py-3">Past Simple (V2)</th>
                    <th className="px-4 py-3">Past Participle (V3)</th>
                    <th className="hidden px-4 py-3 md:table-cell">Meaning & Example</th>
                    <th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE3] dark:divide-[#232D42]">
                  {filteredVerbs.map((v: IrregularVerbEntry) => {
                    const isMastered = masteredSet.has(v.id);
                    const v2Hidden = hideV2 && !revealedCells[`${v.id}::v2`];
                    const v3Hidden = hideV3 && !revealedCells[`${v.id}::v3`];
                    return (
                      <tr key={v.id} className="hover:bg-[#FAF8F5]/60 dark:hover:bg-[#1C2538]/40">
                        <td className="px-4 py-3 align-top">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-sm font-bold text-[#1B2A4A] dark:text-white">
                              {v.base}
                            </span>
                            <span
                              className={`rounded border px-1.5 py-0.2 text-[10px] font-bold ${LEVEL_METADATA[v.level].badgeClass}`}
                            >
                              {v.level}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.2 font-mono text-[10px] font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                              {v.pattern}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-500 md:hidden">{v.meaningNote}</p>
                        </td>

                        <td className="px-4 py-3 align-top">
                          <button
                            type="button"
                            onClick={() => hideV2 && toggleCellReveal(v.id, 'v2')}
                            className={`rounded px-2 py-1 font-mono text-xs font-semibold transition ${
                              v2Hidden
                                ? 'bg-slate-200 text-transparent select-none hover:bg-slate-300 dark:bg-slate-700'
                                : 'text-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {v.pastSimple}
                          </button>
                        </td>

                        <td className="px-4 py-3 align-top">
                          <button
                            type="button"
                            onClick={() => hideV3 && toggleCellReveal(v.id, 'v3')}
                            className={`rounded px-2 py-1 font-mono text-xs font-semibold transition ${
                              v3Hidden
                                ? 'bg-slate-200 text-transparent select-none hover:bg-slate-300 dark:bg-slate-700'
                                : 'text-slate-800 dark:text-slate-100'
                            }`}
                          >
                            {v.pastParticiple}
                          </button>
                        </td>

                        <td className="hidden px-4 py-3 align-top md:table-cell">
                          <p className="font-medium text-slate-700 dark:text-slate-200">{v.meaningNote}</p>
                          <p className="mt-0.5 text-[11px] italic text-slate-500 dark:text-slate-400">
                            “{v.example}”
                          </p>
                          {v.pitfall && (
                            <p className="mt-1 inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                              <AlertCircle className="h-3 w-3 shrink-0" />
                              {v.pitfall}
                            </p>
                          )}
                        </td>

                        <td className="px-4 py-3 text-right align-top">
                          <button
                            type="button"
                            onClick={() => toggleVerbMastered(v.id)}
                            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                              isMastered
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'border border-[#E6E1D6] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isMastered ? 'Mastered' : 'Mark'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Interactive 10-Verb Recall Drill */}
      {mode === 'drill' && (
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D6] pb-4 dark:border-[#283349]">
            <div>
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
                <Sparkles className="h-4 w-4 text-amber-500" />
                10-Verb Principal Parts Drill
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Type both Past Simple (V2) and Past Participle (V3). Perfect scores automatically mark verbs as Mastered.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewDrillSet}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New 10-Verb Set
            </button>
          </div>

          <div className="mt-4 divide-y divide-[#F0ECE3] dark:divide-[#232D42]">
            {drillVerbs.map((v, idx) => {
              const entry = drillAnswers[v.id] ?? { v2: '', v3: '' };
              const v2Ok = drillChecked && isFormMatch(entry.v2, v.pastSimple, v.acceptedPastSimple);
              const v3Ok = drillChecked && isFormMatch(entry.v3, v.pastParticiple, v.acceptedPastParticiple);

              return (
                <div key={v.id} className="grid gap-3 py-3.5 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-400">{idx + 1}.</span>
                      <span className="font-serif text-base font-bold text-[#1B2A4A] dark:text-white">
                        {v.base}
                      </span>
                      <span className={`rounded border px-1.5 py-0.2 text-[10px] font-bold ${LEVEL_METADATA[v.level].badgeClass}`}>
                        {v.level}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">{v.meaningNote}</p>
                  </div>

                  <div className="sm:col-span-4">
                    <input
                      type="text"
                      value={entry.v2}
                      disabled={drillChecked}
                      onChange={(e) =>
                        setDrillAnswers((prev) => ({
                          ...prev,
                          [v.id]: { ...entry, v2: e.target.value },
                        }))
                      }
                      placeholder="Past Simple (V2)..."
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs font-medium outline-none ${
                        !drillChecked
                          ? 'border-[#E6E1D6] bg-[#FAF8F5] dark:border-[#283349] dark:bg-[#0F141F]'
                          : v2Ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    />
                    {drillChecked && !v2Ok && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        <X className="h-3 w-3" /> {v.pastSimple}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <input
                      type="text"
                      value={entry.v3}
                      disabled={drillChecked}
                      onChange={(e) =>
                        setDrillAnswers((prev) => ({
                          ...prev,
                          [v.id]: { ...entry, v3: e.target.value },
                        }))
                      }
                      placeholder="Past Participle (V3)..."
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`w-full rounded-lg border px-3 py-1.5 text-xs font-medium outline-none ${
                        !drillChecked
                          ? 'border-[#E6E1D6] bg-[#FAF8F5] dark:border-[#283349] dark:bg-[#0F141F]'
                          : v3Ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                            : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                      }`}
                    />
                    {drillChecked && !v3Ok && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                        <X className="h-3 w-3" /> {v.pastParticiple}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex justify-end border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
            {drillChecked ? (
              <button
                type="button"
                onClick={handleNewDrillSet}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-5 py-2 text-xs font-bold text-white dark:bg-amber-600"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Practice Another 10 Verbs
              </button>
            ) : (
              <button
                type="button"
                onClick={handleCheckDrill}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
              >
                <Check className="h-4 w-4" />
                Check Drill Answers
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
