import mammoth from 'mammoth';
import { recognize } from 'tesseract.js';
import { MINI_DICTIONARY } from '../data/miniDictionary';
import type { ExtractedVocabCandidate } from '../types';

const HANZI_SEQUENCE_REGEX = /[\u4e00-\u9fff]+/g;
const MAX_DICT_WORD_LEN = 4;

function findSurroundingSentence(text: string, target: string): string | undefined {
  const sentences = text
    .split(/[。！？!?\n\r]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  const found = sentences.find((s) => s.includes(target));
  if (!found) {
    return undefined;
  }
  return found.length > 80 ? `${found.slice(0, 80)}...` : found;
}

export function extractVocabFromTextLocal(text: string): ExtractedVocabCandidate[] {
  const matches = text.match(HANZI_SEQUENCE_REGEX);
  if (!matches || matches.length === 0) {
    return [];
  }

  const candidates: ExtractedVocabCandidate[] = [];
  const seen = new Set<string>();
  const unknownBuffer: string[] = [];

  for (const segment of matches) {
    let cursor = 0;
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
        if (!seen.has(matchedWord)) {
          seen.add(matchedWord);
          const entry = MINI_DICTIONARY[matchedWord];
          candidates.push({
            tempId: `local-${Date.now()}-${candidates.length}`,
            hanzi: matchedWord,
            pinyin: entry.pinyin,
            meaning: entry.meaning,
            exampleSentence: findSurroundingSentence(text, matchedWord),
            hskLevel: entry.hskLevel,
            category: entry.category,
            selected: true,
          });
        }
        cursor += matchedWord.length;
      } else {
        cursor += 1;
      }
    }

    if (segment.length >= 2 && segment.length <= 4 && !seen.has(segment)) {
      unknownBuffer.push(segment);
    }
  }

  for (const rawWord of unknownBuffer) {
    if (candidates.length >= 30) {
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
      exampleSentence: findSurroundingSentence(text, rawWord),
      hskLevel: 'Custom',
      category: 'Imported',
      selected: false,
    });
  }

  return candidates.slice(0, 40);
}

export async function readDocumentFile(file: File): Promise<string> {
  const lowerName = file.name.toLowerCase();

  if (lowerName.endsWith('.docx')) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value.trim();
  }

  if (
    lowerName.endsWith('.txt') ||
    lowerName.endsWith('.md') ||
    lowerName.endsWith('.csv') ||
    lowerName.endsWith('.json')
  ) {
    return (await file.text()).trim();
  }

  throw new Error('Định dạng file chưa được hỗ trợ. Vui lòng chọn .txt, .md, .csv, .json hoặc .docx.');
}

export async function runImageOcrLocal(
  file: File,
  onProgress?: (percent: number) => void
): Promise<string> {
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
        reject(new Error('Không thể đọc dữ liệu ảnh.'));
        return;
      }
      resolve({
        base64Data: result.slice(commaIndex + 1),
        mimeType: file.type || 'image/png',
      });
    };
    reader.onerror = () => reject(new Error('Lỗi khi đọc file ảnh.'));
    reader.readAsDataURL(file);
  });
}
