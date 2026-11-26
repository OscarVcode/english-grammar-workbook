import { useState } from 'react';
import { ArrowLeft, BookOpen, Eye, EyeOff, Moon, PenLine, Sun, X } from 'lucide-react';
import { getUnitMaxScore, getUnitTotalItems, LEVEL_METADATA } from '../../data/curriculum';
import { useWorkbook } from '../../context/WorkbookContext';
import type { WorkbookUnit } from '../../types/workbook';
import { ExerciseSheet } from './ExerciseSheet';
import { StudySheet } from './StudySheet';

interface UnitWorkspaceProps {
  unit: WorkbookUnit;
  onBack: () => void;
}

export function UnitWorkspace({ unit, onBack }: UnitWorkspaceProps) {
  const { progressMap, settings, toggleExamMode, toggleTheme } = useWorkbook();
  const [mobileTab, setMobileTab] = useState<'study' | 'exercises'>('study');
  const [peekOpen, setPeekOpen] = useState(false);
  const [highlightedSection, setHighlightedSection] = useState<string | null>(null);

  const prog = progressMap[unit.id];
  const totalItems = getUnitTotalItems(unit);
  const maxScore = getUnitMaxScore(unit);
  const evals = Object.values(prog?.evaluations ?? {}).filter((e) => e.status !== 'empty');
  const checkedCount = evals.length;
  const currentScore = evals.reduce((sum, e) => sum + e.score, 0);

  const handleJumpToSection = (sectionId: string) => {
    setHighlightedSection(sectionId);
    // On mobile if user is in exercises, open the Peek Rules drawer directly at that section
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setPeekOpen(true);
    }
    setTimeout(() => setHighlightedSection(null), 3500);
  };

  return (
    <div className="min-h-screen">
      {/* Sticky Unit Header */}
      <header className="sticky top-0 z-30 border-b border-[#E6E1D6] bg-white/95 backdrop-blur dark:border-[#283349] dark:bg-[#131A28]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-[#283349] dark:bg-[#1C2538] dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Syllabus</span>
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${LEVEL_METADATA[unit.level].badgeClass}`}
                >
                  {unit.level}
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Unit {unit.unitNumber}
                </span>
                <span className="hidden text-xs text-slate-400 sm:inline">· {unit.category}</span>
              </div>
              <h1 className="truncate font-serif text-sm font-bold text-[#1B2A4A] sm:text-base dark:text-white">
                {unit.title}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-slate-700 border border-[#E6E1D6] dark:bg-[#0F141F] dark:border-[#283349] dark:text-slate-200">
              {currentScore}/{maxScore} pts
            </span>

            {/* Desktop Exam Mode Toggle */}
            <button
              type="button"
              onClick={toggleExamMode}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                settings.examMode
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-[#E6E1D6] bg-white text-slate-700 hover:bg-slate-50 dark:border-[#283349] dark:bg-[#1C2538] dark:text-slate-200'
              }`}
            >
              {settings.examMode ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              {settings.examMode ? 'Show Study Sheet' : 'Exam Mode'}
            </button>

            <button
              type="button"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] p-1.5 text-slate-700 lg:hidden dark:border-[#283349] dark:bg-[#1C2538] dark:text-slate-200"
            >
              {settings.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Sticky Switcher */}
        <div className="border-t border-[#F0ECE3] px-4 py-2 lg:hidden dark:border-[#232D42]">
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF8F5] p-1 border border-[#E6E1D6] dark:bg-[#0F141F] dark:border-[#283349]">
            <button
              type="button"
              onClick={() => setMobileTab('study')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                mobileTab === 'study'
                  ? 'bg-[#1B2A4A] text-white shadow-xs dark:bg-amber-600'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Study Sheet
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('exercises')}
              className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition ${
                mobileTab === 'exercises'
                  ? 'bg-[#1B2A4A] text-white shadow-xs dark:bg-amber-600'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <PenLine className="h-3.5 w-3.5" />
              Exercises ({checkedCount}/{totalItems})
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Two-Page Spread */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
          {!settings.examMode && (
            <div className="lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-1">
              <StudySheet unit={unit} highlightedSectionId={highlightedSection} />
            </div>
          )}
          <div className={settings.examMode ? 'lg:col-span-10 lg:col-start-2' : 'lg:col-span-7'}>
            <ExerciseSheet unit={unit} onJumpToSection={handleJumpToSection} />
          </div>
        </div>

        {/* Mobile Tabbed View */}
        <div className="lg:hidden">
          {mobileTab === 'study' ? (
            <div className="space-y-4">
              <StudySheet unit={unit} highlightedSectionId={highlightedSection} />
              <button
                type="button"
                onClick={() => setMobileTab('exercises')}
                className="w-full rounded-xl bg-[#1B2A4A] py-3 text-sm font-semibold text-white shadow-sm dark:bg-amber-600"
              >
                Start Exercises ({totalItems} items) →
              </button>
            </div>
          ) : (
            <ExerciseSheet unit={unit} onJumpToSection={handleJumpToSection} />
          )}
        </div>
      </div>

      {/* Mobile Floating Peek Rules Button */}
      {mobileTab === 'exercises' && (
        <button
          type="button"
          onClick={() => setPeekOpen(true)}
          className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#1B2A4A] px-4 py-2.5 text-xs font-bold text-white shadow-lg ring-2 ring-white/80 lg:hidden dark:bg-amber-600 dark:ring-[#0F141F]"
        >
          <BookOpen className="h-4 w-4" />
          Peek Rules
        </button>
      )}

      {/* Mobile Peek Rules Bottom Sheet Drawer */}
      {peekOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-xs lg:hidden">
          <div className="max-h-[82vh] overflow-y-auto rounded-t-3xl bg-[#FAF8F5] p-4 pb-8 shadow-2xl dark:bg-[#0F141F]">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B2A4A] dark:text-amber-400">
                Quick Grammar Reference
              </span>
              <button
                type="button"
                onClick={() => setPeekOpen(false)}
                className="rounded-full bg-white p-1.5 text-slate-600 shadow-xs dark:bg-[#161D2C] dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <StudySheet unit={unit} highlightedSectionId={highlightedSection} />
          </div>
        </div>
      )}
    </div>
  );
}
