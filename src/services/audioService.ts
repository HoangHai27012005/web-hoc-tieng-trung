import type { VoiceGenderPreference } from '../types';

export type ResolvedVoiceGender = 'female' | 'male';

export interface ChineseVoiceInfo {
  name: string;
  lang: string;
  gender: ResolvedVoiceGender;
  isNatural: boolean;
  score: number;
}

const FEMALE_SPEAKER_CUES = [
  '女',
  '姐',
  '妹',
  '妈',
  '婆',
  '阿姨',
  '太太',
  '小姐',
  '女士',
  '小美',
  '小红',
  '小丽',
  '小芳',
  '小兰',
  '安妮',
  '玛丽',
  '王芳',
  '李娜',
  'cô',
  'chị',
  'nữ',
  'mẹ',
  'bà',
  'mỹ',
  'lan',
  'mai',
  'linh',
  'hoa',
  'ngọc',
  'trang',
];

const MALE_SPEAKER_CUES = [
  '男',
  '哥',
  '弟',
  '爸',
  '爷',
  '叔',
  '先生',
  '大卫',
  '小明',
  '小王',
  '小李',
  '张伟',
  '李明',
  '阿明',
  'anh',
  'ông',
  'bố',
  'nam',
  'chú',
  'minh',
  'hải',
  'tuấn',
  'hùng',
  'phong',
  'đức',
];

const TIER1_NATURAL_KEYWORDS = [
  'natural',
  'neural',
  'online',
  'xiaoxiao',
  'yunxi',
  'xiaoyi',
  'yunjian',
  'yunyang',
  'xiaochen',
  'xiaohan',
  'xiaomo',
  'xiaoxuan',
  'xiaoyan',
  'yunfeng',
  'yunhao',
  'yunxia',
  'yunze',
  'premium',
  'enhanced',
  'siri',
];

const TIER2_PLATFORM_KEYWORDS = [
  'google',
  'tingting',
  'ting-ting',
  'meijia',
  'sinji',
  'sin-ji',
  'yushu',
  'yu-shu',
];

const LEGACY_ROBOTIC_KEYWORDS = ['huihui', 'kangkang', 'yaoyao'];

const MALE_VOICE_KEYWORDS = [
  'yunxi',
  'yunjian',
  'yunyang',
  'yunfeng',
  'yunhao',
  'yunxia',
  'yunze',
  'kangkang',
  'yushu',
  'yu-shu',
  'male',
  'man',
  'liang',
  'danny',
  'zhiwei',
];

const FEMALE_VOICE_KEYWORDS = [
  'xiaoxiao',
  'xiaoyi',
  'xiaochen',
  'xiaohan',
  'xiaomo',
  'xiaoxuan',
  'xiaoyan',
  'xiaorui',
  'xiaoshuang',
  'xiaomeng',
  'xiaozhen',
  'yaoyao',
  'huihui',
  'tingting',
  'ting-ting',
  'lili',
  'meijia',
  'sinji',
  'sin-ji',
  'female',
  'woman',
  'tracy',
  'hanhan',
  'google 普通话',
];

let activeAudioElement: HTMLAudioElement | null = null;
const failedAudioUrls = new Set<string>();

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

export function inferSpeakerGender(
  speaker?: string,
  speakerRole?: string,
  fallbackSide?: 'left' | 'right'
): ResolvedVoiceGender {
  const haystack = `${speaker ?? ''} ${speakerRole ?? ''}`.toLowerCase();
  if (haystack.trim().length > 0) {
    if (FEMALE_SPEAKER_CUES.some((cue) => haystack.includes(cue))) {
      return 'female';
    }
    if (MALE_SPEAKER_CUES.some((cue) => haystack.includes(cue))) {
      return 'male';
    }
  }
  return fallbackSide === 'right' ? 'male' : 'female';
}

function isChineseVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = voice.lang.toLowerCase();
  if (lang.startsWith('zh')) {
    return true;
  }
  const name = voice.name.toLowerCase();
  return (
    name.includes('chinese') ||
    name.includes('mandarin') ||
    name.includes('普通话') ||
    name.includes('中文')
  );
}

function detectVoiceGender(voice: SpeechSynthesisVoice): ResolvedVoiceGender {
  const name = voice.name.toLowerCase();
  if (FEMALE_VOICE_KEYWORDS.some((kw) => name.includes(kw))) {
    return 'female';
  }
  if (MALE_VOICE_KEYWORDS.some((kw) => name.includes(kw))) {
    return 'male';
  }
  return 'female';
}

function scoreChineseVoice(voice: SpeechSynthesisVoice): { score: number; isNatural: boolean } {
  const lang = voice.lang.toLowerCase();
  const name = voice.name.toLowerCase();
  let score = 0;

  if (lang === 'zh-cn' || lang === 'zh_cn') {
    score += 50;
  } else if (lang === 'zh-tw' || lang === 'zh-hk' || lang === 'zh_tw' || lang === 'zh_hk') {
    score += 20;
  } else {
    score += 10;
  }

  const hasTier1 = TIER1_NATURAL_KEYWORDS.some((kw) => name.includes(kw));
  const hasTier2 = TIER2_PLATFORM_KEYWORDS.some((kw) => name.includes(kw));

  if (hasTier1) {
    score += 120;
  } else if (hasTier2) {
    score += 75;
  }

  if (!voice.localService) {
    score += 15;
  }

  if (LEGACY_ROBOTIC_KEYWORDS.some((kw) => name.includes(kw))) {
    score -= 20;
  }

  const isNatural =
    hasTier1 ||
    name.includes('google') ||
    name.includes('enhanced') ||
    name.includes('siri') ||
    name.includes('natural') ||
    name.includes('online') ||
    name.includes('neural');

  return { score, isNatural };
}

function rankChineseVoices(rawVoices: SpeechSynthesisVoice[]): Array<{
  voice: SpeechSynthesisVoice;
  info: ChineseVoiceInfo;
}> {
  return rawVoices
    .filter(isChineseVoice)
    .map((voice) => {
      const { score, isNatural } = scoreChineseVoice(voice);
      return {
        voice,
        info: {
          name: voice.name,
          lang: voice.lang,
          gender: detectVoiceGender(voice),
          isNatural,
          score,
        },
      };
    })
    .sort((a, b) => b.info.score - a.info.score || a.info.name.localeCompare(b.info.name));
}

export function listChineseVoices(): ChineseVoiceInfo[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  return rankChineseVoices(window.speechSynthesis.getVoices()).map((entry) => entry.info);
}

export function ensureVoicesLoaded(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve([]);
      return;
    }

    const immediate = window.speechSynthesis.getVoices();
    if (immediate.length > 0) {
      resolve(immediate);
      return;
    }

    let settled = false;
    const finish = () => {
      if (settled) {
        return;
      }
      settled = true;
      window.clearTimeout(timeoutId);
      window.speechSynthesis.removeEventListener('voiceschanged', handleVoicesChanged);
      resolve(window.speechSynthesis.getVoices());
    };

    const handleVoicesChanged = () => {
      finish();
    };

    const timeoutId = window.setTimeout(() => {
      finish();
    }, 400);

    window.speechSynthesis.addEventListener('voiceschanged', handleVoicesChanged);
  });
}

export function subscribeChineseVoices(callback: (voices: ChineseVoiceInfo[]) => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    callback([]);
    return () => {};
  }

  const emit = () => {
    callback(listChineseVoices());
  };

  emit();
  window.speechSynthesis.addEventListener('voiceschanged', emit);

  return () => {
    window.speechSynthesis.removeEventListener('voiceschanged', emit);
  };
}

function resolveAudioUrl(audioBasePath: string, audioPath: string): string | null {
  if (audioPath.includes('..') || audioPath.startsWith('http://') || audioPath.startsWith('https://') || audioPath.startsWith('javascript:')) {
    return null;
  }
  if (audioPath.startsWith('data:') || audioPath.startsWith('blob:')) {
    return audioPath;
  }
  const normalizedBase = audioBasePath.replace(/\/+$/, '');
  const normalizedPath = audioPath.replace(/^\/+/, '');
  return normalizedBase ? `${normalizedBase}/${normalizedPath}` : normalizedPath;
}

const missingAudioBases = new Set<string>();

async function isMp3Reachable(url: string): Promise<boolean> {
  if (url.startsWith('data:') || url.startsWith('blob:')) {
    return true;
  }
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 1200);
  try {
    const res = await fetch(url, { method: 'HEAD', signal: controller.signal });
    if (!res.ok) {
      return false;
    }
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    return contentType.includes('audio') || contentType.includes('octet-stream');
  } catch {
    return false;
  } finally {
    window.clearTimeout(timer);
  }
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
    }, 2000);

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

async function speakWithWebSpeech(options: {
  text: string;
  speechRate: number;
  voiceGender?: VoiceGenderPreference;
  preferredVoiceName?: string;
  speakerName?: string;
  speakerRole?: string;
  speakerSide?: 'left' | 'right';
  forceGender?: ResolvedVoiceGender;
}): Promise<void> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  const rawVoices = await ensureVoicesLoaded();
  const ranked = rankChineseVoices(rawVoices);

  const hasSpeakerContext =
    Boolean(options.speakerName?.trim()) ||
    Boolean(options.speakerRole?.trim()) ||
    Boolean(options.speakerSide);

  let desiredGender: ResolvedVoiceGender = 'female';
  if (options.forceGender === 'female' || options.forceGender === 'male') {
    desiredGender = options.forceGender;
  } else if (options.voiceGender === 'female' || options.voiceGender === 'male') {
    desiredGender = options.voiceGender;
  } else if (hasSpeakerContext) {
    desiredGender = inferSpeakerGender(
      options.speakerName,
      options.speakerRole,
      options.speakerSide
    );
  }

  const preferredName = options.preferredVoiceName?.trim() ?? '';
  const allowPreferredOverride =
    preferredName.length > 0 &&
    !options.forceGender &&
    (options.voiceGender !== 'auto' || !hasSpeakerContext);

  const preferredEntry = allowPreferredOverride
    ? ranked.find((entry) => entry.info.name === preferredName)
    : undefined;

  let selectedEntry = preferredEntry;
  if (!selectedEntry) {
    selectedEntry = ranked.find((entry) => entry.info.gender === desiredGender) ?? ranked[0];
  }

  let pitch = 1.0;
  if (selectedEntry && !preferredEntry && selectedEntry.info.gender !== desiredGender) {
    pitch = desiredGender === 'male' ? 0.92 : 1.06;
  }

  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(options.text);
    utterance.lang = selectedEntry?.info.lang || 'zh-CN';
    utterance.rate = Math.min(2, Math.max(0.5, options.speechRate));
    utterance.pitch = pitch;

    if (selectedEntry) {
      utterance.voice = selectedEntry.voice;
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
  voiceGender?: VoiceGenderPreference;
  preferredVoiceName?: string;
  speakerName?: string;
  speakerRole?: string;
  speakerSide?: 'left' | 'right';
  forceGender?: ResolvedVoiceGender;
}): Promise<'mp3' | 'tts'> {
  stopChineseAudio();
  const rate = options.speechRate ?? 1;

  if (options.audioPath && options.audioPath.trim().length > 0) {
    const baseKey = options.audioBasePath.replace(/\/+$/, '');
    const url = resolveAudioUrl(options.audioBasePath, options.audioPath.trim());
    if (url && !failedAudioUrls.has(url) && !missingAudioBases.has(baseKey)) {
      const reachable = await isMp3Reachable(url);
      if (reachable) {
        const played = await tryPlayMp3(url, rate);
        if (played) {
          return 'mp3';
        }
      } else {
        missingAudioBases.add(baseKey);
      }
      failedAudioUrls.add(url);
    }
  }

  await speakWithWebSpeech({
    text: options.text,
    speechRate: rate,
    voiceGender: options.voiceGender,
    preferredVoiceName: options.preferredVoiceName,
    speakerName: options.speakerName,
    speakerRole: options.speakerRole,
    speakerSide: options.speakerSide,
    forceGender: options.forceGender,
  });
  return 'tts';
}
