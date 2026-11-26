import { useEffect, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { MistakeNotebookView } from './components/views/MistakeNotebookView';
import { PacksAndInstallView } from './components/views/PacksAndInstallView';
import { QuickPracticeView } from './components/views/QuickPracticeView';
import { SyllabusView } from './components/views/SyllabusView';
import { UnitWorkspace } from './components/workbook/UnitWorkspace';
import { type ActiveTab, useWorkbook, WorkbookProvider } from './context/WorkbookContext';

function WorkbookRouter() {
  const { units, isLoaded } = useWorkbook();
  const [activeTab, setActiveTab] = useState<ActiveTab>('syllabus');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const openUnit = units.find((u) => u.id === activeUnitId) ?? null;

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm font-medium text-[#1B2A4A] dark:bg-[#0F141F] dark:text-slate-200">
        Loading your workbook...
      </div>
    );
  }

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      onExitUnit={() => setActiveUnitId(null)}
      isInsideUnit={Boolean(openUnit)}
      isOnline={isOnline}
    >
      {openUnit ? (
        <UnitWorkspace unit={openUnit} onBack={() => setActiveUnitId(null)} />
      ) : activeTab === 'syllabus' ? (
        <SyllabusView onOpenUnit={setActiveUnitId} />
      ) : activeTab === 'quick' ? (
        <QuickPracticeView onOpenUnit={setActiveUnitId} />
      ) : activeTab === 'mistakes' ? (
        <MistakeNotebookView onOpenUnit={setActiveUnitId} />
      ) : (
        <PacksAndInstallView />
      )}
    </AppShell>
  );
}

export function App() {
  return (
    <WorkbookProvider>
      <WorkbookRouter />
    </WorkbookProvider>
  );
}

export default App;
