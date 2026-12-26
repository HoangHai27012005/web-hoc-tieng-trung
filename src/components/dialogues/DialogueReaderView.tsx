import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Play,
  Square,
  Sparkles,
  BookOpen,
  Settings,
  Layers,
  Lightbulb,
  X,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  resolveDialogueSpeakerAvatar,
  resolveScenarioVisuals,
} from '../../data/sceneVisuals';
import { playChineseAudio, stopChineseAudio } from '../../services/audioService';
import {
  explainWordInContextWithGemini,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
} from '../../services/geminiService';
import { AudioButton } from '../common/AudioButton';
import { ScenarioIcon } from '../common/ScenarioIcon';
import { ConversationStage } from '../conversation/ConversationStage';
import type { DialogueLine, VocabWord } from '../../types';

interface TextSegment {
  type: 'text' | 'word';
  text: string;
  word?: VocabWord;
}

interface SelectedInspection {
  word: VocabWord;
  line: DialogueLine;
}

function segmentLineWithVocab(
  line: DialogueLine,
  vocabularies: VocabWord[],
  vocabById: Map<string, VocabWord>,
): TextSegment[] {
  const candidateMap = new Map<string, VocabWord>();

  for (const id of line.focusWordIds) {
    const word = vocabById.get(id);
    if (word && word.hanzi.trim().length > 0 && line.hanzi.includes(word.hanzi)) {
      candidateMap.set(word.hanzi, word);
    }
  }

  for (const word of vocabularies) {
    if (
      word.hanzi.trim().length > 0 &&
      !candidateMap.has(word.hanzi) &&
      line.hanzi.includes(word.hanzi)
    ) {
      candidateMap.set(word.hanzi, word);
    }
  }

  const candidates = Array.from(candidateMap.values()).sort(
    (a, b) => b.hanzi.length - a.hanzi.length,
  );

  if (candidates.length === 0) {
    return [{ type: 'text', text: line.hanzi }];
  }

  const segments: TextSegment[] = [];
  let cursor = 0;
  let plainBuffer = '';

  while (cursor < line.hanzi.length) {
    let matched: VocabWord | null = null;
    for (const candidate of candidates) {
      if (line.hanzi.startsWith(candidate.hanzi, cursor)) {
        matched = candidate;
        break;
      }
    }

    if (matched) {
      if (plainBuffer.length > 0) {
        segments.push({ type: 'text', text: plainBuffer });
        plainBuffer = '';
      }
      segments.push({ type: 'word', text: matched.hanzi, word: matched });
      cursor += matched.hanzi.length;
    } else {
      plainBuffer += line.hanzi[cursor];
      cursor += 1;
    }
  }

  if (plainBuffer.length > 0) {
    segments.push({ type: 'text', text: plainBuffer });
  }

  return segments;
}

export const DialogueReaderView: React.FC = () => {
  const {
    dialogues,
    vocabularies,
    progress,
    settings,
    selectedScenarioId,
    setSelectedScenarioId,
    setActiveTab,
    navigateWithContext,
    completeDialogue,
  } = useApp();

  const scenario = useMemo(
    () => dialogues.find((item) => item.id === selectedScenarioId) ?? null,
    [dialogues, selectedScenarioId],
  );

  const [showPinyin, setShowPinyin] = useState(settings.showPinyinByDefault);
  const [showTranslation, setShowTranslation] = useState(true);
  const [isPlayingAll, setIsPlayingAll] = useState(false);
  const [playingLineId, setPlayingLineId] = useState<string | null>(null);
  const [inspection, setInspection] = useState<SelectedInspection | null>(null);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [justCompleted, setJustCompleted] = useState(false);
  const playbackRunIdRef = useRef(0);
  const aiRequestIdRef = useRef(0);

  const vocabById = useMemo(() => {
    const map = new Map<string, VocabWord>();
    for (const word of vocabularies) {
      map.set(word.id, word);
    }
    return map;
  }, [vocabularies]);

  const speakerSides = useMemo(() => {
    const map = new Map<string, 'left' | 'right'>();
    if (!scenario) {
      return map;
    }
    let nextSide: 'left' | 'right' = 'left';
    for (const line of scenario.lines) {
      if (!map.has(line.speaker)) {
        map.set(line.speaker, nextSide);
        nextSide = nextSide === 'left' ? 'right' : 'left';
      }
    }
    return map;
  }, [scenario]);

  useEffect(() => {
    return () => {
      playbackRunIdRef.current += 1;
      aiRequestIdRef.current += 1;
      stopChineseAudio();
    };
  }, []);

  useEffect(() => {
    setInspection(null);
    setAiExplanation(null);
    setAiError(null);
    setJustCompleted(false);
    playbackRunIdRef.current += 1;
    aiRequestIdRef.current += 1;
    stopChineseAudio();
    setIsPlayingAll(false);
    setPlayingLineId(null);
  }, [selectedScenarioId]);

  const segmentedLinesMap = useMemo(() => {
    const map = new Map<string, TextSegment[]>();
    if (!scenario) {
      return map;
    }
    for (const line of scenario.lines) {
      map.set(line.id, segmentLineWithVocab(line, vocabularies, vocabById));
    }
    return map;
  }, [scenario, vocabularies, vocabById]);

  if (!scenario) {
    return (
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-8 text-center space-y-4">
        <p className="text-slate-600 font-bold">Không tìm thấy bài hội thoại được chọn.</p>
        <button
          type="button"
          onClick={() => setSelectedScenarioId(null)}
          className="btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-extrabold border-b-4 border-emerald-700 cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Quay lại danh sách</span>
        </button>
      </div>
    );
  }

  const isCompleted = progress.completedDialogueIds.includes(scenario.id);

  const handleTogglePlayAll = async () => {
    if (isPlayingAll) {
      playbackRunIdRef.current += 1;
      stopChineseAudio();
      setIsPlayingAll(false);
      setPlayingLineId(null);
      return;
    }

    const runId = playbackRunIdRef.current + 1;
    playbackRunIdRef.current = runId;
    setIsPlayingAll(true);

    for (const line of scenario.lines) {
      if (playbackRunIdRef.current !== runId) {
        break;
      }
      setPlayingLineId(line.id);
      try {
        await playChineseAudio({
          text: line.hanzi,
          audioPath: line.audioPath,
          audioBasePath: settings.audioBasePath,
          speechRate: settings.speechRate,
          voiceGender: settings.voiceGender,
          preferredVoiceName: settings.preferredVoiceName,
          speakerName: line.speaker,
          speakerRole: line.speakerRole,
          speakerSide: speakerSides.get(line.speaker) ?? 'left',
        });
      } catch {
        break;
      }
      if (playbackRunIdRef.current === runId) {
        await new Promise((resolve) => window.setTimeout(resolve, 350));
      }
    }

    if (playbackRunIdRef.current === runId) {
      setIsPlayingAll(false);
      setPlayingLineId(null);
    }
  };

  const handleSelectWord = (word: VocabWord, line: DialogueLine) => {
    aiRequestIdRef.current += 1;
    setInspection({ word, line });
    setAiExplanation(null);
    setAiLoading(false);
    setAiError(null);
  };

  const handleAskGemini = async () => {
    const activeAiConfig = resolveActiveAiConfig(settings);
    if (!inspection || !hasConfiguredAiKey(settings)) {
      return;
    }
    const requestId = aiRequestIdRef.current + 1;
    aiRequestIdRef.current = requestId;
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await explainWordInContextWithGemini({
        aiConfig: activeAiConfig,
        hanzi: inspection.word.hanzi,
        pinyin: inspection.word.pinyin,
        meaning: inspection.word.meaning,
        sentence: inspection.line.hanzi,
        scenarioTitle: scenario.title,
      });
      if (aiRequestIdRef.current === requestId) {
        setAiExplanation(response);
      }
    } catch (error) {
      if (aiRequestIdRef.current === requestId) {
        const message =
          error instanceof Error
            ? error.message
            : `Không thể kết nối ${getAiProviderLabel(activeAiConfig.provider)}. Vui lòng thử lại.`;
        setAiError(message);
      }
    } finally {
      if (aiRequestIdRef.current === requestId) {
        setAiLoading(false);
      }
    }
  };

  const handleCompleteDialogue = () => {
    completeDialogue(scenario.id);
    setJustCompleted(true);
  };

  const renderInspectorContent = (selected: SelectedInspection) => {
    const { word, line } = selected;
    const hasApiKey = hasConfiguredAiKey(settings);

    return (
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                {word.hskLevel}
              </span>
              {word.partOfSpeech && (
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-sky-100 text-sky-700 border border-sky-200">
                  {word.partOfSpeech}
                </span>
              )}
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-600">
                {word.category}
              </span>
            </div>
            <div className="font-hanzi text-4xl font-black text-slate-900">{word.hanzi}</div>
            <div className="text-base font-extrabold text-emerald-600 mt-0.5">{word.pinyin}</div>
          </div>
          <button
            type="button"
            onClick={() => setInspection(null)}
            aria-label="Đóng bảng tra từ"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <AudioButton
            text={word.hanzi}
            audioPath={word.audioPath}
            size="md"
            variant="primary"
            label="Phát âm chuẩn"
          />
          <AudioButton
            text={word.hanzi}
            audioPath={word.audioPath}
            size="md"
            variant="pill"
            speechRate={0.75}
            label="Chậm 0.75x"
          />
        </div>

        <div className="bg-emerald-50 rounded-2xl border-2 border-emerald-200 p-4">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
            Nghĩa tiếng Việt
          </div>
          <div className="text-lg font-black text-slate-900">{word.meaning}</div>
        </div>

        {word.exampleSentence && (
          <div className="bg-slate-50 rounded-2xl border-2 border-slate-200 p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Câu ví dụ mẫu
              </span>
              <AudioButton text={word.exampleSentence} size="sm" variant="subtle" />
            </div>
            <p className="font-hanzi text-base font-bold text-slate-800">{word.exampleSentence}</p>
            {word.examplePinyin && (
              <p className="text-xs font-bold text-emerald-600">{word.examplePinyin}</p>
            )}
            {word.exampleMeaning && (
              <p className="text-xs font-semibold text-slate-600">{word.exampleMeaning}</p>
            )}
          </div>
        )}

        {(word.contextNotes || line.contextTip) && (
          <div className="bg-amber-50 rounded-2xl border-2 border-amber-200 p-4 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <Lightbulb size={14} />
              <span>Ghi chú ngữ cảnh</span>
            </div>
            {word.contextNotes && (
              <p className="text-sm font-semibold text-amber-950 leading-relaxed">
                {word.contextNotes}
              </p>
            )}
            {line.contextTip && (
              <p className="text-xs font-semibold text-amber-900 bg-white/70 rounded-xl px-3 py-2 border border-amber-200">
                <span className="font-extrabold">Trong câu này: </span>
                {line.contextTip}
              </p>
            )}
          </div>
        )}

        <div className="bg-violet-50/70 rounded-2xl border-2 border-violet-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-800">
              <Sparkles size={14} />
              <span>Trợ lý ngữ cảnh Gemini AI</span>
            </span>
          </div>

          {hasApiKey ? (
            <>
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleAskGemini}
                className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-violet-500 hover:bg-violet-400 disabled:opacity-60 text-white font-extrabold text-sm border-b-4 border-violet-700 cursor-pointer"
              >
                {aiLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Đang phân tích ngữ cảnh...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Giải thích sâu bằng Gemini AI</span>
                  </>
                )}
              </button>
              {aiError && (
                <div className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3">
                  {aiError}
                </div>
              )}
              {aiExplanation && (
                <div className="text-sm font-medium text-slate-700 bg-white rounded-xl border border-violet-200 p-3.5 whitespace-pre-line leading-relaxed max-h-64 overflow-y-auto">
                  {aiExplanation}
                </div>
              )}
            </>
          ) : (
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-violet-900">
                Thêm Gemini API Key trong phần Cài đặt để mở khóa giải thích sắc thái, ngữ pháp và ví dụ mở rộng theo câu hội thoại.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                className="btn-gamified inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-violet-100 text-violet-700 font-extrabold text-xs border-2 border-violet-300 cursor-pointer"
              >
                <Settings size={14} />
                <span>Mở Cài đặt API Key</span>
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => navigateWithContext('flashcards', { focusWordId: word.id })}
          className="btn-gamified w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold text-sm border-b-4 border-emerald-700 cursor-pointer"
        >
          <Layers size={16} />
          <span>Luyện từ này trong Flashcards</span>
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 md:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedScenarioId(null)}
              className="btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-sm border-2 border-slate-200 cursor-pointer"
            >
              <ArrowLeft size={16} />
              <span>Danh sách</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <ScenarioIcon icon={scenario.icon} className="w-5 h-5 text-emerald-600" />
                <h1 className="text-lg md:text-2xl font-black text-slate-800 leading-tight">
                  {scenario.title}
                </h1>
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {scenario.difficulty}
                </span>
              </div>
              <p className="font-hanzi text-xs md:text-sm font-bold text-emerald-600 mt-0.5">
                {scenario.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCompleteDialogue}
            className={`btn-gamified inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-sm border-b-4 cursor-pointer ${
              isCompleted
                ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                : 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700'
            }`}
          >
            <CheckCircle2 size={17} />
            <span>
              {isCompleted
                ? 'Đã hoàn thành bài này'
                : 'Hoàn thành bài hội thoại'}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleTogglePlayAll}
            className={`btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-extrabold border-b-4 cursor-pointer ${
              isPlayingAll
                ? 'bg-rose-500 hover:bg-rose-400 text-white border-rose-700'
                : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700'
            }`}
          >
            {isPlayingAll ? <Square size={15} className="fill-current" /> : <Play size={15} className="fill-current" />}
            <span>{isPlayingAll ? 'Dừng phát hội thoại' : 'Nghe toàn bộ hội thoại'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPinyin((prev) => !prev)}
            className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
              showPinyin
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-slate-50 text-slate-600 border-slate-200'
            }`}
          >
            {showPinyin ? <Eye size={15} /> : <EyeOff size={15} />}
            <span>Pinyin: {showPinyin ? 'Hiện' : 'Ẩn'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranslation((prev) => !prev)}
            className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
              showTranslation
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : 'bg-slate-50 text-slate-600 border-slate-200'
            }`}
          >
            <Languages size={15} />
            <span>Dịch Việt: {showTranslation ? 'Hiện' : 'Ẩn'}</span>
          </button>

          <span className="ml-auto text-xs font-bold text-slate-400 hidden sm:inline">
            Mẹo: Nhấn vào các chữ Hán có gạch chân xanh để tra nghĩa tức thì
          </span>
        </div>

        {justCompleted && (
          <div className="bg-emerald-50 border-2 border-emerald-300 rounded-xl px-4 py-3 text-sm font-extrabold text-emerald-800 flex items-center gap-2">
            <Sparkles size={17} className="text-emerald-600 shrink-0" />
            <span>Tuyệt vời! Tiến độ hội thoại của bạn đã được ghi nhận.</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-12">
          {(() => {
            const visuals = resolveScenarioVisuals({
              id: scenario.id,
              title: scenario.title,
              category: scenario.category,
            });
            const partnerLine =
              scenario.lines.find((line) => (speakerSides.get(line.speaker) ?? 'left') === 'left') ??
              scenario.lines[0];
            const learnerLine = scenario.lines.find(
              (line) => (speakerSides.get(line.speaker) ?? 'left') === 'right',
            );
            const activeLine = playingLineId
              ? scenario.lines.find((line) => line.id === playingLineId)
              : null;
            const activeSpeaker: 'partner' | 'learner' | null = activeLine
              ? (speakerSides.get(activeLine.speaker) ?? 'left') === 'right'
                ? 'learner'
                : 'partner'
              : null;
            return (
              <ConversationStage
                visuals={visuals}
                settingText={scenario.description}
                partnerName={partnerLine?.speaker ?? 'Người đối thoại'}
                partnerRole={partnerLine?.speakerRole || 'Nhân vật'}
                learnerName={learnerLine?.speaker ?? 'Bạn'}
                learnerRole={learnerLine?.speakerRole || 'Người học'}
                activeSpeaker={activeSpeaker}
                statusHint={
                  activeLine
                    ? `${activeLine.speaker} đang nói...`
                    : 'Bấm nghe từng câu hoặc nghe cả đoạn'
                }
              />
            );
          })()}
        </div>

        <div className="lg:col-span-7 space-y-4">
          {scenario.lines.map((line) => {
            const side = speakerSides.get(line.speaker) ?? 'left';
            const isRight = side === 'right';
            const isCurrentlyPlaying = playingLineId === line.id;
            const segments = segmentedLinesMap.get(line.id) ?? [];
            const visuals = resolveScenarioVisuals({
              id: scenario.id,
              title: scenario.title,
              category: scenario.category,
            });
            const avatarSrc = resolveDialogueSpeakerAvatar({
              speaker: line.speaker,
              side,
              visuals,
            });

            return (
              <div
                key={line.id}
                className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`w-full max-w-[92%] rounded-2xl border-2 p-4 md:p-5 transition-all ${
                    isCurrentlyPlaying
                      ? 'ring-2 ring-sky-400 border-sky-400 bg-sky-50/70 shadow-md'
                      : isRight
                        ? 'bg-sky-50/60 border-sky-200 rounded-tr-sm'
                        : 'bg-white border-slate-200 rounded-tl-sm shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={avatarSrc}
                        alt={line.speaker}
                        className="w-8 h-8 rounded-xl object-cover border-2 border-white shadow-sm shrink-0"
                      />
                      <div>
                        <span className="text-sm font-black text-slate-800">{line.speaker}</span>
                        {line.speakerRole && (
                          <span className="ml-2 text-xs font-bold text-slate-400">
                            {line.speakerRole}
                          </span>
                        )}
                      </div>
                    </div>
                    <AudioButton
                      text={line.hanzi}
                      audioPath={line.audioPath}
                      size="sm"
                      variant="subtle"
                      speakerName={line.speaker}
                      speakerRole={line.speakerRole}
                      speakerSide={side}
                    />
                  </div>

                  <p className="font-hanzi text-xl md:text-2xl font-bold text-slate-900 leading-loose">
                    {segments.map((segment, index) => {
                      if (segment.type === 'word' && segment.word) {
                        const targetWord = segment.word;
                        const isSelected =
                          inspection?.word.id === targetWord.id &&
                          inspection.line.id === line.id;
                        return (
                          <span
                            key={`${line.id}-seg-${index}`}
                            role="button"
                            tabIndex={0}
                            onClick={() => handleSelectWord(targetWord, line)}
                            onKeyDown={(event) => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                handleSelectWord(targetWord, line);
                              }
                            }}
                            className={`vocab-underline ${
                              isSelected ? 'vocab-underline-active' : ''
                            }`}
                          >
                            {segment.text}
                          </span>
                        );
                      }
                      return <React.Fragment key={`${line.id}-seg-${index}`}>{segment.text}</React.Fragment>;
                    })}
                  </p>

                  {showPinyin && (
                    <p className="text-sm font-bold text-emerald-700 mt-2">{line.pinyin}</p>
                  )}

                  {showTranslation && (
                    <p className="text-sm font-semibold text-slate-600 mt-1">{line.translation}</p>
                  )}

                  {line.contextTip && (
                    <div className="mt-3 inline-flex items-start gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                      <Lightbulb size={13} className="shrink-0 mt-0.5 text-amber-600" />
                      <span>{line.contextTip}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[128px]">
          <div className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 p-5 shadow-xs">
            {inspection ? (
              renderInspectorContent(inspection)
            ) : (
              <div className="py-10 text-center space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-emerald-500 flex items-center justify-center mx-auto">
                  <BookOpen size={30} />
                </div>
                <h3 className="text-lg font-black text-slate-800">
                  Bảng Tra Từ Ngữ Cảnh
                </h3>
                <p className="text-sm text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Nhấn vào bất kỳ từ tiếng Trung nào có{' '}
                  <span className="vocab-underline font-hanzi font-bold text-slate-800">
                    gạch chân xanh
                  </span>{' '}
                  trong hội thoại để xem nghĩa, nghe phát âm chậm 0.75x và hỏi Gemini AI.
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 pt-2">
                  <MessageCircle size={14} />
                  <span>{scenario.vocabularyIds.length} từ vựng trọng tâm trong bài</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {inspection && (
        <div
          className="lg:hidden fixed inset-x-0 bottom-0 z-50 p-3 bg-slate-900/40 backdrop-blur-xs"
          onClick={() => setInspection(null)}
        >
          <div
            className="bg-white rounded-3xl border-2 border-emerald-300 shadow-2xl p-5 max-h-[82vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {renderInspectorContent(inspection)}
          </div>
        </div>
      )}
    </div>
  );
};
