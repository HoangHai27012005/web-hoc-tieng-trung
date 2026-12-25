import type { HskLevel, RoleplayChoice, RoleplayScenario, RoleplayTurn } from '../types';

export interface RoleplayPromptOptions {
  topic: string;
  userRole: string;
  partnerRole: string;
  difficulty: HskLevel;
  turnsCount: number;
  scenarioCount: number;
}

const VALID_HSK_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];
const VALID_QUALITIES: Array<RoleplayChoice['quality']> = ['best', 'acceptable', 'awkward', 'trap'];

export function buildRoleplayAiPrompt(options: RoleplayPromptOptions): string {
  const topic = options.topic.trim() || 'Giao tiếp tiếng Trung đời sống hàng ngày';
  const userRole = options.userRole.trim() || 'Người học tiếng Trung';
  const partnerRole = options.partnerRole.trim() || 'Người bản xứ';
  const difficulty = options.difficulty;
  const turnsCount = Math.max(2, Math.min(8, Math.round(options.turnsCount || 4)));
  const scenarioCount = Math.max(1, Math.min(5, Math.round(options.scenarioCount || 1)));

  return [
    `Hãy đóng vai giáo viên tiếng Trung thực chiến (chuẩn HSK 3.0) và tạo đúng ${scenarioCount} kịch bản nhập vai giao tiếp (Roleplay) bằng tiếng Trung Giản thể + giải thích tiếng Việt.`,
    '',
    'THÔNG TIN KỊCH BẢN:',
    `- Chủ đề: ${topic}`,
    `- Vai của người học (userRole): ${userRole}`,
    `- Vai của đối phương (partnerRole): ${partnerRole}`,
    `- Trình độ: ${difficulty} (chuẩn HSK 3.0)`,
    `- Số lượt hội thoại mỗi kịch bản (turns): đúng ${turnsCount} lượt`,
    '',
    'YÊU CẦU NỘI DUNG:',
    '- Dùng tiếng Trung khẩu ngữ đời sống thực tế của người bản xứ (ví dụ: 微糖少冰, 扫码付款, AA制, 给您便宜十块钱, 麻烦您了...), tránh văn phong sách giáo khoa cứng nhắc.',
    '- Mỗi lượt hội thoại gồm câu nói của đối phương (partnerHanzi, partnerPinyin có dấu thanh điệu chuẩn, partnerTranslation tiếng Việt tự nhiên), mục tiêu trả lời bằng tiếng Việt (userGoalVi), một mẹo văn hóa/ngữ pháp ngắn (cultureTip), và 4 lựa chọn trả lời (choices).',
    '- Trong các lựa chọn (choices) của MỖI lượt, bắt buộc có: 1 lựa chọn "best" (khẩu ngữ bản xứ tự nhiên nhất), 1 lựa chọn "acceptable" (đúng ý đời sống nhưng hơi ngắn/chưa khéo), 0-1 lựa chọn "awkward" (hơi cứng/sách vở), và 1-2 lựa chọn "trap" (ĐÁP ÁN BẪY sai thực tế: dịch từng chữ từ tiếng Việt sang tiếng Trung, sai lượng từ, nhầm sắc thái lịch sự/thô lỗ, hoặc nhầm từ đồng âm/dễ hiểu lầm).',
    '- Trộn thứ tự các lựa chọn ở mỗi lượt để đáp án "best" không nằm cố định ở một vị trí.',
    '- Mỗi lựa chọn đều có "feedback" bằng tiếng Việt; riêng với lựa chọn "trap", bắt buộc giải thích rõ VÌ SAO đó là bẫy sai và người bản xứ sẽ hiểu nhầm thế nào.',
    '',
    'YÊU CẦU ĐỊNH DẠNG ĐẦU RA:',
    '- CHỈ trả về DUY NHẤT một mảng JSON hợp lệ (không giải thích thêm ngoài JSON).',
    '- Tuân thủ chính xác cấu trúc JSON sau:',
    '```json',
    '[',
    '  {',
    `    "title": "Tên tình huống ngắn gọn bằng tiếng Việt",`,
    `    "subtitle": "Mô tả ngắn 1 dòng về nội dung giao tiếp",`,
    `    "setting": "Bối cảnh cụ thể của cuộc trò chuyện",`,
    `    "userRole": "${userRole}",`,
    `    "partnerRole": "${partnerRole}",`,
    `    "partnerName": "Tên nhân vật đối phương",`,
    `    "difficulty": "${difficulty}",`,
    '    "icon": "Coffee",',
    '    "accentColor": "#DC2626",',
    '    "turns": [',
    '      {',
    '        "partnerHanzi": "你好！请问有什么可以帮您？",',
    '        "partnerPinyin": "Nǐ hǎo! Qǐngwèn yǒu shénme kěyǐ bāng nín?",',
    '        "partnerTranslation": "Xin chào! Xin hỏi tôi có thể giúp gì cho bạn?",',
    '        "userGoalVi": "Chào lại và nêu rõ yêu cầu của bạn một cách lịch sự.",',
    '        "cultureTip": "Mẹo giao tiếp hoặc ngữ pháp ngắn gọn bằng tiếng Việt.",',
    '        "choices": [',
    '          {',
    '            "hanzi": "Câu trả lời chữ Hán tự nhiên nhất",',
    '            "pinyin": "Pinyin có dấu thanh điệu",',
    '            "translation": "Nghĩa tiếng Việt",',
    '            "quality": "best",',
    '            "feedback": "Giải thích tiếng Việt vì sao câu này tốt nhất."',
    '          },',
    '          {',
    '            "hanzi": "Câu trả lời tạm ổn",',
    '            "pinyin": "Pinyin có dấu thanh điệu",',
    '            "translation": "Nghĩa tiếng Việt",',
    '            "quality": "acceptable",',
    '            "feedback": "Giải thích tiếng Việt điểm được và điểm có thể cải thiện."',
    '          },',
    '          {',
    '            "hanzi": "Câu trả lời chưa tự nhiên",',
    '            "pinyin": "Pinyin có dấu thanh điệu",',
    '            "translation": "Nghĩa tiếng Việt",',
    '            "quality": "awkward",',
    '            "feedback": "Giải thích tiếng Việt vì sao câu này chưa phù hợp."',
    '          },',
    '          {',
    '            "hanzi": "Câu trả lời bẫy (dịch từng chữ từ tiếng Việt hoặc sai lượng từ/ngữ cảnh)",',
    '            "pinyin": "Pinyin có dấu thanh điệu",',
    '            "translation": "Nghĩa tiếng Việt",',
    '            "quality": "trap",',
    '            "feedback": "Cảnh báo bẫy: giải thích rõ vì sao người Việt hay mắc lỗi này và cách sửa chuẩn."',
    '          }',
    '        ]',
    '      }',
    '    ]',
    '  }',
    ']',
    '```',
  ].join('\n');
}

function stripCodeFences(raw: string): string {
  const trimmed = raw.trim();
  const fencedMatch = trimmed.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fencedMatch) {
    return fencedMatch[1].trim();
  }
  return trimmed;
}

function asNonEmptyString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeChoice(raw: unknown, turnIndex: number, choiceIndex: number): RoleplayChoice {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Lượt ${turnIndex + 1}, lựa chọn ${choiceIndex + 1} không hợp lệ.`);
  }
  const obj = raw as Record<string, unknown>;
  const hanzi = asNonEmptyString(obj.hanzi);
  const pinyin = asNonEmptyString(obj.pinyin);
  const translation = asNonEmptyString(obj.translation);
  const feedback = asNonEmptyString(obj.feedback);
  const rawQuality = asNonEmptyString(obj.quality) as RoleplayChoice['quality'];
  const quality: RoleplayChoice['quality'] = VALID_QUALITIES.includes(rawQuality)
    ? rawQuality
    : choiceIndex === 0
      ? 'best'
      : choiceIndex === 1
        ? 'acceptable'
        : choiceIndex === 2
          ? 'awkward'
          : 'trap';

  if (!hanzi || !translation) {
    throw new Error(
      `Lượt ${turnIndex + 1}, lựa chọn ${choiceIndex + 1} thiếu trường bắt buộc "hanzi" hoặc "translation".`
    );
  }

  return {
    id: `turn-${turnIndex + 1}-c${choiceIndex + 1}`,
    hanzi,
    pinyin: pinyin || hanzi,
    translation,
    quality,
    feedback: feedback || 'Hãy chú ý ngữ cảnh và sắc thái lịch sự khi giao tiếp.',
  };
}

function normalizeTurn(raw: unknown, scenarioIndex: number, turnIndex: number): RoleplayTurn {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Kịch bản ${scenarioIndex + 1}, lượt ${turnIndex + 1} không phải object hợp lệ.`);
  }
  const obj = raw as Record<string, unknown>;
  const partnerHanzi = asNonEmptyString(obj.partnerHanzi);
  const partnerPinyin = asNonEmptyString(obj.partnerPinyin);
  const partnerTranslation = asNonEmptyString(obj.partnerTranslation);
  const userGoalVi = asNonEmptyString(obj.userGoalVi);
  const cultureTip = asNonEmptyString(obj.cultureTip);
  const partnerAudioPath = asNonEmptyString(obj.partnerAudioPath);

  if (!partnerHanzi || !partnerTranslation) {
    throw new Error(
      `Kịch bản ${scenarioIndex + 1}, lượt ${turnIndex + 1} thiếu "partnerHanzi" hoặc "partnerTranslation".`
    );
  }

  if (!Array.isArray(obj.choices) || obj.choices.length < 2) {
    throw new Error(
      `Kịch bản ${scenarioIndex + 1}, lượt ${turnIndex + 1} cần có ít nhất 2 lựa chọn trong "choices".`
    );
  }

  const choices = obj.choices.map((choice, cIdx) => normalizeChoice(choice, turnIndex, cIdx));

  return {
    id: `turn-${turnIndex + 1}`,
    partnerHanzi,
    partnerPinyin: partnerPinyin || partnerHanzi,
    partnerTranslation,
    partnerAudioPath: partnerAudioPath || undefined,
    userGoalVi: userGoalVi || 'Chọn câu phản hồi tự nhiên và phù hợp nhất.',
    choices,
    cultureTip: cultureTip || undefined,
  };
}

function normalizeScenario(
  raw: unknown,
  index: number
): Omit<RoleplayScenario, 'id' | 'createdAt'> {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Kịch bản thứ ${index + 1} không đúng định dạng object JSON.`);
  }
  const obj = raw as Record<string, unknown>;
  const title = asNonEmptyString(obj.title);

  if (!title) {
    throw new Error(`Kịch bản thứ ${index + 1} bị thiếu tiêu đề "title".`);
  }

  if (!Array.isArray(obj.turns) || obj.turns.length === 0) {
    throw new Error(`Kịch bản "${title}" bị thiếu danh sách lượt hội thoại "turns".`);
  }

  const rawDifficulty = asNonEmptyString(obj.difficulty) as HskLevel;
  const difficulty: HskLevel = VALID_HSK_LEVELS.includes(rawDifficulty) ? rawDifficulty : 'HSK2';

  const turns = obj.turns.map((turn, tIdx) => normalizeTurn(turn, index, tIdx));

  return {
    title,
    subtitle: asNonEmptyString(obj.subtitle) || 'Tình huống nhập vai giao tiếp tiếng Trung',
    setting: asNonEmptyString(obj.setting) || 'Bối cảnh giao tiếp thực tế hàng ngày',
    userRole: asNonEmptyString(obj.userRole) || 'Bạn',
    partnerRole: asNonEmptyString(obj.partnerRole) || 'Đối phương',
    partnerName: asNonEmptyString(obj.partnerName) || 'Bạn đồng hành',
    difficulty,
    icon: asNonEmptyString(obj.icon) || 'MessageCircle',
    accentColor: asNonEmptyString(obj.accentColor) || '#DC2626',
    turns,
    isCustom: true,
  };
}

export function parseRoleplayAiJson(rawJson: string): Array<Omit<RoleplayScenario, 'id' | 'createdAt'>> {
  const cleaned = stripCodeFences(rawJson);
  if (!cleaned) {
    throw new Error('Vui lòng dán nội dung JSON kịch bản trước khi nhập.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error('JSON không hợp lệ. Vui lòng kiểm tra dấu ngoặc, dấu phẩy hoặc sao chép nguyên khối JSON từ AI.');
  }

  let rawList: unknown[];
  if (Array.isArray(parsed)) {
    rawList = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const record = parsed as Record<string, unknown>;
    if (Array.isArray(record.roleplays)) {
      rawList = record.roleplays;
    } else if (Array.isArray(record.scenarios)) {
      rawList = record.scenarios;
    } else {
      rawList = [parsed];
    }
  } else {
    throw new Error('Dữ liệu JSON phải là một kịch bản (object) hoặc danh sách kịch bản (array).');
  }

  if (rawList.length === 0) {
    throw new Error('Danh sách kịch bản JSON đang trống.');
  }

  return rawList.map((item, idx) => normalizeScenario(item, idx));
}
