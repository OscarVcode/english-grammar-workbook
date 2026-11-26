import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Cloud,
  Download,
  LogOut,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
  WifiOff,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { type ActiveTab, useWorkbook } from '../../context/WorkbookContext';

interface AppShellProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onExitUnit: () => void;
  isInsideUnit: boolean;
  isOnline: boolean;
  children: React.ReactNode;
}

export function AppShell({
  activeTab,
  onSelectTab,
  onExitUnit,
  isInsideUnit,
  isOnline,
  children,
}: AppShellProps) {
  const { activeMistakes, settings, toggleTheme, units, progressMap, syncStatus } = useWorkbook();
  const { user, signOut } = useAuth();

  const overallStats = React.useMemo(() => {
    let checked = 0;
    let total = 0;
    for (const u of units) {
      const prog = progressMap[u.id];
      for (const g of u.exerciseGroups) {
        for (const item of g.items) {
          total++;
          const ev = prog?.evaluations[item.id];
          if (ev && ev.status !== 'empty') checked++;
        }
      }
    }
    return { checked, total, pct: total > 0 ? Math.round((checked / total) * 100) : 0 };
  }, [units, progressMap]);

  const navItems: {
    id: ActiveTab;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'syllabus', label: 'Workbook Syllabus', shortLabel: 'Syllabus', icon: BookOpen },
    { id: 'quick', label: 'Quick Worksheet', shortLabel: 'Practice', icon: ClipboardList },
    {
      id: 'mistakes',
      label: 'Mistake Notebook',
      shortLabel: 'Mistakes',
      icon: RotateCcw,
      badge: activeMistakes.length > 0 ? activeMistakes.length : undefined,
    },
    { id: 'packs', label: 'Packs & Local Install', shortLabel: 'Install', icon: Download },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    onExitUnit();
    onSelectTab(tab);
  };

  const renderStatusPill = () => {
    if (!isOnline || syncStatus === 'offline') {
      return (
        <span className="flex items-center gap-1.5 font-medium text-amber-700 dark:text-amber-300">
          <WifiOff className="h-3.5 w-3.5" />
          Offline Mode Active
        </span>
      );
    }
    if (user) {
      if (syncStatus === 'syncing') {
        return (
          <span className="flex items-center gap-1.5 font-medium text-sky-700 dark:text-sky-300">
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            Syncing to Cloud...
          </span>
        );
      }
      if (syncStatus === 'error') {
        return (
          <span className="flex items-center gap-1.5 font-medium text-rose-700 dark:text-rose-300">
            <Cloud className="h-3.5 w-3.5" />
            Saved Locally (Retry Sync)
          </span>
        );
      }
      return (
        <span className="flex items-center gap-1.5 font-medium text-emerald-700 dark:text-emerald-300">
          <Cloud className="h-3.5 w-3.5" />
          Cloud Synced
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
        Local Ready (Offline Cached)
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E2430] transition-colors dark:bg-[#0F141F] dark:text-[#E8ECF4]">
      <div className="flex min-h-screen flex-col lg:flex-row">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:border-r lg:border-[#E6E1D6] lg:bg-white/80 lg:backdrop-blur dark:lg:border-[#283349] dark:lg:bg-[#131A28]">
          <div className="border-b border-[#E6E1D6] px-6 py-5 dark:border-[#283349]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B2A4A] text-white shadow-sm dark:bg-amber-600">
                <BookOpen className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-serif text-lg font-bold tracking-tight text-[#1B2A4A] dark:text-white">
                  Grammar Workbook
                </h1>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  CEFR B1 → C2 · {user ? 'Cloud Sync' : '100% Local'}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] p-3 dark:border-[#283349] dark:bg-[#0F141F]">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>Overall Mastery</span>
                <span>{overallStats.pct}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-[#1B2A4A] transition-all duration-300 dark:bg-amber-500"
                  style={{ width: `${overallStats.pct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                {overallStats.checked} of {overallStats.total} items checked
              </p>
            </div>
          </div>

          <nav className="flex-1 space-y-1.5 px-4 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = !isInsideUnit && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#1B2A4A] text-white shadow-sm dark:bg-amber-600 dark:text-white'
                      : 'text-slate-700 hover:bg-[#FAF8F5] dark:text-slate-300 dark:hover:bg-[#1C2538]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-2.5 border-t border-[#E6E1D6] p-4 dark:border-[#283349]">
            <div className="flex items-center justify-between rounded-lg bg-[#FAF8F5] px-3 py-2 text-xs dark:bg-[#0F141F]">
              {renderStatusPill()}
            </div>

            {user?.email && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E6E1D6] bg-[#FAF8F5] px-3 py-2 dark:border-[#283349] dark:bg-[#0F141F]">
                <span className="truncate text-xs font-medium text-slate-600 dark:text-slate-300">
                  {user.email}
                </span>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center justify-between rounded-xl border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-[#283349] dark:bg-[#1A2234] dark:text-slate-200 dark:hover:bg-[#212B42]"
            >
              <span className="flex items-center gap-2.5">
                {settings.theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-[#1B2A4A]" />
                )}
                {settings.theme === 'dark' ? 'Paper Light Mode' : 'Night Study Mode'}
              </span>
              <span className="text-xs text-slate-400">{settings.theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </aside>

        {/* Mobile Top Bar (hidden inside unit) */}
        {!isInsideUnit && (
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#E6E1D6] bg-white/95 px-4 py-3 backdrop-blur lg:hidden dark:border-[#283349] dark:bg-[#131A28]/95">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B2A4A] text-white dark:bg-amber-600">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <h1 className="font-serif text-base font-bold leading-tight text-[#1B2A4A] dark:text-white">
                  Grammar Workbook
                </h1>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  B1–C2 · {overallStats.pct}% mastered
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!isOnline && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  <WifiOff className="h-3 w-3" />
                  Offline
                </span>
              )}
              {user && (
                <button
                  type="button"
                  aria-label="Sign out"
                  onClick={() => void signOut()}
                  className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] p-2 text-rose-600 dark:border-[#283349] dark:bg-[#1C2538] dark:text-rose-400"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="rounded-lg border border-[#E6E1D6] bg-[#FAF8F5] p-2 text-slate-700 dark:border-[#283349] dark:bg-[#1C2538] dark:text-slate-200"
              >
                {settings.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>
        )}

        {/* Main Content */}
        <main className="flex-1 pb-24 lg:pb-8">{children}</main>

        {/* Mobile Bottom Navigation */}
        <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E6E1D6] bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)] lg:hidden dark:border-[#283349] dark:bg-[#131A28]/95">
          <div className="grid grid-cols-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = !isInsideUnit && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition ${
                    isActive
                      ? 'text-[#1B2A4A] dark:text-amber-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.shortLabel}</span>
                  {item.badge !== undefined && (
                    <span className="absolute right-4 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
