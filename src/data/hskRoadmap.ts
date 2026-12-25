import { HSK1_ROADMAP_TRACK, HSK2_ROADMAP_TRACK } from './roadmapHsk12';
import { HSK3_ROADMAP_TRACK, HSK4_ROADMAP_TRACK } from './roadmapHsk34';
import { HSK5_ROADMAP_TRACK } from './roadmapHsk5';
import type {
  ExamGoalSetting,
  HskLevel,
  RoadmapDay,
  RoadmapLevelId,
  RoadmapTrack,
} from '../types';

export const ROADMAP_LEVEL_IDS: RoadmapLevelId[] = [
  'HSK1',
  'HSK2',
  'HSK3',
  'HSK4',
  'HSK5',
];

export const HSK_ROADMAP_TRACKS: RoadmapTrack[] = [
  HSK1_ROADMAP_TRACK,
  HSK2_ROADMAP_TRACK,
  HSK3_ROADMAP_TRACK,
  HSK4_ROADMAP_TRACK,
  HSK5_ROADMAP_TRACK,
];

export function resolveRoadmapLevel(level?: HskLevel | null): RoadmapLevelId {
  if (
    level === 'HSK1' ||
    level === 'HSK2' ||
    level === 'HSK3' ||
    level === 'HSK4' ||
    level === 'HSK5'
  ) {
    return level;
  }
  if (level === 'HSK6') {
    return 'HSK5';
  }
  return 'HSK1';
}

export function getRoadmapTrack(level: RoadmapLevelId): RoadmapTrack {
  return (
    HSK_ROADMAP_TRACKS.find((track) => track.level === level) ??
    HSK_ROADMAP_TRACKS[0]
  );
}

export function getAllRoadmapDays(track: RoadmapTrack): RoadmapDay[] {
  return track.milestones.flatMap((milestone) => milestone.days);
}

export function findNextRoadmapDay(
  track: RoadmapTrack,
  completedDayIds: string[],
): RoadmapDay | null {
  const completedSet = new Set(completedDayIds);
  const allDays = getAllRoadmapDays(track);
  return allDays.find((day) => !completedSet.has(day.id)) ?? allDays[0] ?? null;
}

export function getTrackCompletionStats(
  track: RoadmapTrack,
  completedDayIds: string[],
  completedCheckpointIds: string[],
): {
  completedDays: number;
  totalDays: number;
  completedCheckpoints: number;
  totalCheckpoints: number;
  percent: number;
} {
  const daySet = new Set(completedDayIds);
  const cpSet = new Set(completedCheckpointIds);
  const allDays = getAllRoadmapDays(track);
  const completedDays = allDays.filter((day) => daySet.has(day.id)).length;
  const completedCheckpoints = track.milestones.filter((m) =>
    cpSet.has(m.checkpoint.id),
  ).length;
  const totalDays = allDays.length;
  const totalCheckpoints = track.milestones.length;
  const totalSteps = totalDays + totalCheckpoints;
  const doneSteps = completedDays + completedCheckpoints;
  const percent =
    totalSteps > 0 ? Math.min(100, Math.round((doneSteps / totalSteps) * 100)) : 0;

  return {
    completedDays,
    totalDays,
    completedCheckpoints,
    totalCheckpoints,
    percent,
  };
}

export interface ExamPacingInfo {
  hasGoalForTrack: boolean;
  daysUntilExam: number | null;
  remainingDays: number;
  stageLabel: 'Nền tảng' | 'Tăng tốc ngữ pháp' | 'Luyện đề nước rút';
  stageColorClass: string;
  paceText: string;
}

function calculateDaysUntil(examDate: string): number | null {
  const parts = examDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return null;
  }
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

export function computeExamPacing(
  track: RoadmapTrack,
  examGoal: ExamGoalSetting | null | undefined,
  completedDayIds: string[],
): ExamPacingInfo {
  const allDays = getAllRoadmapDays(track);
  const doneSet = new Set(completedDayIds);
  const completedCount = allDays.filter((d) => doneSet.has(d.id)).length;
  const remainingDays = Math.max(0, allDays.length - completedCount);
  const completionRatio = allDays.length > 0 ? completedCount / allDays.length : 0;

  let stageLabel: ExamPacingInfo['stageLabel'] = 'Nền tảng';
  let stageColorClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
  if (completionRatio >= 0.67) {
    stageLabel = 'Luyện đề nước rút';
    stageColorClass = 'bg-rose-100 text-rose-800 border-rose-200';
  } else if (completionRatio >= 0.34) {
    stageLabel = 'Tăng tốc ngữ pháp';
    stageColorClass = 'bg-amber-100 text-amber-800 border-amber-200';
  }

  const hasGoalForTrack = Boolean(
    examGoal && resolveRoadmapLevel(examGoal.targetLevel) === track.level,
  );
  const daysUntilExam = examGoal ? calculateDaysUntil(examGoal.examDate) : null;

  if (remainingDays === 0) {
    return {
      hasGoalForTrack,
      daysUntilExam,
      remainingDays: 0,
      stageLabel: 'Luyện đề nước rút',
      stageColorClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      paceText: 'Bạn đã hoàn thành toàn bộ lộ trình cấp này! Hãy chuyển sang luyện đề trong Phòng thi HSK.',
    };
  }

  if (hasGoalForTrack && daysUntilExam !== null) {
    if (daysUntilExam <= 0) {
      return {
        hasGoalForTrack,
        daysUntilExam,
        remainingDays,
        stageLabel: 'Luyện đề nước rút',
        stageColorClass: 'bg-rose-100 text-rose-800 border-rose-200',
        paceText: 'Sát ngày thi rồi — ưu tiên ôn cấu trúc trọng tâm và làm đề tổng hợp ngắn.',
      };
    }
    if (daysUntilExam < remainingDays) {
      const perDay = Math.ceil(remainingDays / daysUntilExam);
      return {
        hasGoalForTrack,
        daysUntilExam,
        remainingDays,
        stageLabel: daysUntilExam <= 7 ? 'Luyện đề nước rút' : stageLabel,
        stageColorClass:
          daysUntilExam <= 7
            ? 'bg-rose-100 text-rose-800 border-rose-200'
            : stageColorClass,
        paceText: `Nên học khoảng ${perDay} ngày bài/ngày để kịp xong trước ngày thi (${daysUntilExam} ngày nữa).`,
      };
    }
    const bufferDays = daysUntilExam - remainingDays;
    return {
      hasGoalForTrack,
      daysUntilExam,
      remainingDays,
      stageLabel,
      stageColorClass,
      paceText: `Tiến độ rất thoải mái: học 1 ngày/bài vẫn dư ${bufferDays} ngày ôn đề trước kỳ thi.`,
    };
  }

  return {
    hasGoalForTrack,
    daysUntilExam,
    remainingDays,
    stageLabel,
    stageColorClass,
    paceText: `Gợi ý nhẹ nhàng: mỗi ngày 1 bài (~15–20 phút), còn ${remainingDays} bài nữa là xong ${track.level}.`,
  };
}
