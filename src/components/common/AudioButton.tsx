import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Square } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { playChineseAudio, stopChineseAudio } from '../../services/audioService';

interface AudioButtonProps {
  text: string;
  audioPath?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'subtle' | 'pill';
  label?: string;
  speechRate?: number;
  speakerName?: string;
  speakerRole?: string;
  speakerSide?: 'left' | 'right';
  forceGender?: 'female' | 'male';
  className?: string;
}

function resolveAudioSource(result: unknown, hasAudioPath: boolean): 'mp3' | 'tts' {
  if (typeof result === 'string') {
    const normalized = result.toLowerCase();
    if (normalized.includes('tts') || normalized.includes('speech')) {
      return 'tts';
    }
    if (normalized.includes('file') || normalized.includes('mp3') || normalized.includes('audio')) {
      return 'mp3';
    }
  }
  if (typeof result === 'object' && result !== null) {
    const record = result as Record<string, unknown>;
    const candidate = record.source ?? record.mode ?? record.type;
    if (typeof candidate === 'string') {
      const normalized = candidate.toLowerCase();
      if (normalized.includes('tts') || normalized.includes('speech')) {
        return 'tts';
      }
      if (normalized.includes('file') || normalized.includes('mp3') || normalized.includes('audio')) {
        return 'mp3';
      }
    }
  }
  return hasAudioPath ? 'mp3' : 'tts';
}

export const AudioButton: React.FC<AudioButtonProps> = ({
  text,
  audioPath,
  size = 'md',
  variant = 'subtle',
  label,
  speechRate,
  speakerName,
  speakerRole,
  speakerSide,
  forceGender,
  className = '',
}) => {
  const { settings } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [lastSource, setLastSource] = useState<'mp3' | 'tts' | null>(null);
  const playRunIdRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleTogglePlay = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();

    if (isPlaying) {
      playRunIdRef.current += 1;
      stopChineseAudio();
      setIsPlaying(false);
      return;
    }

    const runId = playRunIdRef.current + 1;
    playRunIdRef.current = runId;
    setIsPlaying(true);
    try {
      const result: unknown = await playChineseAudio({
        text,
        audioPath,
        audioBasePath: settings.audioBasePath,
        speechRate: speechRate ?? settings.speechRate,
        voiceGender: settings.voiceGender,
        preferredVoiceName: settings.preferredVoiceName,
        speakerName,
        speakerRole,
        speakerSide,
        forceGender,
      });
      if (mountedRef.current && playRunIdRef.current === runId) {
        setLastSource(resolveAudioSource(result, Boolean(audioPath)));
      }
    } catch {
      if (mountedRef.current && playRunIdRef.current === runId) {
        setLastSource('tts');
      }
    } finally {
      if (mountedRef.current && playRunIdRef.current === runId) {
        setIsPlaying(false);
      }
    }
  };

  const sizeClasses = {
    sm: variant === 'pill' || label ? 'px-2.5 py-1 text-xs gap-1.5' : 'w-8 h-8 text-xs',
    md: variant === 'pill' || label ? 'px-3.5 py-2 text-sm gap-2' : 'w-10 h-10 text-sm',
    lg: variant === 'pill' || label ? 'px-5 py-2.5 text-base gap-2.5' : 'w-12 h-12 text-base',
  }[size];

  const iconSize = {
    sm: 14,
    md: 17,
    lg: 20,
  }[size];

  const variantClasses = {
    primary:
      'bg-sky-500 hover:bg-sky-400 text-white border-b-4 border-sky-700 shadow-sm font-bold',
    subtle:
      'bg-sky-50 hover:bg-sky-100 text-sky-600 border-2 border-sky-200 font-semibold',
    pill:
      'bg-white hover:bg-sky-50 text-sky-700 border-2 border-sky-200 border-b-4 font-bold shadow-xs',
  }[variant];

  const sourceHint = lastSource
    ? lastSource === 'mp3'
      ? 'Nguồn phát: Tệp âm thanh'
      : 'Nguồn phát: Giọng đọc trình duyệt'
    : audioPath
      ? 'Phát âm thanh (tệp âm thanh / giọng đọc trình duyệt)'
      : 'Phát âm thanh (giọng đọc trình duyệt)';

  const shapeClass = variant === 'pill' || label ? 'rounded-full' : 'rounded-xl';

  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={handleTogglePlay}
        title={sourceHint}
        aria-label={label ?? 'Phát âm tiếng Trung'}
        className={`btn-gamified inline-flex items-center justify-center shrink-0 cursor-pointer select-none ${shapeClass} ${sizeClasses} ${variantClasses} ${
          isPlaying ? 'ring-2 ring-sky-400 ring-offset-1 animate-pulse' : ''
        }`}
      >
        {isPlaying ? (
          <Square size={iconSize - 2} className="fill-current" />
        ) : (
          <Volume2 size={iconSize} />
        )}
        {label && <span>{label}</span>}
      </button>
      {lastSource && (
        <span
          title={sourceHint}
          className={`text-[10px] font-extrabold uppercase tracking-wide px-1.5 py-0.5 rounded-md border ${
            lastSource === 'mp3'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-violet-50 text-violet-700 border-violet-200'
          }`}
        >
          {lastSource === 'mp3' ? '.mp3' : 'zh-CN'}
        </span>
      )}
    </span>
  );
};
