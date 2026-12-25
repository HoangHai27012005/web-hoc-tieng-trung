import type {
  DialogueScenario,
  HskLevel,
  ListeningExercise,
  QuizMode,
  QuizQuestion,
  VocabWord,
} from '../types';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function buildOptions(correct: string, pool: string[], count = 4): string[] {
  const needed = Math.max(0, count - 1);
  if (pool.length <= 24) {
    const uniqueDistractors = Array.from(
      new Set(pool.filter((item) => item && item !== correct))
    );
    const picked = shuffleArray(uniqueDistractors).slice(0, needed);
    return shuffleArray([correct, ...picked]);
  }

  const picked: string[] = [];
  const pickedSet = new Set<string>();
  const maxAttempts = Math.min(pool.length * 2, 120);

  for (let attempt = 0; attempt < maxAttempts && picked.length < needed; attempt += 1) {
    const candidate = pool[Math.floor(Math.random() * pool.length)];
    if (candidate && candidate !== correct && !pickedSet.has(candidate)) {
      pickedSet.add(candidate);
      picked.push(candidate);
    }
  }

  if (picked.length < needed) {
    for (const candidate of pool) {
      if (candidate && candidate !== correct && !pickedSet.has(candidate)) {
        pickedSet.add(candidate);
        picked.push(candidate);
        if (picked.length >= needed) {
          break;
        }
      }
    }
  }

  return shuffleArray([correct, ...picked]);
}

function createQuestionForWord(
  word: VocabWord,
  allWords: VocabWord[],
  type: Exclude<QuizMode, 'mixed' | 'ai-custom'>,
  index: number
): QuizQuestion {
  const id = `q-${type}-${word.id}-${index}-${Date.now()}`;

  if (type === 'meaning-from-hanzi') {
    const options = buildOptions(
      word.meaning,
      allWords.map((w) => w.meaning)
    );
    return {
      id,
      type,
      prompt: 'Từ tiếng Trung sau đây có nghĩa tiếng Việt là gì?',
      promptHanzi: word.hanzi,
      promptPinyin: word.pinyin,
      audioPath: word.audioPath,
      options,
      correctAnswer: word.meaning,
      explanation: `${word.hanzi} (${word.pinyin}) nghĩa là "${word.meaning}".`,
      wordId: word.id,
    };
  }

  if (type === 'hanzi-from-meaning') {
    const options = buildOptions(
      word.hanzi,
      allWords.map((w) => w.hanzi)
    );
    return {
      id,
      type,
      prompt: `Chọn chữ Hán đúng cho nghĩa: "${word.meaning}"`,
      promptPinyin: word.pinyin,
      audioPath: word.audioPath,
      options,
      correctAnswer: word.hanzi,
      explanation: `"${word.meaning}" viết là ${word.hanzi} (${word.pinyin}).`,
      wordId: word.id,
    };
  }

  if (type === 'pinyin-from-hanzi') {
    const options = buildOptions(
      word.pinyin,
      allWords.map((w) => w.pinyin)
    );
    return {
      id,
      type,
      prompt: `Chọn phiên âm Pinyin chính xác cho từ "${word.hanzi}" (${word.meaning}):`,
      promptHanzi: word.hanzi,
      audioPath: word.audioPath,
      options,
      correctAnswer: word.pinyin,
      explanation: `${word.hanzi} đọc là "${word.pinyin}", nghĩa là ${word.meaning}.`,
      wordId: word.id,
    };
  }

  const baseSentence =
    word.exampleSentence && word.exampleSentence.includes(word.hanzi)
      ? word.exampleSentence
      : `我今天学会了「${word.hanzi}」这个词。`;
  const maskedSentence = baseSentence.replace(word.hanzi, ' ______ ');
  const options = buildOptions(
    word.hanzi,
    allWords.map((w) => w.hanzi)
  );

  return {
    id,
    type: 'context-cloze',
    prompt: word.exampleMeaning
      ? `Điền từ còn thiếu vào câu ("${word.exampleMeaning}"):`
      : `Chọn từ phù hợp điền vào chỗ trống (${word.meaning}):`,
    promptHanzi: maskedSentence,
    audioPath: word.audioPath,
    options,
    correctAnswer: word.hanzi,
    explanation: `Câu hoàn chỉnh: ${baseSentence} — ${word.hanzi} (${word.pinyin}: ${word.meaning}).`,
    wordId: word.id,
  };
}

export function generateLocalQuiz(params: {
  vocabularies: VocabWord[];
  distractorPool?: VocabWord[];
  dialogues: DialogueScenario[];
  mode: Exclude<QuizMode, 'ai-custom'>;
  count: number;
}): QuizQuestion[] {
  const { vocabularies, distractorPool, mode, count } = params;
  if (vocabularies.length === 0) {
    return [];
  }

  const allPool = distractorPool && distractorPool.length >= 4 ? distractorPool : vocabularies;
  const selectedWords = shuffleArray(vocabularies).slice(0, Math.min(count, vocabularies.length));
  const mixedTypes: Array<Exclude<QuizMode, 'mixed' | 'ai-custom'>> = [
    'meaning-from-hanzi',
    'hanzi-from-meaning',
    'pinyin-from-hanzi',
    'context-cloze',
  ];

  return selectedWords.map((word, index) => {
    const questionType =
      mode === 'mixed' ? mixedTypes[index % mixedTypes.length] : mode;
    return createQuestionForWord(word, allPool, questionType, index);
  });
}

export function generateListeningExercises(params: {
  dialogues: DialogueScenario[];
  vocabularies: VocabWord[];
  scenarioId?: string;
  difficulty?: HskLevel;
}): ListeningExercise[] {
  const { dialogues, vocabularies, scenarioId, difficulty } = params;
  const wordById = new Map<string, VocabWord>();
  for (const word of vocabularies) {
    wordById.set(word.id, word);
  }

  const targetDialogues = dialogues.filter((d) => {
    if (scenarioId && d.id !== scenarioId) {
      return false;
    }
    if (difficulty && d.difficulty !== difficulty) {
      return false;
    }
    return true;
  });

  const exercises: ListeningExercise[] = [];

  for (const scenario of targetDialogues) {
    for (const line of scenario.lines) {
      let targetWord: VocabWord | undefined;

      for (const wordId of line.focusWordIds) {
        const candidate = wordById.get(wordId);
        if (candidate && line.hanzi.includes(candidate.hanzi)) {
          targetWord = candidate;
          break;
        }
      }

      if (!targetWord) {
        targetWord = vocabularies.find((w) => line.hanzi.includes(w.hanzi));
      }

      if (!targetWord) {
        continue;
      }

      const maskedHanzi = line.hanzi.replace(targetWord.hanzi, '____');
      const wordBank = buildOptions(
        targetWord.hanzi,
        vocabularies.map((w) => w.hanzi),
        4
      );

      exercises.push({
        id: `listen-${scenario.id}-${line.id}`,
        scenarioId: scenario.id,
        scenarioTitle: scenario.title,
        difficulty: scenario.difficulty,
        lineId: line.id,
        speaker: line.speaker,
        fullHanzi: line.hanzi,
        maskedHanzi,
        missingWord: targetWord.hanzi,
        missingWordPinyin: targetWord.pinyin,
        missingWordMeaning: targetWord.meaning,
        fullPinyin: line.pinyin,
        translation: line.translation,
        audioPath: line.audioPath,
        wordBank,
      });
    }
  }

  return exercises;
}
