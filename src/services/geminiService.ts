import { buildExamAiPrompt, parseExamAiJson } from '../data/examBankTemplates';
import type {
  AiProvider,
  AppSettings,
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

export interface AiRequestConfig {
  provider: AiProvider;
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export const AI_PROVIDER_LABELS: Record<AiProvider, string> = {
  gemini: 'Google Gemini',
  openai: 'OpenAI (GPT)',
  glm: 'Zhipu GLM',
  openai_compatible: 'API tương thích OpenAI',
};

export const AI_MODEL_SUGGESTIONS: Record<AiProvider, Array<{ id: string; label: string }>> = {
  gemini: [
    { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite (Khuyên dùng · Nhanh)' },
    { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Cân bằng)' },
    { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Phân tích sâu)' },
    { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite' },
  ],
  openai: [
    { id: 'gpt-4o-mini', label: 'GPT-4o mini (Khuyên dùng · Tiết kiệm)' },
    { id: 'gpt-4.1-mini', label: 'GPT-4.1 mini (Thông minh & nhanh)' },
    { id: 'gpt-4.1', label: 'GPT-4.1 (Phân tích sâu)' },
    { id: 'gpt-4o', label: 'GPT-4o (Đa phương thức)' },
  ],
  glm: [
    { id: 'glm-4-flash', label: 'GLM-4-Flash (Miễn phí / Nhanh)' },
    { id: 'glm-4-plus', label: 'GLM-4-Plus (Chất lượng cao)' },
    { id: 'glm-4v-flash', label: 'GLM-4V-Flash (Hỗ trợ đọc ảnh)' },
  ],
  openai_compatible: [],
};

const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash-lite';
const DEFAULT_OPENAI_MODEL = 'gpt-4o-mini';
const DEFAULT_GLM_MODEL = 'glm-4-flash';

export function getAiProviderLabel(provider: AiProvider): string {
  return AI_PROVIDER_LABELS[provider] ?? 'AI';
}

export function resolveActiveAiConfig(settings: AppSettings): AiRequestConfig {
  switch (settings.aiProvider) {
    case 'openai':
      return {
        provider: 'openai',
        apiKey: (settings.openaiApiKey ?? '').trim(),
        model: (settings.openaiModel ?? '').trim() || DEFAULT_OPENAI_MODEL,
        baseUrl: 'https://api.openai.com/v1',
      };
    case 'glm':
      return {
        provider: 'glm',
        apiKey: (settings.glmApiKey ?? '').trim(),
        model: (settings.glmModel ?? '').trim() || DEFAULT_GLM_MODEL,
        baseUrl: 'https://open.bigmodel.cn/api/paas/v4',
      };
    case 'openai_compatible':
      return {
        provider: 'openai_compatible',
        apiKey: (settings.customAiApiKey ?? '').trim(),
        model: (settings.customAiModel ?? '').trim(),
        baseUrl: (settings.customAiBaseUrl ?? '').trim(),
      };
    case 'gemini':
    default:
      return {
        provider: 'gemini',
        apiKey: (settings.geminiApiKey ?? '').trim(),
        model: (settings.geminiModel ?? '').trim() || DEFAULT_GEMINI_MODEL,
      };
  }
}

export function hasConfiguredAiKey(settings: AppSettings): boolean {
  const cfg = resolveActiveAiConfig(settings);
  if (cfg.provider === 'openai_compatible') {
    return Boolean(cfg.baseUrl && cfg.model && (cfg.apiKey || /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(cfg.baseUrl)));
  }
  return Boolean(cfg.apiKey);
}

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

interface OpenAiCompatResponse {
  choices?: Array<{
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

function normalizeAiConfig(params: {
  aiConfig?: AiRequestConfig;
  apiKey?: string;
  model?: string;
}): AiRequestConfig {
  if (params.aiConfig) {
    return params.aiConfig;
  }
  return {
    provider: 'gemini',
    apiKey: (params.apiKey ?? '').trim(),
    model: (params.model ?? '').trim() || DEFAULT_GEMINI_MODEL,
  };
}

function resolveChatCompletionsEndpoint(rawBaseUrl: string): string {
  const cleaned = rawBaseUrl.trim().replace(/\/+$/, '');
  if (!cleaned) {
    throw new Error('Vui lòng nhập Base URL cho API tương thích OpenAI.');
  }
  if (!/^https?:\/\//i.test(cleaned)) {
    throw new Error('Base URL phải bắt đầu bằng https:// hoặc http://');
  }
  if (cleaned.endsWith('/chat/completions')) {
    return cleaned;
  }
  return `${cleaned}/chat/completions`;
}

export async function callAiModel(params: {
  config: AiRequestConfig;
  parts: GeminiPart[];
  jsonMode?: boolean;
  temperature?: number;
}): Promise<string> {
  const { config, parts, jsonMode, temperature } = params;
  const apiKey = config.apiKey.trim();

  if (config.provider === 'gemini') {
    if (!apiKey) {
      throw new Error('Vui lòng nhập Gemini API Key trong phần Cài đặt.');
    }
    const safeModel = config.model.trim() || DEFAULT_GEMINI_MODEL;
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent`;
    const body: Record<string, unknown> = {
      contents: [{ role: 'user', parts }],
    };
    if (jsonMode) {
      body.generationConfig = {
        responseMimeType: 'application/json',
        temperature: temperature ?? 0.3,
      };
    } else if (typeof temperature === 'number') {
      body.generationConfig = { temperature };
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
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

  const defaultBase =
    config.provider === 'openai'
      ? 'https://api.openai.com/v1'
      : config.provider === 'glm'
        ? 'https://open.bigmodel.cn/api/paas/v4'
        : config.baseUrl ?? '';
  const endpoint = resolveChatCompletionsEndpoint(defaultBase);
  const safeModel = config.model.trim();
  if (!safeModel) {
    throw new Error(`Vui lòng nhập tên Model cho ${getAiProviderLabel(config.provider)}.`);
  }
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)/i.test(endpoint);
  if (!apiKey && !isLocal) {
    throw new Error(`Vui lòng nhập API Key cho ${getAiProviderLabel(config.provider)} trong Cài đặt.`);
  }

  const hasImage = parts.some((p) => Boolean(p.inlineData));
  const userContent = hasImage
    ? parts.map((p) => {
        if (p.inlineData) {
          return {
            type: 'image_url',
            image_url: {
              url: `data:${p.inlineData.mimeType};base64,${p.inlineData.data}`,
            },
          };
        }
        return {
          type: 'text',
          text: p.text ?? '',
        };
      })
    : parts.map((p) => p.text ?? '').join('\n');

  const body: Record<string, unknown> = {
    model: safeModel,
    messages: [{ role: 'user', content: userContent }],
    temperature: temperature ?? (jsonMode ? 0.3 : 0.6),
  };

  if (jsonMode && config.provider !== 'openai_compatible') {
    body.response_format = { type: 'json_object' };
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });

  const data = (await response.json()) as OpenAiCompatResponse;
  if (!response.ok) {
    throw new Error(
      data.error?.message ||
        `${getAiProviderLabel(config.provider)} trả về lỗi HTTP ${response.status}`,
    );
  }

  const rawContent = data.choices?.[0]?.message?.content;
  const text = Array.isArray(rawContent)
    ? rawContent.map((c) => c.text ?? '').join('').trim()
    : (rawContent ?? '').trim();

  if (!text) {
    throw new Error(`${getAiProviderLabel(config.provider)} không trả về nội dung hợp lệ.`);
  }
  return text;
}

function extractJsonPayload(raw: string): unknown {
  const cleaned = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned) as unknown;
  } catch {
    const objStart = cleaned.indexOf('{');
    const objEnd = cleaned.lastIndexOf('}');
    const arrStart = cleaned.indexOf('[');
    const arrEnd = cleaned.lastIndexOf(']');
    if (arrStart !== -1 && arrEnd > arrStart && (objStart === -1 || arrStart < objStart)) {
      return JSON.parse(cleaned.slice(arrStart, arrEnd + 1)) as unknown;
    }
    if (objStart !== -1 && objEnd > objStart) {
      return JSON.parse(cleaned.slice(objStart, objEnd + 1)) as unknown;
    }
    throw new Error('Phản hồi từ AI không đúng định dạng JSON.');
  }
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

export async function testAiConnection(
  config: AiRequestConfig
): Promise<{ ok: boolean; message: string }> {
  try {
    const reply = await callAiModel({
      config,
      parts: [{ text: 'Reply with OK in one word.' }],
      temperature: 0,
    });
    return {
      ok: true,
      message: `Kết nối ${getAiProviderLabel(config.provider)} thành công (${config.model}): ${reply.slice(0, 40)}`,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : `Không thể kết nối ${getAiProviderLabel(config.provider)}.`;
    return { ok: false, message };
  }
}

export async function testGeminiConnection(
  apiKey: string,
  model?: string
): Promise<{ ok: boolean; message: string }> {
  return testAiConnection({
    provider: 'gemini',
    apiKey: apiKey.trim(),
    model: (model ?? '').trim() || DEFAULT_GEMINI_MODEL,
  });
}

export async function explainWordInContextWithGemini(params: {
  aiConfig?: AiRequestConfig;
  apiKey?: string;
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

  return callAiModel({
    config: normalizeAiConfig(params),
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
  aiConfig?: AiRequestConfig;
  apiKey?: string;
  model?: string;
  text: string;
}): Promise<ExtractedVocabCandidate[]> {
  const prompt = [
    'Trích xuất tối đa 20 từ vựng tiếng Trung Giản thể hữu ích nhất từ văn bản sau (theo chuẩn HSK 3.0).',
    HSK30_CLASSIFICATION_RULE,
    'Trả về JSON object dạng {"candidates": [...]} (hoặc JSON array) với mỗi phần tử có đúng các trường:',
    'hanzi (string chữ Hán Giản thể), pinyin (string có dấu thanh điệu chuẩn), meaning (nghĩa tiếng Việt ngắn gọn), exampleSentence (câu ví dụ tiếng Trung Giản thể tự nhiên), contextNotes (ghi chú ngắn tiếng Việt), hskLevel ("HSK1"|"HSK2"|"HSK3"|"HSK4"|"HSK5"|"HSK6"|"Custom"), category (string).',
    'Văn bản:',
    params.text.slice(0, 6000),
  ].join('\n');

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw);
  const items = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { candidates?: unknown })?.candidates)
      ? ((parsed as { candidates: unknown[] }).candidates)
      : [];
  return mapRawCandidates(items);
}

export async function extractVocabFromImageWithGemini(params: {
  aiConfig?: AiRequestConfig;
  apiKey?: string;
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

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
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
  aiConfig?: AiRequestConfig;
  apiKey?: string;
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
    'Trả về JSON object dạng {"questions": [...]} (hoặc JSON array), mỗi phần tử gồm:',
    'type ("meaning-from-hanzi" | "hanzi-from-meaning" | "pinyin-from-hanzi" | "context-cloze"), prompt (câu hỏi tiếng Việt), promptHanzi (chữ Hán liên quan nếu có), promptPinyin (pinyin nếu phù hợp), options (mảng đúng 4 chuỗi), correctAnswer (phải khớp chính xác 1 phần tử trong options), explanation (giải thích ngắn tiếng Việt).',
    'Danh sách từ vựng:',
    JSON.stringify(sample),
  ].join('\n');

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const parsed = extractJsonPayload(raw);
  const items = Array.isArray(parsed)
    ? parsed
    : Array.isArray((parsed as { questions?: unknown })?.questions)
      ? ((parsed as { questions: unknown[] }).questions)
      : [];

  const validTypes = new Set([
    'meaning-from-hanzi',
    'hanzi-from-meaning',
    'pinyin-from-hanzi',
    'context-cloze',
  ]);

  const questions: QuizQuestion[] = [];
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i] as RawAiQuestion;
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
  aiConfig?: AiRequestConfig;
  apiKey?: string;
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

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
    parts: [{ text: prompt }],
    jsonMode: true,
  });

  const exams = parseExamAiJson(raw);
  if (exams.length === 0) {
    throw new Error('AI không tạo được đề thi hợp lệ. Vui lòng thử lại.');
  }
  return exams[0];
}

export async function generateRoadmapDayExpansionWithGemini(params: {
  aiConfig?: AiRequestConfig;
  apiKey?: string;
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

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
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
    throw new Error('AI không tạo được dữ liệu mở rộng hợp lệ. Vui lòng thử lại.');
  }

  return { extraExamples, extraQuiz, examTipVi };
}

export interface SpeakingEvaluationResult {
  score: number;
  naturalness: string;
  corrections: string[];
  suggestedHanzi: string;
  suggestedPinyin: string;
  encouragement: string;
}

export async function evaluateSpeakingWithAi(params: {
  aiConfig?: AiRequestConfig;
  apiKey?: string;
  model?: string;
  promptVi: string;
  expectedHanzi?: string;
  spokenText: string;
  level: HskLevel;
}): Promise<SpeakingEvaluationResult> {
  const spoken = params.spokenText.trim();
  if (!spoken) {
    throw new Error('Vui lòng nói hoặc nhập câu tiếng Trung trước khi nhờ AI chấm điểm.');
  }

  const prompt = [
    `Bạn là giáo viên luyện nói tiếng Trung HSKK / HSK 3.0 (trình độ ${params.level}) rất thân thiện, chấm bài cho học viên Việt Nam.`,
    `Yêu cầu / tình huống nói: ${params.promptVi}`,
    params.expectedHanzi ? `Câu mẫu tham khảo: ${params.expectedHanzi}` : '',
    `Câu học viên vừa nói (từ nhận diện giọng nói): ${spoken}`,
    'Hãy nhận xét ngắn gọn, sát thực tế và trả về DUY NHẤT một JSON object đúng cấu trúc sau:',
    '{',
    '  "score": 85,',
    '  "naturalness": "Đánh giá 1-2 câu tiếng Việt về độ tự nhiên, từ vựng và ngữ pháp của câu nói.",',
    '  "corrections": ["Góp ý sửa lỗi cụ thể 1 (nếu có)", "Góp ý 2 (hoặc cách nói tự nhiên hơn)"],',
    '  "suggestedHanzi": "Câu tiếng Trung Giản thể hoàn chỉnh, tự nhiên nhất mà người bản xứ sẽ nói",',
    '  "suggestedPinyin": "Pinyin có đầy đủ dấu thanh điệu của suggestedHanzi",',
    '  "encouragement": "Một câu động viên ngắn gọn, ấm áp bằng tiếng Việt."',
    '}',
  ]
    .filter(Boolean)
    .join('\n');

  const raw = await callAiModel({
    config: normalizeAiConfig(params),
    parts: [{ text: prompt }],
    jsonMode: true,
    temperature: 0.4,
  });

  const parsed = extractJsonPayload(raw) as Partial<SpeakingEvaluationResult>;
  const rawScore = typeof parsed.score === 'number' && Number.isFinite(parsed.score) ? parsed.score : 75;
  const score = Math.max(0, Math.min(100, Math.round(rawScore)));
  const naturalness =
    typeof parsed.naturalness === 'string' && parsed.naturalness.trim()
      ? parsed.naturalness.trim()
      : 'Câu nói truyền đạt được ý chính và khá rõ ràng.';
  const corrections = Array.isArray(parsed.corrections)
    ? parsed.corrections
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .map((item) => item.trim())
        .slice(0, 4)
    : [];
  const suggestedHanzi =
    typeof parsed.suggestedHanzi === 'string' && parsed.suggestedHanzi.trim()
      ? parsed.suggestedHanzi.trim()
      : params.expectedHanzi?.trim() || spoken;
  const suggestedPinyin =
    typeof parsed.suggestedPinyin === 'string' ? parsed.suggestedPinyin.trim() : '';
  const encouragement =
    typeof parsed.encouragement === 'string' && parsed.encouragement.trim()
      ? parsed.encouragement.trim()
      : 'Bạn đang tiến bộ rất tốt, hãy tiếp tục luyện nói thành tiếng mỗi ngày nhé!';

  return {
    score,
    naturalness,
    corrections,
    suggestedHanzi,
    suggestedPinyin,
    encouragement,
  };
}
