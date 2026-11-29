import { useEffect, useState } from 'react';
import { LoginScreen } from './components/auth/LoginScreen';
import { ExamWorkspace } from './components/exams/ExamWorkspace';
import { AppShell } from './components/layout/AppShell';
import { ExamsHubView } from './components/views/ExamsHubView';
import { IrregularVerbsView } from './components/views/IrregularVerbsView';
import { MistakeNotebookView } from './components/views/MistakeNotebookView';
import { PacksAndInstallView } from './components/views/PacksAndInstallView';
import { QuickPracticeView } from './components/views/QuickPracticeView';
import { SyllabusView } from './components/views/SyllabusView';
import { VocabularyView } from './components/views/VocabularyView';
import { UnitWorkspace } from './components/workbook/UnitWorkspace';
import { AuthProvider, useAuth } from './context/AuthContext';
import { type ActiveTab, useWorkbook, WorkbookProvider } from './context/WorkbookContext';
import { findExamById } from './data/exams';

function WorkbookRouter() {
  const { units, isLoaded } = useWorkbook();
  const [activeTab, setActiveTab] = useState<ActiveTab>('syllabus');
  const [activeUnitId, setActiveUnitId] = useState<string | null>(null);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);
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
  const openExam = activeExamId ? findExamById(activeExamId) ?? null : null;

  const handleOpenUnit = (unitId: string) => {
    setActiveExamId(null);
    setActiveUnitId(unitId);
  };

  const handleOpenExam = (examId: string) => {
    setActiveUnitId(null);
    setActiveExamId(examId);
  };

  const handleExitFocusView = () => {
    setActiveUnitId(null);
    setActiveExamId(null);
  };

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
      onExitFocusView={handleExitFocusView}
      isInsideFocusView={Boolean(openUnit || openExam)}
      isOnline={isOnline}
    >
      {openUnit ? (
        <UnitWorkspace unit={openUnit} onBack={() => setActiveUnitId(null)} />
      ) : openExam ? (
        <ExamWorkspace
          exam={openExam}
          onBack={() => setActiveExamId(null)}
          onOpenUnit={handleOpenUnit}
        />
      ) : activeTab === 'syllabus' ? (
        <SyllabusView onOpenUnit={handleOpenUnit} onOpenExam={handleOpenExam} />
      ) : activeTab === 'exams' ? (
        <ExamsHubView onOpenExam={handleOpenExam} />
      ) : activeTab === 'verbs' ? (
        <IrregularVerbsView />
      ) : activeTab === 'vocabulary' ? (
        <VocabularyView />
      ) : activeTab === 'quick' ? (
        <QuickPracticeView onOpenUnit={handleOpenUnit} />
      ) : activeTab === 'mistakes' ? (
        <MistakeNotebookView onOpenUnit={handleOpenUnit} />
      ) : (
        <PacksAndInstallView />
      )}
    </AppShell>
  );
}

function AppGate() {
  const { isCloudAuthEnabled, isAuthLoading, user, isAuthorized } = useAuth();

  if (isCloudAuthEnabled && isAuthLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] text-sm font-medium text-[#1B2A4A] dark:bg-[#0F141F] dark:text-slate-200">
        Checking session...
      </div>
    );
  }

  if (isCloudAuthEnabled && (!user || !isAuthorized)) {
    return <LoginScreen />;
  }

  return (
    <WorkbookProvider authenticatedUserId={user?.id ?? null}>
      <WorkbookRouter />
    </WorkbookProvider>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppGate />
    </AuthProvider>
  );
}

export default App;
