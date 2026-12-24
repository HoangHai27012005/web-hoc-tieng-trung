interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructorLike = new () => SpeechRecognitionInstanceLike;

interface WindowWithSpeechRecognition extends Window {
  SpeechRecognition?: SpeechRecognitionConstructorLike;
  webkitSpeechRecognition?: SpeechRecognitionConstructorLike;
}

function getRecognitionConstructor(): SpeechRecognitionConstructorLike | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const win = window as WindowWithSpeechRecognition;
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getRecognitionConstructor() !== null;
}

export interface SpeechSessionHandle {
  stop: () => void;
  abort: () => void;
}

export function startChineseSpeechRecognition(callbacks: {
  onTranscript: (text: string, isFinal: boolean) => void;
  onError: (message: string) => void;
  onEnd: () => void;
}): SpeechSessionHandle | null {
  const Constructor = getRecognitionConstructor();
  if (!Constructor) {
    callbacks.onError(
      'Trình duyệt hiện tại chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome hoặc Edge trên máy tính/Android.',
    );
    callbacks.onEnd();
    return null;
  }

  const recognition = new Constructor();
  recognition.lang = 'zh-CN';
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    let combined = '';
    let hasFinal = false;
    for (let i = 0; i < event.results.length; i += 1) {
      const result = event.results[i];
      if (result && result[0]) {
        combined += result[0].transcript;
        if (result.isFinal) {
          hasFinal = true;
        }
      }
    }
    if (combined.trim()) {
      callbacks.onTranscript(combined.trim(), hasFinal);
    }
  };

  recognition.onerror = (event) => {
    const errorMap: Record<string, string> = {
      'not-allowed': 'Bạn chưa cấp quyền Micro cho trình duyệt.',
      'no-speech': 'Không nghe thấy giọng nói. Hãy thử nói rõ và gần micro hơn.',
      'audio-capture': 'Không tìm thấy micro trên thiết bị này.',
      network: 'Lỗi kết nối mạng khi nhận diện giọng nói.',
      aborted: '',
    };
    const msg = errorMap[event.error] ?? `Lỗi nhận diện giọng nói (${event.error}).`;
    if (msg) {
      callbacks.onError(msg);
    }
  };

  recognition.onend = () => {
    callbacks.onEnd();
  };

  try {
    recognition.start();
  } catch {
    callbacks.onError('Không thể khởi động Micro. Vui lòng thử lại.');
    callbacks.onEnd();
    return null;
  }

  return {
    stop: () => {
      try {
        recognition.stop();
      } catch {
        return;
      }
    },
    abort: () => {
      try {
        recognition.abort();
      } catch {
        return;
      }
    },
  };
}
