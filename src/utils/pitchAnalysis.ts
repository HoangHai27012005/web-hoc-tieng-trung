export type ToneNumber = 0 | 1 | 2 | 3 | 4;

export interface PinyinToneSyllable {
  syllable: string;
  tone: ToneNumber;
}

export interface ToneSyllableScore {
  syllable: string;
  tone: ToneNumber;
  status: 'good' | 'close' | 'off';
}

export interface ToneEvaluationResult {
  overallScore: number;
  syllableScores: ToneSyllableScore[];
}

const TONE_CHAR_MAP: Record<string, Exclude<ToneNumber, 0>> = {
  ā: 1, ē: 1, ī: 1, ō: 1, ū: 1, ǖ: 1,
  Ā: 1, Ē: 1, Ī: 1, Ō: 1, Ū: 1, Ǖ: 1,
  á: 2, é: 2, í: 2, ó: 2, ú: 2, ǘ: 2,
  Á: 2, É: 2, Í: 2, Ó: 2, Ú: 2, Ǘ: 2,
  ǎ: 3, ě: 3, ǐ: 3, ǒ: 3, ǔ: 3, ǚ: 3,
  Ǎ: 3, Ě: 3, Ǐ: 3, Ǒ: 3, Ǔ: 3, Ǚ: 3,
  à: 4, è: 4, ì: 4, ò: 4, ù: 4, ǜ: 4,
  À: 4, È: 4, Ì: 4, Ò: 4, Ù: 4, Ǜ: 4,
};

const A = '[aāáǎà]';
const E = '[eēéěè]';
const I = '[iīíǐì]';
const O = '[oōóǒò]';
const U = '[uūúǔù]';
const V = '[üǖǘǚǜv]';
const VOWEL_CLASS = 'aāáǎàeēéěèiīíǐìoōóǒòuūúǔùüǖǘǚǜv';
const INITIAL_REGEX = /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])/i;
const FINAL_REGEX = new RegExp(
  `^(?:${I}${A}ng|${I}${O}ng|${U}${E}ng|${U}${A}ng|${I}${A}o|${I}${A}n|${I}ng|${U}${A}n|${U}${A}i|${U}${E}n|${V}${A}n|${V}n|${A}ng|${E}ng|${O}ng|${I}n|${I}${E}|${I}${U}|${I}${A}|${U}${O}|${U}${A}|${U}${E}|${U}${I}|${U}n|${V}${E}|${A}i|${A}o|${A}n|${E}i|${E}n|${E}r|${O}u|${O}n|[${VOWEL_CLASS}])`,
  'i'
);
const VOWEL_START_REGEX = new RegExp(`^[${VOWEL_CLASS}]`, 'i');
const SYLLABLE_CHECK_REGEX = new RegExp(`[${VOWEL_CLASS}]`, 'i');

function detectToneFromSyllable(syllable: string): ToneNumber {
  for (const ch of syllable) {
    const tone = TONE_CHAR_MAP[ch];
    if (tone) {
      return tone;
    }
  }
  return 0;
}

function splitWordIntoSyllables(word: string): string[] {
  const results: string[] = [];
  let cursor = 0;
  const maxLen = word.length;

  while (cursor < maxLen) {
    const rest = word.slice(cursor);
    if (!SYLLABLE_CHECK_REGEX.test(rest)) {
      break;
    }

    const initialMatch = rest.match(INITIAL_REGEX);
    const initial = initialMatch ? initialMatch[0] : '';
    const afterInitial = rest.slice(initial.length);

    if (initial && !VOWEL_START_REGEX.test(afterInitial)) {
      cursor += initial.length;
      continue;
    }

    const finalMatch = afterInitial.match(FINAL_REGEX);
    if (!finalMatch) {
      cursor += Math.max(1, initial.length);
      continue;
    }

    let finalPart = finalMatch[0];
    const nextCursor = cursor + initial.length + finalPart.length;
    const remainder = word.slice(nextCursor);

    if (finalPart.toLowerCase().endsWith('ng') && VOWEL_START_REGEX.test(remainder)) {
      finalPart = finalPart.slice(0, -1);
    } else if (
      finalPart.length > 1 &&
      (finalPart.toLowerCase().endsWith('n') || finalPart.toLowerCase().endsWith('r')) &&
      VOWEL_START_REGEX.test(remainder)
    ) {
      finalPart = finalPart.slice(0, -1);
    }

    const syllable = initial + finalPart;
    if (syllable) {
      results.push(syllable);
    }
    cursor += Math.max(1, syllable.length);
  }

  return results;
}

export function extractToneSequenceFromPinyin(pinyin: string): PinyinToneSyllable[] {
  const cleaned = pinyin
    .replace(/[’‘]/g, "'")
    .replace(/[^a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛüÜ'\s]/g, ' ');

  const tokens = cleaned
    .split(/[\s']+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && SYLLABLE_CHECK_REGEX.test(part));

  const output: PinyinToneSyllable[] = [];
  for (const token of tokens) {
    const pieces = splitWordIntoSyllables(token);
    if (pieces.length === 0) {
      output.push({
        syllable: token,
        tone: detectToneFromSyllable(token),
      });
      continue;
    }
    for (const piece of pieces) {
      output.push({
        syllable: piece,
        tone: detectToneFromSyllable(piece),
      });
    }
  }
  return output;
}

function sampleAnchors(anchors: number[], t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (anchors.length - 1);
  const low = Math.floor(scaled);
  const high = Math.min(anchors.length - 1, low + 1);
  const frac = scaled - low;
  const smoothFrac = frac * frac * (3 - 2 * frac);
  return anchors[low] + (anchors[high] - anchors[low]) * smoothFrac;
}

const TONE_ANCHORS: Record<ToneNumber, number[]> = {
  1: [5, 5, 5, 5],
  2: [3, 3.5, 4.3, 5],
  3: [2, 1, 1.8, 4],
  4: [5, 3.8, 2.2, 1],
  0: [3, 2.85, 2.65, 2.5],
};

function smoothCurve(values: number[]): number[] {
  if (values.length < 3) {
    return values.slice();
  }
  const out = new Array<number>(values.length);
  out[0] = values[0];
  out[values.length - 1] = values[values.length - 1];
  for (let i = 1; i < values.length - 1; i += 1) {
    out[i] = values[i - 1] * 0.18 + values[i] * 0.64 + values[i + 1] * 0.18;
  }
  return out;
}

export function buildExpectedToneCurve(
  tones: PinyinToneSyllable[],
  pointCount = 32
): number[] {
  if (tones.length === 0) {
    return [];
  }
  const safeCount = Math.max(8, pointCount);
  const raw: number[] = [];
  const count = tones.length;

  for (let i = 0; i < safeCount; i += 1) {
    const pos = i / (safeCount - 1);
    const scaled = pos * count;
    const segIdx = Math.min(count - 1, Math.floor(scaled));
    const localT = segIdx === count - 1 && scaled >= count ? 1 : scaled - segIdx;
    const anchors = TONE_ANCHORS[tones[segIdx].tone];
    raw.push(sampleAnchors(anchors, localT));
  }

  return smoothCurve(raw).map((v) => Number(Math.max(1, Math.min(5, v)).toFixed(3)));
}

function detectPitchAutocorrelation(
  samples: Float32Array,
  start: number,
  frameSize: number,
  sampleRate: number
): number | null {
  let mean = 0;
  for (let i = 0; i < frameSize; i += 1) {
    mean += samples[start + i];
  }
  mean /= frameSize;

  const centered = new Float32Array(frameSize);
  let energy = 0;
  for (let i = 0; i < frameSize; i += 1) {
    const val = samples[start + i] - mean;
    centered[i] = val;
    energy += val * val;
  }
  if (energy <= 1e-6) {
    return null;
  }

  const minLag = Math.max(2, Math.floor(sampleRate / 480));
  const maxLag = Math.min(Math.floor(frameSize * 0.55), Math.floor(sampleRate / 75));
  if (maxLag <= minLag + 2) {
    return null;
  }

  const correlations = new Float32Array(maxLag + 1);
  let bestLag = -1;
  let bestCorr = 0;

  for (let lag = minLag; lag <= maxLag; lag += 1) {
    let cross = 0;
    let e1 = 0;
    let e2 = 0;
    const limit = frameSize - lag;
    for (let i = 0; i < limit; i += 1) {
      const a = centered[i];
      const b = centered[i + lag];
      cross += a * b;
      e1 += a * a;
      e2 += b * b;
    }
    const denom = Math.sqrt(e1 * e2);
    const normCorr = denom > 1e-6 ? cross / denom : 0;
    correlations[lag] = normCorr;
    if (normCorr > bestCorr) {
      bestCorr = normCorr;
      bestLag = lag;
    }
  }

  if (bestLag < minLag || bestCorr < 0.42) {
    return null;
  }

  let refinedLag = bestLag;
  if (bestLag > minLag && bestLag < maxLag) {
    const left = correlations[bestLag - 1];
    const center = correlations[bestLag];
    const right = correlations[bestLag + 1];
    const denom = left - 2 * center + right;
    if (Math.abs(denom) > 1e-6) {
      const delta = (left - right) / (2 * denom);
      if (delta >= -1 && delta <= 1) {
        refinedLag = bestLag + delta;
      }
    }
  }

  const f0 = sampleRate / refinedLag;
  if (!Number.isFinite(f0) || f0 < 75 || f0 > 480) {
    return null;
  }
  return f0;
}

function medianFilter(values: number[]): number[] {
  if (values.length < 3) {
    return values.slice();
  }
  const out = new Array<number>(values.length);
  out[0] = values[0];
  out[values.length - 1] = values[values.length - 1];
  for (let i = 1; i < values.length - 1; i += 1) {
    const triple = [values[i - 1], values[i], values[i + 1]].sort((a, b) => a - b);
    out[i] = triple[1];
  }
  return out;
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) {
    return 0;
  }
  const idx = Math.max(0, Math.min(sorted.length - 1, Math.round((sorted.length - 1) * p)));
  return sorted[idx];
}

function resampleCurve(values: number[], targetLength: number): number[] {
  if (values.length === 0) {
    return [];
  }
  if (values.length === 1) {
    return new Array<number>(targetLength).fill(values[0]);
  }
  const out: number[] = [];
  for (let i = 0; i < targetLength; i += 1) {
    const pos = (i / (targetLength - 1)) * (values.length - 1);
    const low = Math.floor(pos);
    const high = Math.min(values.length - 1, low + 1);
    const frac = pos - low;
    out.push(values[low] + (values[high] - values[low]) * frac);
  }
  return out;
}

export async function extractPitchContourFromAudioBlob(blob: Blob): Promise<number[] | null> {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }

  let audioCtx: AudioContext | null = null;
  try {
    audioCtx = new AudioCtx();
    const arrayBuffer = await blob.arrayBuffer();
    const decoded = await audioCtx.decodeAudioData(arrayBuffer);
    const samples = decoded.getChannelData(0);
    const sampleRate = decoded.sampleRate;

    if (!samples || samples.length < Math.floor(sampleRate * 0.15)) {
      return null;
    }

    const frameSize = Math.floor(sampleRate * 0.04);
    const hopSize = Math.max(1, Math.floor(sampleRate * 0.02));
    const rmsValues: number[] = [];
    const starts: number[] = [];

    let maxRms = 0;
    for (let start = 0; start + frameSize <= samples.length; start += hopSize) {
      let sumSq = 0;
      for (let i = 0; i < frameSize; i += 1) {
        const val = samples[start + i];
        sumSq += val * val;
      }
      const rms = Math.sqrt(sumSq / frameSize);
      rmsValues.push(rms);
      starts.push(start);
      if (rms > maxRms) {
        maxRms = rms;
      }
    }

    if (maxRms < 0.008 || rmsValues.length < 5) {
      return null;
    }

    const threshold = Math.max(0.01, maxRms * 0.18);
    let firstActive = 0;
    while (firstActive < rmsValues.length && rmsValues[firstActive] < threshold) {
      firstActive += 1;
    }
    let lastActive = rmsValues.length - 1;
    while (lastActive > firstActive && rmsValues[lastActive] < threshold) {
      lastActive -= 1;
    }

    if (lastActive - firstActive < 3) {
      return null;
    }

    const voicedF0: number[] = [];
    for (let idx = firstActive; idx <= lastActive; idx += 1) {
      if (rmsValues[idx] < threshold) {
        continue;
      }
      const f0 = detectPitchAutocorrelation(samples, starts[idx], frameSize, sampleRate);
      if (f0 !== null) {
        voicedF0.push(f0);
      }
    }

    if (voicedF0.length < 5) {
      return null;
    }

    const cleanedF0 = medianFilter(voicedF0);
    const semitones = cleanedF0.map((hz) => 12 * Math.log2(hz));
    const sortedSemitones = semitones.slice().sort((a, b) => a - b);
    const lowRef = percentile(sortedSemitones, 0.05);
    const highRef = percentile(sortedSemitones, 0.95);
    const span = highRef - lowRef;

    const chaoValues = semitones.map((st) => {
      if (span < 2.2) {
        const centered = 3.5 + (st - (lowRef + highRef) / 2) * 0.35;
        return Math.max(1, Math.min(5, centered));
      }
      const norm = (st - lowRef) / span;
      return Math.max(1, Math.min(5, 1 + norm * 4));
    });

    const resampled = resampleCurve(chaoValues, 32);
    const smoothed = smoothCurve(smoothCurve(resampled));
    return smoothed.map((val) => Number(Math.max(1, Math.min(5, val)).toFixed(3)));
  } catch {
    return null;
  } finally {
    if (audioCtx) {
      try {
        await audioCtx.close();
      } catch {
        undefined;
      }
    }
  }
}

function pearsonCorrelation(a: number[], b: number[]): number | null {
  const n = Math.min(a.length, b.length);
  if (n < 2) {
    return null;
  }
  let sumA = 0;
  let sumB = 0;
  for (let i = 0; i < n; i += 1) {
    sumA += a[i];
    sumB += b[i];
  }
  const meanA = sumA / n;
  const meanB = sumB / n;

  let cov = 0;
  let varA = 0;
  let varB = 0;
  for (let i = 0; i < n; i += 1) {
    const da = a[i] - meanA;
    const db = b[i] - meanB;
    cov += da * db;
    varA += da * da;
    varB += db * db;
  }
  if (varA < 0.04 || varB < 0.04) {
    return null;
  }
  return cov / Math.sqrt(varA * varB);
}

function scoreSegment(tone: ToneNumber, expected: number[], actual: number[]): number {
  const n = Math.min(expected.length, actual.length);
  if (n === 0) {
    return 0;
  }

  let mae = 0;
  for (let i = 0; i < n; i += 1) {
    mae += Math.abs(expected[i] - actual[i]);
  }
  mae /= n;
  const levelScore = Math.max(0, Math.min(100, (1 - mae / 3.2) * 100));

  const expSlope = expected[n - 1] - expected[0];
  const actSlope = actual[n - 1] - actual[0];

  let directionScore = 65;
  if (tone === 1) {
    const flatPenalty = Math.abs(actSlope) / 2.2;
    const heightBonus = actual.reduce((acc, v) => acc + v, 0) / n >= 3.2 ? 15 : 0;
    directionScore = Math.max(0, Math.min(100, 90 - flatPenalty * 45 + heightBonus));
  } else if (tone === 0) {
    directionScore = Math.max(0, Math.min(100, 88 - Math.abs(actSlope) * 20));
  } else if (tone === 3) {
    const minVal = Math.min(...actual);
    const hasDip = minVal <= 2.4;
    const midIdx = Math.floor(n / 2);
    const midLow = actual[midIdx] <= (actual[0] + actual[n - 1]) / 2 + 0.35;
    directionScore = hasDip && midLow ? 92 : hasDip ? 70 : 38;
  } else {
    const sameSign = expSlope * actSlope > 0;
    const magnitudeMatch = 1 - Math.min(1, Math.abs(Math.abs(actSlope) - Math.abs(expSlope)) / 3.5);
    directionScore = sameSign ? 65 + magnitudeMatch * 35 : Math.max(10, 40 - Math.abs(actSlope - expSlope) * 10);
  }

  const corr = pearsonCorrelation(expected, actual);
  const corrScore = corr === null ? directionScore : ((corr + 1) / 2) * 100;

  return Math.max(
    0,
    Math.min(100, Math.round(levelScore * 0.35 + directionScore * 0.4 + corrScore * 0.25))
  );
}

export function evaluateToneContour(
  tones: PinyinToneSyllable[],
  userCurve: number[]
): ToneEvaluationResult {
  if (tones.length === 0) {
    return { overallScore: 0, syllableScores: [] };
  }
  if (userCurve.length < 4) {
    return {
      overallScore: 0,
      syllableScores: tones.map((t) => ({ ...t, status: 'off' })),
    };
  }

  const expectedCurve = buildExpectedToneCurve(tones, userCurve.length);
  const count = tones.length;
  const scores: number[] = [];
  const syllableScores: ToneSyllableScore[] = [];

  for (let i = 0; i < count; i += 1) {
    const startIdx = Math.floor((i / count) * userCurve.length);
    const endIdx = Math.max(startIdx + 1, Math.floor(((i + 1) / count) * userCurve.length));
    const expSeg = expectedCurve.slice(startIdx, endIdx);
    const actSeg = userCurve.slice(startIdx, endIdx);
    const score = scoreSegment(tones[i].tone, expSeg, actSeg);
    scores.push(score);
    syllableScores.push({
      syllable: tones[i].syllable,
      tone: tones[i].tone,
      status: score >= 70 ? 'good' : score >= 45 ? 'close' : 'off',
    });
  }

  const overallScore = Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length);
  return {
    overallScore: Math.max(0, Math.min(100, overallScore)),
    syllableScores,
  };
}
