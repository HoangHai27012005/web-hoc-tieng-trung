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
    id: 'first-roleplay',
    title: 'Nhập vai đầu tay',
    description: 'Hoàn thành tình huống nhập vai hàng ngày đầu tiên',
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
    id: 'vocab-100',
    title: '100 từ vững chắc',
    description: 'Ghi nhớ vững 100 từ vựng qua ôn tập SRS',
    icon: 'BookOpen',
    color: '#2563EB',
  },
  {
    id: 'vocab-300',
    title: 'Bậc thầy 300 từ',
    description: 'Ghi nhớ vững 300 từ vựng qua ôn tập SRS',
    icon: 'Award',
    color: '#7C3AED',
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
  {
    id: 'collector-500',
    title: 'Thư viện 500+ từ',
    description: 'Sở hữu từ 500 từ vựng trở lên trong kho học tập',
    icon: 'Layers',
    color: '#DB2777',
  },
  {
    id: 'first-roadmap-day',
    title: 'Bước đầu lộ trình',
    description: 'Hoàn thành ngày học đầu tiên trong Lộ trình HSK 3.0',
    icon: 'Compass',
    color: '#14B8A6',
  },
  {
    id: 'roadmap-checkpoint',
    title: 'Vượt chặng HSK',
    description: 'Đạt mốc kiểm tra cuối chặng trong Lộ trình HSK 3.0',
    icon: 'Trophy',
    color: '#F59E0B',
  },
];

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

export function getDailyRoleplayIndex(dateKey: string, totalCount: number): number {
  if (totalCount <= 0) {
    return 0;
  }
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    return 0;
  }
  const [year, month, day] = parts;
  const dayNumber = Math.floor(Date.UTC(year, month - 1, day) / (24 * 60 * 60 * 1000));
  return ((dayNumber % totalCount) + totalCount) % totalCount;
}

export function createInitialProgress(): UserProgress {
  return {
    streakDays: 0,
    longestStreak: 0,
    lastCheckInDate: null,
    checkInHistory: [],
    completedDialogueIds: [],
    completedRoleplayIds: [],
    completedRoleplayDates: [],
    completedRoadmapDayIds: [],
    completedCheckpointIds: [],
    lightModeDates: [],
    masteredWordIds: [],
    missedWordIds: [],
    quizHistory: [],
    badges: [],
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

  const updatedProgress: UserProgress = {
    ...progress,
    streakDays: nextStreak,
    longestStreak: nextLongest,
    lastCheckInDate: today,
    checkInHistory: nextHistory,
  };

  return {
    updatedProgress,
    result: {
      isNewDay: true,
      streakDays: nextStreak,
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
  if (progress.completedRoleplayIds.length >= 1 || progress.completedRoleplayDates.length >= 1) {
    earned.add('first-roleplay');
  }
  if (progress.masteredWordIds.length >= 10) {
    earned.add('vocab-10');
  }
  if (progress.masteredWordIds.length >= 100) {
    earned.add('vocab-100');
  }
  if (progress.masteredWordIds.length >= 300) {
    earned.add('vocab-300');
  }
  if (progress.quizHistory.some((record) => record.total > 0 && record.score === record.total)) {
    earned.add('quiz-ace');
  }
  if (totalWords >= 50) {
    earned.add('collector-50');
  }
  if (totalWords >= 500) {
    earned.add('collector-500');
  }
  if (progress.completedRoadmapDayIds.length >= 1) {
    earned.add('first-roadmap-day');
  }
  if (progress.completedCheckpointIds.length >= 1) {
    earned.add('roadmap-checkpoint');
  }

  return Array.from(earned);
}
