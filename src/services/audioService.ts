let activeAudioElement: HTMLAudioElement | null = null;

export function getDefaultWordAudioPath(wordId: string): string {
  return `words/${wordId}.mp3`;
}

export function getDefaultDialogueAudioPath(scenarioId: string, lineId: string): string {
  return `dialogues/${scenarioId}/${lineId}.mp3`;
}

export function stopChineseAudio(): void {
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.currentTime = 0;
    activeAudioElement = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function resolveAudioUrl(audioBasePath: string, audioPath: string): string {
  if (
    audioPath.startsWith('http://') ||
    audioPath.startsWith('https://') ||
    audioPath.startsWith('data:') ||
    audioPath.startsWith('blob:')
  ) {
    return audioPath;
  }
  const normalizedBase = audioBasePath.replace(/\/+$/, '');
  const normalizedPath = audioPath.replace(/^\/+/, '');
  return normalizedBase ? `${normalizedBase}/${normalizedPath}` : normalizedPath;
}

function tryPlayMp3(url: string, speechRate: number): Promise<boolean> {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = 'auto';
    audio.playbackRate = speechRate;
    let settled = false;

    const finish = (success: boolean) => {
      if (settled) {
        return;
      }
      settled = true;
      audio.oncanplaythrough = null;
      audio.onerror = null;
      if (!success && activeAudioElement === audio) {
        activeAudioElement = null;
      }
      resolve(success);
    };

    const timeoutId = window.setTimeout(() => {
      audio.pause();
      finish(false);
    }, 3000);

    audio.oncanplaythrough = () => {
      window.clearTimeout(timeoutId);
      activeAudioElement = audio;
      audio.onended = () => {
        if (activeAudioElement === audio) {
          activeAudioElement = null;
        }
      };
      audio
        .play()
        .then(() => finish(true))
        .catch(() => finish(false));
    };

    audio.onerror = () => {
      window.clearTimeout(timeoutId);
      finish(false);
    };

    audio.src = url;
    audio.load();
  });
}

function speakWithWebSpeech(text: string, speechRate: number): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = Math.min(2, Math.max(0.5, speechRate));

    const voices = window.speechSynthesis.getVoices();
    const chineseVoice =
      voices.find((v) => v.lang.toLowerCase() === 'zh-cn') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
    if (chineseVoice) {
      utterance.voice = chineseVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.speak(utterance);
  });
}

export async function playChineseAudio(options: {
  text: string;
  audioPath?: string;
  audioBasePath: string;
  speechRate?: number;
}): Promise<'mp3' | 'tts'> {
  stopChineseAudio();
  const rate = options.speechRate ?? 1;

  if (options.audioPath && options.audioPath.trim().length > 0) {
    const url = resolveAudioUrl(options.audioBasePath, options.audioPath.trim());
    const played = await tryPlayMp3(url, rate);
    if (played) {
      return 'mp3';
    }
  }

  await speakWithWebSpeech(options.text, rate);
  return 'tts';
}
