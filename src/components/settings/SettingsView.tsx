import React, { useEffect, useState, useRef } from 'react';
import {
  Settings,
  Sparkles,
  Volume2,
  Database,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Download,
  Upload,
  RotateCcw,
  FolderTree,
  ShieldCheck,
  Palette,
  Sun,
  BookOpen,
  Moon,
  Compass,
} from 'lucide-react';
import type { AiProvider, AppTheme, ExportBundle, VoiceGenderPreference } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  subscribeChineseVoices,
  type ChineseVoiceInfo,
} from '../../services/audioService';
import {
  AI_MODEL_SUGGESTIONS,
  AI_PROVIDER_LABELS,
  getAiProviderLabel,
  resolveActiveAiConfig,
  testAiConnection,
} from '../../services/geminiService';
import { AudioButton } from '../common/AudioButton';

const THEME_CARDS: Array<{
  id: AppTheme;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  bgSwatch: string;
  cardSwatch: string;
  accentSwatch: string;
}> = [
  {
    id: 'light',
    title: 'Sáng',
    description: 'Tươi sáng, rõ nét cho ban ngày',
    icon: Sun,
    bgSwatch: '#f8fafc',
    cardSwatch: '#ffffff',
    accentSwatch: '#10b981',
  },
  {
    id: 'reading',
    title: 'Đọc sách',
    description: 'Nền giấy ấm, dịu mắt khi đọc chữ Hán lâu',
    icon: BookOpen,
    bgSwatch: '#f3ece0',
    cardSwatch: '#fbf6ec',
    accentSwatch: '#3a2e22',
  },
  {
    id: 'dark',
    title: 'Màu tối',
    description: 'Tối giản ánh sáng, dễ chịu khi ôn bài ban đêm',
    icon: Moon,
    bgSwatch: '#0b1220',
    cardSwatch: '#111c30',
    accentSwatch: '#34d399',
  },
];

const VOICE_MODE_OPTIONS: Array<{ id: VoiceGenderPreference; label: string }> = [
  { id: 'auto', label: 'Tự động theo nhân vật' },
  { id: 'female', label: 'Giọng Nữ' },
  { id: 'male', label: 'Giọng Nam' },
];

const AI_PROVIDER_OPTIONS: Array<{ id: AiProvider; label: string; hint: string }> = [
  { id: 'gemini', label: 'Google Gemini', hint: 'Miễn phí khởi đầu' },
  { id: 'openai', label: 'OpenAI (GPT)', hint: 'GPT-4o / GPT-4.1' },
  { id: 'glm', label: 'Zhipu GLM', hint: 'GLM-4-Flash / Plus' },
  { id: 'openai_compatible', label: 'API tùy chỉnh', hint: 'DeepSeek, OpenRouter, Groq, Ollama...' },
];

const MAX_IMPORT_JSON_BYTES = 10 * 1024 * 1024;

export const SettingsView: React.FC = () => {
  const { settings, updateSettings, exportAllData, importAllData, resetAllData, isAdmin, cloudUser } =
    useApp();

  const [showApiKey, setShowApiKey] = useState(false);
  const [showAdvancedAudio, setShowAdvancedAudio] = useState(false);
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [dataMessage, setDataMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [chineseVoices, setChineseVoices] = useState<ChineseVoiceInfo[]>([]);

  const activeAiConfig = resolveActiveAiConfig(settings);
  const activeProvider = activeAiConfig.provider;
  const activeSuggestions = AI_MODEL_SUGGESTIONS[activeProvider];

  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return subscribeChineseVoices((voices) => {
      setChineseVoices(voices);
    });
  }, []);

  const naturalVoiceCount = chineseVoices.filter((voice) => voice.isNatural).length;

  const handleTestConnection = async () => {
    const cfg = resolveActiveAiConfig(settings);
    const isLocal = Boolean(cfg.baseUrl && /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(cfg.baseUrl));
    if (!cfg.apiKey && !(cfg.provider === 'openai_compatible' && isLocal)) {
      setTestResult({
        ok: false,
        message: `Vui lòng nhập API Key cho ${getAiProviderLabel(cfg.provider)} trước khi kiểm tra.`,
      });
      return;
    }
    if (cfg.provider === 'openai_compatible' && (!cfg.baseUrl || !cfg.model)) {
      setTestResult({
        ok: false,
        message: 'Vui lòng nhập đủ Base URL và tên Model cho API tùy chỉnh.',
      });
      return;
    }

    setIsTestingKey(true);
    setTestResult(null);
    try {
      const result = await testAiConnection(cfg);
      setTestResult({
        ok: result.ok,
        message: result.message,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : `Không thể kết nối tới ${getAiProviderLabel(cfg.provider)}.`;
      setTestResult({ ok: false, message });
    } finally {
      setIsTestingKey(false);
    }
  };

  const handleExportJson = () => {
    try {
      const bundle = exportAllData();
      const jsonString = JSON.stringify(bundle, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const today = new Date().toISOString().slice(0, 10);
      anchor.href = url;
      anchor.download = `tieu-meo-meo-backup-${today}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setDataMessage({ ok: true, text: 'Đã xuất tệp sao lưu JSON thành công!' });
    } catch {
      setDataMessage({ ok: false, text: 'Xuất dữ liệu thất bại.' });
    }
  };

  const handleImportJson = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    if (file.size > MAX_IMPORT_JSON_BYTES) {
      setDataMessage({ ok: false, text: 'Tệp sao lưu JSON quá lớn (tối đa 10 MB).' });
      if (importInputRef.current) {
        importInputRef.current.value = '';
      }
      return;
    }
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as ExportBundle;
      await importAllData(parsed);
      setDataMessage({ ok: true, text: 'Đã khôi phục dữ liệu từ tệp JSON thành công!' });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Tệp JSON không đúng định dạng sao lưu của Tiểu meo meo.';
      setDataMessage({ ok: false, text: msg });
    } finally {
      if (importInputRef.current) {
        importInputRef.current.value = '';
      }
    }
  };

  const handleConfirmReset = async () => {
    await resetAllData();
    setConfirmReset(false);
    setDataMessage({ ok: true, text: 'Đã đặt lại toàn bộ dữ liệu về mặc định ban đầu.' });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Settings className="w-7 h-7 text-slate-700" />
          Cài đặt ứng dụng
        </h2>
        <p className="text-sm font-semibold text-slate-500 mt-1">
          Tùy chỉnh giao diện, Gemini AI, giọng đọc âm thanh .mp3 và sao lưu dữ liệu học tập
        </p>
      </div>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Hướng dẫn sử dụng
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Mở lại phần giới thiệu từng bước về các khu vực học và mẹo dùng Tiểu meo meo
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('hanziquest:open-tutorial'))}
          className="btn-gamified inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer shrink-0"
        >
          <Compass className="w-4 h-4" />
          <span>Xem lại hướng dẫn từng bước</span>
        </button>
      </section>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 border-2 border-amber-200 flex items-center justify-center text-amber-600">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Giao diện hiển thị
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Chọn chế độ Sáng, Đọc sách (nền giấy ấm) hoặc Màu tối phù hợp môi trường học
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {THEME_CARDS.map((option) => {
            const Icon = option.icon;
            const isActive = settings.theme === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => updateSettings({ theme: option.id })}
                aria-pressed={isActive}
                className={`btn-gamified text-left rounded-2xl border-2 p-3.5 space-y-3 cursor-pointer transition-colors ${
                  isActive
                    ? 'border-emerald-500 bg-emerald-50/70 shadow-xs border-b-4'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                }`}
              >
                <div
                  className="rounded-xl p-2.5 border border-black/10 space-y-1.5"
                  style={{ backgroundColor: option.bgSwatch }}
                >
                  <div
                    className="rounded-lg p-2 flex items-center justify-between border border-black/10"
                    style={{ backgroundColor: option.cardSwatch }}
                  >
                    <span
                      className="font-hanzi text-base font-bold leading-none"
                      style={{ color: option.accentSwatch }}
                    >
                      汉
                    </span>
                    <span
                      className="h-2 w-12 rounded-full opacity-80"
                      style={{ backgroundColor: option.accentSwatch }}
                    />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-8 rounded-full opacity-50"
                      style={{ backgroundColor: option.accentSwatch }}
                    />
                    <span
                      className="h-1.5 w-5 rounded-full opacity-35"
                      style={{ backgroundColor: option.accentSwatch }}
                    />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{option.title}</span>
                    </p>
                    <p className="text-xs font-semibold text-slate-500 leading-snug">
                      {option.description}
                    </p>
                  </div>
                  {isActive && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-violet-100 border-2 border-violet-200 flex items-center justify-center text-violet-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Cấu hình AI linh động (Tùy chọn)
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Chọn Google Gemini, OpenAI (GPT), Zhipu GLM hoặc bất kỳ API tương thích OpenAI nào (DeepSeek, OpenRouter, Groq, Ollama...)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {AI_PROVIDER_OPTIONS.map((opt) => {
            const isActive = activeProvider === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  updateSettings({ aiProvider: opt.id });
                  setTestResult(null);
                }}
                aria-pressed={isActive}
                className={`btn-gamified text-left px-3 py-2.5 rounded-xl border-2 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-violet-50 border-violet-500 border-b-4 text-violet-800'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <p className="text-xs sm:text-sm font-extrabold truncate">{opt.label}</p>
                <p className="text-[11px] font-semibold text-slate-500 truncate">{opt.hint}</p>
              </button>
            );
          })}
        </div>

        {activeProvider === 'openai_compatible' && (
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1.5">
              Base URL (Endpoint tương thích OpenAI)
            </label>
            <input
              type="text"
              value={settings.customAiBaseUrl}
              onChange={(e) => updateSettings({ customAiBaseUrl: e.target.value })}
              placeholder="Ví dụ: https://api.deepseek.com/v1 hoặc https://openrouter.ai/api/v1"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-violet-500 focus:outline-none font-mono text-sm"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7">
            <label className="block text-xs font-extrabold text-slate-600 mb-1.5">
              {AI_PROVIDER_LABELS[activeProvider]} API Key
            </label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={
                  activeProvider === 'gemini'
                    ? settings.geminiApiKey
                    : activeProvider === 'openai'
                      ? settings.openaiApiKey
                      : activeProvider === 'glm'
                        ? settings.glmApiKey
                        : settings.customAiApiKey
                }
                onChange={(e) => {
                  const val = e.target.value;
                  if (activeProvider === 'gemini') {
                    updateSettings({ geminiApiKey: val });
                  } else if (activeProvider === 'openai') {
                    updateSettings({ openaiApiKey: val });
                  } else if (activeProvider === 'glm') {
                    updateSettings({ glmApiKey: val });
                  } else {
                    updateSettings({ customAiApiKey: val });
                  }
                }}
                placeholder={
                  activeProvider === 'gemini'
                    ? 'AIzaSy...'
                    : activeProvider === 'openai'
                      ? 'sk-...'
                      : 'Nhập API Key...'
                }
                className="w-full pl-3.5 pr-11 py-2.5 rounded-xl border-2 border-slate-200 focus:border-violet-500 focus:outline-none font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setShowApiKey((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Ẩn/hiện API key"
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="md:col-span-5">
            <label className="block text-xs font-extrabold text-slate-600 mb-1.5">
              Tên Model (chọn gợi ý hoặc tự nhập)
            </label>
            <input
              type="text"
              list={`ai-models-${activeProvider}`}
              value={
                activeProvider === 'gemini'
                  ? settings.geminiModel
                  : activeProvider === 'openai'
                    ? settings.openaiModel
                    : activeProvider === 'glm'
                      ? settings.glmModel
                      : settings.customAiModel
              }
              onChange={(e) => {
                const val = e.target.value;
                if (activeProvider === 'gemini') {
                  updateSettings({ geminiModel: val });
                } else if (activeProvider === 'openai') {
                  updateSettings({ openaiModel: val });
                } else if (activeProvider === 'glm') {
                  updateSettings({ glmModel: val });
                } else {
                  updateSettings({ customAiModel: val });
                }
              }}
              placeholder={
                activeProvider === 'openai_compatible'
                  ? 'VD: deepseek-chat'
                  : activeSuggestions[0]?.id ?? 'Nhập mã model...'
              }
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-violet-500 focus:outline-none text-sm font-bold bg-white"
            />
            {activeSuggestions.length > 0 && (
              <datalist id={`ai-models-${activeProvider}`}>
                {activeSuggestions.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.label}
                  </option>
                ))}
              </datalist>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>
              API Key chỉ lưu cục bộ trên trình duyệt của bạn, tự động xóa khi đăng xuất và không bao giờ gửi về máy chủ trung gian.
            </span>
          </div>

          <button
            type="button"
            disabled={isTestingKey}
            onClick={handleTestConnection}
            className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-600 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-violet-700 cursor-pointer shrink-0"
          >
            {isTestingKey ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>Kiểm tra kết nối</span>
          </button>
        </div>

        {testResult && (
          <div
            className={`flex items-center gap-2.5 p-3.5 rounded-xl border-2 text-sm font-bold ${
              testResult.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {testResult.ok ? (
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0" />
            )}
            <span>{testResult.message}</span>
          </div>
        )}
      </section>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-sky-100 border-2 border-sky-200 flex items-center justify-center text-sky-600">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Âm thanh & Hiển thị Pinyin
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Ưu tiên phát tệp .mp3 cục bộ, tự động chuyển sang giọng đọc trình duyệt zh-CN nếu chưa có tệp
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-extrabold text-slate-600 mb-1.5">
              Thư mục gốc âm thanh (audioBasePath)
            </label>
            <input
              type="text"
              value={settings.audioBasePath}
              onChange={(e) => updateSettings({ audioBasePath: e.target.value })}
              placeholder="./audio"
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none font-mono text-sm font-semibold"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-extrabold text-slate-600">
                Tốc độ đọc tiếng Trung
              </label>
              <span className="text-xs font-extrabold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-lg border border-sky-200">
                {settings.speechRate.toFixed(2)}x
              </span>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={0.6}
                max={1.3}
                step={0.05}
                value={settings.speechRate}
                onChange={(e) =>
                  updateSettings({ speechRate: parseFloat(e.target.value) })
                }
                className="flex-1 accent-sky-500 cursor-pointer"
              />
              <AudioButton text="你好，欢迎来到汉语冒险！" size="sm" label="Thử" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-extrabold text-slate-600">
              Chế độ giọng đọc (Ưu tiên giọng mới tự nhiên)
            </label>
            <div className="flex flex-wrap gap-2">
              {VOICE_MODE_OPTIONS.map((option) => {
                const isSelected = settings.voiceGender === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateSettings({ voiceGender: option.id })}
                    className={`btn-gamified px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer transition-colors ${
                      isSelected
                        ? 'bg-sky-500 text-white border-sky-600 border-b-4 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50 hover:border-sky-300'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-extrabold text-slate-600">
              Chọn giọng cụ thể (Tùy chọn)
            </label>
            <select
              value={settings.preferredVoiceName}
              onChange={(e) => updateSettings({ preferredVoiceName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none text-sm font-bold bg-white"
            >
              <option value="">Tự động chọn giọng mới tự nhiên nhất (Khuyên dùng)</option>
              {chineseVoices.map((voice) => (
                <option key={`${voice.name}-${voice.lang}`} value={voice.name}>
                  {voice.name} ({voice.lang}) [{voice.gender === 'female' ? 'Nữ' : 'Nam'}]
                  {voice.isNatural ? ' [Tự nhiên]' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              className={`inline-flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl border ${
                naturalVoiceCount > 0
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {naturalVoiceCount > 0 ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>
                {naturalVoiceCount > 0
                  ? `Phát hiện ${naturalVoiceCount} giọng tiếng Trung tự nhiên (tổng ${chineseVoices.length} giọng)`
                  : 'Gợi ý: Mở bằng Microsoft Edge hoặc Google Chrome để có giọng tiếng Trung tự nhiên (Natural/Online) rõ ràng nhất.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AudioButton
                text="你好，很高兴认识你！"
                size="sm"
                variant="pill"
                label="Thử giọng Nữ"
                forceGender="female"
              />
              <AudioButton
                text="你好，今天天气真不错！"
                size="sm"
                variant="pill"
                label="Thử giọng Nam"
                forceGender="male"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border-2 border-slate-200">
            <div>
              <p className="text-sm font-extrabold text-slate-800">Tự động phát âm thanh</p>
              <p className="text-xs font-semibold text-slate-500">
                Tự phát khi mở thẻ Flashcard hoặc câu nghe
              </p>
            </div>
            <button
              type="button"
              onClick={() => updateSettings({ autoPlayAudio: !settings.autoPlayAudio })}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                settings.autoPlayAudio ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`toggle-knob block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  settings.autoPlayAudio ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border-2 border-slate-200">
            <div>
              <p className="text-sm font-extrabold text-slate-800">Hiện Pinyin mặc định</p>
              <p className="text-xs font-semibold text-slate-500">
                Hiển thị phiên âm Pinyin trong hội thoại
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSettings({ showPinyinByDefault: !settings.showPinyinByDefault })
              }
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                settings.showPinyinByDefault ? 'bg-emerald-500' : 'bg-slate-300'
              }`}
            >
              <span
                className={`toggle-knob block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  settings.showPinyinByDefault ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-sky-50/70 border-2 border-sky-200 p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => setShowAdvancedAudio((prev) => !prev)}
            className="w-full flex items-center justify-between text-sky-800 font-extrabold text-sm cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <FolderTree className="w-4 h-4" />
              <span>Cấu hình nâng cao (tệp âm thanh nội bộ)</span>
            </span>
            <span className="text-xs font-bold">{showAdvancedAudio ? 'Thu gọn' : 'Mở rộng'}</span>
          </button>
          {showAdvancedAudio && (
            <div className="space-y-2.5 pt-2">
              <pre className="text-xs font-mono text-slate-700 bg-white rounded-xl p-3 border border-sky-200 overflow-x-auto leading-relaxed">
{`public/audio/
├── words/
│   └── <id>.mp3
└── dialogues/
    └── <scenarioId>/
        └── <lineId>.mp3`}
              </pre>
              <p className="text-xs font-semibold text-sky-700">
                Ứng dụng ưu tiên phát tệp nội bộ trong thư mục trên và tự chuyển sang giọng đọc trình duyệt nếu chưa có tệp.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-white rounded-2xl border-2 border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 border-2 border-emerald-200 flex items-center justify-center text-emerald-600">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              Dữ liệu &amp; Sao lưu
            </h3>
            <p className="text-xs font-semibold text-slate-500">
              Xuất hoặc khôi phục toàn bộ từ vựng, hội thoại, kịch bản nhập vai tự tạo, tiến độ SRS và chuỗi điểm danh
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
          Xuất / Nhập tệp JSON sẽ bao gồm cả các kịch bản nhập vai tùy chỉnh và tự động gộp, khử trùng lặp từ vựng theo chữ Hán khi khôi phục.
        </div>

        {dataMessage && (
          <div
            className={`flex items-center gap-2 p-3.5 rounded-xl border-2 text-sm font-bold ${
              dataMessage.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                : 'bg-rose-50 border-rose-200 text-rose-700'
            }`}
          >
            {dataMessage.ok ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{dataMessage.text}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExportJson}
            className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Xuất sao lưu JSON
          </button>

          <button
            type="button"
            onClick={() => importInputRef.current?.click()}
            className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm border-b-4 border-sky-700 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Nhập tệp JSON
          </button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-extrabold text-sm border-2 border-rose-200 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Đặt lại dữ liệu mặc định
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 p-2.5 rounded-xl bg-rose-50 border-2 border-rose-300">
              <div className="px-1 space-y-0.5">
                <span className="block text-xs font-extrabold text-rose-700">
                  Xác nhận xóa tiến độ & đặt lại?
                </span>
                {(isAdmin || cloudUser) && (
                  <span className="block text-[11px] font-semibold text-rose-600">
                    {isAdmin
                      ? 'Chỉ đặt lại bộ nhớ đệm trên trình duyệt này, không xóa tài liệu đã phát hành trên máy chủ hay tài khoản học viên.'
                      : 'Chỉ đặt lại dữ liệu trên trình duyệt này (tạm dừng tự ghi đè Cloud) để tránh mất tiến độ đã sao lưu trên máy khác.'}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  Đồng ý
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg bg-white text-slate-600 text-xs font-extrabold border border-slate-200 cursor-pointer"
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
