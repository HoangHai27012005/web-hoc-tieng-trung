export interface LcsCharDiff {
  char: string;
  matched: boolean;
  isPunctuation: boolean;
}

export interface LcsComparisonResult {
  chars: LcsCharDiff[];
  matchedCount: number;
  totalCount: number;
  accuracyPercent: number;
}

const HANZI_OR_ALNUM_RE = /[\u4e00-\u9fff0-9a-zA-Z]/;

export function extractSpokenUnits(text: string): string[] {
  const result: string[] = [];
  for (const ch of text) {
    if (HANZI_OR_ALNUM_RE.test(ch)) {
      result.push(ch.toLowerCase());
    }
  }
  return result;
}

export function compareChineseWithLcs(
  expectedText: string,
  spokenText: string,
): LcsComparisonResult {
  const targetChars = Array.from(expectedText);
  const targetUnits: { index: number; unit: string }[] = [];
  for (let i = 0; i < targetChars.length; i += 1) {
    if (HANZI_OR_ALNUM_RE.test(targetChars[i])) {
      targetUnits.push({ index: i, unit: targetChars[i].toLowerCase() });
    }
  }

  const spokenUnits = extractSpokenUnits(spokenText);
  const m = targetUnits.length;
  const n = spokenUnits.length;

  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i -= 1) {
    for (let j = n - 1; j >= 0; j -= 1) {
      if (targetUnits[i].unit === spokenUnits[j]) {
        dp[i][j] = 1 + dp[i + 1][j + 1];
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const matchedOriginalIndices = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (targetUnits[i].unit === spokenUnits[j]) {
      matchedOriginalIndices.add(targetUnits[i].index);
      i += 1;
      j += 1;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i += 1;
    } else {
      j += 1;
    }
  }

  const chars: LcsCharDiff[] = targetChars.map((ch, idx) => {
    const isPunctuation = !HANZI_OR_ALNUM_RE.test(ch);
    return {
      char: ch,
      matched: isPunctuation || matchedOriginalIndices.has(idx),
      isPunctuation,
    };
  });

  const matchedCount = matchedOriginalIndices.size;
  const totalCount = m;
  const accuracyPercent = totalCount > 0 ? Math.round((matchedCount / totalCount) * 100) : 0;

  return {
    chars,
    matchedCount,
    totalCount,
    accuracyPercent,
  };
}
