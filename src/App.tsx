import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import {
  BookOpen,
  CheckCircle2,
  FolderKanban,
  Headphones,
  Layers,
  Loader2,
  Map,
  PenTool,
  ScanText,
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { NavigationShell } from './components/layout/NavigationShell';
import { DailyCheckInModal } from './components/common/DailyCheckInModal';
import { CloudAuthModal } from './components/common/CloudAuthModal';
import { AppTutorialModal } from './components/common/AppTutorialModal';
import { AssistantWidget } from './components/common/AssistantWidget';
import { CatMascotLogo } from './components/common/BrandMascots';
import type { ActiveTab } from './types';

const DashboardView = lazy(() =>
  import('./components/dashboard/DashboardView').then((m) => ({ default: m.DashboardView })),
);
const RoadmapView = lazy(() =>
  import('./components/roadmap/RoadmapView').then((m) => ({ default: m.RoadmapView })),
);
const ConversationHubView = lazy(() =>
  import('./components/conversation/ConversationHubView').then((m) => ({ default: m.ConversationHubView })),
);
const PronunciationRulesView = lazy(() =>
  import('./components/rules/PronunciationRulesView').then((m) => ({ default: m.PronunciationRulesView })),
);
const HskExamCenterView = lazy(() =>
  import('./components/exam/HskExamCenterView').then((m) => ({ default: m.HskExamCenterView })),
);
const FlashcardView = lazy(() =>
  import('./components/flashcards/FlashcardView').then((m) => ({ default: m.FlashcardView })),
);
const WritingView = lazy(() =>
  import('./components/writing/WritingView').then((m) => ({ default: m.WritingView })),
);
const QuizView = lazy(() =>
  import('./components/quiz/QuizView').then((m) => ({ default: m.QuizView })),
);
const ListeningView = lazy(() =>
  import('./components/listening/ListeningView').then((m) => ({ default: m.ListeningView })),
);
const FriendsView = lazy(() =>
  import('./components/friends/FriendsView').then((m) => ({ default: m.FriendsView })),
);
const ImportStudioView = lazy(() =>
  import('./components/import/ImportStudioView').then((m) => ({ default: m.ImportStudioView })),
);
const ContentManagerView = lazy(() =>
  import('./components/manager/ContentManagerView').then((m) => ({ default: m.ContentManagerView })),
);
const AdminAccountsView = lazy(() =>
  import('./components/admin/AdminAccountsView').then((m) => ({ default: m.AdminAccountsView })),
);
const SettingsView = lazy(() =>
  import('./components/settings/SettingsView').then((m) => ({ default: m.SettingsView })),
);

interface HubSubTab {
  tab: ActiveTab;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const HUB_GROUPS: Array<{ tabs: ActiveTab[]; items: HubSubTab[]; accent: string }> = [
  {
    tabs: ['roadmap', 'rules'],
    accent: 'bg-teal-500 text-white border-teal-700',
    items: [
      { tab: 'roadmap', label: 'Lộ trình HSK 3.0', icon: Map },
      { tab: 'rules', label: 'Nền tảng & Quy tắc đọc', icon: BookOpen },
    ],
  },
  {
    tabs: ['flashcards', 'writing', 'quiz', 'listening'],
    accent: 'bg-amber-500 text-white border-amber-700',
    items: [
      { tab: 'flashcards', label: 'Flashcard SRS', icon: Layers },
      { tab: 'writing', label: 'Viết & Chính tả', icon: PenTool },
      { tab: 'quiz', label: 'Trắc nghiệm', icon: CheckCircle2 },
      { tab: 'listening', label: 'Nghe & Điền từ', icon: Headphones },
    ],
  },
  {
    tabs: ['manager', 'import'],
    accent: 'bg-indigo-500 text-white border-indigo-700',
    items: [
      { tab: 'manager', label: 'Quản lý nội dung', icon: FolderKanban },
      { tab: 'import', label: 'Nhập liệu & OCR', icon: ScanText },
    ],
  },
];

function ViewFallback() {
  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border-2 border-slate-200 text-slate-600 font-bold text-sm shadow-xs">
        <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
        <span>Đang mở màn hình...</span>
      </div>
    </div>
  );
}

function MainContent() {
  const { isLoading, activeTab, setActiveTab, isAdmin, adminPreviewLearnerMode } = useApp();
  const isAdminWorkspace = isAdmin && !adminPreviewLearnerMode;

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
          <div className="w-20 h-20 rounded-3xl bg-emerald-500 border-b-4 border-emerald-700 flex items-center justify-center shadow-lg mascot-float">
            <CatMascotLogo size={62} mood="happy" />
          </div>
          <p className="text-slate-600 font-bold text-lg">Đang tải Tiểu meo meo...</p>
        </div>
      </div>
    );
  }

  const activeHubGroup = isAdminWorkspace
    ? null
    : HUB_GROUPS.find((group) => group.tabs.includes(activeTab)) ?? null;

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'roadmap':
        return <RoadmapView />;
      case 'conversation':
        return <ConversationHubView />;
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
      case 'accounts':
        return <AdminAccountsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <NavigationShell>
      {activeHubGroup && (
        <div className="mb-5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {activeHubGroup.items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.tab;
            return (
              <button
                key={item.tab}
                type="button"
                onClick={() => setActiveTab(item.tab)}
                className={`btn-gamified whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer transition-colors ${
                  isActive
                    ? `${activeHubGroup.accent} border-b-4 shadow-xs`
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
      <Suspense fallback={<ViewFallback />}>
        {renderActiveView()}
      </Suspense>
      <DailyCheckInModal />
      <CloudAuthModal />
      <AppTutorialModal />
      <AssistantWidget />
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
