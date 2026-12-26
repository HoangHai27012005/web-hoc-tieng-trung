import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Loader2,
  MessageCircleQuestion,
  Send,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  askAssistantWithAi,
  askLocalAssistant,
  type AssistantAction,
  type AssistantVocabMatch,
} from '../../services/localAssistantService';
import {
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
} from '../../services/geminiService';
import { AudioButton } from './AudioButton';
import { OPEN_TUTORIAL_EVENT } from './AppTutorialModal';

type AssistantMode = 'local' | 'gemini';
const CHAT_STORAGE_KEY = 'hq_assistant_chat_v1';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'local' | 'gemini';
  vocabMatches?: AssistantVocabMatch[];
  actions?: AssistantAction[];
}

const SUGGESTION_CHIPS = [
  'Mới học bắt đầu từ đâu?',
  'Cấu trúc đề HSK 4 (3.0)?',
  'Phân biệt 二 và 两',
  'Cách dùng Flashcard SRS?',
  '签证 nghĩa là gì?',
];

function createWelcomeMessage(isAdminView: boolean): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    source: 'local',
    text: isAdminView
      ? 'Chào Quản trị viên! Mình có thể hỗ trợ nhanh cách quản lý kho tài liệu, nhập liệu, tài khoản hoặc giải đáp ngữ pháp và tra từ tiếng Trung ngay tại đây.'
      : 'Chào bạn! Mình là Trợ lý Tiểu meo meo.\nBạn muốn hỏi lộ trình học, ngữ pháp HSK, cấu trúc đề thi hay tra nhanh nghĩa chữ Hán?',
    actions: [{ label: 'Mở hướng dẫn từng bước', openTutorial: true }],
  };
}

export const AssistantWidget: React.FC = () => {
  const { vocabularies, settings, setActiveTab, isAdmin, adminPreviewLearnerMode } = useApp();
  const isAdminView = isAdmin && !adminPreviewLearnerMode;
  const activeAiConfig = resolveActiveAiConfig(settings);
  const activeProviderLabel = getAiProviderLabel(activeAiConfig.provider);
  const hasGeminiKey = hasConfiguredAiKey(settings);

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AssistantMode>('local');
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = window.sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(-30);
        }
      }
    } catch {
      void 0;
    }
    return [createWelcomeMessage(isAdminView)];
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      void 0;
    }
  }, [messages]);

  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === 'welcome') {
        return [createWelcomeMessage(isAdminView)];
      }
      return prev;
    });
  }, [isAdminView]);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isSending]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => {
      window.clearTimeout(timer);
    };
  }, [isOpen]);

  const handleAction = (action: AssistantAction) => {
    if (action.openTutorial) {
      window.dispatchEvent(new CustomEvent(OPEN_TUTORIAL_EVENT));
      if (window.innerWidth < 1024) {
        setIsOpen(false);
      }
      return;
    }
    if (action.tab) {
      setActiveTab(action.tab);
      if (window.innerWidth < 1024) {
        setIsOpen(false);
      }
    }
  };

  const handleSend = async (overrideText?: string) => {
    const trimmed = (overrideText ?? input).trim();
    if (!trimmed || isSending) {
      return;
    }

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      text: trimmed,
    };

    const historyForGemini = messages
      .filter((msg) => msg.id !== 'welcome')
      .map((msg) => ({ role: msg.role, text: msg.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (overrideText === undefined) {
      setInput('');
    }

    const localReply = askLocalAssistant(trimmed, vocabularies, isAdminView);

    if (mode === 'local' || !hasGeminiKey) {
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'assistant',
        text:
          mode === 'gemini' && !hasGeminiKey
            ? `${localReply.text}\n\n(Mẹo: Cấu hình ${activeProviderLabel} trong Cài đặt để bật chế độ AI nâng cao nhé.)`
            : localReply.text,
        source: 'local',
        vocabMatches: localReply.vocabMatches,
        actions: localReply.actions,
      };
      setMessages((prev) => [...prev, assistantMsg]);
      return;
    }

    setIsSending(true);
    try {
      const reply = await askAssistantWithAi({
        aiConfig: activeAiConfig,
        question: trimmed,
        vocabMatches: localReply.vocabMatches ?? [],
        history: historyForGemini,
      });
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: reply.text,
          source: 'gemini',
          vocabMatches: reply.vocabMatches,
          actions: reply.actions,
        },
      ]);
    } catch (err) {
      const errorText =
        err instanceof Error
          ? err.message
          : 'Không thể kết nối Gemini AI lúc này.';
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          text: `${errorText}\n\nMình trả lời tạm bằng chế độ nhanh nhé:\n${localReply.text}`,
          source: 'local',
          vocabMatches: localReply.vocabMatches,
          actions: localReply.actions,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Mở Trợ lý Tiểu meo meo"
        className="btn-gamified fixed right-3 sm:right-4 bottom-[calc(8.75rem+env(safe-area-inset-bottom))] lg:bottom-20 lg:right-4 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 shadow-xl cursor-pointer"
      >
        <Sparkles className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline">Trợ lý AI</span>
      </button>
    );
  }

  return (
    <div
      className="fixed right-3 sm:right-4 bottom-[calc(8.75rem+env(safe-area-inset-bottom))] lg:bottom-20 lg:right-4 z-40 w-[calc(100vw-1.5rem)] sm:w-[390px] h-[min(calc(100dvh-13.5rem),500px)] lg:h-[min(72dvh,550px)] flex flex-col bg-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden"
      role="dialog"
      aria-label="Trợ lý Tiểu meo meo"
    >
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 px-4 py-3 text-white flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
            <MessageCircleQuestion className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold leading-tight truncate">
              Trợ lý Tiểu meo meo
            </h3>
            <p className="text-[11px] font-semibold text-white/85 truncate">
              {mode === 'gemini' && hasGeminiKey
                ? `Đang bật ${activeProviderLabel}`
                : 'Nhanh · Dùng cả offline'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent(OPEN_TUTORIAL_EVENT))}
            aria-label="Xem hướng dẫn từng bước"
            title="Xem hướng dẫn từng bước"
            className="inline-flex items-center justify-center gap-1 w-8 h-8 sm:w-auto sm:h-auto sm:px-2.5 sm:py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-[11px] font-extrabold cursor-pointer transition-colors"
          >
            <Compass className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Hướng dẫn</span>
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Đóng Trợ lý Tiểu meo meo"
            className="w-8 h-8 rounded-xl bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => setMode('local')}
          className={`flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors border ${
            mode === 'local'
              ? 'bg-emerald-500 text-white border-emerald-600 shadow-xs'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          Trợ lý nhanh (Miễn phí)
        </button>
        <button
          type="button"
          onClick={() => setMode('gemini')}
          className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-xl text-[11px] font-extrabold cursor-pointer transition-colors border ${
            mode === 'gemini'
              ? 'bg-violet-500 text-white border-violet-600 shadow-xs'
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Sparkles className="w-3 h-3" />
          <span className="truncate">{activeProviderLabel}</span>
        </button>
      </div>

      {mode === 'gemini' && !hasGeminiKey && (
        <div className="px-3 py-2 bg-amber-50 border-b border-amber-200 flex items-center justify-between gap-2 shrink-0">
          <p className="text-[11px] font-bold text-amber-800 leading-snug">
            Bạn chưa cấu hình {activeProviderLabel}. Tạm thời vẫn dùng tốt Trợ lý nhanh miễn phí.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveTab('settings');
              if (window.innerWidth < 1024) {
                setIsOpen(false);
              }
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-extrabold shrink-0 cursor-pointer"
          >
            <Settings className="w-3 h-3" />
            <span>Cài đặt</span>
          </button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/50">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1.5`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line font-semibold ${
                  isUser
                    ? 'bg-emerald-500 text-white rounded-br-sm'
                    : 'bg-white text-slate-800 border-2 border-slate-200 rounded-bl-sm shadow-2xs'
                }`}
              >
                {msg.text}
              </div>

              {!isUser && msg.vocabMatches && msg.vocabMatches.length > 0 && (
                <div className="w-full max-w-[94%] space-y-1.5">
                  {msg.vocabMatches.map((vocab) => (
                    <div
                      key={`${msg.id}-${vocab.hanzi}`}
                      className="rounded-2xl bg-white border-2 border-emerald-200 p-2.5 flex items-start justify-between gap-2 shadow-2xs"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center flex-wrap gap-1.5">
                          <span className="font-hanzi text-lg font-extrabold text-slate-900 leading-none">
                            {vocab.hanzi}
                          </span>
                          <span className="text-xs font-extrabold text-emerald-700">
                            {vocab.pinyin}
                          </span>
                          {vocab.hskLevel && (
                            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200">
                              {vocab.hskLevel}
                            </span>
                          )}
                        </div>
                        <p className="text-xs font-bold text-slate-700">{vocab.meaning}</p>
                        {vocab.example && (
                          <p className="text-[11px] font-semibold text-slate-500 leading-snug">
                            Ví dụ: {vocab.example}
                          </p>
                        )}
                      </div>
                      <AudioButton text={vocab.hanzi} size="sm" />
                    </div>
                  ))}
                </div>
              )}

              {!isUser && msg.actions && msg.actions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 max-w-[94%]">
                  {msg.actions.map((action) => (
                    <button
                      key={`${msg.id}-${action.label}`}
                      type="button"
                      onClick={() => handleAction(action)}
                      className="btn-gamified inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-extrabold cursor-pointer"
                    >
                      <span>{action.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {messages.length <= 2 && (
          <div className="pt-1 space-y-1.5">
            <p className="text-[11px] font-extrabold text-slate-400 px-0.5">
              Câu hỏi gợi ý
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSend(chip)}
                  className="btn-gamified px-2.5 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 text-xs font-bold cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {isSending && (
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white border border-slate-200 rounded-2xl px-3 py-2 w-fit">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-violet-500" />
            <span>Đang suy nghĩ câu trả lời...</span>
          </div>
        )}

        <div ref={scrollEndRef} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          void handleSend();
        }}
        className="p-2.5 bg-white border-t-2 border-slate-200 flex items-center gap-2 shrink-0"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
              event.preventDefault();
              void handleSend();
            }
          }}
          placeholder="Hỏi ngữ pháp hoặc gõ chữ Hán..."
          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none text-sm font-semibold bg-slate-50 text-slate-800 placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={!input.trim() || isSending}
          aria-label="Gửi câu hỏi"
          className="btn-gamified w-10 h-10 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white flex items-center justify-center border-b-4 border-emerald-700 cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
