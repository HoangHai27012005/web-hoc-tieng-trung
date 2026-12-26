export interface RecordedAudioClip {
  blob: Blob;
  blobUrl: string;
  mimeType: string;
  durationMs: number;
}

export interface AudioRecordingHandle {
  stop: () => Promise<RecordedAudioClip | null>;
  cancel: () => void;
}

const activeBlobUrls = new Set<string>();

export function isAudioRecordingSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    Boolean(navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function')
  );
}

function pickSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return '';
}

export function revokeRecordedAudioUrl(url: string | null | undefined): void {
  if (!url) {
    return;
  }
  if (activeBlobUrls.has(url)) {
    activeBlobUrls.delete(url);
  }
  try {
    URL.revokeObjectURL(url);
  } catch {
    return;
  }
}

export function revokeAllRecordedAudioUrls(): void {
  for (const url of Array.from(activeBlobUrls)) {
    revokeRecordedAudioUrl(url);
  }
}

export async function startAudioRecording(): Promise<AudioRecordingHandle> {
  if (!isAudioRecordingSupported()) {
    throw new Error('Trình duyệt của bạn chưa hỗ trợ thu âm trực tiếp.');
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (error) {
    if (error instanceof DOMException && (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError')) {
      throw new Error('Vui lòng cho phép trình duyệt sử dụng Micro để thu âm.');
    }
    throw new Error('Không thể khởi động Micro. Hãy kiểm tra thiết bị thu âm của bạn.');
  }

  const mimeType = pickSupportedMimeType();
  const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
  const chunks: BlobPart[] = [];
  const startedAt = Date.now();
  let stopped = false;

  const stopTracks = () => {
    for (const track of stream.getTracks()) {
      try {
        track.stop();
      } catch {
        continue;
      }
    }
  };

  recorder.ondataavailable = (event: BlobEvent) => {
    if (event.data && event.data.size > 0) {
      chunks.push(event.data);
    }
  };

  recorder.start();

  return {
    stop: () =>
      new Promise<RecordedAudioClip | null>((resolve) => {
        if (stopped) {
          resolve(null);
          return;
        }
        stopped = true;
        recorder.onstop = () => {
          stopTracks();
          if (chunks.length === 0) {
            resolve(null);
            return;
          }
          const finalMime = recorder.mimeType || mimeType || 'audio/webm';
          const blob = new Blob(chunks, { type: finalMime });
          const blobUrl = URL.createObjectURL(blob);
          activeBlobUrls.add(blobUrl);
          resolve({
            blob,
            blobUrl,
            mimeType: finalMime,
            durationMs: Math.max(200, Date.now() - startedAt),
          });
        };
        recorder.onerror = () => {
          stopTracks();
          resolve(null);
        };
        if (recorder.state !== 'inactive') {
          recorder.stop();
        } else {
          stopTracks();
          resolve(null);
        }
      }),
    cancel: () => {
      if (stopped) {
        return;
      }
      stopped = true;
      recorder.onstop = () => {
        stopTracks();
      };
      if (recorder.state !== 'inactive') {
        try {
          recorder.stop();
        } catch {
          stopTracks();
        }
      } else {
        stopTracks();
      }
    },
  };
}
