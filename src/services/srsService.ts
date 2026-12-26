import type { SrsRating, SrsState, VocabWord } from '../types';

const RATING_QUALITY_MAP: Record<SrsRating, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

export function createInitialSrsState(): SrsState {
  return {
    easeFactor: 2.5,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: new Date().toISOString(),
    lapses: 0,
  };
}

export function calculateNextReview(current: SrsState, rating: SrsRating): SrsState {
  const quality = RATING_QUALITY_MAP[rating];
  const now = new Date();
  let easeFactor = current.easeFactor;
  let intervalDays = current.intervalDays;
  let repetitions = current.repetitions;
  let lapses = current.lapses;

  if (quality < 3) {
    repetitions = 0;
    intervalDays = 1;
    lapses += 1;
  } else {
    if (repetitions === 0) {
      intervalDays = rating === 'easy' ? 4 : 1;
    } else if (repetitions === 1) {
      intervalDays = rating === 'easy' ? 6 : 3;
    } else {
      const multiplier = rating === 'hard' ? 1.2 : rating === 'easy' ? easeFactor * 1.3 : easeFactor;
      intervalDays = Math.max(1, Math.round(intervalDays * multiplier));
    }
    repetitions += 1;
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (easeFactor < 1.3) {
    easeFactor = 1.3;
  }
  easeFactor = Math.round(easeFactor * 100) / 100;

  const nextReviewDate = new Date(now.getTime() + intervalDays * 24 * 60 * 60 * 1000);

  return {
    easeFactor,
    intervalDays,
    repetitions,
    nextReviewAt: nextReviewDate.toISOString(),
    lastReviewedAt: now.toISOString(),
    lapses,
  };
}

export function isWordDue(word: VocabWord, now: Date = new Date()): boolean {
  const nextReviewTime = new Date(word.srs.nextReviewAt).getTime();
  if (Number.isNaN(nextReviewTime)) {
    return true;
  }
  return nextReviewTime <= now.getTime();
}

export function getDueWords(words: VocabWord[], now: Date = new Date()): VocabWord[] {
  const nowMs = now.getTime();
  const dueEntries: Array<{ word: VocabWord; timeMs: number }> = [];

  for (const word of words) {
    const timeMs = Date.parse(word.srs.nextReviewAt);
    if (Number.isNaN(timeMs)) {
      dueEntries.push({ word, timeMs: 0 });
    } else if (timeMs <= nowMs) {
      dueEntries.push({ word, timeMs });
    }
  }

  dueEntries.sort((a, b) => a.timeMs - b.timeMs);
  return dueEntries.map((entry) => entry.word);
}

export function getWeakWords(words: VocabWord[], missedWordIds: string[] = []): VocabWord[] {
  const missedSet = new Set(missedWordIds);
  return words
    .filter(
      (word) =>
        word.srs.lapses > 0 ||
        missedSet.has(word.id) ||
        word.srs.easeFactor < 2.25,
    )
    .sort((a, b) => {
      const aScore = a.srs.lapses * 3 + (missedSet.has(a.id) ? 4 : 0) + (2.5 - a.srs.easeFactor) * 2;
      const bScore = b.srs.lapses * 3 + (missedSet.has(b.id) ? 4 : 0) + (2.5 - b.srs.easeFactor) * 2;
      return bScore - aScore;
    });
}

export function isWordRemembered(word: VocabWord): boolean {
  return word.srs.repetitions >= 1;
}

export function isWordMastered(word: VocabWord): boolean {
  return word.srs.repetitions >= 3 && word.srs.intervalDays >= 7;
}

export function getSrsStats(words: VocabWord[]): {
  total: number;
  dueCount: number;
  rememberedCount: number;
  masteredCount: number;
  learningCount: number;
} {
  const now = new Date();
  let dueCount = 0;
  let rememberedCount = 0;
  let masteredCount = 0;
  let learningCount = 0;

  for (const word of words) {
    if (isWordDue(word, now)) {
      dueCount += 1;
    }
    if (isWordRemembered(word)) {
      rememberedCount += 1;
    }
    if (isWordMastered(word)) {
      masteredCount += 1;
    } else if (word.srs.repetitions > 0 || word.srs.lastReviewedAt) {
      learningCount += 1;
    }
  }

  return {
    total: words.length,
    dueCount,
    rememberedCount,
    masteredCount,
    learningCount,
  };
}
