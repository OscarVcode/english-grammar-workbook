import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookMarked,
  Check,
  CheckCircle2,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { LEVEL_METADATA } from '../../data/curriculum';
import { VOCABULARY_BY_LEVEL, VOCABULARY_TOPICS_BY_LEVEL } from '../../data/vocabulary';
import { evaluateAnswer } from '../../engine/answerEvaluator';
import { useWorkbook } from '../../context/WorkbookContext';
import type { CEFRLevel, EvaluationResult, VocabularyCategory, VocabularyEntry } from '../../types/workbook';

const LEVELS: CEFRLevel[] = ['B1', 'B2', 'C1', 'C2'];

const CATEGORY_LABELS: Record<'ALL' | VocabularyCategory, string> = {
  ALL: 'All Types',
  topic_lexis: 'Topic Lexis',
  phrasal_verb: 'Phrasal Verbs',
  collocation_idiom: 'Collocations & Idioms',
  word_family: 'Word Families',
};

export function VocabularyView() {
  const { lexical, toggleVocabMastered, markVocabMastered, toggleVocabReview } = useWorkbook();

  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel>('B1');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | VocabularyCategory>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'review' | 'mastered'>('all');
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'explorer' | 'quiz'>('explorer');

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(0);
  const [quizDrafts, setQuizDrafts] = useState<Record<string, string>>({});
  const [quizEvals, setQuizEvals] = useState<Record<string, EvaluationResult>>({});

  const masteredSet = useMemo(() => new Set(lexical.masteredVocabIds), [lexical.masteredVocabIds]);
  const reviewSet = useMemo(() => new Set(lexical.reviewVocabIds), [lexical.reviewVocabIds]);

  const handleSelectLevel = (lvl: CEFRLevel) => {
    setSelectedLevel(lvl);
    setSelectedTopic('ALL');
    setQuizDrafts({});
    setQuizEvals({});
  };

  const levelEntries = VOCABULARY_BY_LEVEL[selectedLevel];
  const levelTopics = VOCABULARY_TOPICS_BY_LEVEL[selectedLevel];

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return levelEntries.filter((entry) => {
      if (selectedTopic !== 'ALL' && entry.topic !== selectedTopic) return false;
      if (selectedCategory !== 'ALL' && entry.category !== selectedCategory) return false;

      const isMastered = masteredSet.has(entry.id);
      const isReview = reviewSet.has(entry.id);
      if (statusFilter === 'todo' && (isMastered || isReview)) return false;
      if (statusFilter === 'review' && !isReview) return false;
      if (statusFilter === 'mastered' && !isMastered) return false;

      if (q) {
        const hay = `${entry.headword} ${entry.definition} ${entry.topic} ${(entry.collocations ?? []).join(' ')} ${(entry.wordFamily ?? []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [levelEntries, selectedTopic, selectedCategory, statusFilter, query, masteredSet, reviewSet]);

  const quizItems = useMemo(() => {
    const pool = filteredEntries.length > 0 ? filteredEntries : levelEntries;
    const prioritized = [
      ...pool.filter((e) => reviewSet.has(e.id)),
      ...pool.filter((e) => !masteredSet.has(e.id) && !reviewSet.has(e.id)),
      ...pool.filter((e) => masteredSet.has(e.id)),
    ];
    if (prioritized.length <= 8) return prioritized;
    const start = (quizSeed * 5) % prioritized.length;
    const rotated = [...prioritized.slice(start), ...prioritized.slice(0, start)];
    return rotated.slice(0, 8);
  }, [filteredEntries, levelEntries, masteredSet, reviewSet, quizSeed]);

  const handleCheckQuizItem = (entry: VocabularyEntry) => {
    const res = evaluateAnswer(
      {
        id: entry.id,
        prompt: entry.quizPrompt,
        acceptedAnswers: entry.acceptedQuizAnswers,
        explanation: entry.definition,
      },
      quizDrafts[entry.id] ?? '',
      'gap_fill'
    );
    setQuizEvals((prev) => ({ ...prev, [entry.id]: res }));
    if (res.isCorrect) {
      markVocabMastered(entry.id, true);
    }
  };

  const handleCheckAllQuiz = () => {
    const next: Record<string, EvaluationResult> = {};
    for (const entry of quizItems) {
      const res = evaluateAnswer(
        {
          id: entry.id,
          prompt: entry.quizPrompt,
          acceptedAnswers: entry.acceptedQuizAnswers,
          explanation: entry.definition,
        },
        quizDrafts[entry.id] ?? '',
        'gap_fill'
      );
      next[entry.id] = res;
      if (res.isCorrect) {
        markVocabMastered(entry.id, true);
      }
    }
    setQuizEvals(next);
  };

  const handleNewQuiz = () => {
    setQuizSeed((s) => s + 1);
    setQuizDrafts({});
    setQuizEvals({});
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B2A4A]/10 px-3 py-1 text-xs font-semibold text-[#1B2A4A] dark:bg-amber-500/15 dark:text-amber-300">
              <BookMarked className="h-3.5 w-3.5" />
              CEFR Core Vocabulary · Collocations · Word Families
            </span>
            <h2 className="mt-2 font-serif text-2xl font-bold text-[#1B2A4A] sm:text-3xl dark:text-white">
              Level Vocabulary (B1–C2)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              High-utility vocabulary, phrasal verbs, collocations, and academic lexis curated for each CEFR stage.
            </p>
          </div>

          <div className="flex rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-1 self-start dark:border-[#283349] dark:bg-[#0F141F]">
            <button
              type="button"
              onClick={() => setMode('explorer')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                mode === 'explorer'
                  ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Lexicon Explorer
            </button>
            <button
              type="button"
              onClick={() => setMode('quiz')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                mode === 'quiz'
                  ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Contextual Quiz
            </button>
          </div>
        </div>

        {/* 4 Level Selector Cards */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {LEVELS.map((lvl) => {
            const entries = VOCABULARY_BY_LEVEL[lvl];
            const done = entries.filter((e) => masteredSet.has(e.id)).length;
            const pct = entries.length > 0 ? Math.round((done / entries.length) * 100) : 0;
            const meta = LEVEL_METADATA[lvl];
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => handleSelectLevel(lvl)}
                className={`rounded-xl border p-3 text-left transition ${
                  selectedLevel === lvl
                    ? 'border-[#1B2A4A] bg-[#1B2A4A]/5 ring-1 ring-[#1B2A4A] dark:border-amber-500 dark:bg-amber-500/10 dark:ring-amber-500'
                    : 'border-[#E6E1D6] bg-[#FAF8F5] hover:border-slate-300 dark:border-[#283349] dark:bg-[#0F141F]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1B2A4A] dark:text-white">{lvl} Vocabulary</span>
                  <span className="text-[11px] font-semibold text-slate-500">{pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className={`h-full rounded-full ${meta.barClass}`} style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                  {done}/{entries.length} mastered
                </p>
              </button>
            );
          })}
        </div>

        {/* Topic & Category Filters */}
        <div className="mt-4 space-y-3 border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'topic_lexis', 'phrasal_verb', 'collocation_idiom', 'word_family'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#1B2A4A] text-white dark:bg-amber-600'
                      : 'bg-[#FAF8F5] text-slate-600 hover:bg-slate-200/70 dark:bg-[#0F141F] dark:text-slate-300'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <select
                aria-label="Filter vocabulary status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-slate-700 outline-none dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
              >
                <option value="all">All Statuses</option>
                <option value="todo">Unstudied</option>
                <option value="review">Flagged for Review</option>
                <option value="mastered">Mastered</option>
              </select>

              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${selectedLevel} vocabulary...`}
                  className="w-full rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-xs text-slate-800 outline-none focus:border-[#1B2A4A] sm:w-56 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTopic('ALL')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                selectedTopic === 'ALL'
                  ? 'bg-[#1B2A4A]/15 text-[#1B2A4A] font-semibold dark:bg-amber-500/20 dark:text-amber-300'
                  : 'bg-[#FAF8F5] text-slate-500 dark:bg-[#0F141F] dark:text-slate-400'
              }`}
            >
              All {selectedLevel} Topics ({filteredEntries.length})
            </button>
            {levelTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic === selectedTopic ? 'ALL' : topic)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  selectedTopic === topic
                    ? 'bg-[#1B2A4A]/15 text-[#1B2A4A] font-semibold dark:bg-amber-500/20 dark:text-amber-300'
                    : 'bg-[#FAF8F5] text-slate-500 hover:text-slate-800 dark:bg-[#0F141F] dark:text-slate-400'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Explorer Mode */}
      {mode === 'explorer' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((entry) => {
            const isMastered = masteredSet.has(entry.id);
            const isReview = reviewSet.has(entry.id);
            const meta = LEVEL_METADATA[entry.level];

            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs dark:border-[#283349] dark:bg-[#161D2C]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}>
                          {entry.level}
                        </span>
                        <span className="rounded bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-[#0F141F] dark:text-slate-300">
                          {entry.partOfSpeech}
                        </span>
                        {entry.registerNote && (
                          <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                            {entry.registerNote}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
                        {entry.headword}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {entry.definition}
                  </p>

                  <p className="mt-2.5 rounded-lg bg-[#FAF8F5] p-2.5 text-xs italic text-slate-700 dark:bg-[#0F141F] dark:text-slate-300">
                    “{entry.example}”
                  </p>

                  {entry.collocations && entry.collocations.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Collocations
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {entry.collocations.map((col) => (
                          <span
                            key={col}
                            className="rounded-md border border-[#E6E1D6] bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-[#283349] dark:bg-[#131A28] dark:text-slate-300"
                          >
                            {col}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {entry.wordFamily && entry.wordFamily.length > 0 && (
                    <div className="mt-2.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Word Family
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                        {entry.wordFamily.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0ECE3] pt-3 dark:border-[#232D42]">
                  <span className="truncate text-[10px] font-medium text-slate-400">{entry.topic}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => toggleVocabReview(entry.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                        isReview
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'border border-[#E6E1D6] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300'
                      }`}
                    >
                      <Bookmark className="h-3 w-3" />
                      {isReview ? 'Reviewing' : 'Review'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleVocabMastered(entry.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                        isMastered
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'border border-[#E6E1D6] bg-white text-slate-600 hover:bg-slate-50 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isMastered ? 'Mastered' : 'Know it'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Contextual Vocabulary Quiz Mode */}
      {mode === 'quiz' && (
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-5 shadow-xs sm:p-6 dark:border-[#283349] dark:bg-[#161D2C]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D6] pb-4 dark:border-[#283349]">
            <div>
              <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-[#1B2A4A] dark:text-white">
                <Sparkles className="h-4 w-4 text-amber-500" />
                {selectedLevel} Contextual Vocabulary Quiz
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Complete each sentence using the definition clue. Answering correctly marks the word Mastered.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNewQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#283349] dark:bg-[#0F141F] dark:text-slate-200"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              New 8-Item Set
            </button>
          </div>

          <div className="mt-4 divide-y divide-[#F0ECE3] dark:divide-[#232D42]">
            {quizItems.map((entry, idx) => {
              const ev = quizEvals[entry.id];
              const parts = entry.quizPrompt.split('{{blank}}');
              return (
                <div key={entry.id} className="py-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-bold text-[#1B2A4A] dark:text-amber-300">#{idx + 1}</span>
                    <span className="rounded bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-semibold dark:bg-[#0F141F]">
                      {entry.partOfSpeech}
                    </span>
                    <span>Clue: {entry.definition}</span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-2 text-sm text-slate-800 dark:text-slate-100">
                    <span>{parts[0]}</span>
                    <input
                      type="text"
                      value={quizDrafts[entry.id] ?? ''}
                      onChange={(e) =>
                        setQuizDrafts((prev) => ({ ...prev, [entry.id]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleCheckQuizItem(entry);
                      }}
                      placeholder="type word..."
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`min-w-[150px] rounded-md border-b-2 px-2.5 py-1 text-sm font-medium outline-none ${
                        ev?.status === 'correct'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : ev?.status === 'incorrect'
                            ? 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                            : 'border-slate-300 bg-[#FAF8F5] dark:border-slate-600 dark:bg-[#0F141F]'
                      }`}
                    />
                    <span>{parts.slice(1).join(' ')}</span>
                    <button
                      type="button"
                      onClick={() => handleCheckQuizItem(entry)}
                      className="rounded-lg border border-[#E6E1D6] bg-white px-2.5 py-1 text-xs font-semibold text-[#1B2A4A] hover:bg-slate-50 dark:border-[#283349] dark:bg-[#1A2234] dark:text-amber-300"
                    >
                      Check
                    </button>
                  </div>

                  {ev && ev.status !== 'empty' && (
                    <div className="text-xs">
                      {ev.isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                          <Check className="h-3.5 w-3.5" /> Correct! ({entry.headword})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400">
                          <X className="h-3.5 w-3.5" /> Expected: <span className="font-mono">{ev.canonicalDisplay}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex justify-end border-t border-[#E6E1D6] pt-4 dark:border-[#283349]">
            <button
              type="button"
              onClick={handleCheckAllQuiz}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1B2A4A] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#273B66] dark:bg-amber-600 dark:hover:bg-amber-500"
            >
              <Check className="h-4 w-4" />
              Check All Quiz Answers
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
