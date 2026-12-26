import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Shuffle,
  Sun,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getDueWords, getWeakWords } from '../../services/srsService';
import { playChineseAudio, stopChineseAudio } from '../../services/audioService';
import type { HskLevel } from '../../types';

type SourceMode = 'due' | 'weak' | 'vocab-level' | 'dialogue-level';
type SequenceMode = 'zh-slow-normal-vi' | 'zh-only';
type RepeatCount = 1 | 2 | 3;
type PauseDurationMs = 1000 | 2000 | 3000;
type PlaybackStatus = 'idle' | 'paused' | 'slow' | 'normal' | 'vi' | 'pause';

interface PassiveItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  audioPath?: string;
  badge: string;
  secondary?: string;
  exampleHanzi?: string;
  exampleMeaning?: string;
}

interface WakeLockSentinelLike {
  release: () => Promise<void>;
}

const HSK_LEVEL_CHOICES: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'];
const MAX_VOCAB_ITEMS = 200;

function shuffleList<T>(items: T[]): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function getStatusLabel(status: PlaybackStatus): string {
  switch (status) {
    case 'slow':
      return 'Đang phát chậm...';
    case 'normal':
      return 'Đang phát chuẩn...';
    case 'vi':
      return 'Đang đọc nghĩa...';
    case 'pause':
      return 'Nghỉ giữa câu...';
    case 'paused':
      return 'Đã tạm dừng';
    default:
      return 'Sẵn sàng phát rảnh tay';
  }
}

export const PassiveListeningPanel: React.FC = () => {
  const { vocabularies, dialogues, progress, settings } = useApp();

  const [sourceMode, setSourceMode] = useState<SourceMode>('due');
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>('HSK1');
  const [randomizeVocab, setRandomizeVocab] = useState(false);
  const [repeatCount, setRepeatCount] = useState<RepeatCount>(1);
  const [sequenceMode, setSequenceMode] = useState<SequenceMode>('zh-slow-normal-vi');
  const [pauseMs, setPauseMs] = useState<PauseDurationMs>(2000);
  const [readViMeaning, setReadViMeaning] = useState(true);
  const [keepAwake, setKeepAwake] = useState(false);
  const [wakeLockSupported, setWakeLockSupported] = useState(false);

  const [queue, setQueue] = useState<PassiveItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [status, setStatus] = useState<PlaybackStatus>('idle');

  const runTokenRef = useRef(0);
  const timeoutRef = useRef<number | null>(null);
  const wakeLockRef = useRef<WakeLockSentinelLike | null>(null);
  const queueRef = useRef<PassiveItem[]>([]);
  const optionsRef = useRef({
    repeatCount,
    sequenceMode,
    pauseMs,
    readViMeaning,
    audioBasePath: settings.audioBasePath,
    voiceGender: settings.voiceGender,
    preferredVoiceName: settings.preferredVoiceName,
  });

  useEffect(() => {
    setWakeLockSupported(
      typeof navigator !== 'undefined' && 'wakeLock' in navigator,
    );
  }, []);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    optionsRef.current = {
      repeatCount,
      sequenceMode,
      pauseMs,
      readViMeaning,
      audioBasePath: settings.audioBasePath,
      voiceGender: settings.voiceGender,
      preferredVoiceName: settings.preferredVoiceName,
    };
  }, [
    repeatCount,
    sequenceMode,
    pauseMs,
    readViMeaning,
    settings.audioBasePath,
    settings.voiceGender,
    settings.preferredVoiceName,
  ]);

  const dueCount = useMemo(() => getDueWords(vocabularies).length, [vocabularies]);
  const weakCount = useMemo(
    () => getWeakWords(vocabularies, progress.missedWordIds).length,
    [vocabularies, progress.missedWordIds],
  );

  const buildQueue = useCallback((): PassiveItem[] => {
    if (sourceMode === 'due') {
      return getDueWords(vocabularies).map((word) => ({
        id: `due-${word.id}`,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        meaning: word.meaning,
        audioPath: word.audioPath,
        badge: word.hskLevel,
        secondary: word.category,
        exampleHanzi: word.exampleSentence,
        exampleMeaning: word.exampleMeaning,
      }));
    }

    if (sourceMode === 'weak') {
      return getWeakWords(vocabularies, progress.missedWordIds).map((word) => ({
        id: `weak-${word.id}`,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        meaning: word.meaning,
        audioPath: word.audioPath,
        badge: word.hskLevel,
        secondary: 'Từ hay quên',
        exampleHanzi: word.exampleSentence,
        exampleMeaning: word.exampleMeaning,
      }));
    }

    if (sourceMode === 'vocab-level') {
      const filtered = vocabularies.filter((word) => word.hskLevel === selectedLevel);
      const selected = randomizeVocab
        ? shuffleList(filtered).slice(0, MAX_VOCAB_ITEMS)
        : filtered.slice(0, MAX_VOCAB_ITEMS);
      return selected.map((word) => ({
        id: `vocab-${word.id}`,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        meaning: word.meaning,
        audioPath: word.audioPath,
        badge: word.hskLevel,
        secondary: word.category,
        exampleHanzi: word.exampleSentence,
        exampleMeaning: word.exampleMeaning,
      }));
    }

    const matchingDialogues = dialogues.filter(
      (scenario) => scenario.difficulty === selectedLevel,
    );
    const items: PassiveItem[] = [];
    for (const scenario of matchingDialogues) {
      for (const line of scenario.lines) {
        items.push({
          id: `dlg-${scenario.id}-${line.id}`,
          hanzi: line.hanzi,
          pinyin: line.pinyin,
          meaning: line.translation,
          audioPath: line.audioPath,
          badge: scenario.difficulty,
          secondary: `${scenario.title} · ${line.speaker}`,
        });
      }
    }
    return items;
  }, [sourceMode, selectedLevel, randomizeVocab, vocabularies, dialogues, progress.missedWordIds]);

  const releaseWakeLock = useCallback(async () => {
    const sentinel = wakeLockRef.current;
    wakeLockRef.current = null;
    if (!sentinel) {
      return;
    }
    try {
      await sentinel.release();
    } catch {
      void 0;
    }
  }, []);

  const acquireWakeLock = useCallback(async () => {
    if (!keepAwake) {
      return;
    }
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
      };
      if (nav.wakeLock && !wakeLockRef.current) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
    } catch {
      void 0;
    }
  }, [keepAwake]);

  const clearPendingTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopPlayback = useCallback(
    (nextStatus: PlaybackStatus) => {
      runTokenRef.current += 1;
      clearPendingTimeout();
      stopChineseAudio();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      setStatus(nextStatus);
      void releaseWakeLock();
    },
    [clearPendingTimeout, releaseWakeLock],
  );

  useEffect(() => {
    stopPlayback('idle');
    const nextQueue = buildQueue();
    setQueue(nextQueue);
    setCurrentIndex(0);
  }, [sourceMode, selectedLevel, randomizeVocab]);

  useEffect(() => {
    if (keepAwake && isPlaying) {
      void acquireWakeLock();
    } else if (!keepAwake || !isPlaying) {
      void releaseWakeLock();
    }
  }, [keepAwake, isPlaying, acquireWakeLock, releaseWakeLock]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && keepAwake && isPlaying) {
        void acquireWakeLock();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [keepAwake, isPlaying, acquireWakeLock]);

  useEffect(() => {
    return () => {
      runTokenRef.current += 1;
      clearPendingTimeout();
      stopChineseAudio();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      void releaseWakeLock();
    };
  }, [clearPendingTimeout, releaseWakeLock]);

  const sleepWithToken = useCallback(
    (ms: number, token: number): Promise<boolean> => {
      return new Promise((resolve) => {
        if (runTokenRef.current !== token) {
          resolve(false);
          return;
        }
        clearPendingTimeout();
        timeoutRef.current = window.setTimeout(() => {
          timeoutRef.current = null;
          resolve(runTokenRef.current === token);
        }, ms);
      });
    },
    [clearPendingTimeout],
  );

  const speakVietnamese = useCallback(
    (text: string, token: number): Promise<void> => {
      if (
        runTokenRef.current !== token ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        !text.trim()
      ) {
        return Promise.resolve();
      }

      return new Promise((resolve) => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'vi-VN';
        utterance.rate = 0.98;

        const voices = window.speechSynthesis.getVoices();
        const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
        if (viVoice) {
          utterance.voice = viVoice;
        }

        let settled = false;
        const finish = () => {
          if (settled) {
            return;
          }
          settled = true;
          clearPendingTimeout();
          resolve();
        };

        utterance.onend = finish;
        utterance.onerror = finish;

        clearPendingTimeout();
        timeoutRef.current = window.setTimeout(finish, 9000);
        window.speechSynthesis.speak(utterance);
      });
    },
    [clearPendingTimeout],
  );

  const startLoopFrom = useCallback(
    async (startIdx: number) => {
      const list = queueRef.current;
      if (list.length === 0) {
        return;
      }

      const token = runTokenRef.current + 1;
      runTokenRef.current = token;
      clearPendingTimeout();
      stopChineseAudio();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      setIsPlaying(true);
      void acquireWakeLock();

      let idx = ((startIdx % list.length) + list.length) % list.length;

      while (runTokenRef.current === token) {
        const activeList = queueRef.current;
        if (activeList.length === 0) {
          break;
        }
        idx = ((idx % activeList.length) + activeList.length) % activeList.length;
        const item = activeList[idx];
        const opts = optionsRef.current;

        setCurrentIndex(idx);

        for (let rep = 0; rep < opts.repeatCount; rep += 1) {
          if (runTokenRef.current !== token) {
            return;
          }

          if (opts.sequenceMode === 'zh-slow-normal-vi') {
            setStatus('slow');
            await playChineseAudio({
              text: item.hanzi,
              audioPath: item.audioPath,
              audioBasePath: opts.audioBasePath,
              speechRate: 0.75,
              voiceGender: opts.voiceGender,
              preferredVoiceName: opts.preferredVoiceName,
            });
            if (runTokenRef.current !== token) {
              return;
            }
            const okMid = await sleepWithToken(350, token);
            if (!okMid) {
              return;
            }
          }

          setStatus('normal');
          await playChineseAudio({
            text: item.hanzi,
            audioPath: item.audioPath,
            audioBasePath: opts.audioBasePath,
            speechRate: 1.0,
            voiceGender: opts.voiceGender,
            preferredVoiceName: opts.preferredVoiceName,
          });
          if (runTokenRef.current !== token) {
            return;
          }

          if (rep < opts.repeatCount - 1) {
            const okRep = await sleepWithToken(450, token);
            if (!okRep) {
              return;
            }
          }
        }

        if (
          opts.sequenceMode === 'zh-slow-normal-vi' &&
          opts.readViMeaning &&
          item.meaning.trim().length > 0
        ) {
          const okBeforeVi = await sleepWithToken(250, token);
          if (!okBeforeVi) {
            return;
          }
          setStatus('vi');
          await speakVietnamese(item.meaning, token);
          if (runTokenRef.current !== token) {
            return;
          }
        }

        setStatus('pause');
        const okPause = await sleepWithToken(opts.pauseMs, token);
        if (!okPause) {
          return;
        }

        idx = (idx + 1) % activeList.length;
      }
    },
    [acquireWakeLock, clearPendingTimeout, sleepWithToken, speakVietnamese],
  );

  const handleTogglePlay = () => {
    if (queue.length === 0) {
      return;
    }
    if (isPlaying) {
      stopPlayback('paused');
    } else {
      void startLoopFrom(currentIndex);
    }
  };

  const handlePrev = () => {
    if (queue.length === 0) {
      return;
    }
    const nextIdx = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentIndex(nextIdx);
    if (isPlaying) {
      void startLoopFrom(nextIdx);
    }
  };

  const handleNext = () => {
    if (queue.length === 0) {
      return;
    }
    const nextIdx = (currentIndex + 1) % queue.length;
    setCurrentIndex(nextIdx);
    if (isPlaying) {
      void startLoopFrom(nextIdx);
    }
  };

  const handleShuffle = () => {
    if (queue.length <= 1) {
      return;
    }
    const wasPlaying = isPlaying;
    stopPlayback(wasPlaying ? 'idle' : 'paused');
    const shuffled = shuffleList(queue);
    queueRef.current = shuffled;
    setQueue(shuffled);
    setCurrentIndex(0);
    if (wasPlaying) {
      void startLoopFrom(0);
    }
  };

  const currentItem = queue[currentIndex] ?? null;
  const progressPercent =
    queue.length > 0 ? Math.round(((currentIndex + 1) / queue.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-slate-200 shadow-xs space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Nguồn phát
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSourceMode('due')}
              className={`btn-gamified px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                sourceMode === 'due'
                  ? 'bg-sky-500 text-white border-sky-700 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Từ đến hạn SRS ({dueCount})
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('weak')}
              className={`btn-gamified px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                sourceMode === 'weak'
                  ? 'bg-rose-500 text-white border-rose-700 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Từ hay quên ({weakCount})
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('vocab-level')}
              className={`btn-gamified px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                sourceMode === 'vocab-level'
                  ? 'bg-emerald-500 text-white border-emerald-700 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Từ vựng theo cấp
            </button>
            <button
              type="button"
              onClick={() => setSourceMode('dialogue-level')}
              className={`btn-gamified px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 cursor-pointer ${
                sourceMode === 'dialogue-level'
                  ? 'bg-violet-500 text-white border-violet-700 shadow-xs'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              Hội thoại theo cấp
            </button>
          </div>
        </div>

        {(sourceMode === 'vocab-level' || sourceMode === 'dialogue-level') && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              {HSK_LEVEL_CHOICES.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-sky-500 text-white border-sky-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            {sourceMode === 'vocab-level' && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setRandomizeVocab(false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    !randomizeVocab
                      ? 'bg-emerald-500 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Tuần tự (≤200)
                </button>
                <button
                  type="button"
                  onClick={() => setRandomizeVocab(true)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    randomizeVocab
                      ? 'bg-emerald-500 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  Ngẫu nhiên (≤200)
                </button>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Số lần lặp
            </div>
            <div className="flex gap-1.5">
              {([1, 2, 3] as RepeatCount[]).map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setRepeatCount(count)}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    repeatCount === count
                      ? 'bg-sky-500 text-white border-sky-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {count}×
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Chuỗi phát
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setSequenceMode('zh-slow-normal-vi')}
                className={`flex-1 px-2 py-1.5 rounded-xl text-[11px] font-extrabold border-2 cursor-pointer ${
                  sequenceMode === 'zh-slow-normal-vi'
                    ? 'bg-emerald-500 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                0.75x → 1.0x → Việt
              </button>
              <button
                type="button"
                onClick={() => setSequenceMode('zh-only')}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border-2 cursor-pointer ${
                  sequenceMode === 'zh-only'
                    ? 'bg-emerald-500 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                Chỉ Trung
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Nghỉ giữa câu
            </div>
            <div className="flex gap-1.5">
              {([1000, 2000, 3000] as PauseDurationMs[]).map((ms) => (
                <button
                  key={ms}
                  type="button"
                  onClick={() => setPauseMs(ms)}
                  className={`flex-1 py-1.5 rounded-xl text-xs font-extrabold border-2 cursor-pointer ${
                    pauseMs === ms
                      ? 'bg-violet-500 text-white border-violet-700'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {ms / 1000}s
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Tùy chọn rảnh tay
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setReadViMeaning((prev) => !prev)}
                className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-extrabold border-2 cursor-pointer ${
                  readViMeaning
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                {readViMeaning ? <Volume2 size={13} /> : <VolumeX size={13} />}
                <span>Đọc Việt</span>
              </button>
              <button
                type="button"
                disabled={!wakeLockSupported}
                onClick={() => setKeepAwake((prev) => !prev)}
                title={
                  wakeLockSupported
                    ? 'Giữ sáng màn hình khi đang phát'
                    : 'Trình duyệt không hỗ trợ giữ sáng màn hình'
                }
                className={`flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] font-extrabold border-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  keepAwake
                    ? 'bg-sky-100 text-sky-800 border-sky-300'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                <Sun size={13} />
                <span>Giữ sáng</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {!currentItem ? (
        <div className="bg-white rounded-3xl border-2 border-dashed border-slate-300 p-10 text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-sky-50 border-2 border-sky-200 text-sky-500 flex items-center justify-center mx-auto">
            <Headphones size={32} />
          </div>
          <h3 className="text-lg font-black text-slate-800">
            Chưa có mục nào trong nguồn phát này
          </h3>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Hãy chuyển sang nguồn Từ vựng theo cấp hoặc Hội thoại theo cấp để nghe thụ động liên tục.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border-2 border-slate-200 border-b-4 p-6 sm:p-10 shadow-sm space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-sky-100 text-sky-700 border border-sky-200">
                {currentItem.badge}
              </span>
              {currentItem.secondary && (
                <span className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 text-slate-600">
                  {currentItem.secondary}
                </span>
              )}
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${
                isPlaying
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 animate-pulse'
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isPlaying ? 'bg-emerald-500' : 'bg-slate-400'
                }`}
              />
              <span>{getStatusLabel(status)}</span>
            </span>
          </div>

          <div className="text-center space-y-4 py-4 sm:py-6">
            <div className="font-hanzi text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 leading-snug tracking-wide break-words">
              {currentItem.hanzi}
            </div>
            <div className="text-xl sm:text-2xl font-extrabold text-sky-600">
              {currentItem.pinyin}
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-800 max-w-2xl mx-auto">
              {currentItem.meaning}
            </div>

            {currentItem.exampleHanzi && (
              <div className="mt-4 mx-auto max-w-xl rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 space-y-1">
                <p className="font-hanzi text-base sm:text-lg font-bold text-slate-800">
                  {currentItem.exampleHanzi}
                </p>
                {currentItem.exampleMeaning && (
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    {currentItem.exampleMeaning}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-500">
              <span>
                Tiến độ {currentIndex + 1} / {queue.length}
              </span>
              <span className="text-sky-600">{progressPercent}%</span>
            </div>
            <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Mục trước"
              className="btn-gamified w-14 h-14 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 border-b-4 flex items-center justify-center cursor-pointer"
            >
              <SkipBack size={22} />
            </button>

            <button
              type="button"
              onClick={handleTogglePlay}
              className={`btn-gamified inline-flex items-center justify-center gap-2.5 min-w-[180px] h-14 px-8 rounded-2xl text-white font-black text-base border-b-4 shadow-sm cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500 hover:bg-amber-400 border-amber-700'
                  : 'bg-sky-500 hover:bg-sky-400 border-sky-700'
              }`}
            >
              {isPlaying ? <Pause size={22} /> : <Play size={22} />}
              <span>{isPlaying ? 'Tạm dừng' : 'Bắt đầu nghe'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Mục tiếp theo"
              className="btn-gamified w-14 h-14 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-300 border-b-4 flex items-center justify-center cursor-pointer"
            >
              <SkipForward size={22} />
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              aria-label="Trộn danh sách"
              className="btn-gamified w-14 h-14 rounded-2xl bg-violet-50 hover:bg-violet-100 text-violet-700 border-2 border-violet-200 border-b-4 flex items-center justify-center cursor-pointer"
            >
              <Shuffle size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
