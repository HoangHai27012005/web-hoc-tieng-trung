import { buildExamAiPrompt, parseExamAiJson } from '../data/examBankTemplates';
import type {
  ExamTrack,
  ExtractedVocabCandidate,
  HskLevel,
  MockExam,
  QuizQuestion,
  RoadmapAiExpansion,
  RoadmapDay,
  RoadmapLevelId,
  VocabWord,
} from '../types';

const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const DEPRECATED_MODELS = new Set(['gemini-2.5-flash', 'gemini-2.0-flash']);

const HSK30_CLASSIFICATION_RULE = [
  'Phân loại hskLevel bắt buộc theo chuẩn HSK 3.0 mới (2021, 9 bậc), KHÔNG dùng chuẩn HSK 2.0 cũ:',
  '- "HSK1": 500 từ sơ cấp 1 (gồm cả các từ trước đây ở HSK 2/3 cũ như 帮, 半, 包, 病, 菜, 唱, 穿, 错, 懂, 饿, 房, 刚, 贵, 孩, 累, 慢, 忙, 跑, 票, 忘, 问, 找, 准...).',
  '- "HSK2": bậc 2 HSK 3.0 (tích lũy khoảng 1.272 từ).',
  '- "HSK3": bậc 3 HSK 3.0 (tích lũy khoảng 2.245 từ).',
  '- "HSK4": bậc 4 HSK 3.0 (tích lũy khoảng 3.245 từ).',
  '- "HSK5": bậc 5 HSK 3.0 (tích lũy khoảng 4.316 từ).',
  '- "HSK6": bậc 6 HSK 3.0 (tích lũy khoảng 5.456 từ).',
  '- "Custom": từ bậc 7–9 hoặc từ khẩu ngữ/chuyên ngành ngoài danh mục HSK 1–6.',
].join('\n');

function resolveActiveModel(model?: string): string {
  const trimmed = (model ?? '').trim();
  if (!trimmed || DEPRECATED_MODELS.has(trimmed)) {
    return DEFAULT_MODEL;
  }
  return trimmed;
}

interface GeminiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

function getEndpoint(model: string, apiKey: string): string {
  const safeModel = resolveActiveModel(model);
  return `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
}

async function callGemini(params: {
  apiKey: string;
  model?: string;
  parts: GeminiPart[];
  jsonMode?: boolean;
}): Promise<string> {
  const apiKey = params.apiKey.trim();
  if (!apiKey) {
    throw new Error('Vui lòng nhập Gemini API Key trong phần Cài đặt.');
  }

  const endpoint = getEndpoint(params.model ?? DEFAULT_MODEL, apiKey);
  const body: Record<string, unknown> = {
    contents: [{ role: 'user', parts: params.parts }],
  };

  if (params.jsonMode) {
    body.generationConfig = {
      responseMimeType: 'application/json',
      temperature: 0.3,
    };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await response.json()) as GeminiResponse;

  if (!response.ok) {
    throw new Error(data.error?.message || `Gemini API trả về lỗi HTTP ${response.status}`);
  }

  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim();

  if (!text) {
    throw new Error('Gemini không trả về nội dung hợp lệ.');
  }

  return text;
}

function extractJsonPayload(raw: string): unknown {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned) as unknown;
}

function normalizeHskLevel(value: unknown): HskLevel {
  if (
    value === 'HSK1' ||
    value === 'HSK2' ||
    value === 'HSK3' ||
    value === 'HSK4' ||
    value === 'HSK5' ||
    value === 'HSK6' ||
    value === 'Custom'
  ) {
    return value;
  }
  return 'Custom';
}

export async function testGeminiConnection(
  apiKey: string,
  model?: string
): Promise<{ ok: boolean; message: string }> {
  try {
    const activeModel = resolveActiveModel(model);
    const reply = await callGemini({
      apiKey,
      model: activeModel,
      parts: [{ text: 'Reply with OK in one word.' }],
    });
    return {
      ok: true,
      message: `Kết nối thành công (${activeModel}): ${reply.slice(0, 40)}`,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Không thể kết nối Gemini API.';
    return { ok: false, message };
  }
}

export async function explainWordInContextWithGemini(params: {
  apiKey: string;
  model?: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  sentence: string;
  scenarioTitle: string;
}): Promise<string> {
  const prompt = [
    'Bạn là giáo viên dạy tiếng Trung giao tiếp chuẩn HSK 3.0 cho người Việt.',
    `Bối cảnh hội thoại: ${params.scenarioTitle}`,
    `Câu gốc: ${params.sentence}`,
    `Từ cần giải thích: ${params.hanzi} (${params.pinyin}) - nghĩa: ${params.meaning}`,
    'Hãy giải thích ngắn gọn (3-5 gạch đầu dòng bằng tiếng Việt):',
    '1. Sắc thái ý nghĩa của từ trong câu này.',
    '2. Cấu trúc ngữ pháp hoặc cách ghép từ thường gặp.',
    '3. Lưu ý văn hóa giao tiếp thực tế tại Trung Quốc.',
    '4. Một câu ví dụ ngắn khác kèm pinyin và dịch tiếng Việt.',
  ].join('\n');

  return callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
  });
}

interface RawCandidate {
  hanzi?: unknown;
  pinyin?: unknown;
  meaning?: unknown;
  exampleSentence?: unknown;
  contextNotes?: unknown;
  hskLevel?: unknown;
  category?: unknown;
}

function mapRawCandidates(items: unknown[]): ExtractedVocabCandidate[] {
  const seen = new Set<string>();
  const results: ExtractedVocabCandidate[] = [];

  for (let i = 0; i < items.length; i += 1) {
    const raw = items[i] as RawCandidate;
    const hanzi = typeof raw.hanzi === 'string' ? raw.hanzi.trim() : '';
    if (!hanzi || seen.has(hanzi)) {
      continue;
    }
    seen.add(hanzi);
    results.push({
      tempId: `ai-cand-${Date.now()}-${i}`,
      hanzi,
      pinyin: typeof raw.pinyin === 'string' ? raw.pinyin.trim() : '',
      meaning: typeof raw.meaning === 'string' ? raw.meaning.trim() : 'Chưa có nghĩa',
      exampleSentence:
        typeof raw.exampleSentence === 'string' ? raw.exampleSentence.trim() : undefined,
      contextNotes: typeof raw.contextNotes === 'string' ? raw.contextNotes.trim() : undefined,
      hskLevel: normalizeHskLevel(raw.hskLevel),
      category:
        typeof raw.category === 'string' && raw.category.trim()
          ? raw.category.trim()
          : 'Imported',
      selected: true,
    });
  }

  return results;
}

export async function extractVocabFromTextWithGemini(params: {
  apiKey: string;
  model?: string;
  text: string;
}): Promise<ExtractedVocabCandidate[]> {
  const prompt = [
    'Trích xuất tối đa 20 từ vựng tiếng Trung Giản thể hữu ích nhất từ văn bản sau (theo chuẩn HSK 3.0).',
    HSK30_CLASSIFICATION_RULE,
    'Trả về JSON array với mỗi phần tử có đúng các trường:',
    'hanzi (string chữ Hán Giản thể), pinyin (string có dấu thanh điệu chuẩn), meaning (nghĩa tiếng Việt ngắn gọn), exampleSentence (câu ví dụ tiếng Trung Giản thể tự nhiên), contextNotes (ghi chú ngắn tiếng Việt), hskLevel ("HSK1"|"HSK2"|"HSK3"|"HSK4"|"HSK5"|"HSK6"|"Custom"), category (string).',
    'Văn bản:',
    params.text.slice(0, 6000),
  ].join('\n');

  const raw = await callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw);
  if (!Array.isArray(parsed)) {
    return [];
  }
  return mapRawCandidates(parsed);
}

export async function extractVocabFromImageWithGemini(params: {
  apiKey: string;
  model?: string;
  base64Data: string;
  mimeType: string;
}): Promise<{ rawText: string; candidates: ExtractedVocabCandidate[] }> {
  const prompt = [
    'Đọc toàn bộ văn bản tiếng Trung trong ảnh và trích xuất tối đa 20 từ vựng hữu ích theo chuẩn HSK 3.0.',
    HSK30_CLASSIFICATION_RULE,
    'Trả về JSON object với định dạng:',
    '{"rawText": "toàn bộ chữ tiếng Trung đọc được", "candidates": [{"hanzi": "chữ Hán Giản thể", "pinyin": "pinyin có dấu thanh", "meaning": "nghĩa tiếng Việt", "exampleSentence": "câu ví dụ tự nhiên", "contextNotes": "", "hskLevel": "HSK1|HSK2|HSK3|HSK4|HSK5|HSK6|Custom", "category": "Imported"}]}',
  ].join('\n');

  const raw = await callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [
      { text: prompt },
      {
        inlineData: {
          mimeType: params.mimeType,
          data: params.base64Data,
        },
      },
    ],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw) as {
    rawText?: unknown;
    candidates?: unknown;
  };

  const rawText = typeof parsed.rawText === 'string' ? parsed.rawText : '';
  const candidates = Array.isArray(parsed.candidates) ? mapRawCandidates(parsed.candidates) : [];

  return { rawText, candidates };
}

interface RawAiQuestion {
  type?: unknown;
  prompt?: unknown;
  promptHanzi?: unknown;
  promptPinyin?: unknown;
  options?: unknown;
  correctAnswer?: unknown;
  explanation?: unknown;
}

export async function generateAiQuizWithGemini(params: {
  apiKey: string;
  model?: string;
  vocabularies: VocabWord[];
  count: number;
}): Promise<QuizQuestion[]> {
  const sample = params.vocabularies.slice(0, 30).map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaning: w.meaning,
    category: w.category,
  }));

  const prompt = [
    `Tạo đúng ${params.count} câu hỏi trắc nghiệm tiếng Trung thực tế chuẩn HSK 3.0 (từ vựng, ngữ pháp và cách dùng giao tiếp tự nhiên) bằng tiếng Việt dựa trên danh sách từ vựng sau.`,
    'Mỗi câu có 4 lựa chọn khác nhau và 1 đáp án đúng nằm trong danh sách options.',
    'Trả về JSON array, mỗi phần tử gồm:',
    'type ("meaning-from-hanzi" | "hanzi-from-meaning" | "pinyin-from-hanzi" | "context-cloze"), prompt (câu hỏi tiếng Việt), promptHanzi (chữ Hán liên quan nếu có), promptPinyin (pinyin nếu phù hợp), options (mảng đúng 4 chuỗi), correctAnswer (phải khớp chính xác 1 phần tử trong options), explanation (giải thích ngắn tiếng Việt).',
    'Danh sách từ vựng:',
    JSON.stringify(sample),
  ].join('\n');

  const raw = await callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw);
  if (!Array.isArray(parsed)) {
    return [];
  }

  const validTypes = new Set([
    'meaning-from-hanzi',
    'hanzi-from-meaning',
    'pinyin-from-hanzi',
    'context-cloze',
  ]);

  const questions: QuizQuestion[] = [];
  for (let i = 0; i < parsed.length; i += 1) {
    const item = parsed[i] as RawAiQuestion;
    const options = Array.isArray(item.options)
      ? item.options.filter((opt): opt is string => typeof opt === 'string' && opt.trim().length > 0)
      : [];
    const correctAnswer =
      typeof item.correctAnswer === 'string' ? item.correctAnswer.trim() : '';

    if (options.length < 2 || !correctAnswer || !options.includes(correctAnswer)) {
      continue;
    }

    const questionType =
      typeof item.type === 'string' && validTypes.has(item.type)
        ? (item.type as QuizQuestion['type'])
        : 'context-cloze';

    const matchedWord = params.vocabularies.find(
      (v) => v.hanzi === item.promptHanzi || v.hanzi === correctAnswer
    );

    questions.push({
      id: `ai-q-${Date.now()}-${i}`,
      type: questionType,
      prompt: typeof item.prompt === 'string' ? item.prompt : 'Chọn đáp án đúng nhất:',
      promptHanzi: typeof item.promptHanzi === 'string' ? item.promptHanzi : undefined,
      promptPinyin: typeof item.promptPinyin === 'string' ? item.promptPinyin : undefined,
      audioPath: matchedWord?.audioPath,
      options: options.slice(0, 4),
      correctAnswer,
      explanation:
        typeof item.explanation === 'string'
          ? item.explanation
          : `Đáp án đúng là ${correctAnswer}.`,
      wordId: matchedWord?.id,
    });
  }

  return questions;
}

export async function generateMockExamWithGemini(params: {
  apiKey: string;
  model?: string;
  difficulty: HskLevel;
  track?: ExamTrack;
  topic: string;
  questionCount: number;
  durationMinutes: number;
}): Promise<Omit<MockExam, 'id' | 'createdAt'>> {
  const prompt = buildExamAiPrompt({
    difficulty: params.difficulty,
    track: params.track,
    topic: params.topic,
    questionCount: params.questionCount,
    durationMinutes: params.durationMinutes,
  });

  const raw = await callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const exams = parseExamAiJson(raw);
  if (exams.length === 0) {
    throw new Error('Gemini không tạo được đề thi hợp lệ. Vui lòng thử lại.');
  }
  return exams[0];
}

export async function generateRoadmapDayExpansionWithGemini(params: {
  apiKey: string;
  model?: string;
  level: RoadmapLevelId;
  day: RoadmapDay;
}): Promise<RoadmapAiExpansion> {
  const wordsSummary = params.day.words.map((w) => `${w.hanzi} (${w.meaning})`).join(', ');
  const grammarSummary = params.day.grammarPoints
    .map((g) => `${g.pattern} - ${g.title}`)
    .join('; ');

  const prompt = [
    `Bạn là chuyên gia luyện thi HSK 3.0 (${params.level}) cho người Việt.`,
    `Chủ đề ngày học: ${params.day.title} (${params.day.theme}).`,
    `Từ vựng trọng tâm: ${wordsSummary}.`,
    `Cấu trúc ngữ pháp: ${grammarSummary}.`,
    'Hãy trả về DUY NHẤT một JSON object đúng cấu trúc sau (không thêm markdown):',
    '{',
    '  "extraExamples": [',
    '    { "hanzi": "...", "pinyin": "...", "meaning": "..." },',
    '    { "hanzi": "...", "pinyin": "...", "meaning": "..." }',
    '  ],',
    '  "extraQuiz": [',
    '    {',
    '      "id": "ai-q1",',
    '      "prompt": "Câu hỏi tiếng Việt rõ ràng hoặc câu điền khuyết tiếng Trung...",',
    '      "options": ["A", "B", "C", "D"],',
    '      "correctAnswer": "một phần tử khớp chính xác với options",',
    '      "explanationVi": "Giải thích ngắn gọn dễ hiểu"',
    '    },',
    '    {',
    '      "id": "ai-q2",',
    '      "prompt": "...",',
    '      "options": ["A", "B", "C", "D"],',
    '      "correctAnswer": "...",',
    '      "explanationVi": "..."',
    '    }',
    '  ],',
    '  "examTipVi": "Một mẹo ngắn 1-2 câu tránh mất điểm trong đề thi HSK 3.0."',
    '}',
  ].join('\n');

  const raw = await callGemini({
    apiKey: params.apiKey,
    model: params.model,
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw) as Partial<RoadmapAiExpansion>;
  const extraExamples = Array.isArray(parsed.extraExamples)
    ? parsed.extraExamples
        .filter(
          (item) =>
            item &&
            typeof item.hanzi === 'string' &&
            typeof item.pinyin === 'string' &&
            typeof item.meaning === 'string',
        )
        .slice(0, 3)
    : [];

  const extraQuiz = Array.isArray(parsed.extraQuiz)
    ? parsed.extraQuiz
        .filter(
          (q) =>
            q &&
            typeof q.prompt === 'string' &&
            Array.isArray(q.options) &&
            q.options.length >= 2 &&
            typeof q.correctAnswer === 'string' &&
            q.options.includes(q.correctAnswer),
        )
        .map((q, idx) => ({
          id: q.id || `ai-rm-${Date.now()}-${idx}`,
          prompt: q.prompt,
          options: q.options.slice(0, 4),
          correctAnswer: q.correctAnswer,
          explanationVi: typeof q.explanationVi === 'string' ? q.explanationVi : 'Đáp án đúng là phương án này.',
        }))
        .slice(0, 3)
    : [];

  const examTipVi =
    typeof parsed.examTipVi === 'string' && parsed.examTipVi.trim()
      ? parsed.examTipVi.trim()
      : 'Chú ý thứ tự từ và sắc thái ngữ cảnh khi làm phần đọc hiểu HSK 3.0.';

  if (extraExamples.length === 0 && extraQuiz.length === 0) {
    throw new Error('Gemini không tạo được dữ liệu mở rộng hợp lệ. Vui lòng thử lại.');
  }

  return { extraExamples, extraQuiz, examTipVi };
}
