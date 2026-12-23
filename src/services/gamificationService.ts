import type { BadgeDefinition, CheckInResult, UserProgress } from '../types';

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'first-checkin',
    title: 'Khởi hành',
    description: 'Điểm danh học tiếng Trung ngày đầu tiên',
    icon: 'Flame',
    color: '#F59E0B',
  },
  {
    id: 'streak-3',
    title: 'Bền bỉ 3 ngày',
    description: 'Duy trì chuỗi học tập 3 ngày liên tiếp',
    icon: 'Zap',
    color: '#EF4444',
  },
  {
    id: 'streak-7',
    title: 'Chiến binh 7 ngày',
    description: 'Duy trì chuỗi học tập 7 ngày không nghỉ',
    icon: 'Trophy',
    color: '#D97706',
  },
  {
    id: 'first-dialogue',
    title: 'Giao tiếp thực chiến',
    description: 'Hoàn thành bài hội thoại bối cảnh đầu tiên',
    icon: 'MessageCircle',
    color: '#10B981',
  },
  {
    id: 'dialogue-master',
    title: 'Bậc thầy bối cảnh',
    description: 'Hoàn thành từ 5 bài hội thoại trở lên',
    icon: 'Compass',
    color: '#0D9488',
  },
  {
    id: 'vocab-10',
    title: '10 từ vững chắc',
    description: 'Thành thạo 10 từ vựng qua ôn tập SRS',
    icon: 'BookOpen',
    color: '#3B82F6',
  },
  {
    id: 'quiz-ace',
    title: 'Điểm tuyệt đối',
    description: 'Đạt 100% câu trả lời đúng trong một bài Quiz',
    icon: 'Award',
    color: '#8B5CF6',
  },
  {
    id: 'collector-50',
    title: 'Kho từ vựng phong phú',
    description: 'Sở hữu từ 50 từ vựng trở lên trong kho cá nhân',
    icon: 'Layers',
    color: '#EC4899',
  },
];

const DAILY_CHECKIN_XP = 25;

export function getTodayDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDateDiffInDays(fromDateKey: string, toDateKey: string): number {
  const [fromY, fromM, fromD] = fromDateKey.split('-').map(Number);
  const [toY, toM, toD] = toDateKey.split('-').map(Number);
  const fromUtc = Date.UTC(fromY, fromM - 1, fromD);
  const toUtc = Date.UTC(toY, toM - 1, toD);
  return Math.round((toUtc - fromUtc) / (24 * 60 * 60 * 1000));
}

export function calculateLevelFromXp(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  let level = 1;
  let remaining = safeXp;
  let required = 100;

  while (remaining >= required) {
    remaining -= required;
    level += 1;
    required = 100 + (level - 1) * 50;
  }

  const progressPercent = Math.min(100, Math.round((remaining / required) * 100));

  return {
    level,
    currentLevelXp: remaining,
    nextLevelXp: required,
    progressPercent,
  };
}

export function createInitialProgress(): UserProgress {
  const today = getTodayDateKey();
  return {
    streakDays: 0,
    longestStreak: 0,
    lastCheckInDate: null,
    checkInHistory: [],
    xp: 0,
    level: 1,
    dailyXpEarned: 0,
    dailyGoalDate: today,
    completedDialogueIds: [],
    masteredWordIds: [],
    quizHistory: [],
    badges: [],
  };
}

export function applyXpReward(progress: UserProgress, amount: number): UserProgress {
  const safeAmount = Math.max(0, Math.round(amount));
  const today = getTodayDateKey();
  const nextXp = progress.xp + safeAmount;
  const levelInfo = calculateLevelFromXp(nextXp);
  const dailyXpEarned =
    progress.dailyGoalDate === today ? progress.dailyXpEarned + safeAmount : safeAmount;

  return {
    ...progress,
    xp: nextXp,
    level: levelInfo.level,
    dailyXpEarned,
    dailyGoalDate: today,
  };
}

export function processDailyCheckIn(progress: UserProgress): {
  updatedProgress: UserProgress;
  result: CheckInResult;
} {
  const today = getTodayDateKey();
  const previousStreak = progress.streakDays;

  if (progress.lastCheckInDate === today) {
    return {
      updatedProgress: progress,
      result: {
        isNewDay: false,
        streakDays: progress.streakDays,
        xpAwarded: 0,
        previousStreak,
      },
    };
  }

  let nextStreak = 1;
  if (progress.lastCheckInDate) {
    const diffDays = getDateDiffInDays(progress.lastCheckInDate, today);
    if (diffDays === 1) {
      nextStreak = progress.streakDays + 1;
    } else if (diffDays <= 0) {
      nextStreak = Math.max(1, progress.streakDays);
    } else {
      nextStreak = 1;
    }
  }

  const nextLongest = Math.max(progress.longestStreak, nextStreak);
  const nextHistory = progress.checkInHistory.includes(today)
    ? progress.checkInHistory
    : [...progress.checkInHistory, today].slice(-60);

  const rewarded = applyXpReward(
    {
      ...progress,
      streakDays: nextStreak,
      longestStreak: nextLongest,
      lastCheckInDate: today,
      checkInHistory: nextHistory,
    },
    DAILY_CHECKIN_XP
  );

  return {
    updatedProgress: rewarded,
    result: {
      isNewDay: true,
      streakDays: nextStreak,
      xpAwarded: DAILY_CHECKIN_XP,
      previousStreak,
    },
  };
}

export function evaluateBadges(progress: UserProgress, totalWords: number): string[] {
  const earned = new Set<string>(progress.badges);

  if (progress.checkInHistory.length >= 1 || progress.streakDays >= 1) {
    earned.add('first-checkin');
  }
  if (progress.longestStreak >= 3 || progress.streakDays >= 3) {
    earned.add('streak-3');
  }
  if (progress.longestStreak >= 7 || progress.streakDays >= 7) {
    earned.add('streak-7');
  }
  if (progress.completedDialogueIds.length >= 1) {
    earned.add('first-dialogue');
  }
  if (progress.completedDialogueIds.length >= 5) {
    earned.add('dialogue-master');
  }
  if (progress.masteredWordIds.length >= 10) {
    earned.add('vocab-10');
  }
  if (progress.quizHistory.some((record) => record.total > 0 && record.score === record.total)) {
    earned.add('quiz-ace');
  }
  if (totalWords >= 50) {
    earned.add('collector-50');
  }

  return Array.from(earned);
}
