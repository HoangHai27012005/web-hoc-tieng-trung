import { HSK1_ROADMAP_TRACK, HSK2_ROADMAP_TRACK } from './roadmapHsk12';
import { HSK3_ROADMAP_TRACK, HSK4_ROADMAP_TRACK } from './roadmapHsk34';
import { HSK5_ROADMAP_TRACK } from './roadmapHsk5';
import { HSK6_ROADMAP_TRACK } from './roadmapHsk6';
import type {
  DialogueScenario,
  ExamGoalSetting,
  HskLevel,
  RoadmapCheckpointQuestion,
  RoadmapDay,
  RoadmapGrammarPoint,
  RoadmapLevelId,
  RoadmapMilestone,
  RoadmapTrack,
  RoadmapWordItem,
  VocabWord,
} from '../types';

export const ROADMAP_LEVEL_IDS: RoadmapLevelId[] = [
  'HSK1',
  'HSK2',
  'HSK3',
  'HSK4',
  'HSK5',
  'HSK6',
];

export const HSK_ROADMAP_TRACKS: RoadmapTrack[] = [
  HSK1_ROADMAP_TRACK,
  HSK2_ROADMAP_TRACK,
  HSK3_ROADMAP_TRACK,
  HSK4_ROADMAP_TRACK,
  HSK5_ROADMAP_TRACK,
  HSK6_ROADMAP_TRACK,
];

export function resolveRoadmapLevel(level?: HskLevel | null): RoadmapLevelId {
  if (
    level === 'HSK1' ||
    level === 'HSK2' ||
    level === 'HSK3' ||
    level === 'HSK4' ||
    level === 'HSK5' ||
    level === 'HSK6'
  ) {
    return level;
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

function extractLessonNumber(text: string): number | null {
  const mainMatch = text.match(/(?:bài|lesson|unit|chương|第)\s*0*(\d+)/i);
  if (mainMatch) {
    return Number(mainMatch[1]);
  }
  const shortMatch = text.match(/(?:^|[-_])b0*(\d+)$/i);
  if (shortMatch) {
    return Number(shortMatch[1]);
  }
  return null;
}

function toRoadmapWordItem(word: VocabWord, level: RoadmapLevelId): RoadmapWordItem {
  return {
    id: word.id,
    hanzi: word.hanzi.trim(),
    pinyin: word.pinyin.trim(),
    meaning: word.meaning.trim(),
    partOfSpeech: word.partOfSpeech?.trim() || 'Từ vựng',
    hskLevel: level,
    category: word.category?.trim() || level,
    audioPath: word.audioPath,
    exampleSentence: word.exampleSentence?.trim() || '',
    examplePinyin: word.examplePinyin?.trim() || '',
    exampleMeaning: word.exampleMeaning?.trim() || '',
    contextNotes: word.contextNotes?.trim() || '',
  };
}

function cloneGrammarPointsForDay(
  points: RoadmapGrammarPoint[],
  dayKey: string,
): RoadmapGrammarPoint[] {
  return points.map((gp, gpIdx) => ({
    ...gp,
    id: `${gp.id}-${dayKey}-${gpIdx}`,
    quickQuiz: gp.quickQuiz.map((q, qIdx) => ({
      ...q,
      id: `${q.id}-${dayKey}-${gpIdx}-${qIdx}`,
    })),
  }));
}

function rotateOptionsDeterministically(
  options: string[],
  correctAnswer: string,
  seed: number,
): string[] {
  const distractors = options.filter((opt) => opt !== correctAnswer);
  const length = distractors.length + 1;
  const targetIndex = Math.abs(seed) % length;
  const result = distractors.slice(0, targetIndex);
  result.push(correctAnswer);
  result.push(...distractors.slice(targetIndex));
  return result;
}

function buildVocabCheckpointQuestions(
  words: RoadmapWordItem[],
  distractorPool: VocabWord[],
  prefix: string,
  maxCount: number,
): RoadmapCheckpointQuestion[] {
  const validWords = words.filter((w) => w.hanzi.trim().length > 0 && w.meaning.trim().length > 0);
  if (validWords.length === 0 || maxCount <= 0) {
    return [];
  }

  const pickCount = Math.min(maxCount, validWords.length);
  const picked: RoadmapWordItem[] = [];
  const step = validWords.length / pickCount;
  const pickedHanzi = new Set<string>();

  for (let i = 0; i < pickCount; i += 1) {
    const candidate = validWords[Math.min(validWords.length - 1, Math.floor(i * step))];
    if (candidate && !pickedHanzi.has(candidate.hanzi)) {
      pickedHanzi.add(candidate.hanzi);
      picked.push(candidate);
    }
  }

  const candidateMeanings: string[] = [];
  const seenMeanings = new Set<string>();
  const addMeaning = (meaning: string) => {
    const trimmed = meaning.trim();
    if (!trimmed || seenMeanings.has(trimmed)) {
      return;
    }
    seenMeanings.add(trimmed);
    candidateMeanings.push(trimmed);
  };

  for (const w of distractorPool) {
    addMeaning(w.meaning);
  }
  for (const w of words) {
    addMeaning(w.meaning);
  }

  const questions: RoadmapCheckpointQuestion[] = [];
  for (let idx = 0; idx < picked.length; idx += 1) {
    const word = picked[idx];
    const correctAnswer = word.meaning.trim();
    const distractors: string[] = [];
    const offset = candidateMeanings.length > 0 ? (idx * 7 + word.hanzi.charCodeAt(0)) % candidateMeanings.length : 0;

    for (let j = 0; j < candidateMeanings.length && distractors.length < 3; j += 1) {
      const m = candidateMeanings[(offset + j) % candidateMeanings.length];
      if (m !== correctAnswer) {
        distractors.push(m);
      }
    }

    if (distractors.length < 1) {
      continue;
    }

    const rawOptions = [correctAnswer, ...distractors];
    const options = rotateOptionsDeterministically(
      rawOptions,
      correctAnswer,
      idx * 3 + word.hanzi.charCodeAt(0),
    );

    questions.push({
      id: `${prefix}-v${idx + 1}`,
      prompt: `Từ "${word.hanzi}" (${word.pinyin}) có nghĩa là gì?`,
      options,
      correctAnswer,
      explanationVi: word.exampleSentence
        ? `"${word.hanzi}" nghĩa là "${correctAnswer}". Ví dụ: ${word.exampleSentence}`
        : `"${word.hanzi}" (${word.pinyin}) có nghĩa là "${correctAnswer}".`,
    });
  }

  return questions;
}

function findMatchingDialogue(
  level: RoadmapLevelId,
  _categoryName: string,
  lessonNum: number | null,
  groupWords: VocabWord[],
  dialogues: DialogueScenario[],
): DialogueScenario | null {
  const levelDialogues = dialogues.filter((d) => d.difficulty === level);
  if (levelDialogues.length === 0) {
    return null;
  }

  if (lessonNum !== null) {
    const byLesson = levelDialogues.find(
      (d) => extractLessonNumber(d.title) === lessonNum || extractLessonNumber(d.id) === lessonNum,
    );
    if (byLesson) {
      return byLesson;
    }
  }

  const groupWordIds = new Set(groupWords.map((w) => w.id));
  let bestDialogue: DialogueScenario | null = null;
  let bestOverlap = 0;

  for (const dlg of levelDialogues) {
    let overlap = 0;
    for (const vocabId of dlg.vocabularyIds) {
      if (groupWordIds.has(vocabId)) {
        overlap += 1;
      }
    }
    if (overlap > bestOverlap) {
      bestOverlap = overlap;
      bestDialogue = dlg;
    }
  }

  return bestOverlap >= 3 ? bestDialogue : null;
}

function enrichWordFromLive(
  baseWord: RoadmapWordItem,
  live: VocabWord | undefined,
): RoadmapWordItem {
  if (!live) {
    return baseWord;
  }
  return {
    ...baseWord,
    pinyin: live.pinyin.trim() || baseWord.pinyin,
    meaning: live.meaning.trim() || baseWord.meaning,
    partOfSpeech: live.partOfSpeech?.trim() || baseWord.partOfSpeech,
    audioPath: live.audioPath || baseWord.audioPath,
    exampleSentence: live.exampleSentence?.trim() || baseWord.exampleSentence,
    examplePinyin: live.examplePinyin?.trim() || baseWord.examplePinyin,
    exampleMeaning: live.exampleMeaning?.trim() || baseWord.exampleMeaning,
    contextNotes: live.contextNotes?.trim() || baseWord.contextNotes,
  };
}

export function buildDynamicRoadmapTrack(
  level: RoadmapLevelId,
  vocabularies: VocabWord[],
  dialogues: DialogueScenario[],
): RoadmapTrack {
  const baseTrack = getRoadmapTrack(level);
  const baseDays = getAllRoadmapDays(baseTrack);

  const vocabByHanzi = new Map<string, VocabWord>();
  for (const word of vocabularies) {
    const key = word.hanzi.trim();
    if (!key) {
      continue;
    }
    const existing = vocabByHanzi.get(key);
    if (!existing || (word.isAdminPublished && !existing.isAdminPublished)) {
      vocabByHanzi.set(key, word);
    }
  }

  const levelVocab = vocabularies.filter((v) => v.hskLevel === level);
  const adminLevelVocab = levelVocab.filter((v) => v.isAdminPublished);
  const levelDialoguesCount = dialogues.filter((d) => d.difficulty === level).length;

  const groupMap = new Map<string, VocabWord[]>();
  for (const word of adminLevelVocab) {
    const category = word.category?.trim() || 'Chung';
    const list = groupMap.get(category);
    if (list) {
      list.push(word);
    } else {
      groupMap.set(category, [word]);
    }
  }

  const groups = Array.from(groupMap.entries()).map(([category, words]) => ({
    category,
    lessonNum: extractLessonNumber(category),
    words,
  }));

  const hasFullAdminCourse = groups.length >= 3 && adminLevelVocab.length >= 30;

  if (hasFullAdminCourse) {
    groups.sort((a, b) => {
      if (a.lessonNum !== null && b.lessonNum !== null) {
        return a.lessonNum - b.lessonNum;
      }
      if (a.lessonNum !== null) {
        return -1;
      }
      if (b.lessonNum !== null) {
        return 1;
      }
      return a.category.localeCompare(b.category, 'vi');
    });

    const usedDayKeys = new Set<string>();
    const dynamicDays: RoadmapDay[] = groups.map((group, idx) => {
      const dayNumber = idx + 1;
      const baseDayKey = group.lessonNum !== null ? `b${group.lessonNum}` : `g${idx + 1}`;
      let dayKey = baseDayKey;
      let suffix = 2;
      while (usedDayKeys.has(dayKey)) {
        dayKey = `${baseDayKey}-${suffix}`;
        suffix += 1;
      }
      usedDayKeys.add(dayKey);
      const matchedDialogue = findMatchingDialogue(
        level,
        group.category,
        group.lessonNum,
        group.words,
        dialogues,
      );
      const sourceGrammarDay = baseDays.length > 0 ? baseDays[idx % baseDays.length] : null;
      const grammarPoints = sourceGrammarDay
        ? idx < baseDays.length
          ? sourceGrammarDay.grammarPoints
          : cloneGrammarPointsForDay(sourceGrammarDay.grammarPoints, dayKey)
        : [];
      const fallbackPractice =
        (level === 'HSK6' || level === 'HSK5') && idx % 4 === 2
          ? {
              label: `Luyện viết & chính tả ${level}`,
              description: `Luyện viết chữ Hán và đặt câu văn viết chuẩn ${level} cho ${group.category}.`,
              targetTab: 'writing' as const,
            }
          : (level === 'HSK6' || level === 'HSK5') && idx % 4 === 3
            ? {
                label: `Luyện đề thi ${level}`,
                description: `Thực chiến đề thi chuẩn ${level} gồm Nghe – Đọc – Viết trong Phòng thi HSK.`,
                targetTab: 'exam' as const,
              }
            : level === 'HSK4' && idx % 3 === 1
              ? {
                  label: 'Luyện viết & đặt câu HSK 4',
                  description: `Thực hành viết chữ Hán và đặt câu với từ khóa trọng tâm trong ${group.category}.`,
                  targetTab: 'writing' as const,
                }
              : level === 'HSK4' && idx % 3 === 2
                ? {
                    label: 'Luyện đề thi HSK 4 (3.0)',
                    description: 'Thực chiến đề thi chuẩn HSK 4 bản 3.0 gồm Nghe – Đọc – Viết.',
                    targetTab: 'exam' as const,
                  }
                : {
                    label: 'Ôn Flashcards SRS bài này',
                    description: `Luyện ghi nhớ ${group.words.length} từ vựng trọng tâm trong ${group.category}.`,
                    targetTab: 'flashcards' as const,
                  };

      return {
        id: `rm-dyn-${level.toLowerCase()}-${dayKey}`,
        dayNumber,
        title: matchedDialogue ? matchedDialogue.title : group.category,
        theme: group.category,
        estimatedMinutes: Math.min(35, Math.max(12, Math.round(group.words.length * 1.1))),
        words: group.words.map((w) => toRoadmapWordItem(w, level)),
        grammarPoints,
        recommendedPractice: matchedDialogue
          ? {
              label: 'Luyện hội thoại bài này',
              description: matchedDialogue.title,
              targetTab: 'conversation',
              conversationMode: 'dialogues',
              dialogueId: matchedDialogue.id,
            }
          : fallbackPractice,
      };
    });

    const chunks: RoadmapDay[][] = [];
    if (level === 'HSK4' && dynamicDays.length === 10) {
      chunks.push(
        dynamicDays.slice(0, 4),
        dynamicDays.slice(4, 7),
        dynamicDays.slice(7, 10),
      );
    } else {
      const chunkSize =
        level === 'HSK6' || dynamicDays.length >= 20
          ? 5
          : level === 'HSK2' || level === 'HSK3'
            ? dynamicDays.length >= 15
              ? 5
              : 4
            : 4;
      for (let i = 0; i < dynamicDays.length; i += chunkSize) {
        chunks.push(dynamicDays.slice(i, i + chunkSize));
      }
      if (chunks.length >= 2 && chunks[chunks.length - 1].length === 1) {
        const tail = chunks.pop()!;
        chunks[chunks.length - 1].push(...tail);
      }
    }

    const milestones: RoadmapMilestone[] = chunks.map((chunk, mIdx) => {
      const order = mIdx + 1;
      const firstDayNum = chunk[0].dayNumber;
      const lastDayNum = chunk[chunk.length - 1].dayNumber;
      const chunkWords = chunk.flatMap((d) => d.words);
      const cpPrefix = `rm-dyn-${level.toLowerCase()}-m${order}`;
      const vocabQuestions = buildVocabCheckpointQuestions(
        chunkWords,
        adminLevelVocab,
        cpPrefix,
        4,
      );
      const baseMilestone =
        baseTrack.milestones.length > 0
          ? baseTrack.milestones[mIdx % baseTrack.milestones.length]
          : null;
      const grammarQuestions: RoadmapCheckpointQuestion[] = baseMilestone
        ? baseMilestone.checkpoint.questions.slice(0, 2).map((q, qIdx) => ({
            ...q,
            id: `${cpPrefix}-g${qIdx + 1}`,
          }))
        : [];

      const title =
        firstDayNum === lastDayNum
          ? `Chặng ${order}: Bài ${firstDayNum}`
          : `Chặng ${order}: Bài ${firstDayNum} – Bài ${lastDayNum}`;

      return {
        id: cpPrefix,
        order,
        title,
        summary: `Tổng hợp ${chunkWords.length} từ vựng thực tế từ kho ${level} và ngữ pháp trọng tâm.`,
        days: chunk,
        checkpoint: {
          id: `${cpPrefix}-cp`,
          title: `Kiểm tra cuối Chặng ${order}`,
          passPercent: 60,
          questions: [...vocabQuestions, ...grammarQuestions],
        },
      };
    });

    return {
      ...baseTrack,
      subtitle:
        level === 'HSK6'
          ? `Đồng bộ trực tiếp ${adminLevelVocab.length} từ vựng HSK 6 thành ${groups.length} bài / ${milestones.length} chặng, kết hợp thành ngữ và văn viết học thuật.`
          : level === 'HSK5'
            ? `Đồng bộ trực tiếp ${adminLevelVocab.length} từ vựng HSK 5 (3.0) thành ${groups.length} bài / ${milestones.length} chặng, kết hợp 12 cấu trúc văn viết trọng tâm.`
            : level === 'HSK4'
              ? `Đồng bộ trực tiếp ${adminLevelVocab.length} từ vựng và ${levelDialoguesCount} hội thoại HSK 4 (3.0) Tập Thượng thành ${groups.length} bài / ${milestones.length} chặng.`
              : level === 'HSK2' || level === 'HSK3'
                ? `Đồng bộ trực tiếp ${adminLevelVocab.length} từ vựng và ${levelDialoguesCount} bài hội thoại ${level} (3.0) thành ${groups.length} bài / ${milestones.length} chặng.`
                : `Đồng bộ trực tiếp từ ${adminLevelVocab.length} từ vựng và ${levelDialoguesCount} hội thoại ${level} chuẩn HSK 3.0.`,
      hsk30TargetVocab: `${levelVocab.length} từ trong kho`,
      isSyncedFromAdmin: true,
      syncedVocabCount: adminLevelVocab.length,
      milestones,
    };
  }

  const coveredHanzi = new Set<string>();
  const enrichedMilestones: RoadmapMilestone[] = baseTrack.milestones.map((milestone) => ({
    ...milestone,
    days: milestone.days.map((day) => ({
      ...day,
      words: day.words.map((word) => {
        const key = word.hanzi.trim();
        coveredHanzi.add(key);
        return enrichWordFromLive(word, vocabByHanzi.get(key));
      }),
    })),
  }));

  const extraAdminWords = adminLevelVocab.filter((w) => !coveredHanzi.has(w.hanzi.trim()));
  if (extraAdminWords.length >= 3) {
    const extraKey = `extra-${level.toLowerCase()}`;
    const extraWordItems = extraAdminWords.map((w) => toRoadmapWordItem(w, level));
    const fallbackGrammar =
      baseDays.length > 0 ? cloneGrammarPointsForDay(baseDays[0].grammarPoints, extraKey) : [];
    const extraOrder = baseTrack.milestones.length + 1;
    const extraMilestoneId = `rm-dyn-${level.toLowerCase()}-extra`;
    const sameLevelPool = vocabularies.filter((v) => v.hskLevel === level);
    const distractorPool = sameLevelPool.length >= 6 ? sameLevelPool : [...sameLevelPool, ...vocabularies];

    enrichedMilestones.push({
      id: extraMilestoneId,
      order: extraOrder,
      title: 'Từ vựng bổ sung từ Admin',
      summary: `${extraWordItems.length} từ vựng ${level} vừa được phát hành thêm từ kho Admin.`,
      days: [
        {
          id: `${extraMilestoneId}-d1`,
          dayNumber: baseDays.length + 1,
          title: 'Từ vựng bổ sung từ Admin',
          theme: 'Kho nội dung Admin',
          estimatedMinutes: Math.min(30, Math.max(10, Math.round(extraWordItems.length * 1.2))),
          words: extraWordItems,
          grammarPoints: fallbackGrammar,
          recommendedPractice: {
            label: 'Ôn Flashcards SRS',
            description: `Ghi nhớ nhanh ${extraWordItems.length} từ vựng bổ sung mới của cấp ${level}.`,
            targetTab: 'flashcards',
          },
        },
      ],
      checkpoint: {
        id: `${extraMilestoneId}-cp`,
        title: `Kiểm tra nhanh từ bổ sung ${level}`,
        passPercent: 60,
        questions: buildVocabCheckpointQuestions(
          extraWordItems,
          distractorPool,
          extraMilestoneId,
          4,
        ),
      },
    });
  } else if (extraAdminWords.length > 0 && enrichedMilestones.length > 0) {
    const lastMilestone = enrichedMilestones[enrichedMilestones.length - 1];
    if (lastMilestone.days.length > 0) {
      const lastDay = lastMilestone.days[lastMilestone.days.length - 1];
      lastDay.words = [
        ...lastDay.words,
        ...extraAdminWords.map((w) => toRoadmapWordItem(w, level)),
      ];
    }
  }

  return {
    ...baseTrack,
    hsk30TargetVocab:
      levelVocab.length > 0
        ? `${baseTrack.hsk30TargetVocab} · Hiện có ${levelVocab.length} từ`
        : baseTrack.hsk30TargetVocab,
    isSyncedFromAdmin: adminLevelVocab.length >= 10,
    syncedVocabCount: adminLevelVocab.length,
    milestones: enrichedMilestones,
  };
}

export function buildDynamicRoadmapTracks(
  vocabularies: VocabWord[],
  dialogues: DialogueScenario[],
): RoadmapTrack[] {
  return ROADMAP_LEVEL_IDS.map((level) =>
    buildDynamicRoadmapTrack(level, vocabularies, dialogues),
  );
}
