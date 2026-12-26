import { MINI_DICTIONARY } from '../data/miniDictionary';
import type { ExtractedVocabCandidate, HskLevel } from '../types';

const HANZI_SEQUENCE_REGEX = /[\u4e00-\u9fff]+/g;
const MAX_DICT_WORD_LEN = 4;
const MAX_TEXT_CHARS = 200000;
const MAX_PDF_PAGES = 50;
export const MAX_IMAGE_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_DOC_FILE_BYTES = 15 * 1024 * 1024;
export const MAX_TEXT_FILE_BYTES = 5 * 1024 * 1024;

interface PdfTextItem {
  str?: string;
  hasEOL?: boolean;
}

function stripBomAndNormalize(raw: string): string {
  return raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
}

function sanitizeMarkdownText(raw: string): string {
  return stripBomAndNormalize(raw)
    .replace(/```[\s\S]*?```/g, '\n')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/^\s*\|?[\s:-]+\|[\s|:-]*$/gm, '')
    .replace(/(\*\*|__|~~|`)/g, '')
    .replace(/(^|\s)[*_]([^*_]+)[*_](?=\s|$)/g, '$1$2')
    .trim();
}

function detectHskLevelFromText(text: string): HskLevel {
  const upper = text.toUpperCase();
  if (upper.includes('HSK6') || upper.includes('HSK 6')) {
    return 'HSK6';
  }
  if (upper.includes('HSK5') || upper.includes('HSK 5')) {
    return 'HSK5';
  }
  if (upper.includes('HSK4') || upper.includes('HSK 4')) {
    return 'HSK4';
  }
  if (upper.includes('HSK3') || upper.includes('HSK 3')) {
    return 'HSK3';
  }
  if (upper.includes('HSK2') || upper.includes('HSK 2')) {
    return 'HSK2';
  }
  if (upper.includes('HSK1') || upper.includes('HSK 1')) {
    return 'HSK1';
  }
  return 'Custom';
}

function extractStructuredVocabLines(raw: string): ExtractedVocabCandidate[] {
  const normalized = stripBomAndNormalize(raw);
  const lines = normalized.split('\n');
  const results: ExtractedVocabCandidate[] = [];
  const seen = new Set<string>();
  const defaultLevel = detectHskLevelFromText(normalized);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed || /^\|?[\s:-]+\|[\s|:-]*$/.test(trimmed)) {
      continue;
    }

    if (trimmed.includes('|')) {
      const cells = trimmed
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => sanitizeMarkdownText(cell).trim())
        .filter((cell) => cell.length > 0);

      if (cells.length >= 2) {
        const hanziCellIndex = cells.findIndex((c) => /[\u4e00-\u9fff]/.test(c));
        if (hanziCellIndex >= 0) {
          const hanziMatch = cells[hanziCellIndex].match(HANZI_SEQUENCE_REGEX);
          const hanzi = hanziMatch ? hanziMatch.join('') : '';
          if (hanzi && hanzi.length <= 12 && !seen.has(hanzi)) {
            const remaining = cells.filter((_, idx) => idx !== hanziCellIndex);
            const dictEntry = MINI_DICTIONARY[hanzi];
            const firstExtra = remaining[0] ?? '';
            const secondExtra = remaining[1] ?? '';
            const hasPinyinAndMeaning = remaining.length >= 2;
            const pinyin = hasPinyinAndMeaning
              ? firstExtra
              : dictEntry?.pinyin ?? '';
            const meaning = hasPinyinAndMeaning
              ? secondExtra
              : firstExtra || dictEntry?.meaning || 'Cần bổ sung nghĩa tiếng Việt';
            const levelHint = cells.find((c) => /HSK\s*[1-6]/i.test(c));

            seen.add(hanzi);
            results.push({
              tempId: `md-table-${Date.now()}-${results.length}`,
              hanzi,
              pinyin,
              meaning,
              hskLevel: levelHint
                ? detectHskLevelFromText(levelHint)
                : dictEntry?.hskLevel ?? defaultLevel,
              category: dictEntry?.category ?? 'Tài liệu',
              selected: true,
            });
          }
        }
      }
      continue;
    }

    const cleanedLine = sanitizeMarkdownText(trimmed);
    const parenPattern = cleanedLine.match(
      /^([\u4e00-\u9fff]{1,10})\s*[（(]([^）)]+)[）)]\s*[:：\-–—]?\s*(.+)?$/
    );
    if (parenPattern) {
      const hanzi = parenPattern[1].trim();
      const pinyin = parenPattern[2].trim();
      const meaning = (parenPattern[3] ?? '').trim();
      if (hanzi && !seen.has(hanzi)) {
        const dictEntry = MINI_DICTIONARY[hanzi];
        seen.add(hanzi);
        results.push({
          tempId: `md-paren-${Date.now()}-${results.length}`,
          hanzi,
          pinyin: pinyin || dictEntry?.pinyin || '',
          meaning: meaning || dictEntry?.meaning || 'Cần bổ sung nghĩa tiếng Việt',
          hskLevel: dictEntry?.hskLevel ?? defaultLevel,
          category: dictEntry?.category ?? 'Tài liệu',
          selected: true,
        });
      }
      continue;
    }

    const dashPattern = cleanedLine.match(
      /^(?:\d+[.)]\s*)?([\u4e00-\u9fff]{1,10})\s*[-–—:：]\s*([^:\-–—]+?)(?:\s*[-–—:：]\s*(.+))?$/
    );
    if (dashPattern) {
      const hanzi = dashPattern[1].trim();
      const partTwo = dashPattern[2].trim();
      const partThree = (dashPattern[3] ?? '').trim();
      if (hanzi && !seen.has(hanzi)) {
        const dictEntry = MINI_DICTIONARY[hanzi];
        const pinyin = partThree ? partTwo : dictEntry?.pinyin ?? '';
        const meaning = partThree || partTwo || dictEntry?.meaning || 'Cần bổ sung nghĩa tiếng Việt';
        seen.add(hanzi);
        results.push({
          tempId: `md-dash-${Date.now()}-${results.length}`,
          hanzi,
          pinyin,
          meaning,
          hskLevel: dictEntry?.hskLevel ?? defaultLevel,
          category: dictEntry?.category ?? 'Tài liệu',
          selected: true,
        });
      }
    }
  }

  return results;
}

export function extractVocabFromTextLocal(text: string): ExtractedVocabCandidate[] {
  const boundedText = text.length > MAX_TEXT_CHARS ? text.slice(0, MAX_TEXT_CHARS) : text;
  const structured = extractStructuredVocabLines(boundedText);
  const cleanedText = sanitizeMarkdownText(boundedText);
  const matches = cleanedText.match(HANZI_SEQUENCE_REGEX);
  const sentenceList = cleanedText
    .split(/[\n。！？!?；;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const lookupSentence = (word: string): string | undefined => {
    const found = sentenceList.find((s) => s.includes(word));
    return found ? found.slice(0, 120) : undefined;
  };

  const candidates: ExtractedVocabCandidate[] = [...structured];
  const seen = new Set<string>(structured.map((item) => item.hanzi));
  const unknownBuffer: string[] = [];
  const defaultLevel = detectHskLevelFromText(cleanedText);

  if (matches && matches.length > 0) {
    for (const segment of matches) {
      let cursor = 0;
      let unmatchedRun = '';

      while (cursor < segment.length) {
        let matchedWord: string | null = null;
        const maxLen = Math.min(MAX_DICT_WORD_LEN, segment.length - cursor);

        for (let len = maxLen; len >= 1; len -= 1) {
          const slice = segment.slice(cursor, cursor + len);
          if (MINI_DICTIONARY[slice]) {
            matchedWord = slice;
            break;
          }
        }

        if (matchedWord) {
          if (unmatchedRun.length >= 2 && unmatchedRun.length <= 4 && !seen.has(unmatchedRun)) {
            unknownBuffer.push(unmatchedRun);
          }
          unmatchedRun = '';

          if (!seen.has(matchedWord)) {
            seen.add(matchedWord);
            const entry = MINI_DICTIONARY[matchedWord];
            candidates.push({
              tempId: `local-${Date.now()}-${candidates.length}`,
              hanzi: matchedWord,
              pinyin: entry.pinyin,
              meaning: entry.meaning,
              exampleSentence: lookupSentence(matchedWord),
              hskLevel: entry.hskLevel,
              category: entry.category,
              selected: true,
            });
          }
          cursor += matchedWord.length;
        } else {
          unmatchedRun += segment[cursor];
          cursor += 1;
        }
      }

      if (unmatchedRun.length >= 2 && unmatchedRun.length <= 4 && !seen.has(unmatchedRun)) {
        unknownBuffer.push(unmatchedRun);
      } else if (unmatchedRun.length > 4) {
        for (let i = 0; i < unmatchedRun.length; i += 2) {
          const chunk = unmatchedRun.slice(i, i + 2);
          if (chunk.length >= 2 && !seen.has(chunk)) {
            unknownBuffer.push(chunk);
          }
        }
      } else if (segment.length >= 2 && segment.length <= 4 && !seen.has(segment)) {
        unknownBuffer.push(segment);
      }
    }
  }

  for (const rawWord of unknownBuffer) {
    if (candidates.length >= 50) {
      break;
    }
    if (seen.has(rawWord)) {
      continue;
    }
    seen.add(rawWord);
    candidates.push({
      tempId: `local-unk-${Date.now()}-${candidates.length}`,
      hanzi: rawWord,
      pinyin: '',
      meaning: 'Cần bổ sung nghĩa tiếng Việt',
      exampleSentence: lookupSentence(rawWord),
      hskLevel: defaultLevel,
      category: 'Tài liệu',
      selected: candidates.length < 15,
    });
  }

  return candidates.slice(0, 60);
}

export async function readPdfFile(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  if (file.size > MAX_DOC_FILE_BYTES) {
    throw new Error('File PDF quá lớn (tối đa 15 MB mỗi lần tải).');
  }
  const [{ getDocument, GlobalWorkerOptions }, workerModule] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);
  GlobalWorkerOptions.workerSrc = workerModule.default;
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;
  const totalPages = Math.min(pdf.numPages, MAX_PDF_PAGES);
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    let pageLine = '';

    for (const rawItem of content.items) {
      const item = rawItem as PdfTextItem;
      if (typeof item.str === 'string') {
        pageLine += item.str;
        if (item.hasEOL) {
          pageLine += '\n';
        } else {
          pageLine += ' ';
        }
      }
    }

    const cleanedPage = pageLine
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    if (cleanedPage) {
      pageTexts.push(cleanedPage);
    }

    if (onProgress && totalPages > 0) {
      onProgress(Math.round((pageNum / totalPages) * 100));
    }
  }

  return pageTexts.join('\n\n').trim();
}

export async function readDocumentFile(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.pdf') || file.type === 'application/pdf') {
    return readPdfFile(file, onProgress);
  }

  if (lowerName.endsWith('.docx')) {
    if (file.size > MAX_DOC_FILE_BYTES) {
      throw new Error('File DOCX quá lớn (tối đa 15 MB mỗi lần tải).');
    }
    const mammothModule = await import('mammoth');
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammothModule.default.extractRawText({ arrayBuffer });
    return stripBomAndNormalize(result.value).trim();
  }

  if (
    lowerName.endsWith('.txt') ||
    lowerName.endsWith('.md') ||
    lowerName.endsWith('.markdown') ||
    lowerName.endsWith('.csv') ||
    lowerName.endsWith('.json') ||
    file.type.startsWith('text/')
  ) {
    if (file.size > MAX_TEXT_FILE_BYTES) {
      throw new Error('File văn bản quá lớn (tối đa 5 MB mỗi lần tải).');
    }
    const raw = await file.text();
    return stripBomAndNormalize(raw).trim();
  }

  throw new Error(
    'Định dạng file chưa được hỗ trợ. Vui lòng chọn .pdf, .docx, .md, .txt, .csv hoặc .json.'
  );
}

export async function runImageOcrLocal(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
  if (file.size > MAX_IMAGE_FILE_BYTES) {
    throw new Error('Ảnh quá lớn (tối đa 10 MB mỗi lần quét).');
  }
  const { recognize } = await import('tesseract.js');
  const result = await recognize(file, 'chi_sim+eng', {
    logger: (info) => {
      if (onProgress && typeof info.progress === 'number') {
        onProgress(Math.round(info.progress * 100));
      }
    },
  });
  return result.data.text.trim();
}

export function fileToBase64(file: File): Promise<{ base64Data: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = result.indexOf(',');
      if (commaIndex < 0) {
        reject(new Error('Không thể đọc dữ liệu tệp.'));
        return;
      }
      resolve({
        base64Data: result.slice(commaIndex + 1),
        mimeType: file.type || 'application/octet-stream',
      });
    };
    reader.onerror = () => reject(new Error('Lỗi khi đọc tệp.'));
    reader.readAsDataURL(file);
  });
}

export interface CompressedImageResult {
  file: File;
  originalBytes: number;
  compressedBytes: number;
  savedPercent: number;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}

export async function compressImageFileToWebp(
  file: File,
  options?: { maxDimension?: number; quality?: number }
): Promise<CompressedImageResult> {
  const originalBytes = file.size;
  const fallback: CompressedImageResult = {
    file,
    originalBytes,
    compressedBytes: originalBytes,
    savedPercent: 0,
  };

  if (
    typeof document === 'undefined' ||
    !file.type.startsWith('image/') ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif'
  ) {
    return fallback;
  }

  const maxDimension = options?.maxDimension ?? 1600;
  const quality = options?.quality ?? 0.82;
  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Không thể giải mã hình ảnh.'));
      image.src = objectUrl;
    });

    const naturalW = img.naturalWidth || img.width;
    const naturalH = img.naturalHeight || img.height;
    if (naturalW <= 0 || naturalH <= 0) {
      return fallback;
    }

    const scale = Math.min(1, maxDimension / Math.max(naturalW, naturalH));
    const targetW = Math.max(1, Math.round(naturalW * scale));
    const targetH = Math.max(1, Math.round(naturalH * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return fallback;
    }

    ctx.drawImage(img, 0, 0, targetW, targetH);

    let blob = await canvasToBlob(canvas, 'image/webp', quality);
    let ext = '.webp';
    let outMime = 'image/webp';

    if (!blob || blob.type !== 'image/webp') {
      blob = await canvasToBlob(canvas, 'image/jpeg', quality);
      ext = '.jpg';
      outMime = 'image/jpeg';
    }

    if (!blob || blob.size >= originalBytes) {
      return fallback;
    }

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
    const compressedFile = new File([blob], `${baseName}${ext}`, {
      type: outMime,
      lastModified: file.lastModified,
    });
    const savedPercent = Math.max(
      0,
      Math.round(((originalBytes - compressedFile.size) / originalBytes) * 100)
    );

    return {
      file: compressedFile,
      originalBytes,
      compressedBytes: compressedFile.size,
      savedPercent,
    };
  } catch {
    return fallback;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
