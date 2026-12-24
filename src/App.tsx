import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { NavigationShell } from './components/layout/NavigationShell';
import { DailyCheckInModal } from './components/common/DailyCheckInModal';
import { CloudAuthModal } from './components/common/CloudAuthModal';
import { DashboardView } from './components/dashboard/DashboardView';
import { RoleplayView } from './components/roleplay/RoleplayView';
import { DialogueListView } from './components/dialogues/DialogueListView';
import { DialogueReaderView } from './components/dialogues/DialogueReaderView';
import { PronunciationRulesView } from './components/rules/PronunciationRulesView';
import { HskExamCenterView } from './components/exam/HskExamCenterView';
import { FlashcardView } from './components/flashcards/FlashcardView';
import { WritingView } from './components/writing/WritingView';
import { QuizView } from './components/quiz/QuizView';
import { ListeningView } from './components/listening/ListeningView';
import { FriendsView } from './components/friends/FriendsView';
import { ImportStudioView } from './components/import/ImportStudioView';
import { ContentManagerView } from './components/manager/ContentManagerView';
import { SettingsView } from './components/settings/SettingsView';

function MainContent() {
  const { isLoading, activeTab, setActiveTab, selectedScenarioId } = useApp();

  useEffect(() => {
    const friendParam = new URLSearchParams(window.location.search).get('friend');
    if (friendParam && friendParam.trim()) {
      setActiveTab('friends');
    }
  }, [setActiveTab]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-3xl font-hanzi font-bold shadow-lg animate-bounce">
            汉
          </div>
          <p className="text-slate-600 font-bold text-lg">Đang tải HanziQuest...</p>
        </div>
      </div>
    );
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'roleplay':
        return <RoleplayView />;
      case 'dialogues':
        return selectedScenarioId ? <DialogueReaderView /> : <DialogueListView />;
      case 'rules':
        return <PronunciationRulesView />;
      case 'exam':
        return <HskExamCenterView />;
      case 'flashcards':
        return <FlashcardView />;
      case 'writing':
        return <WritingView />;
      case 'quiz':
        return <QuizView />;
      case 'listening':
        return <ListeningView />;
      case 'friends':
        return <FriendsView />;
      case 'import':
        return <ImportStudioView />;
      case 'manager':
        return <ContentManagerView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <NavigationShell>
      {renderActiveView()}
      <DailyCheckInModal />
      <CloudAuthModal />
    </NavigationShell>
  );
}

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
