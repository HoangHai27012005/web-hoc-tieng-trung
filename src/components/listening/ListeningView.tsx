import React, { useEffect, useMemo, useState } from 'react';
import {
  Headphones,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Trophy,
  Keyboard,
  Volume2,
  Filter,
  Radio,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { generateListeningExercises } from '../../services/quizGeneratorService';
import { playChineseAudio, stopChineseAudio } from '../../services/audioService';
import { AudioButton } from '../common/AudioButton';
import { getScenarioEmoji } from '../common/ScenarioIcon';
import { PassiveListeningPanel } from './PassiveListeningPanel';
import type { HskLevel, ListeningExercise } from '../../types';

type ListeningLevelFilter = 'ALL' | HskLevel;
type ListeningMode = 'cloze' | 'passive';

const LISTENING_LEVELS: { value: ListeningLevelFilter; label: string }[] = [
  { value: 'ALL', label: 'Tất cả' },
  { value: 'HSK1', label: 'HSK 1' },
  { value: 'HSK2', label: 'HSK 2' },
  { value: 'HSK3', label: 'HSK 3' },
  { value: 'HSK4', label: 'HSK 4' },
  { value: 'HSK5', label: 'HSK 5' },
  { value: 'HSK6', label: 'HSK 6' },
  { value: 'Custom', label: 'Tự tạo' },
];

export const ListeningView: React.FC = () => {
  const { dialogues, vocabularies, settings } = useApp();
  const [listeningMode, setListeningMode] = useState<ListeningMode>('cloze');
  const [levelFilter, setLevelFilter] = useState<ListeningLevelFilter>('ALL');
  const [scenarioFilter, setScenarioFilter] = useState<string>('ALL');
  const [exercises, setExercises] = useState<ListeningExercise[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedWord, setSelectedWord] = useState('');
  const [typedInput, setTypedInput] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionSeed, setSessionSeed] = useState(0);

  const levelScenarioCounts = useMemo(() => {
    const counts: Record<ListeningLevelFilter, number> = {
      ALL: dialogues.length,
      HSK1: 0,
      HSK2: 0,
      HSK3: 0,
      HSK4: 0,
      HSK5: 0,
      HSK6: 0,
      Custom: 0,
    };
    for (const scenario of dialogues) {
      counts[scenario.difficulty] = (counts[scenario.difficulty] ?? 0) + 1;
    }
    return counts;
  }, [dialogues]);

  const visibleDialogues = useMemo(
    () =>
      levelFilter === 'ALL'
        ? dialogues
        : dialogues.filter((scenario) => scenario.difficulty === levelFilter),
    [dialogues, levelFilter],
  );

  const generatedList = useMemo(
    () =>
      generateListeningExercises({
        dialogues,
        vocabularies,
        scenarioId: scenarioFilter === 'ALL' ? undefined : scenarioFilter,
        difficulty: levelFilter === 'ALL' ? undefined : levelFilter,
      }),
    [dialogues, vocabularies, scenarioFilter, levelFilter, sessionSeed],
  );

  useEffect(() => {
    setExercises(generatedList);
    setCurrentIndex(0);
    setSelectedWord('');
    setTypedInput('');
    setIsChecked(false);
    setIsCorrect(false);
    setCorrectCount(0);
    setAnsweredCount(0);
    setSessionDone(false);
  }, [generatedList]);

  const currentExercise = exercises[currentIndex] ?? null;
  const activeAnswer = (typedInput.trim() || selectedWord).trim();

  useEffect(() => {
    if (listeningMode !== 'cloze' || !settings.autoPlayAudio || !currentExercise || sessionDone) {
      return;
    }
    void playChineseAudio({
      text: currentExercise.fullHanzi,
      audioPath: currentExercise.audioPath,
      audioBasePath: settings.audioBasePath,
      speechRate: settings.speechRate,
      voiceGender: settings.voiceGender,
      preferredVoiceName: settings.preferredVoiceName,
    });
    return () => {
      stopChineseAudio();
    };
  }, [
    listeningMode,
    settings.autoPlayAudio,
    settings.audioBasePath,
    settings.speechRate,
    settings.voiceGender,
    settings.preferredVoiceName,
    currentExercise?.id,
    sessionDone,
  ]);

  const handleSelectChip = (chip: string) => {
    if (isChecked) {
      return;
    }
    setSelectedWord(chip);
    setTypedInput(chip);
  };

  const handleInputChange = (value: string) => {
    if (isChecked) {
      return;
    }
    setTypedInput(value);
    setSelectedWord('');
  };

  const handleCheckAnswer = () => {
    if (!currentExercise || !activeAnswer || isChecked) {
      return;
    }
    const matched = activeAnswer === currentExercise.missingWord.trim();
    setIsCorrect(matched);
    setIsChecked(true);
    setAnsweredCount((prev) => prev + 1);
    if (matched) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= exercises.length) {
      setSessionDone(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedWord('');
    setTypedInput('');
    setIsChecked(false);
    setIsCorrect(false);
  };

  const handleRestart = () => {
    setSessionSeed((prev) => prev + 1);
  };

  const progressPercent =
    exercises.length > 0
      ? Math.round(((sessionDone ? exercises.length : currentIndex) / exercises.length) * 100)
      : 0;

  const accuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  const renderMaskedSentence = (exercise: ListeningExercise) => {
    const parts = exercise.maskedHanzi.split(/_{2,}/);
    if (parts.length < 2) {
      return <span className="font-hanzi text-2xl md:text-3xl font-black text-slate-800">{exercise.maskedHanzi}</span>;
    }
    const slotText = isChecked
      ? exercise.missingWord
      : activeAnswer || '____';

    const slotStyle = isChecked
      ? isCorrect
        ? 'bg-emerald-100 text-emerald-800 border-emerald-400'
        : 'bg-rose-100 text-rose-800 border-rose-400'
      : activeAnswer
        ? 'bg-sky-100 text-sky-800 border-sky-400'
        : 'bg-amber-50 text-amber-500 border-amber-300 border-dashed';

    return (
      <div className="font-hanzi text-2xl md:text-3xl font-black text-slate-800 leading-relaxed flex flex-wrap items-center justify-center gap-1.5">
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            {part && <span>{part}</span>}
            {idx < parts.length - 1 && (
              <span
                className={`inline-flex items-center justify-center min-w-[78px] px-3 py-1 rounded-xl border-2 text-2xl md:text-3xl transition-colors ${slotStyle}`}
              >
                {slotText}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center gap-2.5 bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-xs">
        <button
          type="button"
          onClick={() => {
            stopChineseAudio();
            setListeningMode('cloze');
          }}
          className={`btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer ${
            listeningMode === 'cloze'
              ? 'bg-sky-500 text-white border-b-4 border-sky-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Headphones size={16} />
          <span>Nghe &amp; Điền từ</span>
        </button>
        <button
          type="button"
          onClick={() => {
            stopChineseAudio();
            setListeningMode('passive');
          }}
          className={`btn-gamified flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-black cursor-pointer ${
            listeningMode === 'passive'
              ? 'bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-xs'
              : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100'
          }`}
        >
          <Radio size={16} />
          <span>Nghe thụ động</span>
        </button>
      </div>

      {listeningMode === 'passive' ? (
        <PassiveListeningPanel />
      ) : (
        <>
      <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 rounded-2xl p-6 text-white shadow-md border-b-4 border-sky-700">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider mb-2">
              <Headphones size={14} />
              <span>Luyện nghe điền khuyết ngữ cảnh</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight">
              Luyện Nghe &amp; Điền Từ
            </h1>
            <p className="text-sky-100 text-sm md:text-base mt-1 font-medium">
              Nghe câu hội thoại ở tốc độ chuẩn hoặc chậm 0.7x, rồi chọn thẻ từ hoặc gõ trực tiếp chữ Hán còn thiếu.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-white/15 rounded-xl px-4 py-2.5 text-center border border-white/20">
              <div className="text-xl font-black">
                {correctCount}/{exercises.length}
              </div>
              <div className="text-[11px] font-bold text-sky-100">Câu đúng</div>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-2.5 text-center border border-white/20">
              <div className="text-xl font-black">{accuracyPercent}%</div>
              <div className="text-[11px] font-bold text-sky-100">Tỉ lệ chính xác</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border-2 border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1">
            Cấp học:
          </span>
          {LISTENING_LEVELS.map((lvl) => {
            const isActive = levelFilter === lvl.value;
            const count = levelScenarioCounts[lvl.value];
            return (
              <button
                key={lvl.value}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl.value);
                  setScenarioFilter('ALL');
                }}
                className={`btn-gamified inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-white border-sky-700 border-b-4 shadow-xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{lvl.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[11px] ${
                    isActive ? 'bg-white/25 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-sky-500 shrink-0" />
            <label htmlFor="listening-scenario-select" className="text-sm font-extrabold text-slate-700">
              Chọn tình huống luyện nghe:
            </label>
          </div>
          <select
            id="listening-scenario-select"
            value={scenarioFilter}
            onChange={(event) => setScenarioFilter(event.target.value)}
            className="px-3.5 py-2 rounded-xl border-2 border-slate-200 bg-slate-50 text-sm font-bold text-slate-700 focus:border-sky-500 focus:outline-none cursor-pointer"
          >
            <option value="ALL">Tất cả tình huống ({visibleDialogues.length})</option>
            {visibleDialogues.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>
                {getScenarioEmoji(scenario.icon)} {scenario.title} ({scenario.difficulty})
              </option>
            ))}
          </select>
        </div>

        {exercises.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
              <span>
                Câu {Math.min(currentIndex + 1, exercises.length)} / {exercises.length}
              </span>
              <span className="text-sky-600">{progressPercent}% hoàn thành</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {sessionDone ? (
        <div className="bg-white rounded-2xl border-2 border-sky-200 border-b-4 p-8 md:p-10 text-center space-y-5 shadow-sm">
          <div className="w-20 h-20 rounded-3xl bg-amber-100 border-2 border-amber-300 text-amber-500 flex items-center justify-center mx-auto">
            <Trophy size={40} />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-2xl md:text-3xl font-black text-slate-800">
              Hoàn thành phiên luyện nghe!
            </h2>
            <p className="text-slate-600 font-semibold">
              Bạn nghe đúng{' '}
              <span className="text-emerald-600 font-black">
                {correctCount} / {exercises.length}
              </span>{' '}
              câu với tỉ lệ chính xác{' '}
              <span className="text-sky-600 font-black">
                {exercises.length > 0 ? Math.round((correctCount / exercises.length) * 100) : 0}%
              </span>
              .
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto">
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-emerald-700">
                {correctCount}/{exercises.length}
              </div>
              <div className="text-xs font-bold text-emerald-600">Câu đúng</div>
            </div>
            <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-3.5">
              <div className="text-2xl font-black text-sky-700">
                {exercises.length > 0 ? Math.round((correctCount / exercises.length) * 100) : 0}%
              </div>
              <div className="text-xs font-bold text-sky-600">Tỉ lệ chính xác</div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="btn-gamified inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black border-b-4 border-sky-700 cursor-pointer"
          >
            <RotateCcw size={18} />
            <span>Luyện nghe lại</span>
          </button>
        </div>
      ) : !currentExercise ? (
        <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-10 text-center space-y-3">
          <div className="text-4xl">🎧</div>
          <h3 className="text-lg font-black text-slate-800">
            Chưa có bài tập nghe cho tình huống này
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Hãy chọn tình huống khác hoặc chuyển sang chế độ Tất cả tình huống để bắt đầu luyện nghe.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-6 md:p-8 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-800 border border-amber-200 text-xs font-black">
                {currentExercise.difficulty}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 text-xs font-extrabold">
                <Sparkles size={13} />
                <span>{currentExercise.scenarioTitle}</span>
              </span>
            </div>
            <span className="text-xs font-bold text-slate-500">
              Người nói: <strong className="text-slate-700">{currentExercise.speaker}</strong>
            </span>
          </div>

          <div className="bg-gradient-to-br from-sky-50 to-indigo-50/70 rounded-2xl border-2 border-sky-200 p-5 text-center space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-sky-700">
              <Volume2 size={15} />
              <span>Nghe câu hội thoại và điền từ còn thiếu</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <AudioButton
                text={currentExercise.fullHanzi}
                audioPath={currentExercise.audioPath}
                size="lg"
                variant="primary"
                speechRate={1.0}
                label="Nghe chuẩn (1.0x)"
              />
              <AudioButton
                text={currentExercise.fullHanzi}
                audioPath={currentExercise.audioPath}
                size="lg"
                variant="pill"
                speechRate={0.7}
                label="Nghe chậm (0.7x)"
              />
            </div>
          </div>

          <div className="py-2 text-center">{renderMaskedSentence(currentExercise)}</div>

          <div className="space-y-3">
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Chọn từ trong ngân hàng từ
            </div>
            <div className="flex flex-wrap gap-2.5">
              {currentExercise.wordBank.map((chip) => {
                const isSelected = activeAnswer === chip;
                const isAnswerChip = isChecked && chip === currentExercise.missingWord;
                const chipClass = isChecked
                  ? isAnswerChip
                    ? 'bg-emerald-500 text-white border-emerald-700'
                    : isSelected
                      ? 'bg-rose-500 text-white border-rose-700'
                      : 'bg-slate-100 text-slate-400 border-slate-200'
                  : isSelected
                    ? 'bg-sky-500 text-white border-sky-700 shadow-xs'
                    : 'bg-white hover:bg-sky-50 text-slate-800 border-slate-200 hover:border-sky-300';

                return (
                  <button
                    key={chip}
                    type="button"
                    disabled={isChecked}
                    onClick={() => handleSelectChip(chip)}
                    className={`btn-gamified font-hanzi text-lg font-extrabold px-5 py-2.5 rounded-2xl border-2 border-b-4 cursor-pointer disabled:cursor-default ${chipClass}`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="listening-hanzi-input"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-400"
            >
              <Keyboard size={14} />
              <span>Hoặc gõ trực tiếp chữ Hán</span>
            </label>
            <input
              id="listening-hanzi-input"
              type="text"
              disabled={isChecked}
              value={typedInput}
              onChange={(event) => handleInputChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !isChecked && activeAnswer) {
                  handleCheckAnswer();
                }
              }}
              placeholder="Nhập chữ Hán bạn nghe được..."
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-sky-500 focus:outline-none font-hanzi text-lg font-bold text-slate-800 bg-slate-50 focus:bg-white disabled:opacity-60"
            />
          </div>

          {isChecked && (
            <div
              className={`rounded-2xl border-2 p-5 space-y-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 font-black text-base">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 size={20} className="text-emerald-600" />
                      <span>Chính xác! Làm tốt lắm!</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={20} className="text-rose-600" />
                      <span>
                        Chưa chính xác! Đáp án đúng là{' '}
                        <span className="font-hanzi underline">{currentExercise.missingWord}</span>
                      </span>
                    </>
                  )}
                </div>
                <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-slate-700">
                  {currentExercise.missingWordPinyin} · {currentExercise.missingWordMeaning}
                </span>
              </div>
              <div className="pt-2 border-t border-black/10 space-y-1 text-sm">
                <p className="font-hanzi font-extrabold text-base text-slate-900">
                  {currentExercise.fullHanzi}
                </p>
                <p className="font-bold text-emerald-700">{currentExercise.fullPinyin}</p>
                <p className="font-semibold text-slate-700">{currentExercise.translation}</p>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-1">
            {!isChecked ? (
              <button
                type="button"
                disabled={!activeAnswer}
                onClick={handleCheckAnswer}
                className="btn-gamified px-8 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 text-white font-black text-base border-b-4 border-emerald-700 cursor-pointer disabled:cursor-not-allowed"
              >
                Kiểm tra đáp án
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn-gamified inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-black text-base border-b-4 border-sky-700 cursor-pointer"
              >
                <span>{currentIndex + 1 >= exercises.length ? 'Xem tổng kết' : 'Câu tiếp theo'}</span>
                <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
