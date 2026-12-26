import React from 'react';
import { Gamepad2, MessageSquareText, Mic, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { DialogueListView } from '../dialogues/DialogueListView';
import { DialogueReaderView } from '../dialogues/DialogueReaderView';
import { RoleplayView } from '../roleplay/RoleplayView';
import { SpeakingStudioView } from './SpeakingStudioView';

export const ConversationHubView: React.FC = () => {
  const {
    conversationMode,
    setConversationMode,
    selectedScenarioId,
    setSelectedScenarioId,
    dialogues,
    roleplays,
  } = useApp();

  const isReadingDialogue = conversationMode === 'dialogues' && Boolean(selectedScenarioId);

  return (
    <div className="space-y-5">
      {!isReadingDialogue && (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-[11px] font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Trung tâm giao tiếp
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Giao tiếp thực tế có nhân vật & bối cảnh
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-500">
              Chuyển nhanh giữa luyện nhập vai phản xạ và đọc nghe hội thoại mẫu ngay tại một nơi.
            </p>
          </div>

          <div className="flex flex-wrap sm:inline-flex gap-1 p-1 rounded-2xl bg-slate-100 border-2 border-slate-200 w-full sm:w-auto sm:shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => {
                setConversationMode('roleplay');
                setSelectedScenarioId(null);
              }}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                conversationMode === 'roleplay'
                  ? 'bg-fuchsia-500 text-white shadow-sm border-b-2 border-fuchsia-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Gamepad2 className="w-4 h-4 shrink-0" />
              <span>Nhập vai</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                  conversationMode === 'roleplay'
                    ? 'bg-white/25 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {roleplays.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setConversationMode('dialogues');
                setSelectedScenarioId(null);
              }}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                conversationMode === 'dialogues'
                  ? 'bg-sky-500 text-white shadow-sm border-b-2 border-sky-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MessageSquareText className="w-4 h-4 shrink-0" />
              <span>Hội thoại</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${
                  conversationMode === 'dialogues'
                    ? 'bg-white/25 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {dialogues.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setConversationMode('speaking');
                setSelectedScenarioId(null);
              }}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                conversationMode === 'speaking'
                  ? 'bg-emerald-500 text-white shadow-sm border-b-2 border-emerald-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Mic className="w-4 h-4 shrink-0" />
              <span>Luyện nói</span>
            </button>
          </div>
        </div>
      )}

      {conversationMode === 'roleplay' ? (
        <RoleplayView />
      ) : conversationMode === 'speaking' ? (
        <SpeakingStudioView />
      ) : selectedScenarioId ? (
        <DialogueReaderView />
      ) : (
        <DialogueListView />
      )}
    </div>
  );
};
