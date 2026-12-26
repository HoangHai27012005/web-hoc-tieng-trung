export interface InitialItem {
  pinyin: string;
  viApprox: string;
  aspirated: boolean;
  tip: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaning: string;
}

export interface InitialGroup {
  id: string;
  title: string;
  hanziTitle: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  borderClass: string;
  pillClass: string;
  initials: InitialItem[];
}

export interface SemiVowelItem {
  pinyin: string;
  roleTitle: string;
  viApprox: string;
  rule: string;
  examples: {
    raw: string;
    written: string;
    hanzi: string;
    pinyin: string;
    meaning: string;
  }[];
}

export interface FinalItem {
  pinyin: string;
  viApprox: string;
  tip: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaning: string;
  subGroup?: 'front' | 'back';
}

export interface FinalGroup {
  id: string;
  title: string;
  hanziTitle: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  borderClass: string;
  pillClass: string;
  finals: FinalItem[];
}

export interface WholeSyllableItem {
  pinyin: string;
  exampleHanzi: string;
  exampleMeaning: string;
  note: string;
}

export interface ToneMarkInfo {
  id: string;
  toneNumber: 1 | 2 | 3 | 4 | 0;
  mark: string;
  name: string;
  contour: string;
  pitchLabel: string;
  viDescription: string;
  examplePinyin: string;
  exampleHanzi: string;
  exampleMeaning: string;
  badgeClass: string;
  borderClass: string;
  strokeColorClass: string;
  svgPath: string;
}

export interface TonePlacementRule {
  id: string;
  priority: string;
  title: string;
  description: string;
  examples: {
    raw: string;
    correct: string;
    meaning: string;
  }[];
}

export interface BasicStrokeItem {
  id: string;
  symbol: string;
  hanziName: string;
  pinyin: string;
  viName: string;
  direction: string;
  tip: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaning: string;
}

export interface StrokeOrderRule {
  id: string;
  order: number;
  title: string;
  hanziTitle: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaning: string;
  steps: string[];
  tip: string;
}

export interface RadicalExample {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

export type RadicalGroupId =
  | 'people'
  | 'nature'
  | 'action'
  | 'life'
  | 'plant-animal'
  | 'abstract';

export interface RadicalGroupMeta {
  id: RadicalGroupId;
  label: string;
  badgeClass: string;
}

export interface CommonRadicalItem {
  id: string;
  symbol: string;
  viName: string;
  hanziName: string;
  pinyin: string;
  group: RadicalGroupId;
  strokes: number;
  originMeaning: string;
  tip: string;
  examples: RadicalExample[];
}

export interface BasicNumberItem {
  value: number;
  hanzi: string;
  pinyin: string;
  viName: string;
  handGestureId: string;
  handGestureDesc: string;
  tip: string;
}

export interface LargeNumberUnit {
  id: string;
  valueLabel: string;
  hanzi: string;
  pinyin: string;
  viName: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleMeaning: string;
  note: string;
}

export interface SpecialNumberRule {
  id: string;
  badge: string;
  title: string;
  summary: string;
  examples: {
    hanzi: string;
    pinyin: string;
    meaning: string;
  }[];
  tip: string;
}

export type NumberConvertMode = 'cardinal' | 'phone' | 'ordinal' | 'currency';

export interface ConvertedChineseNumber {
  hanzi: string;
  pinyin: string;
  explanationVi: string;
  isValid: boolean;
}

export interface FoundationQuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface PinyinSampleEntry {
  hanzi: string;
  meaning: string;
}

export const INITIAL_GROUPS: InitialGroup[] = [
  {
    id: 'lips',
    title: 'Âm môi',
    hanziTitle: '双唇音 / 唇齿音',
    subtitle: 'Dùng hai môi hoặc răng trên chạm nhẹ môi dưới.',
    badge: '4 âm',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-200',
    pillClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    initials: [
      {
        pinyin: 'b',
        viApprox: 'gần giống "p" tiếng Việt (không bật hơi)',
        aspirated: false,
        tip: 'Khép nhẹ hai môi rồi mở ra gọn, không đẩy luồng hơi mạnh.',
        exampleHanzi: '爸爸',
        examplePinyin: 'bàba',
        exampleMeaning: 'Bố',
      },
      {
        pinyin: 'p',
        viApprox: 'giống "ph" nhưng khép môi bật hơi mạnh',
        aspirated: true,
        tip: 'Ngậm hơi ở hai môi rồi bật mạnh ra ngoài; để tờ giấy trước miệng sẽ thấy bay.',
        exampleHanzi: '朋友',
        examplePinyin: 'péngyou',
        exampleMeaning: 'Bạn bè',
      },
      {
        pinyin: 'm',
        viApprox: 'giống "m" tiếng Việt',
        aspirated: false,
        tip: 'Khép hai môi, cho âm vang qua mũi rồi mở miệng.',
        exampleHanzi: '妈妈',
        examplePinyin: 'māma',
        exampleMeaning: 'Mẹ',
      },
      {
        pinyin: 'f',
        viApprox: 'giống "ph" tiếng Việt',
        aspirated: false,
        tip: 'Răng trên chạm nhẹ môi dưới, thổi hơi ra đều và êm.',
        exampleHanzi: '饭店',
        examplePinyin: 'fàndiàn',
        exampleMeaning: 'Nhà hàng',
      },
    ],
  },
  {
    id: 'alveolar',
    title: 'Âm đầu lưỡi giữa',
    hanziTitle: '舌尖中音',
    subtitle: 'Đầu lưỡi chạm nhẹ mặt sau lợi răng trên.',
    badge: '4 âm',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    borderClass: 'border-sky-200',
    pillClass: 'bg-sky-50 text-sky-800 border-sky-200',
    initials: [
      {
        pinyin: 'd',
        viApprox: 'giống "t" tiếng Việt (không bật hơi)',
        aspirated: false,
        tip: 'Đầu lưỡi chạm lợi trên rồi thả nhẹ, tuyệt đối không đọc thành "đ".',
        exampleHanzi: '大',
        examplePinyin: 'dà',
        exampleMeaning: 'Lớn, to',
      },
      {
        pinyin: 't',
        viApprox: 'giống "th" tiếng Việt (bật hơi mạnh)',
        aspirated: true,
        tip: 'Đầu lưỡi chạm lợi trên rồi bật luồng hơi rõ ràng ra ngoài.',
        exampleHanzi: '他',
        examplePinyin: 'tā',
        exampleMeaning: 'Anh ấy',
      },
      {
        pinyin: 'n',
        viApprox: 'giống "n" tiếng Việt',
        aspirated: false,
        tip: 'Đầu lưỡi chạm lợi trên, cho luồng âm thoát qua khoang mũi.',
        exampleHanzi: '你',
        examplePinyin: 'nǐ',
        exampleMeaning: 'Bạn',
      },
      {
        pinyin: 'l',
        viApprox: 'giống "l" tiếng Việt',
        aspirated: false,
        tip: 'Đầu lưỡi chạm lợi trên, hơi thoát ra hai bên mép lưỡi.',
        exampleHanzi: '来',
        examplePinyin: 'lái',
        exampleMeaning: 'Đến',
      },
    ],
  },
  {
    id: 'velar',
    title: 'Âm cuống lưỡi',
    hanziTitle: '舌根音',
    subtitle: 'Phần cuống lưỡi nâng lên gần vòm họng mềm.',
    badge: '3 âm',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    borderClass: 'border-amber-200',
    pillClass: 'bg-amber-50 text-amber-900 border-amber-200',
    initials: [
      {
        pinyin: 'g',
        viApprox: 'giống "c / k" tiếng Việt (không bật hơi)',
        aspirated: false,
        tip: 'Cuống lưỡi chặn nhẹ hơi ở vòm mềm rồi thả gọn, không đọc thành "g" nặng.',
        exampleHanzi: '哥哥',
        examplePinyin: 'gēge',
        exampleMeaning: 'Anh trai',
      },
      {
        pinyin: 'k',
        viApprox: 'giống "kh" tiếng Việt nhưng bật hơi rõ',
        aspirated: true,
        tip: 'Cuống lưỡi bật mạnh luồng hơi từ cổ họng ra ngoài.',
        exampleHanzi: '看',
        examplePinyin: 'kàn',
        exampleMeaning: 'Nhìn, xem',
      },
      {
        pinyin: 'h',
        viApprox: 'giữa "h" và "kh" nhẹ của tiếng Việt',
        aspirated: false,
        tip: 'Đẩy hơi ma sát nhẹ ở sâu trong cuống họng, không quá gắt.',
        exampleHanzi: '喝',
        examplePinyin: 'hē',
        exampleMeaning: 'Uống',
      },
    ],
  },
  {
    id: 'palatal',
    title: 'Âm mặt lưỡi',
    hanziTitle: '舌面音',
    subtitle: 'Mặt lưỡi nâng lên sát ngạc cứng; chỉ đi với i và ü.',
    badge: '3 âm',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
    borderClass: 'border-violet-200',
    pillClass: 'bg-violet-50 text-violet-800 border-violet-200',
    initials: [
      {
        pinyin: 'j',
        viApprox: 'gần giống "ch" tiếng Việt nhưng dẹt môi và không bật hơi',
        aspirated: false,
        tip: 'Đầu lưỡi hạ xuống sau răng dưới, mặt lưỡi ép nhẹ lên vòm cứng.',
        exampleHanzi: '家',
        examplePinyin: 'jiā',
        exampleMeaning: 'Nhà',
      },
      {
        pinyin: 'q',
        viApprox: 'gần giống "ch" bật hơi mạnh, đầu lưỡi thấp',
        aspirated: true,
        tip: 'Giữ khẩu hình giống "j" nhưng đẩy luồng hơi thật rõ qua mặt lưỡi.',
        exampleHanzi: '去',
        examplePinyin: 'qù',
        exampleMeaning: 'Đi',
      },
      {
        pinyin: 'x',
        viApprox: 'gần giống "x" nhẹ, dẹt môi',
        aspirated: false,
        tip: 'Kéo nhẹ khóe miệng như mỉm cười, thổi hơi êm qua kẽ mặt lưỡi.',
        exampleHanzi: '谢谢',
        examplePinyin: 'xièxie',
        exampleMeaning: 'Cảm ơn',
      },
    ],
  },
  {
    id: 'dental',
    title: 'Âm đầu lưỡi trước (thẳng)',
    hanziTitle: '平舌音',
    subtitle: 'Đầu lưỡi duỗi thẳng đặt sau mặt răng cửa dưới.',
    badge: '3 âm',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    borderClass: 'border-teal-200',
    pillClass: 'bg-teal-50 text-teal-800 border-teal-200',
    initials: [
      {
        pinyin: 'z',
        viApprox: 'gần giống "ch / ts" nhẹ, không bật hơi',
        aspirated: false,
        tip: 'Đầu lưỡi chạm sát sau răng cửa trên rồi tách nhẹ ra, âm sắc bén.',
        exampleHanzi: '在',
        examplePinyin: 'zài',
        exampleMeaning: 'Ở, đang',
      },
      {
        pinyin: 'c',
        viApprox: 'gần giống "ts" bật hơi mạnh',
        aspirated: true,
        tip: 'Đặt lưỡi giống "z" nhưng bật hơi mạnh như tiếng "xì" ngắn.',
        exampleHanzi: '菜',
        examplePinyin: 'cài',
        exampleMeaning: 'Món ăn, rau',
      },
      {
        pinyin: 's',
        viApprox: 'giống "x" thẳng của tiếng Việt',
        aspirated: false,
        tip: 'Hai hàm răng khép hờ, đầu lưỡi thẳng, thổi hơi đều qua khe răng.',
        exampleHanzi: '三',
        examplePinyin: 'sān',
        exampleMeaning: 'Số ba',
      },
    ],
  },
  {
    id: 'retroflex',
    title: 'Âm đầu lưỡi sau (uốn lưỡi)',
    hanziTitle: '翘舌音',
    subtitle: 'Đầu lưỡi cong nhẹ lên chạm hoặc gần vòm miệng trên.',
    badge: '4 âm',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    borderClass: 'border-rose-200',
    pillClass: 'bg-rose-50 text-rose-800 border-rose-200',
    initials: [
      {
        pinyin: 'zh',
        viApprox: 'giống "tr" uốn lưỡi, không bật hơi',
        aspirated: false,
        tip: 'Cuộn đầu lưỡi lên trên chạm vòm miệng rồi tách nhẹ, không bật hơi mạnh.',
        exampleHanzi: '中国',
        examplePinyin: 'Zhōngguó',
        exampleMeaning: 'Trung Quốc',
      },
      {
        pinyin: 'ch',
        viApprox: 'giống "tr" uốn lưỡi có bật hơi mạnh',
        aspirated: true,
        tip: 'Giữ lưỡi cong giống "zh" nhưng đẩy luồng hơi rõ rệt ra ngoài.',
        exampleHanzi: '吃',
        examplePinyin: 'chī',
        exampleMeaning: 'Ăn',
      },
      {
        pinyin: 'sh',
        viApprox: 'giống "s" nặng uốn lưỡi tiếng Việt',
        aspirated: false,
        tip: 'Đầu lưỡi cong gần vòm miệng, thổi hơi êm và dày hơn âm "s".',
        exampleHanzi: '水',
        examplePinyin: 'shuǐ',
        exampleMeaning: 'Nước',
      },
      {
        pinyin: 'r',
        viApprox: 'gần giống "r" uốn lưỡi nhẹ, không rung mạnh',
        aspirated: false,
        tip: 'Cong nhẹ đầu lưỡi như "sh" nhưng làm rung dây thanh quản.',
        exampleHanzi: '人',
        examplePinyin: 'rén',
        exampleMeaning: 'Người',
      },
    ],
  },
];

export const SEMI_VOWELS: SemiVowelItem[] = [
  {
    pinyin: 'y',
    roleTitle: 'Bán nguyên âm dẫn đầu cho nhóm i / ü',
    viApprox: 'đọc như "i" nhẹ khi mở đầu âm tiết',
    rule: 'Khi vận mẫu bắt đầu bằng i hoặc ü mà không có thanh mẫu đứng trước, tiếng Trung viết thêm "y" (hoặc đổi i thành y). Riêng ü đứng sau y luôn bỏ hai dấu chấm.',
    examples: [
      { raw: 'i', written: 'yi', hanzi: '一', pinyin: 'yī', meaning: 'Số một' },
      { raw: 'ü', written: 'yu', hanzi: '鱼', pinyin: 'yú', meaning: 'Con cá' },
      { raw: 'ie', written: 'ye', hanzi: '也', pinyin: 'yě', meaning: 'Cũng' },
    ],
  },
  {
    pinyin: 'w',
    roleTitle: 'Bán nguyên âm dẫn đầu cho nhóm u',
    viApprox: 'đọc như "u" tròn môi mở đầu âm tiết',
    rule: 'Khi vận mẫu bắt đầu bằng u mà không có thanh mẫu đứng trước, tiếng Trung viết thêm "w" (hoặc đổi u thành w) để dễ nhận diện ranh giới âm tiết.',
    examples: [
      { raw: 'u', written: 'wu', hanzi: '五', pinyin: 'wǔ', meaning: 'Số năm' },
      { raw: 'uo', written: 'wo', hanzi: '我', pinyin: 'wǒ', meaning: 'Tôi' },
      { raw: 'uei', written: 'wei', hanzi: '喂', pinyin: 'wèi', meaning: 'A-lô' },
    ],
  },
];

export const FINAL_GROUPS: FinalGroup[] = [
  {
    id: 'simple',
    title: '6 Nguyên âm đơn',
    hanziTitle: '单韵母',
    subtitle: 'Giữ nguyên khẩu hình từ đầu đến cuối khi phát âm.',
    badge: '6 âm',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-200',
    pillClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    finals: [
      {
        pinyin: 'a',
        viApprox: 'giống "a" mở rộng miệng',
        tip: 'Mở miệng to tự nhiên, lưỡi nằm thấp ở giữa.',
        exampleHanzi: '八',
        examplePinyin: 'bā',
        exampleMeaning: 'Số tám',
      },
      {
        pinyin: 'o',
        viApprox: 'gần giống "ô / uô" ngắn',
        tip: 'Tròn môi vừa phải; sau b/p/m/f nghe hơi lướt qua "uô".',
        exampleHanzi: '我',
        examplePinyin: 'wǒ',
        exampleMeaning: 'Tôi',
      },
      {
        pinyin: 'e',
        viApprox: 'giống "ơ" kéo nhẹ vào cổ họng',
        tip: 'Mở miệng vừa, không tròn môi, âm rơi sâu hơn chữ "ơ" Việt.',
        exampleHanzi: '喝',
        examplePinyin: 'hē',
        exampleMeaning: 'Uống',
      },
      {
        pinyin: 'i',
        viApprox: 'giống "i" dẹt môi',
        tip: 'Riêng sau z/c/s/zh/ch/sh/r thì không đọc thành "i" mà ngân tiếp âm đầu.',
        exampleHanzi: '米',
        examplePinyin: 'mǐ',
        exampleMeaning: 'Gạo',
      },
      {
        pinyin: 'u',
        viApprox: 'giống "u" tròn môi',
        tip: 'Chụm tròn hai môi về phía trước, cuống lưỡi hơi nâng.',
        exampleHanzi: '书',
        examplePinyin: 'shū',
        exampleMeaning: 'Sách',
      },
      {
        pinyin: 'ü',
        viApprox: 'miệng tròn như "u" nhưng lưỡi đọc "i"',
        tip: 'Phát âm "i" rồi giữ nguyên lưỡi, chỉ chụm tròn hai môi như đang huýt sáo.',
        exampleHanzi: '女',
        examplePinyin: 'nǚ',
        exampleMeaning: 'Nữ, con gái',
      },
    ],
  },
  {
    id: 'compound',
    title: '13 Nguyên âm kép',
    hanziTitle: '复韵母',
    subtitle: 'Chuyển mượt khẩu hình từ nguyên âm đầu sang nguyên âm sau.',
    badge: '13 âm',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    borderClass: 'border-sky-200',
    pillClass: 'bg-sky-50 text-sky-800 border-sky-200',
    finals: [
      {
        pinyin: 'ai',
        viApprox: 'giống "ai" tiếng Việt',
        tip: 'Lướt nhanh từ "a" sang "i".',
        exampleHanzi: '白',
        examplePinyin: 'bái',
        exampleMeaning: 'Màu trắng',
      },
      {
        pinyin: 'ei',
        viApprox: 'giống "ây" nhẹ',
        tip: 'Lướt từ "ê" ngắn sang "i", không đọc mở quá thành "e-i".',
        exampleHanzi: '杯',
        examplePinyin: 'bēi',
        exampleMeaning: 'Cái cốc',
      },
      {
        pinyin: 'ao',
        viApprox: 'giống "ao" tiếng Việt',
        tip: 'Từ "a" mở rộng chuyển sang tròn môi "u/o".',
        exampleHanzi: '好',
        examplePinyin: 'hǎo',
        exampleMeaning: 'Tốt, khỏe',
      },
      {
        pinyin: 'ou',
        viApprox: 'giống "âu" tiếng Việt',
        tip: 'Khép tròn môi mượt từ "ô" về "u".',
        exampleHanzi: '口',
        examplePinyin: 'kǒu',
        exampleMeaning: 'Miệng',
      },
      {
        pinyin: 'ia',
        viApprox: 'giống "ia" lướt nhanh',
        tip: 'Âm "i" rất ngắn rồi mở rõ sang "a".',
        exampleHanzi: '家',
        examplePinyin: 'jiā',
        exampleMeaning: 'Gia đình, nhà',
      },
      {
        pinyin: 'ie',
        viApprox: 'giống "ia / iê" ngắn gọn',
        tip: 'Chuyển từ "i" sang âm giữa "ê" và "e" nhẹ.',
        exampleHanzi: '姐',
        examplePinyin: 'jiě',
        exampleMeaning: 'Chị gái',
      },
      {
        pinyin: 'ua',
        viApprox: 'giống "oa / ua"',
        tip: 'Tròn môi nhanh ở "u" rồi mở to sang "a".',
        exampleHanzi: '花',
        examplePinyin: 'huā',
        exampleMeaning: 'Bông hoa',
      },
      {
        pinyin: 'uo',
        viApprox: 'giống "ua / uô"',
        tip: 'Tròn môi giữ nhẹ khi lướt sang "o".',
        exampleHanzi: '国',
        examplePinyin: 'guó',
        exampleMeaning: 'Đất nước',
      },
      {
        pinyin: 'üe',
        viApprox: 'giống "uy-ê" tròn môi',
        tip: 'Bắt đầu bằng môi tròn của "ü" rồi thả nhẹ sang "ê".',
        exampleHanzi: '月',
        examplePinyin: 'yuè',
        exampleMeaning: 'Tháng, mặt trăng',
      },
      {
        pinyin: 'iao',
        viApprox: 'giống "ieo / iao"',
        tip: 'Lướt nhanh i -> a -> o, nhấn rõ ở "a".',
        exampleHanzi: '小',
        examplePinyin: 'xiǎo',
        exampleMeaning: 'Nhỏ',
      },
      {
        pinyin: 'iou (iu)',
        viApprox: 'giống "iêu / iu"',
        tip: 'Khi có thanh mẫu đứng trước thì viết gọn là "iu", vẫn nghe phảng phất âm "ô/ơ" giữa.',
        exampleHanzi: '六',
        examplePinyin: 'liù',
        exampleMeaning: 'Số sáu',
      },
      {
        pinyin: 'uai',
        viApprox: 'giống "oai" tiếng Việt',
        tip: 'Môi tròn ở "u" rồi mở sang "ai".',
        exampleHanzi: '块',
        examplePinyin: 'kuài',
        exampleMeaning: 'Đồng (tiền), miếng',
      },
      {
        pinyin: 'uei (ui)',
        viApprox: 'giống "uây / ui"',
        tip: 'Khi có thanh mẫu đứng trước thì viết gọn là "ui", nghe mượt giống "uây".',
        exampleHanzi: '水',
        examplePinyin: 'shuǐ',
        exampleMeaning: 'Nước',
      },
    ],
  },
  {
    id: 'nasal',
    title: '16 Vận mẫu mũi',
    hanziTitle: '鼻韵母',
    subtitle: 'Gồm 8 âm mũi trước (-n, đầu lưỡi chạm lợi trên) và 8 âm mũi sau (-ng, âm vang sâu ở họng).',
    badge: '16 âm',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    borderClass: 'border-amber-200',
    pillClass: 'bg-amber-50 text-amber-900 border-amber-200',
    finals: [
      {
        pinyin: 'an',
        viApprox: 'giống "an" tiếng Việt',
        tip: 'Kết thúc bằng đầu lưỡi chạm lợi trên.',
        exampleHanzi: '三',
        examplePinyin: 'sān',
        exampleMeaning: 'Số ba',
        subGroup: 'front',
      },
      {
        pinyin: 'en',
        viApprox: 'giống "ân" nhẹ',
        tip: 'Đọc gần như "ân" ngắn, âm mũi trước gọn.',
        exampleHanzi: '门',
        examplePinyin: 'mén',
        exampleMeaning: 'Cánh cửa',
        subGroup: 'front',
      },
      {
        pinyin: 'in',
        viApprox: 'giống "in" tiếng Việt',
        tip: 'Giữ lưỡi cao ở "i" rồi khép nhẹ bằng mũi "n".',
        exampleHanzi: '新',
        examplePinyin: 'xīn',
        exampleMeaning: 'Mới',
        subGroup: 'front',
      },
      {
        pinyin: 'ün',
        viApprox: 'giống "uyn" tròn môi',
        tip: 'Đọc "ü" rồi đưa đầu lưỡi lên lợi trên.',
        exampleHanzi: '云',
        examplePinyin: 'yún',
        exampleMeaning: 'Đám mây',
        subGroup: 'front',
      },
      {
        pinyin: 'ian',
        viApprox: 'giống "iên" nhẹ (không phải i-an)',
        tip: 'Chữ "a" nghe nghiêng về "e/ê" khi đứng giữa i và n.',
        exampleHanzi: '天',
        examplePinyin: 'tiān',
        exampleMeaning: 'Trời, ngày',
        subGroup: 'front',
      },
      {
        pinyin: 'uan',
        viApprox: 'giống "oan" tiếng Việt',
        tip: 'Lướt nhanh từ "u" tròn môi sang "an".',
        exampleHanzi: '关',
        examplePinyin: 'guān',
        exampleMeaning: 'Đóng, tắt',
        subGroup: 'front',
      },
      {
        pinyin: 'üan',
        viApprox: 'giống "uyên" tròn môi',
        tip: 'Chữ "a" cũng ngả sang "e" nhẹ, bắt đầu từ "ü".',
        exampleHanzi: '远',
        examplePinyin: 'yuǎn',
        exampleMeaning: 'Xa',
        subGroup: 'front',
      },
      {
        pinyin: 'uen (un)',
        viApprox: 'giống "uân"',
        tip: 'Khi có thanh mẫu đứng trước viết gọn là "un", vẫn nghe âm "â" ở giữa.',
        exampleHanzi: '问',
        examplePinyin: 'wèn',
        exampleMeaning: 'Hỏi',
        subGroup: 'front',
      },
      {
        pinyin: 'ang',
        viApprox: 'giống "ang" ngân sâu',
        tip: 'Hạ thấp lưỡi, âm thoát sâu qua cuống họng.',
        exampleHanzi: '忙',
        examplePinyin: 'máng',
        exampleMeaning: 'Bận rộn',
        subGroup: 'back',
      },
      {
        pinyin: 'eng',
        viApprox: 'giống "âng" ngân sâu',
        tip: 'Mở họng rộng hơn "en" để tạo độ vang mũi sau.',
        exampleHanzi: '冷',
        examplePinyin: 'lěng',
        exampleMeaning: 'Lạnh',
        subGroup: 'back',
      },
      {
        pinyin: 'ing',
        viApprox: 'giống "ing / iêng" gọn',
        tip: 'Âm mũi vang ở vòm sau, không đọc quá nặng thành "inh".',
        exampleHanzi: '听',
        examplePinyin: 'tīng',
        exampleMeaning: 'Nghe',
        subGroup: 'back',
      },
      {
        pinyin: 'ong',
        viApprox: 'giống "ung" tròn môi',
        tip: 'Chụm môi tròn, cuống lưỡi nâng vang âm mũi sau.',
        exampleHanzi: '东',
        examplePinyin: 'dōng',
        exampleMeaning: 'Hướng đông',
        subGroup: 'back',
      },
      {
        pinyin: 'iang',
        viApprox: 'giống "iang" ngân dài',
        tip: 'Lướt nhanh từ "i" sang "ang" rõ ràng.',
        exampleHanzi: '想',
        examplePinyin: 'xiǎng',
        exampleMeaning: 'Muốn, nghĩ',
        subGroup: 'back',
      },
      {
        pinyin: 'uang',
        viApprox: 'giống "oang"',
        tip: 'Tròn môi ở "u" rồi mở rộng sang "ang".',
        exampleHanzi: '床',
        examplePinyin: 'chuáng',
        exampleMeaning: 'Cái giường',
        subGroup: 'back',
      },
      {
        pinyin: 'ueng',
        viApprox: 'giống "uâng" (độc lập viết là weng)',
        tip: 'Chỉ dùng dạng "weng" khi không có thanh mẫu đi trước.',
        exampleHanzi: '翁',
        examplePinyin: 'wēng',
        exampleMeaning: 'Ông lão',
        subGroup: 'back',
      },
      {
        pinyin: 'iong',
        viApprox: 'giống "iung" tròn môi',
        tip: 'Đọc nhanh "i" rồi chụm môi sang "ung".',
        exampleHanzi: '用',
        examplePinyin: 'yòng',
        exampleMeaning: 'Dùng, sử dụng',
        subGroup: 'back',
      },
    ],
  },
  {
    id: 'retroflex-final',
    title: '1 Vận mẫu uốn lưỡi',
    hanziTitle: '卷舌韵母',
    subtitle: 'Đứng độc lập thành âm tiết riêng, không ghép sau thanh mẫu.',
    badge: '1 âm',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    borderClass: 'border-rose-200',
    pillClass: 'bg-rose-50 text-rose-800 border-rose-200',
    finals: [
      {
        pinyin: 'er',
        viApprox: 'giống "ơ" rồi cuộn nhẹ đầu lưỡi lên',
        tip: 'Bắt đầu bằng âm "ơ", đồng thời uốn đầu lưỡi về phía vòm miệng trên.',
        exampleHanzi: '二',
        examplePinyin: 'èr',
        exampleMeaning: 'Số hai',
      },
    ],
  },
];

export const WHOLE_SYLLABLES: WholeSyllableItem[] = [
  { pinyin: 'zhi', exampleHanzi: '知', exampleMeaning: 'Biết', note: 'Không đánh vần tách âm; kéo dài thanh mẫu zh.' },
  { pinyin: 'chi', exampleHanzi: '吃', exampleMeaning: 'Ăn', note: 'Uốn lưỡi bật hơi mạnh, không đọc thành "chi".' },
  { pinyin: 'shi', exampleHanzi: '是', exampleMeaning: 'Là', note: 'Uốn lưỡi êm, ngân thẳng.' },
  { pinyin: 'ri', exampleHanzi: '日', exampleMeaning: 'Ngày, mặt trời', note: 'Đầu lưỡi cong nhẹ, có độ rung giọng.' },
  { pinyin: 'zi', exampleHanzi: '字', exampleMeaning: 'Chữ viết', note: 'Đầu lưỡi thẳng sau răng, không đọc thành "di".' },
  { pinyin: 'ci', exampleHanzi: '词', exampleMeaning: 'Từ ngữ', note: 'Đầu lưỡi thẳng và bật hơi mạnh.' },
  { pinyin: 'si', exampleHanzi: '四', exampleMeaning: 'Số bốn', note: 'Âm xát thẳng kéo đều qua khe răng.' },
  { pinyin: 'yi', exampleHanzi: '一', exampleMeaning: 'Số một', note: 'Đọc thẳng như nguyên âm "i".' },
  { pinyin: 'wu', exampleHanzi: '五', exampleMeaning: 'Số năm', note: 'Đọc thẳng như nguyên âm "u".' },
  { pinyin: 'yu', exampleHanzi: '鱼', exampleMeaning: 'Con cá', note: 'Đọc thẳng như nguyên âm "ü" tròn môi.' },
  { pinyin: 'ye', exampleHanzi: '也', exampleMeaning: 'Cũng', note: 'Đọc thẳng như "ie".' },
  { pinyin: 'yue', exampleHanzi: '月', exampleMeaning: 'Tháng', note: 'Đọc thẳng như "üe" (bỏ hai dấu chấm).' },
  { pinyin: 'yuan', exampleHanzi: '远', exampleMeaning: 'Xa', note: 'Đọc thẳng như "üan" (nghe gần "uyên").' },
  { pinyin: 'yin', exampleHanzi: '音', exampleMeaning: 'Âm thanh', note: 'Đọc thẳng như "in".' },
  { pinyin: 'yun', exampleHanzi: '云', exampleMeaning: 'Mây', note: 'Đọc thẳng như "ün" tròn môi.' },
  { pinyin: 'ying', exampleHanzi: '影', exampleMeaning: 'Bóng, phim', note: 'Đọc thẳng như "ing" mũi sau.' },
];

export const TONE_MARKS_INFO: ToneMarkInfo[] = [
  {
    id: 'tone-1',
    toneNumber: 1,
    mark: 'ā',
    name: 'Thanh 1 (Âm bình)',
    contour: '55',
    pitchLabel: 'Cao và ngang đều',
    viDescription: 'Bắt đầu cao, giữ phẳng đều từ đầu đến cuối như tiếng nốt cao ngân nhẹ.',
    examplePinyin: 'mā',
    exampleHanzi: '妈',
    exampleMeaning: 'Mẹ',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    borderClass: 'border-sky-200',
    strokeColorClass: 'text-sky-600',
    svgPath: 'M 14 12 L 106 12',
  },
  {
    id: 'tone-2',
    toneNumber: 2,
    mark: 'á',
    name: 'Thanh 2 (Dương bình)',
    contour: '35',
    pitchLabel: 'Đi lên dứt khoát',
    viDescription: 'Đi từ tầm trung vút thẳng lên cao, gần giống dấu sắc tiếng Việt nhưng mượt hơn.',
    examplePinyin: 'má',
    exampleHanzi: '麻',
    exampleMeaning: 'Cây gai, tê',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    borderClass: 'border-emerald-200',
    strokeColorClass: 'text-emerald-600',
    svgPath: 'M 14 34 Q 60 24 106 12',
  },
  {
    id: 'tone-3',
    toneNumber: 3,
    mark: 'ǎ',
    name: 'Thanh 3 (Thượng thanh)',
    contour: '214',
    pitchLabel: 'Hạ thấp rồi vòng lên',
    viDescription: 'Đọc xuống sâu gần đáy rồi mới lượn lên, giống dấu hỏi nhưng trầm và tròn hơn.',
    examplePinyin: 'mǎ',
    exampleHanzi: '马',
    exampleMeaning: 'Con ngựa',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-200',
    borderClass: 'border-amber-200',
    strokeColorClass: 'text-amber-600',
    svgPath: 'M 14 42 Q 44 56 60 52 Q 82 46 106 20',
  },
  {
    id: 'tone-4',
    toneNumber: 4,
    mark: 'à',
    name: 'Thanh 4 (Khứ thanh)',
    contour: '51',
    pitchLabel: 'Rơi nhanh từ cao xuống thấp',
    viDescription: 'Hạ giọng nhanh, gọn và dứt khoát từ đỉnh xuống đáy, tránh đọc nặng thành dấu huyền.',
    examplePinyin: 'mà',
    exampleHanzi: '骂',
    exampleMeaning: 'Mắng',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    borderClass: 'border-rose-200',
    strokeColorClass: 'text-rose-600',
    svgPath: 'M 14 12 L 106 54',
  },
  {
    id: 'tone-0',
    toneNumber: 0,
    mark: 'a',
    name: 'Thanh nhẹ (Khinh thanh)',
    contour: 'nhẹ',
    pitchLabel: 'Ngắn, nhẹ, không dấu',
    viDescription: 'Không có dấu thanh phía trên; đọc rất ngắn, nhẹ và phụ thuộc độ cao âm đứng trước.',
    examplePinyin: 'ma',
    exampleHanzi: '吗',
    exampleMeaning: 'Trợ từ hỏi (không?)',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    borderClass: 'border-slate-200',
    strokeColorClass: 'text-slate-500',
    svgPath: 'M 48 34 L 72 34',
  },
];

export const TONE_PLACEMENT_RULES: TonePlacementRule[] = [
  {
    id: 'priority-order',
    priority: 'Bước 1',
    title: 'Thứ tự ưu tiên: a > o > e > i / u > ü',
    description: 'Trong một âm tiết, luôn tìm nguyên âm mở rộng hơn để đặt dấu thanh theo đúng thứ tự ưu tiên từ trái sang phải.',
    examples: [
      { raw: 'h + ao (thanh 3)', correct: 'hǎo', meaning: 'Có "a" nên đặt lên "a"' },
      { raw: 'g + uo (thanh 2)', correct: 'guó', meaning: 'Không có "a", ưu tiên "o"' },
      { raw: 'x + ie (thanh 4)', correct: 'xiè', meaning: 'Ưu tiên "e" hơn "i"' },
    ],
  },
  {
    id: 'iu-ui-exception',
    priority: 'Ngoại lệ',
    title: 'Cặp "iu" và "ui": luôn đặt ở chữ đứng sau',
    description: 'Vì "iu" vốn là viết gọn của "iou" (dấu ở o) và "ui" vốn là "uei" (dấu ở e), nên dấu luôn gắn lên nguyên âm thứ hai.',
    examples: [
      { raw: 'l + iu (thanh 2)', correct: 'liú', meaning: 'Đặt trên "u" (lưu lại)' },
      { raw: 'h + ui (thanh 4)', correct: 'huì', meaning: 'Đặt trên "i" (biết, sẽ)' },
      { raw: 'sh + ui (thanh 3)', correct: 'shuǐ', meaning: 'Đặt trên "i" (nước)' },
    ],
  },
  {
    id: 'dot-i-and-u',
    priority: 'Lưu ý viết',
    title: 'Bỏ chấm trên chữ "i" và quy tắc dấu hai chấm "ü"',
    description: 'Khi chữ "i" mang dấu thanh thì bỏ dấu chấm tròn. Chữ "ü" giữ nguyên hai chấm sau n/l nhưng bỏ hai chấm sau j/q/x/y.',
    examples: [
      { raw: 'm + i (thanh 3)', correct: 'mǐ', meaning: 'Bỏ chấm trên "i"' },
      { raw: 'n + ü (thanh 3)', correct: 'nǚ', meaning: 'Sau "n" giữ hai chấm' },
      { raw: 'q + ü (thanh 4)', correct: 'qù', meaning: 'Sau "q" bỏ hai chấm' },
    ],
  },
];

export const BASIC_STROKES: BasicStrokeItem[] = [
  {
    id: 'heng',
    symbol: '一',
    hanziName: '横',
    pinyin: 'héng',
    viName: 'Nét ngang',
    direction: 'Từ trái sang phải, hơi chếch lên nhẹ',
    tip: 'Giữ tay đều, dừng bút nhẹ ở cuối nét cho chắc dáng chữ.',
    exampleHanzi: '三',
    examplePinyin: 'sān',
    exampleMeaning: 'Số ba',
  },
  {
    id: 'shu',
    symbol: '丨',
    hanziName: '竖',
    pinyin: 'shù',
    viName: 'Nét sổ',
    direction: 'Thẳng đứng từ trên xuống dưới',
    tip: 'Giữ sống lưng nét thẳng, là trục cân bằng của rất nhiều chữ Hán.',
    exampleHanzi: '十',
    examplePinyin: 'shí',
    exampleMeaning: 'Số mười',
  },
  {
    id: 'pie',
    symbol: '丿',
    hanziName: '撇',
    pinyin: 'piě',
    viName: 'Nét phẩy',
    direction: 'Từ trên phải vuốt cong nhẹ xuống trái dưới',
    tip: 'Đầu nét đậm hơn, càng kéo về đuôi càng thanh dần.',
    exampleHanzi: '人',
    examplePinyin: 'rén',
    exampleMeaning: 'Người',
  },
  {
    id: 'na',
    symbol: '㇏',
    hanziName: '捺',
    pinyin: 'nà',
    viName: 'Nét mác',
    direction: 'Từ trên trái kéo xuống phải dưới, nhấn chân nét',
    tip: 'Ngược hướng với nét phẩy; cuối nét hơi bè ra như gót bàn chân.',
    exampleHanzi: '大',
    examplePinyin: 'dà',
    exampleMeaning: 'Lớn, to',
  },
  {
    id: 'dian',
    symbol: '丶',
    hanziName: '点',
    pinyin: 'diǎn',
    viName: 'Nét chấm',
    direction: 'Chấm gọn từ trên xuống hơi nghiêng phải',
    tip: 'Tạo dáng như giọt nước nhỏ, ngắn nhưng chắc.',
    exampleHanzi: '六',
    examplePinyin: 'liù',
    exampleMeaning: 'Số sáu',
  },
  {
    id: 'ti',
    symbol: '㇀',
    hanziName: '提',
    pinyin: 'tí',
    viName: 'Nét hất',
    direction: 'Từ trái dưới hất nhanh lên phải trên',
    tip: 'Thường xuất hiện ở các bộ thủ bên trái như bộ ba chấm thủy (氵).',
    exampleHanzi: '我',
    examplePinyin: 'wǒ',
    exampleMeaning: 'Tôi',
  },
  {
    id: 'zhe',
    symbol: '𠃍',
    hanziName: '折',
    pinyin: 'zhé',
    viName: 'Nét gập',
    direction: 'Kéo một nét rồi đổi hướng góc trong cùng một lần viết',
    tip: 'Không nhấc bút tại chỗ góc gập; dừng nhẹ để bẻ góc sắc nét.',
    exampleHanzi: '口',
    examplePinyin: 'kǒu',
    exampleMeaning: 'Cái miệng',
  },
  {
    id: 'gou',
    symbol: '亅',
    hanziName: '钩',
    pinyin: 'gōu',
    viName: 'Nét móc',
    direction: 'Kết thúc nét sổ hoặc cong rồi móc nhọn lên trên',
    tip: 'Gạt nhẹ cổ tay ở cuối nét để tạo mũi móc thanh thoát.',
    exampleHanzi: '小',
    examplePinyin: 'xiǎo',
    exampleMeaning: 'Nhỏ bé',
  },
];

export const STROKE_ORDER_RULES: StrokeOrderRule[] = [
  {
    id: 'rule-1',
    order: 1,
    title: 'Ngang trước sổ sau',
    hanziTitle: '先横后竖',
    exampleHanzi: '十',
    examplePinyin: 'shí',
    exampleMeaning: 'Số mười',
    steps: ['Viết nét ngang (一) ở giữa trước.', 'Viết nét sổ (丨) thẳng từ trên cắt ngang xuống.'],
    tip: 'Áp dụng tương tự với các chữ có nét giao chữ thập như 千, 干.',
  },
  {
    id: 'rule-2',
    order: 2,
    title: 'Phẩy trước mác sau',
    hanziTitle: '先撇后捺',
    exampleHanzi: '八',
    examplePinyin: 'bā',
    exampleMeaning: 'Số tám',
    steps: ['Viết nét phẩy (丿) bên trái trước.', 'Viết nét mác (㇏) bên phải sau.'],
    tip: 'Nhờ quy tắc này các chữ 人, 大, 入 luôn mở dáng cân đối.',
  },
  {
    id: 'rule-3',
    order: 3,
    title: 'Trên trước dưới sau',
    hanziTitle: '从上到下',
    exampleHanzi: '三',
    examplePinyin: 'sān',
    exampleMeaning: 'Số ba',
    steps: ['Viết nét ngang trên cùng.', 'Viết nét ngang ngắn ở giữa.', 'Viết nét ngang dài dưới cùng.'],
    tip: 'Giúp bố cục các tầng chữ không bị lệch lên xuống.',
  },
  {
    id: 'rule-4',
    order: 4,
    title: 'Trái trước phải sau',
    hanziTitle: '从左到右',
    exampleHanzi: '你',
    examplePinyin: 'nǐ',
    exampleMeaning: 'Bạn',
    steps: ['Viết bộ nhân đứng (亻) ở bên trái trước.', 'Viết phần 尔 ở bên phải sau.'],
    tip: 'Đa số chữ Hán kết cấu trái–phải đều theo nguyên tắc này.',
  },
  {
    id: 'rule-5',
    order: 5,
    title: 'Ngoài trước trong sau',
    hanziTitle: '从外到内',
    exampleHanzi: '问',
    examplePinyin: 'wèn',
    exampleMeaning: 'Hỏi',
    steps: ['Viết khung cửa 门 bao bên ngoài trước.', 'Viết bộ 口 bên trong sau.'],
    tip: 'Gặp chữ có khung mở như 月, 同, 问 đều vẽ khung trước.',
  },
  {
    id: 'rule-6',
    order: 6,
    title: 'Vào trước đóng sau',
    hanziTitle: '先里头后封口',
    exampleHanzi: '国',
    examplePinyin: 'guó',
    exampleMeaning: 'Đất nước',
    steps: ['Viết cạnh trái và khung trên–phải của ô vuông.', 'Viết phần 玉 ở bên trong.', 'Cuối cùng kẻ nét ngang đáy để đóng kín khung.'],
    tip: 'Hãy hình dung như xây phòng: đặt đồ vào trong rồi mới đóng cửa.',
  },
  {
    id: 'rule-7',
    order: 7,
    title: 'Giữa trước hai bên sau',
    hanziTitle: '先中间后两边',
    exampleHanzi: '小',
    examplePinyin: 'xiǎo',
    exampleMeaning: 'Nhỏ bé',
    steps: ['Viết nét sổ móc (亅) làm trục ở chính giữa trước.', 'Viết nét chấm trái.', 'Viết nét chấm phải.'],
    tip: 'Áp dụng rất hiệu quả cho chữ đối xứng như 小, 水, 山.',
  },
];

export const RADICAL_GROUP_META: RadicalGroupMeta[] = [
  { id: 'people', label: 'Con người & Cơ thể', badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  { id: 'nature', label: 'Thiên nhiên & Địa lý', badgeClass: 'bg-sky-100 text-sky-800 border-sky-200' },
  { id: 'action', label: 'Hành động & Giao tiếp', badgeClass: 'bg-amber-100 text-amber-900 border-amber-200' },
  { id: 'life', label: 'Đời sống & Vật dụng', badgeClass: 'bg-violet-100 text-violet-800 border-violet-200' },
  { id: 'plant-animal', label: 'Cây cối & Động vật', badgeClass: 'bg-teal-100 text-teal-800 border-teal-200' },
  { id: 'abstract', label: 'Bao bọc & Trừu tượng', badgeClass: 'bg-rose-100 text-rose-800 border-rose-200' },
];

export const COMMON_RADICALS: CommonRadicalItem[] = [
  {
    id: 'ren',
    symbol: '亻',
    viName: 'Nhân đứng',
    hanziName: '单人旁',
    pinyin: 'rén',
    group: 'people',
    strokes: 2,
    originMeaning: 'Con người, hành động và trạng thái của con người',
    tip: 'Biến thể thu gọn của chữ 人, hầu như luôn đứng ở bên trái.',
    examples: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn' },
      { hanzi: '他', pinyin: 'tā', meaning: 'Anh ấy' },
      { hanzi: '休', pinyin: 'xiū', meaning: 'Nghỉ ngơi (người tựa gốc cây)' },
    ],
  },
  {
    id: 'kou',
    symbol: '口',
    viName: 'Khẩu',
    hanziName: '口字旁',
    pinyin: 'kǒu',
    group: 'people',
    strokes: 3,
    originMeaning: 'Cái miệng, lời nói, ăn uống, tiếng động, cửa ra vào',
    tip: 'Gặp bộ 口 thường liên quan đến ăn uống, phát âm hoặc trợ từ ngữ khí.',
    examples: [
      { hanzi: '吃', pinyin: 'chī', meaning: 'Ăn' },
      { hanzi: '喝', pinyin: 'hē', meaning: 'Uống' },
      { hanzi: '吗', pinyin: 'ma', meaning: 'Không? (từ hỏi)' },
    ],
  },
  {
    id: 'nv',
    symbol: '女',
    viName: 'Nữ',
    hanziName: '女字旁',
    pinyin: 'nǚ',
    group: 'people',
    strokes: 3,
    originMeaning: 'Phụ nữ, quan hệ gia đình phía nữ, hôn nhân',
    tip: 'Chữ có bộ 女 thường chỉ mẹ, chị, em gái, họ hàng hoặc sự tốt đẹp.',
    examples: [
      { hanzi: '妈', pinyin: 'mā', meaning: 'Mẹ' },
      { hanzi: '姐', pinyin: 'jiě', meaning: 'Chị gái' },
      { hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt, đẹp (nữ + tử)' },
    ],
  },
  {
    id: 'xin',
    symbol: '心 / 忄',
    viName: 'Tâm (đứng/nằm)',
    hanziName: '心字底 / 竖心旁',
    pinyin: 'xīn',
    group: 'people',
    strokes: 3,
    originMeaning: 'Trái tim, cảm xúc, suy nghĩ, tâm trạng, tính cách',
    tip: 'Nằm bên trái viết thành 忄 (3 nét), nằm dưới đáy giữ dạng 心 (4 nét).',
    examples: [
      { hanzi: '想', pinyin: 'xiǎng', meaning: 'Muốn, nhớ, nghĩ' },
      { hanzi: '忙', pinyin: 'máng', meaning: 'Bận rộn' },
      { hanzi: '情', pinyin: 'qíng', meaning: 'Tình cảm, sự việc' },
    ],
  },
  {
    id: 'mu-eye',
    symbol: '目',
    viName: 'Mục',
    hanziName: '目字旁',
    pinyin: 'mù',
    group: 'people',
    strokes: 5,
    originMeaning: 'Đôi mắt, nhìn ngắm, ngủ nghỉ, ánh mắt',
    tip: 'Bên trong khung có 2 nét ngang (khác chữ 日 chỉ có 1 nét ngang).',
    examples: [
      { hanzi: '眼', pinyin: 'yǎn', meaning: 'Mắt' },
      { hanzi: '睡', pinyin: 'shuì', meaning: 'Ngủ' },
      { hanzi: '看', pinyin: 'kàn', meaning: 'Nhìn, xem (tay che trên mắt)' },
    ],
  },
  {
    id: 'er',
    symbol: '耳',
    viName: 'Nhĩ',
    hanziName: '耳字旁',
    pinyin: 'ěr',
    group: 'people',
    strokes: 6,
    originMeaning: 'Đôi tai, nghe ngóng, liên kết, thông minh',
    tip: 'Gợi ý chữ liên quan đến thính giác, tiếp nhận âm thanh hoặc gắn kết.',
    examples: [
      { hanzi: '聪', pinyin: 'cōng', meaning: 'Thông minh' },
      { hanzi: '联', pinyin: 'lián', meaning: 'Liên hệ, liên kết' },
      { hanzi: '职', pinyin: 'zhí', meaning: 'Chức vụ, nghề nghiệp' },
    ],
  },
  {
    id: 'zu',
    symbol: '足 / ⻊',
    viName: 'Túc',
    hanziName: '足字旁',
    pinyin: 'zú',
    group: 'people',
    strokes: 7,
    originMeaning: 'Bàn chân, chạy nhảy, bước đi, khoảng cách',
    tip: 'Khi đứng bên trái thu gọn thành ⻊; hầu hết động từ dùng chân đều mang bộ này.',
    examples: [
      { hanzi: '跑', pinyin: 'pǎo', meaning: 'Chạy' },
      { hanzi: '跳', pinyin: 'tiào', meaning: 'Nhảy' },
      { hanzi: '路', pinyin: 'lù', meaning: 'Con đường' },
    ],
  },
  {
    id: 'shen',
    symbol: '身',
    viName: 'Thân',
    hanziName: '身字旁',
    pinyin: 'shēn',
    group: 'people',
    strokes: 7,
    originMeaning: 'Thân thể, vóc dáng, né tránh, nằm nghỉ',
    tip: 'Hình tượng người đứng nghiêng; hay gặp trong chữ chỉ tư thế cơ thể.',
    examples: [
      { hanzi: '体', pinyin: 'tǐ', meaning: 'Cơ thể (thân thể)' },
      { hanzi: '躺', pinyin: 'tǎng', meaning: 'Nằm' },
      { hanzi: '躲', pinyin: 'duǒ', meaning: 'Trốn, né tránh' },
    ],
  },
  {
    id: 'yue',
    symbol: '月',
    viName: 'Nguyệt / Nhục',
    hanziName: '月字旁',
    pinyin: 'yuè',
    group: 'people',
    strokes: 4,
    originMeaning: 'Mặt trăng, tháng; khi đứng bên trái còn mang nghĩa thịt/cơ thể',
    tip: 'Rất nhiều bộ phận cơ thể (mặt, bụng, chân, gan) mang bộ 月 biến thể từ chữ 肉.',
    examples: [
      { hanzi: '脸', pinyin: 'liǎn', meaning: 'Khuôn mặt' },
      { hanzi: '脚', pinyin: 'jiǎo', meaning: 'Bàn chân' },
      { hanzi: '朋', pinyin: 'péng', meaning: 'Bạn bè' },
    ],
  },
  {
    id: 'ye-head',
    symbol: '页',
    viName: 'Hiệt',
    hanziName: '页字旁',
    pinyin: 'yè',
    group: 'people',
    strokes: 6,
    originMeaning: 'Cái đầu, khuôn mặt, thứ tự, trang sách',
    tip: 'Thường nằm ở bên phải chữ Hán, gợi nghĩa liên quan tới đầu, cổ hoặc thứ tự.',
    examples: [
      { hanzi: '题', pinyin: 'tí', meaning: 'Đề bài, chủ đề' },
      { hanzi: '顺', pinyin: 'shùn', meaning: 'Thuận lợi' },
      { hanzi: '领', pinyin: 'lǐng', meaning: 'Cổ áo, dẫn dắt' },
    ],
  },
  {
    id: 'jian',
    symbol: '见',
    viName: 'Kiến',
    hanziName: '见字旁',
    pinyin: 'jiàn',
    group: 'people',
    strokes: 4,
    originMeaning: 'Nhìn thấy, quan sát, nhận thức, gặp gỡ',
    tip: 'Dạng giản thể của 見; chữ có 见 thường chỉ cảm nhận, quan sát hoặc quy tắc.',
    examples: [
      { hanzi: '觉', pinyin: 'jué', meaning: 'Cảm thấy' },
      { hanzi: '观', pinyin: 'guān', meaning: 'Quan sát, cảnh quan' },
      { hanzi: '规', pinyin: 'guī', meaning: 'Quy định, quy tắc' },
    ],
  },
  {
    id: 'zi',
    symbol: '子',
    viName: 'Tử',
    hanziName: '子字旁',
    pinyin: 'zǐ',
    group: 'people',
    strokes: 3,
    originMeaning: 'Trẻ em, con cái, hạt giống, học tập',
    tip: 'Hình em bé quấn tã dang tay; xuất hiện trong chữ liên quan đến con cái và học hành.',
    examples: [
      { hanzi: '孩', pinyin: 'hái', meaning: 'Đứa trẻ' },
      { hanzi: '学', pinyin: 'xué', meaning: 'Học tập' },
      { hanzi: '字', pinyin: 'zì', meaning: 'Chữ viết (con nhỏ dưới mái nhà)' },
    ],
  },
  {
    id: 'shui',
    symbol: '氵',
    viName: 'Ba chấm thủy',
    hanziName: '三点水',
    pinyin: 'shuǐ',
    group: 'nature',
    strokes: 3,
    originMeaning: 'Nước, chất lỏng, sông biển, rửa ráy, chảy trôi',
    tip: 'Gồm 2 nét chấm trên và 1 nét hất từ dưới lên ở bên trái.',
    examples: [
      { hanzi: '洗', pinyin: 'xǐ', meaning: 'Rửa, giặt' },
      { hanzi: '海', pinyin: 'hǎi', meaning: 'Biển' },
      { hanzi: '汉', pinyin: 'hàn', meaning: 'Hán (tiếng Hán)' },
    ],
  },
  {
    id: 'huo',
    symbol: '火 / 灬',
    viName: 'Hỏa',
    hanziName: '火字旁 / 四点底',
    pinyin: 'huǒ',
    group: 'nature',
    strokes: 4,
    originMeaning: 'Lửa, nhiệt độ, nấu nướng, ánh sáng, đốt cháy',
    tip: 'Đứng bên trái viết 火, nằm dưới đáy thường biến thành 4 chấm 灬.',
    examples: [
      { hanzi: '热', pinyin: 'rè', meaning: 'Nóng' },
      { hanzi: '灯', pinyin: 'dēng', meaning: 'Cái đèn' },
      { hanzi: '烧', pinyin: 'shāo', meaning: 'Đốt, đun sôi, sốt' },
    ],
  },
  {
    id: 'ri',
    symbol: '日',
    viName: 'Nhật',
    hanziName: '日字旁',
    pinyin: 'rì',
    group: 'nature',
    strokes: 4,
    originMeaning: 'Mặt trời, ngày tháng, thời gian, ánh sáng, ấm áp',
    tip: 'Dáng chữ hẹp cao, bên trong có 1 nét ngang; rất hay gặp ở từ chỉ thời gian.',
    examples: [
      { hanzi: '明', pinyin: 'míng', meaning: 'Sáng, ngày mai' },
      { hanzi: '时', pinyin: 'shí', meaning: 'Thời gian' },
      { hanzi: '暖', pinyin: 'nuǎn', meaning: 'Ấm áp' },
    ],
  },
  {
    id: 'tu',
    symbol: '土',
    viName: 'Thổ',
    hanziName: '提土旁',
    pinyin: 'tǔ',
    group: 'nature',
    strokes: 3,
    originMeaning: 'Đất đai, địa điểm, tường thành, xây dựng',
    tip: 'Khi nằm bên trái nét ngang dưới hất nhẹ lên; gợi ý nơi chốn, kiến trúc, đất đá.',
    examples: [
      { hanzi: '地', pinyin: 'dì', meaning: 'Đất, địa điểm' },
      { hanzi: '城', pinyin: 'chéng', meaning: 'Thành phố, thành lũy' },
      { hanzi: '坏', pinyin: 'huài', meaning: 'Hỏng, xấu' },
    ],
  },
  {
    id: 'shan',
    symbol: '山',
    viName: 'Sơn',
    hanziName: '山字旁',
    pinyin: 'shān',
    group: 'nature',
    strokes: 3,
    originMeaning: 'Núi non, đồi dốc, hòn đảo, địa hình cao',
    tip: 'Mô phỏng ba đỉnh núi nhấp nhô; đứng bên trái hoặc phía trên đầu chữ.',
    examples: [
      { hanzi: '岁', pinyin: 'suì', meaning: 'Tuổi' },
      { hanzi: '岛', pinyin: 'dǎo', meaning: 'Hòn đảo' },
      { hanzi: '峰', pinyin: 'fēng', meaning: 'Đỉnh núi' },
    ],
  },
  {
    id: 'yu-rain',
    symbol: '雨',
    viName: 'Vũ',
    hanziName: '雨字头',
    pinyin: 'yǔ',
    group: 'nature',
    strokes: 8,
    originMeaning: 'Mưa gió, tuyết, mây sấm, hiện tượng thời tiết',
    tip: 'Đội trên đầu chữ như bầu trời có bốn giọt mưa rơi xuống.',
    examples: [
      { hanzi: '雪', pinyin: 'xuě', meaning: 'Tuyết' },
      { hanzi: '零', pinyin: 'líng', meaning: 'Số không, lẻ' },
      { hanzi: '需', pinyin: 'xū', meaning: 'Cần thiết' },
    ],
  },
  {
    id: 'feng',
    symbol: '风',
    viName: 'Phong',
    hanziName: '风字旁',
    pinyin: 'fēng',
    group: 'nature',
    strokes: 4,
    originMeaning: 'Gió, không khí chuyển động, phong cảnh, bay lượn',
    tip: 'Thường xuất hiện trong các chữ chỉ gió bão, thổi bay hoặc phong cách.',
    examples: [
      { hanzi: '刮', pinyin: 'guā', meaning: 'Thổi (gió), cạo' },
      { hanzi: '飘', pinyin: 'piāo', meaning: 'Bay phấp phới' },
      { hanzi: '风', pinyin: 'fēng', meaning: 'Gió, phong tục' },
    ],
  },
  {
    id: 'shi-stone',
    symbol: '石',
    viName: 'Thạch',
    hanziName: '石字旁',
    pinyin: 'shí',
    group: 'nature',
    strokes: 5,
    originMeaning: 'Đá, vật cứng chắc, vỡ nứt, nghiên cứu',
    tip: 'Hình tảng đá dưới vách núi; hay gặp ở chữ chỉ độ cứng, vỡ hoặc khoa học.',
    examples: [
      { hanzi: '破', pinyin: 'pò', meaning: 'Vỡ, rách' },
      { hanzi: '碗', pinyin: 'wǎn', meaning: 'Cái bát' },
      { hanzi: '研', pinyin: 'yán', meaning: 'Nghiên cứu, mài' },
    ],
  },
  {
    id: 'bing',
    symbol: '冫',
    viName: 'Hai chấm băng',
    hanziName: '两点水',
    pinyin: 'bīng',
    group: 'nature',
    strokes: 2,
    originMeaning: 'Băng tuyết, giá lạnh, đông cứng, thanh sạch',
    tip: 'Chỉ có 2 nét (khác 氵 có 3 nét); phần lớn chữ có 冫 đều liên quan đến lạnh.',
    examples: [
      { hanzi: '冷', pinyin: 'lěng', meaning: 'Lạnh' },
      { hanzi: '冰', pinyin: 'bīng', meaning: 'Nước đá, băng' },
      { hanzi: '凉', pinyin: 'liáng', meaning: 'Mát mẻ, nguội' },
    ],
  },
  {
    id: 'tian',
    symbol: '田',
    viName: 'Điền',
    hanziName: '田字旁',
    pinyin: 'tián',
    group: 'nature',
    strokes: 5,
    originMeaning: 'Ruộng đồng, ranh giới, lao động nông nghiệp',
    tip: 'Mô phỏng thửa ruộng chia bốn ô; gợi nghĩa đất canh tác, ranh giới hoặc sức lực.',
    examples: [
      { hanzi: '男', pinyin: 'nán', meaning: 'Nam giới (lực trên đồng ruộng)' },
      { hanzi: '界', pinyin: 'jiè', meaning: 'Thế giới, ranh giới' },
      { hanzi: '留', pinyin: 'liú', meaning: 'Ở lại, lưu giữ' },
    ],
  },
  {
    id: 'yan',
    symbol: '讠',
    viName: 'Ngôn',
    hanziName: '言字旁',
    pinyin: 'yán',
    group: 'action',
    strokes: 2,
    originMeaning: 'Lời nói, ngôn ngữ, giao tiếp, đọc hiểu, thảo luận',
    tip: 'Dạng giản thể cực gọn ở bên trái (chấm + ngang gập hất).',
    examples: [
      { hanzi: '说', pinyin: 'shuō', meaning: 'Nói' },
      { hanzi: '请', pinyin: 'qǐng', meaning: 'Mời, xin vui lòng' },
      { hanzi: '谢', pinyin: 'xiè', meaning: 'Cảm ơn' },
    ],
  },
  {
    id: 'shou',
    symbol: '扌',
    viName: 'Tài gẩy (Thủ)',
    hanziName: '提手旁',
    pinyin: 'shǒu',
    group: 'action',
    strokes: 3,
    originMeaning: 'Bàn tay, động tác cầm, nắm, đánh, đẩy, kéo, tìm',
    tip: 'Gặp bộ 扌 gần như chắc chắn là động từ thực hiện bằng tay.',
    examples: [
      { hanzi: '打', pinyin: 'dǎ', meaning: 'Đánh, gọi điện' },
      { hanzi: '找', pinyin: 'zhǎo', meaning: 'Tìm kiếm' },
      { hanzi: '把', pinyin: 'bǎ', meaning: 'Cầm; giới từ 把' },
    ],
  },
  {
    id: 'chuo',
    symbol: '辶',
    viName: 'Quai xước',
    hanziName: '走之旁',
    pinyin: 'chuò',
    group: 'action',
    strokes: 3,
    originMeaning: 'Bước đi, di chuyển, xa gần, đuổi theo, gửi đi',
    tip: 'Luôn ôm phía trái và đáy chữ; viết phần bên trong trước rồi mới viết 辶 sau cùng.',
    examples: [
      { hanzi: '进', pinyin: 'jìn', meaning: 'Đi vào, tiến lên' },
      { hanzi: '远', pinyin: 'yuǎn', meaning: 'Xa' },
      { hanzi: '送', pinyin: 'sòng', meaning: 'Tặng, tiễn, giao hàng' },
    ],
  },
  {
    id: 'chi',
    symbol: '彳',
    viName: 'Nhân kép (Xích)',
    hanziName: '双人旁',
    pinyin: 'chì',
    group: 'action',
    strokes: 3,
    originMeaning: 'Bước chân nhỏ, đường phố, đi lại, hành vi',
    tip: 'Có 2 nét phẩy song song ở bên trái (khác 亻 chỉ có 1 nét phẩy).',
    examples: [
      { hanzi: '很', pinyin: 'hěn', meaning: 'Rất' },
      { hanzi: '行', pinyin: 'xíng', meaning: 'Đi, được, ngành nghề' },
      { hanzi: '街', pinyin: 'jiē', meaning: 'Đường phố' },
    ],
  },
  {
    id: 'zou',
    symbol: '走',
    viName: 'Tẩu',
    hanziName: '走字底',
    pinyin: 'zǒu',
    group: 'action',
    strokes: 7,
    originMeaning: 'Đi nhanh, chạy, vượt qua, đứng dậy',
    tip: 'Nét mác cuối vươn dài đỡ phần chữ bên phải.',
    examples: [
      { hanzi: '起', pinyin: 'qǐ', meaning: 'Đứng dậy, bắt đầu' },
      { hanzi: '超', pinyin: 'chāo', meaning: 'Vượt qua, siêu' },
      { hanzi: '越', pinyin: 'yuè', meaning: 'Càng, vượt qua' },
    ],
  },
  {
    id: 'pu',
    symbol: '攵',
    viName: 'Phộc',
    hanziName: '反文旁',
    pinyin: 'pū',
    group: 'action',
    strokes: 4,
    originMeaning: 'Tay cầm gậy gõ nhẹ, sửa đổi, dạy dỗ, thả ra',
    tip: 'Luôn đứng ở bên phải chữ Hán; thường mang nghĩa tác động, chỉnh sửa hoặc giáo dục.',
    examples: [
      { hanzi: '教', pinyin: 'jiāo', meaning: 'Dạy học' },
      { hanzi: '改', pinyin: 'gǎi', meaning: 'Sửa đổi' },
      { hanzi: '放', pinyin: 'fàng', meaning: 'Đặt, thả, nghỉ' },
    ],
  },
  {
    id: 'dao',
    symbol: '刂',
    viName: 'Đao đứng',
    hanziName: '立刀旁',
    pinyin: 'dāo',
    group: 'action',
    strokes: 2,
    originMeaning: 'Con dao, cắt gọt, phân chia, đến nơi, chế tạo',
    tip: 'Gồm 1 nét sổ ngắn và 1 nét sổ móc dài ở bên phải chữ.',
    examples: [
      { hanzi: '到', pinyin: 'dào', meaning: 'Đến nơi' },
      { hanzi: '别', pinyin: 'bié', meaning: 'Đừng, khác biệt' },
      { hanzi: '刻', pinyin: 'kè', meaning: 'Khắc, 15 phút' },
    ],
  },
  {
    id: 'li',
    symbol: '力',
    viName: 'Lực',
    hanziName: '力字旁',
    pinyin: 'lì',
    group: 'action',
    strokes: 2,
    originMeaning: 'Sức lực, cố gắng, chuyển động, hỗ trợ',
    tip: 'Hình chiếc cày cổ đại; chữ có bộ 力 thường chỉ hành động cần sức hoặc sự nỗ lực.',
    examples: [
      { hanzi: '动', pinyin: 'dòng', meaning: 'Chuyển động, hoạt động' },
      { hanzi: '助', pinyin: 'zhù', meaning: 'Giúp đỡ' },
      { hanzi: '办', pinyin: 'bàn', meaning: 'Làm, xử lý' },
    ],
  },
  {
    id: 'you',
    symbol: '又',
    viName: 'Hựu',
    hanziName: '又字旁',
    pinyin: 'yòu',
    group: 'action',
    strokes: 2,
    originMeaning: 'Bàn tay phải, cầm lấy, lặp lại, đối xử',
    tip: 'Chỉ 2 nét gọn gàng; gốc là hình bàn tay nên nhiều chữ liên quan đến cầm nắm, đón nhận.',
    examples: [
      { hanzi: '对', pinyin: 'duì', meaning: 'Đúng, đối với' },
      { hanzi: '欢', pinyin: 'huān', meaning: 'Vui vẻ, hoan nghênh' },
      { hanzi: '取', pinyin: 'qǔ', meaning: 'Lấy, rút' },
    ],
  },
  {
    id: 'qian',
    symbol: '欠',
    viName: 'Khiếm',
    hanziName: '欠字旁',
    pinyin: 'qiàn',
    group: 'action',
    strokes: 4,
    originMeaning: 'Mở miệng thở ra, hát ca, thổi, thiếu hụt',
    tip: 'Thường đứng bên phải, liên quan đến hơi thở, cảm xúc vui buồn hoặc ca hát.',
    examples: [
      { hanzi: '歌', pinyin: 'gē', meaning: 'Bài hát' },
      { hanzi: '次', pinyin: 'cì', meaning: 'Lần, thứ tự' },
      { hanzi: '欲', pinyin: 'yù', meaning: 'Mong muốn' },
    ],
  },
  {
    id: 'mian',
    symbol: '宀',
    viName: 'Miên (Mái nhà)',
    hanziName: '宝盖头',
    pinyin: 'mián',
    group: 'life',
    strokes: 3,
    originMeaning: 'Mái nhà, gia đình, sự che chở, bình an',
    tip: 'Đội phía trên chữ giống mái nhà; nhớ ngay nhà cửa, khách khứa, an toàn.',
    examples: [
      { hanzi: '家', pinyin: 'jiā', meaning: 'Nhà, gia đình' },
      { hanzi: '安', pinyin: 'ān', meaning: 'Bình an' },
      { hanzi: '客', pinyin: 'kè', meaning: 'Khách' },
    ],
  },
  {
    id: 'guang',
    symbol: '广',
    viName: 'Nghiễm',
    hanziName: '广字旁',
    pinyin: 'guǎng',
    group: 'life',
    strokes: 3,
    originMeaning: 'Mái hiên rộng, cửa hàng, phòng ốc, không gian lớn',
    tip: 'Có nét chấm trên đỉnh (khác bộ 厂 không có chấm); gợi ý tòa nhà, tiệm, phòng.',
    examples: [
      { hanzi: '店', pinyin: 'diàn', meaning: 'Cửa hàng, khách sạn' },
      { hanzi: '床', pinyin: 'chuáng', meaning: 'Cái giường' },
      { hanzi: '座', pinyin: 'zuò', meaning: 'Chỗ ngồi, tòa' },
    ],
  },
  {
    id: 'men',
    symbol: '门',
    viName: 'Môn',
    hanziName: '门字框',
    pinyin: 'mén',
    group: 'life',
    strokes: 3,
    originMeaning: 'Cánh cửa, cổng vào, không gian bên trong, đóng mở',
    tip: 'Viết khung 门 trước rồi mới viết phần bên trong; gặp 门 liên tưởng ngay tới cửa.',
    examples: [
      { hanzi: '问', pinyin: 'wèn', meaning: 'Hỏi (miệng đặt ở cửa)' },
      { hanzi: '间', pinyin: 'jiān', meaning: 'Gian phòng, khoảng thời gian' },
      { hanzi: '闭', pinyin: 'bì', meaning: 'Đóng, khép lại' },
    ],
  },
  {
    id: 'shi-food',
    symbol: '饣',
    viName: 'Thực',
    hanziName: '食字旁',
    pinyin: 'shí',
    group: 'life',
    strokes: 3,
    originMeaning: 'Thức ăn, bữa cơm, đói no, đồ uống',
    tip: 'Biến thể giản thể của 食; nhìn thấy 饣 ở bên trái là nhớ ngay đến ẩm thực.',
    examples: [
      { hanzi: '饭', pinyin: 'fàn', meaning: 'Cơm, bữa ăn' },
      { hanzi: '饿', pinyin: 'è', meaning: 'Đói bụng' },
      { hanzi: '饮', pinyin: 'yǐn', meaning: 'Uống, đồ uống' },
    ],
  },
  {
    id: 'yi-cloth',
    symbol: '衤',
    viName: 'Y (Quần áo)',
    hanziName: '衣字旁',
    pinyin: 'yī',
    group: 'life',
    strokes: 5,
    originMeaning: 'Quần áo, trang phục, chăn màn, che phủ',
    tip: 'Có 2 nét nhỏ bên phải (khác bộ 礻 chỉ có 1 nét chấm); chỉ đồ mặc và vải vóc.',
    examples: [
      { hanzi: '裤', pinyin: 'kù', meaning: 'Cái quần' },
      { hanzi: '衬', pinyin: 'chèn', meaning: 'Áo sơ mi (lót)' },
      { hanzi: '被', pinyin: 'bèi', meaning: 'Cái chăn; bị/được' },
    ],
  },
  {
    id: 'jin',
    symbol: '钅',
    viName: 'Kim',
    hanziName: '金字旁',
    pinyin: 'jīn',
    group: 'life',
    strokes: 5,
    originMeaning: 'Kim loại, tiền bạc, đồng hồ, công cụ bằng sắt thép',
    tip: 'Biến thể giản thể của 金; gặp 钅 thường là kim loại, tiền tệ hoặc vật dụng kim khí.',
    examples: [
      { hanzi: '钱', pinyin: 'qián', meaning: 'Tiền' },
      { hanzi: '钟', pinyin: 'zhōng', meaning: 'Đồng hồ, chuông' },
      { hanzi: '铁', pinyin: 'tiě', meaning: 'Sắt, tàu điện (地铁)' },
    ],
  },
  {
    id: 'che',
    symbol: '车',
    viName: 'Xa',
    hanziName: '车字旁',
    pinyin: 'chē',
    group: 'life',
    strokes: 4,
    originMeaning: 'Xe cộ, bánh xe, vận chuyển, xoay chuyển',
    tip: 'Khi đứng bên trái nét ngang dưới chuyển thành nét hất; chỉ phương tiện và sự quay vòng.',
    examples: [
      { hanzi: '辆', pinyin: 'liàng', meaning: 'Chiếc (lượng từ xe)' },
      { hanzi: '轻', pinyin: 'qīng', meaning: 'Nhẹ nhàng' },
      { hanzi: '转', pinyin: 'zhuǎn', meaning: 'Chuyển, rẽ, quay' },
    ],
  },
  {
    id: 'zhou',
    symbol: '舟',
    viName: 'Chu',
    hanziName: '舟字旁',
    pinyin: 'zhōu',
    group: 'life',
    strokes: 6,
    originMeaning: 'Thuyền bè, tàu thủy, hàng hải, hành trình',
    tip: 'Hình chiếc thuyền nhỏ; chữ mang bộ 舟 đều liên quan đến thuyền và đường hàng không/biển.',
    examples: [
      { hanzi: '船', pinyin: 'chuán', meaning: 'Con thuyền, tàu' },
      { hanzi: '航', pinyin: 'háng', meaning: 'Hàng không, đi biển' },
      { hanzi: '般', pinyin: 'bān', meaning: 'Thông thường (一般)' },
    ],
  },
  {
    id: 'min',
    symbol: '皿',
    viName: 'Mãnh',
    hanziName: '皿字底',
    pinyin: 'mǐn',
    group: 'life',
    strokes: 5,
    originMeaning: 'Chén đĩa, đồ đựng, vật chứa, lợi ích đầy đủ',
    tip: 'Luôn nằm ở đáy chữ như chiếc đĩa đặt bàn.',
    examples: [
      { hanzi: '盘', pinyin: 'pán', meaning: 'Cái đĩa, mâm' },
      { hanzi: '盒', pinyin: 'hé', meaning: 'Cái hộp' },
      { hanzi: '益', pinyin: 'yì', meaning: 'Lợi ích, có ích' },
    ],
  },
  {
    id: 'jin-cloth',
    symbol: '巾',
    viName: 'Cân',
    hanziName: '巾字旁',
    pinyin: 'jīn',
    group: 'life',
    strokes: 3,
    originMeaning: 'Khăn vải, mũ nón, rèm cửa, đồ dệt may',
    tip: 'Hình mảnh khăn rủ xuống; xuất hiện trong chữ chỉ vải, mũ, rèm và chợ búa.',
    examples: [
      { hanzi: '帽', pinyin: 'mào', meaning: 'Cái mũ' },
      { hanzi: '帮', pinyin: 'bāng', meaning: 'Giúp đỡ' },
      { hanzi: '常', pinyin: 'cháng', meaning: 'Thường xuyên' },
    ],
  },
  {
    id: 'si-silk',
    symbol: '纟',
    viName: 'Mịch (Sợi tơ)',
    hanziName: '绞丝旁',
    pinyin: 'sī',
    group: 'life',
    strokes: 3,
    originMeaning: 'Tơ lụa, sợi chỉ, kết nối, màu sắc nhuộm vải',
    tip: 'Dạng giản thể 3 nét ở bên trái; rất nhiều từ chỉ màu sắc và liên kết dùng bộ này.',
    examples: [
      { hanzi: '红', pinyin: 'hóng', meaning: 'Màu đỏ' },
      { hanzi: '绿', pinyin: 'lǜ', meaning: 'Màu xanh lá' },
      { hanzi: '给', pinyin: 'gěi', meaning: 'Cho, đưa' },
    ],
  },
  {
    id: 'bei',
    symbol: '贝',
    viName: 'Bối (Vỏ sò / Tiền)',
    hanziName: '贝字旁',
    pinyin: 'bèi',
    group: 'life',
    strokes: 4,
    originMeaning: 'Vỏ sò (tiền tệ cổ), tài sản, mua bán, giá trị',
    tip: 'Xưa dùng vỏ sò làm tiền nên chữ có 贝 rất hay nói về đắt rẻ, chi phí, quà tặng.',
    examples: [
      { hanzi: '贵', pinyin: 'guì', meaning: 'Đắt, quý giá' },
      { hanzi: '费', pinyin: 'fèi', meaning: 'Chi phí, tốn kém' },
      { hanzi: '货', pinyin: 'huò', meaning: 'Hàng hóa' },
    ],
  },
  {
    id: 'mu',
    symbol: '木',
    viName: 'Mộc',
    hanziName: '木字旁',
    pinyin: 'mù',
    group: 'plant-animal',
    strokes: 4,
    originMeaning: 'Cây cối, gỗ, hoa quả, đồ đạc làm bằng gỗ',
    tip: 'Chữ có bộ 木 thường chỉ tên cây, trái cây hoặc bàn ghế, cốc chén xưa làm từ gỗ.',
    examples: [
      { hanzi: '杯', pinyin: 'bēi', meaning: 'Cái cốc' },
      { hanzi: '桌', pinyin: 'zhuō', meaning: 'Cái bàn' },
      { hanzi: '树', pinyin: 'shù', meaning: 'Cái cây' },
    ],
  },
  {
    id: 'cao',
    symbol: '艹',
    viName: 'Thảo đầu',
    hanziName: '草字头',
    pinyin: 'cǎo',
    group: 'plant-animal',
    strokes: 3,
    originMeaning: 'Cỏ cây, hoa lá, rau củ, trà, thảo dược',
    tip: 'Luôn đội phía trên đầu chữ như hai chồi non mọc lên từ mặt đất.',
    examples: [
      { hanzi: '茶', pinyin: 'chá', meaning: 'Trà' },
      { hanzi: '菜', pinyin: 'cài', meaning: 'Rau, món ăn' },
      { hanzi: '药', pinyin: 'yào', meaning: 'Thuốc' },
    ],
  },
  {
    id: 'zhu',
    symbol: '竹 / ⺮',
    viName: 'Trúc đầu',
    hanziName: '竹字头',
    pinyin: 'zhú',
    group: 'plant-animal',
    strokes: 6,
    originMeaning: 'Tre trúc, sách vở, bút viết, đồ đan bằng tre',
    tip: 'Xưa viết chữ trên thẻ tre nên nhiều từ học tập và đồ dùng (bút, hộp, sáo) mang bộ ⺮.',
    examples: [
      { hanzi: '笔', pinyin: 'bǐ', meaning: 'Cái bút' },
      { hanzi: '笑', pinyin: 'xiào', meaning: 'Cười' },
      { hanzi: '第', pinyin: 'dì', meaning: 'Thứ (số thứ tự)' },
    ],
  },
  {
    id: 'he',
    symbol: '禾',
    viName: 'Hòa (Cây lúa)',
    hanziName: '禾木旁',
    pinyin: 'hé',
    group: 'plant-animal',
    strokes: 5,
    originMeaning: 'Cây lúa, ngũ cốc, mùa màng, lợi nhuận, khoa mục',
    tip: 'Giống bộ 木 nhưng thêm một nét phẩy ngắn trên đỉnh như bông lúa trĩu hạt.',
    examples: [
      { hanzi: '秋', pinyin: 'qiū', meaning: 'Mùa thu' },
      { hanzi: '种', pinyin: 'zhǒng', meaning: 'Loại, trồng trọt' },
      { hanzi: '科', pinyin: 'kē', meaning: 'Khoa học, môn học' },
    ],
  },
  {
    id: 'mi',
    symbol: '米',
    viName: 'Mễ (Hạt gạo)',
    hanziName: '米字旁',
    pinyin: 'mǐ',
    group: 'plant-animal',
    strokes: 6,
    originMeaning: 'Gạo, lương thực, tinh bột, nguyên liệu, tinh tế',
    tip: 'Hình bông lúa và các hạt gạo rơi xung quanh; liên quan đến đồ ăn từ ngũ cốc và độ tinh khiết.',
    examples: [
      { hanzi: '糖', pinyin: 'táng', meaning: 'Đường, kẹo' },
      { hanzi: '料', pinyin: 'liào', meaning: 'Nguyên liệu, tài liệu' },
      { hanzi: '精', pinyin: 'jīng', meaning: 'Tinh hoa, tinh thần' },
    ],
  },
  {
    id: 'quan',
    symbol: '犭',
    viName: 'Khuyển (Thú)',
    hanziName: '反犬旁',
    pinyin: 'quǎn',
    group: 'plant-animal',
    strokes: 3,
    originMeaning: 'Chó và các loài động vật bốn chân, sự hoang dã',
    tip: 'Luôn đứng bên trái chữ; nhận diện ngay nhóm từ vựng về thú cưng và động vật.',
    examples: [
      { hanzi: '猫', pinyin: 'māo', meaning: 'Con mèo' },
      { hanzi: '狗', pinyin: 'gǒu', meaning: 'Con chó' },
      { hanzi: '猴', pinyin: 'hóu', meaning: 'Con khỉ' },
    ],
  },
  {
    id: 'chong',
    symbol: '虫',
    viName: 'Trùng',
    hanziName: '虫字旁',
    pinyin: 'chóng',
    group: 'plant-animal',
    strokes: 6,
    originMeaning: 'Côn trùng, sâu bọ, bò sát, sinh vật nhỏ',
    tip: 'Gặp bộ 虫 là nghĩ ngay tới ong, bướm, kiến, rắn, ếch và các loài sâu bọ.',
    examples: [
      { hanzi: '蛋', pinyin: 'dàn', meaning: 'Quả trứng' },
      { hanzi: '蝴', pinyin: 'hú', meaning: 'Con bướm (蝴蝶)' },
      { hanzi: '蚂', pinyin: 'mǎ', meaning: 'Con kiến (蚂蚁)' },
    ],
  },
  {
    id: 'niao',
    symbol: '鸟',
    viName: 'Điểu',
    hanziName: '鸟字旁',
    pinyin: 'niǎo',
    group: 'plant-animal',
    strokes: 5,
    originMeaning: 'Chim chóc, gia cầm có cánh, tiếng hót',
    tip: 'Hình chú chim có mỏ và mắt (chấm bên trong); hay đứng bên phải chữ.',
    examples: [
      { hanzi: '鸡', pinyin: 'jī', meaning: 'Con gà' },
      { hanzi: '鸭', pinyin: 'yā', meaning: 'Con vịt' },
      { hanzi: '鹅', pinyin: 'é', meaning: 'Con ngỗng' },
    ],
  },
  {
    id: 'ma',
    symbol: '马',
    viName: 'Mã',
    hanziName: '马字旁',
    pinyin: 'mǎ',
    group: 'plant-animal',
    strokes: 3,
    originMeaning: 'Con ngựa, cưỡi ngựa, chạy nhanh, kiểm nghiệm',
    tip: 'Chữ có bộ 马 thường chỉ hành động cưỡi, lái hoặc tốc độ và trải nghiệm.',
    examples: [
      { hanzi: '骑', pinyin: 'qí', meaning: 'Cưỡi, đạp (xe)' },
      { hanzi: '验', pinyin: 'yàn', meaning: 'Kiểm nghiệm, kinh nghiệm' },
      { hanzi: '骗', pinyin: 'piàn', meaning: 'Lừa dối' },
    ],
  },
  {
    id: 'yu-fish',
    symbol: '鱼',
    viName: 'Ngư',
    hanziName: '鱼字旁',
    pinyin: 'yú',
    group: 'plant-animal',
    strokes: 8,
    originMeaning: 'Các loài cá, hải sản, vị tươi ngon',
    tip: 'Chữ 鲜 (tươi ngon) ghép từ 鱼 (cá) và 羊 (cừu) — mẹo chiết tự cực dễ nhớ.',
    examples: [
      { hanzi: '鲜', pinyin: 'xiān', meaning: 'Tươi ngon' },
      { hanzi: '鲤', pinyin: 'lǐ', meaning: 'Cá chép' },
      { hanzi: '鲸', pinyin: 'jīng', meaning: 'Cá voi' },
    ],
  },
  {
    id: 'wei',
    symbol: '囗',
    viName: 'Vi (Khung bao)',
    hanziName: '国字框',
    pinyin: 'wéi',
    group: 'abstract',
    strokes: 3,
    originMeaning: 'Bao bọc, phạm vi, ranh giới, quốc gia, khu vườn',
    tip: 'Khung lớn bao trọn chữ (to hơn bộ 口); nhớ quy tắc "vào trước đóng sau".',
    examples: [
      { hanzi: '国', pinyin: 'guó', meaning: 'Đất nước' },
      { hanzi: '园', pinyin: 'yuán', meaning: 'Công viên, khu vườn' },
      { hanzi: '因', pinyin: 'yīn', meaning: 'Nguyên nhân, bởi vì' },
    ],
  },
  {
    id: 'fu-yi',
    symbol: '阝',
    viName: 'Phụ (trái) / Ấp (phải)',
    hanziName: '左耳旁 / 右耳旁',
    pinyin: 'fù / yì',
    group: 'abstract',
    strokes: 2,
    originMeaning: 'Bên trái chỉ gò đất, bậc thang; bên phải chỉ thành ấp, địa danh',
    tip: 'Cùng dáng chữ 阝 nhưng đứng trái là địa hình (院, 阳), đứng phải là vùng đất (都, 邮).',
    examples: [
      { hanzi: '院', pinyin: 'yuàn', meaning: 'Bệnh viện, học viện, sân' },
      { hanzi: '阳', pinyin: 'yáng', meaning: 'Mặt trời, ánh nắng' },
      { hanzi: '都', pinyin: 'dōu', meaning: 'Đều; thủ đô (dū)' },
    ],
  },
  {
    id: 'ne',
    symbol: '疒',
    viName: 'Nạch (Bệnh)',
    hanziName: '病字旁',
    pinyin: 'nè',
    group: 'abstract',
    strokes: 5,
    originMeaning: 'Bệnh tật, đau nhức, mệt mỏi, chữa trị',
    tip: 'Hình người nằm tựa giường bệnh; gần như mọi từ về triệu chứng y tế đều mang bộ 疒.',
    examples: [
      { hanzi: '病', pinyin: 'bìng', meaning: 'Bệnh, ốm' },
      { hanzi: '疼', pinyin: 'téng', meaning: 'Đau nhức' },
      { hanzi: '瘦', pinyin: 'shòu', meaning: 'Gầy' },
    ],
  },
  {
    id: 'shi-altar',
    symbol: '礻',
    viName: 'Thị (Lễ nghi)',
    hanziName: '示字旁',
    pinyin: 'shì',
    group: 'abstract',
    strokes: 4,
    originMeaning: 'Cầu chúc, lễ nghĩa, phúc lộc, thần linh, tổ tiên',
    tip: 'Chỉ có 1 chấm bên phải (khác 衤 có 2 nét); gợi ý chúc tụng, lễ tết, hạnh phúc.',
    examples: [
      { hanzi: '祝', pinyin: 'zhù', meaning: 'Chúc mừng' },
      { hanzi: '礼', pinyin: 'lǐ', meaning: 'Lễ phép, quà tặng' },
      { hanzi: '福', pinyin: 'fú', meaning: 'Phúc đức, hạnh phúc' },
    ],
  },
  {
    id: 'cun',
    symbol: '寸',
    viName: 'Thốn (Đo lường)',
    hanziName: '寸字旁',
    pinyin: 'cùn',
    group: 'abstract',
    strokes: 3,
    originMeaning: 'Tấc, phép tắc, bàn tay đo đạc, tôn kính, dẫn dắt',
    tip: 'Hình bàn tay chỉ vị trí bắt mạch cổ tay; xuất hiện ở nhiều chữ chỉ quy chuẩn và hướng dẫn.',
    examples: [
      { hanzi: '导', pinyin: 'dǎo', meaning: 'Hướng dẫn, lãnh đạo' },
      { hanzi: '封', pinyin: 'fēng', meaning: 'Phong bì, niêm phong' },
      { hanzi: '耐', pinyin: 'nài', meaning: 'Kiên nhẫn, chịu đựng' },
    ],
  },
  {
    id: 'yu-jade',
    symbol: '王 / 玉',
    viName: 'Ngọc (Vương)',
    hanziName: '王字旁',
    pinyin: 'yù',
    group: 'abstract',
    strokes: 4,
    originMeaning: 'Ngọc quý, châu báu, đồ đẹp tinh xảo, quả cầu',
    tip: 'Đứng bên trái viết bỏ dấu chấm thành 王 (nét đáy hất nhẹ), nghĩa gốc là ngọc 玉.',
    examples: [
      { hanzi: '玩', pinyin: 'wán', meaning: 'Chơi đùa' },
      { hanzi: '现', pinyin: 'xiàn', meaning: 'Hiện tại, xuất hiện' },
      { hanzi: '球', pinyin: 'qiú', meaning: 'Quả bóng, địa cầu' },
    ],
  },
];

export const BASIC_NUMBERS: BasicNumberItem[] = [
  {
    value: 0,
    hanzi: '零',
    pinyin: 'líng',
    viName: 'Số 0',
    handGestureId: 'num-0',
    handGestureDesc: 'Chụm các đầu ngón tay thành hình tròn (chữ O) hoặc nắm gọn bàn tay.',
    tip: 'Trong năm sinh hoặc số điện thoại hay viết gọn là 〇 hoặc 零, đều đọc líng.',
  },
  {
    value: 1,
    hanzi: '一',
    pinyin: 'yī',
    viName: 'Số 1',
    handGestureId: 'num-1',
    handGestureDesc: 'Giơ thẳng 1 ngón trỏ lên trên, các ngón còn lại nắm gọn.',
    tip: 'Đọc số điện thoại/số phòng thường đọc là yāo (幺) để tránh nhầm với số 7 (qī).',
  },
  {
    value: 2,
    hanzi: '二',
    pinyin: 'èr',
    viName: 'Số 2',
    handGestureId: 'num-2',
    handGestureDesc: 'Giơ 2 ngón trỏ và ngón giữa hình chữ V.',
    tip: 'Đếm số, số thứ tự dùng 二 (èr); đứng trước lượng từ ("hai cái") dùng 两 (liǎng).',
  },
  {
    value: 3,
    hanzi: '三',
    pinyin: 'sān',
    viName: 'Số 3',
    handGestureId: 'num-3',
    handGestureDesc: 'Giơ 3 ngón giữa, áp út và út (ngón cái chạm ngón trỏ — kiểu OK) hoặc giơ 3 ngón giữa.',
    tip: 'Âm đầu lưỡi thẳng "s", không uốn lưỡi.',
  },
  {
    value: 4,
    hanzi: '四',
    pinyin: 'sì',
    viName: 'Số 4',
    handGestureId: 'num-4',
    handGestureDesc: 'Giơ 4 ngón tay thẳng lên, gập ngón cái vào lòng bàn tay.',
    tip: 'Thanh 4 rơi dứt khoát (sì), cẩn thận phân biệt với số 10 (shí).',
  },
  {
    value: 5,
    hanzi: '五',
    pinyin: 'wǔ',
    viName: 'Số 5',
    handGestureId: 'num-5',
    handGestureDesc: 'Xòe rộng cả 5 ngón tay.',
    tip: 'Đọc tròn môi thanh 3 trầm ấm (wǔ).',
  },
  {
    value: 6,
    hanzi: '六',
    pinyin: 'liù',
    viName: 'Số 6',
    handGestureId: 'num-6',
    handGestureDesc: 'Giơ ngón cái và ngón út, gập 3 ngón giữa lại (giống ký hiệu gọi điện thoại).',
    tip: 'Số 6 mang nghĩa may mắn, suôn sẻ (六六大顺) trong văn hóa Trung Quốc.',
  },
  {
    value: 7,
    hanzi: '七',
    pinyin: 'qī',
    viName: 'Số 7',
    handGestureId: 'num-7',
    handGestureDesc: 'Chụm đầu ngón cái, ngón trỏ và ngón giữa hướng lên trên như mỏ chim.',
    tip: 'Âm "q" bật hơi mạnh; đọc gọn cao ở thanh 1.',
  },
  {
    value: 8,
    hanzi: '八',
    pinyin: 'bā',
    viName: 'Số 8',
    handGestureId: 'num-8',
    handGestureDesc: 'Giơ ngón cái và ngón trỏ tạo góc vuông (hình khẩu súng ngắn).',
    tip: 'Phát âm gần chữ 发 (fā — phát tài), nên số 8 được người Trung Quốc cực kỳ ưa chuộng.',
  },
  {
    value: 9,
    hanzi: '九',
    pinyin: 'jiǔ',
    viName: 'Số 9',
    handGestureId: 'num-9',
    handGestureDesc: 'Giơ ngón trỏ rồi cong đầu ngón lại thành hình móc câu.',
    tip: 'Đồng âm với 久 (lâu dài), thường dùng chúc sức khỏe và tình bạn bền lâu.',
  },
  {
    value: 10,
    hanzi: '十',
    pinyin: 'shí',
    viName: 'Số 10',
    handGestureId: 'num-10',
    handGestureDesc: 'Nắm chặt bàn tay thành nắm đấm, hoặc bắt chéo 2 ngón trỏ thành dấu thập (+).',
    tip: 'Uốn lưỡi rõ ràng và đi lên thanh 2 (shí), đối lập với 四 (sì).',
  },
];

export const LARGE_NUMBER_UNITS: LargeNumberUnit[] = [
  {
    id: 'unit-shi',
    valueLabel: '10',
    hanzi: '十',
    pinyin: 'shí',
    viName: 'Mười (Chục)',
    exampleHanzi: '二十五',
    examplePinyin: 'èrshí wǔ',
    exampleMeaning: '25 (hai mươi lăm)',
    note: 'Số 10–19 đứng đầu bỏ chữ 一: 15 đọc 十五 (shíwǔ), nhưng 115 phải đọc 一百一十五.',
  },
  {
    id: 'unit-bai',
    valueLabel: '100',
    hanzi: '百',
    pinyin: 'bǎi',
    viName: 'Trăm',
    exampleHanzi: '三百零八',
    examplePinyin: 'sānbǎi líng bā',
    exampleMeaning: '308 (ba trăm linh tám)',
    note: 'Nếu hàng chục bằng 0 và hàng đơn vị khác 0 thì đọc thêm 零.',
  },
  {
    id: 'unit-qian',
    valueLabel: '1.000',
    hanzi: '千',
    pinyin: 'qiān',
    viName: 'Nghìn',
    exampleHanzi: '两千五百',
    examplePinyin: 'liǎngqiān wǔbǎi',
    exampleMeaning: '2.500 (hai nghìn năm trăm)',
    note: '2.000 đứng đầu thường đọc 两千 (liǎngqiān) tự nhiên hơn 二千.',
  },
  {
    id: 'unit-wan',
    valueLabel: '10.000',
    hanzi: '万',
    pinyin: 'wàn',
    viName: 'Vạn (10 nghìn)',
    exampleHanzi: '五万八千',
    examplePinyin: 'wǔwàn bāqiān',
    exampleMeaning: '58.000 (năm vạn tám nghìn)',
    note: 'Tiếng Trung gom nhóm 4 chữ số (10.000 = 1 万), KHÔNG gom 3 chữ số như tiếng Việt/Anh!',
  },
  {
    id: 'unit-yi',
    valueLabel: '100.000.000',
    hanzi: '亿',
    pinyin: 'yì',
    viName: 'Ức (100 triệu)',
    exampleHanzi: '一亿四千万',
    examplePinyin: 'yī yì sìqiān wàn',
    exampleMeaning: '140.000.000 (140 triệu)',
    note: '1 亿 = 10.000 万 = 100 triệu. Dân số Trung Quốc 1,4 tỷ đọc là 十四亿.',
  },
];

export const SPECIAL_NUMBER_RULES: SpecialNumberRule[] = [
  {
    id: 'er-vs-liang',
    badge: 'Cực hay nhầm',
    title: 'Phân biệt 二 (èr) và 两 (liǎng)',
    summary: 'Dùng 两 trước lượng từ (hai người, hai cái) và trước 千/万/亿. Dùng 二 khi đếm số, đọc số thứ tự, ngày tháng, số thập phân và trong hàng chục/đơn vị (12, 20, 22).',
    examples: [
      { hanzi: '两个人 / 两杯咖啡', pinyin: 'liǎng gè rén / liǎng bēi kāfēi', meaning: 'Hai người / Hai ly cà phê' },
      { hanzi: '第二课 / 二十二', pinyin: 'dì èr kè / èrshí èr', meaning: 'Bài thứ hai / Số 22' },
      { hanzi: '两百 (hoặc 二百)', pinyin: 'liǎngbǎi / èrbǎi', meaning: '200 (đều dùng được, 两百 phổ biến hơn)' },
    ],
    tip: 'Mẹo nhớ: "Hai cái gì đó" -> 两; "Số 2 / Thứ 2 / 20" -> 二.',
  },
  {
    id: 'yi-yao-phone',
    badge: 'Giao tiếp thực tế',
    title: 'Số 1 đọc là yāo (幺) trong số điện thoại, số phòng, số xe',
    summary: 'Khi đọc từng chữ số của số điện thoại, số phòng khách sạn, mã bưu điện hoặc biển số xe, người Trung Quốc đọc số 1 là yāo để không bị nghe nhầm với số 7 (qī).',
    examples: [
      { hanzi: '138-0013-8000', pinyin: 'yāo sān bā, líng líng yāo sān, bā líng líng líng', meaning: 'Đọc số điện thoại từng chữ số' },
      { hanzi: '301 房间', pinyin: 'sān líng yāo fángjiān', meaning: 'Phòng số 301' },
      { hanzi: '110 / 120', pinyin: 'yāo yāo líng / yāo èr líng', meaning: 'Số khẩn cấp cảnh sát / cấp cứu' },
    ],
    tip: 'Chữ 零 trong số điện thoại luôn đọc đầy đủ từng số 0 một.',
  },
  {
    id: 'ordinal-di',
    badge: 'Số thứ tự',
    title: 'Thêm 第 (dì) trước số để tạo số thứ tự',
    summary: 'Cấu trúc: 第 + Số đếm (+ Lượng từ + Danh từ). Không bao giờ dùng 两 sau 第 (luôn nói 第二, không nói 第两).',
    examples: [
      { hanzi: '第一次', pinyin: 'dì yī cì', meaning: 'Lần đầu tiên' },
      { hanzi: '第三天', pinyin: 'dì sān tiān', meaning: 'Ngày thứ ba' },
      { hanzi: '第二名', pinyin: 'dì èr míng', meaning: 'Hạng nhì' },
    ],
    tip: 'Một số cách gọi quen thuộc bỏ 第 như 一楼 (tầng 1), 三月 (tháng 3).',
  },
  {
    id: 'middle-zero',
    badge: 'Số lớn',
    title: 'Quy tắc đọc 零 (líng) ở giữa các hàng số',
    summary: 'Nếu ở giữa số có 1 hay nhiều chữ số 0 liên tiếp thì CHỈ đọc 1 chữ 零 duy nhất. Các số 0 nằm ở cuối cùng không đọc.',
    examples: [
      { hanzi: '105 → 一百零五', pinyin: 'yībǎi líng wǔ', meaning: 'Một trăm linh năm' },
      { hanzi: '2008 → 两千零八', pinyin: 'liǎngqiān líng bā', meaning: 'Hai nghìn không trăm linh tám (chỉ 1 chữ 零)' },
      { hanzi: '3050 → 三千零五十', pinyin: 'sānqiān líng wǔshí', meaning: 'Ba nghìn không trăm năm mươi (bỏ 0 cuối)' },
    ],
    tip: 'Giữa nhiều số 0 liên tiếp -> chỉ gom lại thành MỘT chữ 零.',
  },
  {
    id: 'date-time',
    badge: 'Thời gian',
    title: 'Cách nói Ngày – Tháng – Năm & Giờ phút',
    summary: 'Tiếng Trung luôn sắp xếp từ LỚN đến NHỎ: Năm (年) → Tháng (月) → Ngày (号/日) → Giờ (点) → Phút (分). Năm đọc từng chữ số một.',
    examples: [
      { hanzi: '2026年5月18号', pinyin: 'èr líng èr liù nián wǔ yuè shíbā hào', meaning: 'Ngày 18 tháng 5 năm 2026' },
      { hanzi: '两点半 / 差十分三点', pinyin: 'liǎng diǎn bàn / chà shí fēn sān diǎn', meaning: '2 giờ rưỡi / 3 giờ kém 10' },
      { hanzi: '八点一刻', pinyin: 'bā diǎn yī kè', meaning: '8 giờ 15 phút (一刻 = 15 phút)' },
    ],
    tip: '2 giờ luôn nói 两点 (liǎng diǎn), không nói 二点. Văn nói dùng 号, văn viết dùng 日.',
  },
  {
    id: 'currency-money',
    badge: 'Mua sắm',
    title: 'Đơn vị tiền tệ Trung Quốc (Nhân dân tệ)',
    summary: 'Văn viết trang trọng dùng 元 (yuán) – 角 (jiǎo) – 分 (fēn). Khẩu ngữ mua sắm hàng ngày dùng 块 (kuài) – 毛 (máo) – 分 (fēn).',
    examples: [
      { hanzi: '15.8元 → 十五块八(毛)', pinyin: 'shíwǔ kuài bā (máo)', meaning: '15 tệ 8 hào (khẩu ngữ hay lược bỏ đơn vị cuối)' },
      { hanzi: '两块五', pinyin: 'liǎng kuài wǔ', meaning: '2 tệ rưỡi (2,5 tệ)' },
      { hanzi: '一百二十元', pinyin: 'yībǎi èrshí yuán', meaning: '120 Nhân dân tệ (văn viết / hóa đơn)' },
    ],
    tip: 'Khi có hàng tệ và hào, khẩu ngữ thường nói gọn "12块5" (shí\'èr kuài wǔ).',
  },
  {
    id: 'percent-fraction-decimal',
    badge: 'Toán & Báo chí',
    title: 'Phần trăm (百分之), Phân số (几分之几) & Số thập phân (点)',
    summary: 'Tiếng Trung đọc MẪU SỐ trước rồi mới đọc TỬ SỐ! Phần trăm: 百分之 + số. Phân số: Mẫu số + 分之 + Tử số. Thập phân: phần nguyên + 点 (diǎn) + từng chữ số sau dấu phẩy.',
    examples: [
      { hanzi: '80% → 百分之八十', pinyin: 'bǎi fēn zhī bāshí', meaning: '80 phần trăm' },
      { hanzi: '2/3 → 三分之二', pinyin: 'sān fēn zhī èr', meaning: 'Hai phần ba (đọc 3 trước, 2 sau!)' },
      { hanzi: '3.14 → 三点一四', pinyin: 'sān diǎn yī sì', meaning: 'Ba phẩy mười bốn (đọc từng số sau 点)' },
    ],
    tip: 'Cẩn thận trật tự ngược với tiếng Việt: 1/4 = 四分之一 (bốn phần lấy một).',
  },
];

export const FOUNDATION_QUIZ: FoundationQuizQuestion[] = [
  {
    id: 'q-aspirated',
    topic: 'Thanh mẫu',
    question: 'Cặp thanh mẫu nào dưới đây đều là âm BẬT HƠI mạnh?',
    options: ['b và d', 'p và t', 'g và z', 'm và n'],
    correctAnswer: 'p và t',
    explanation: 'Trong 21 thanh mẫu, nhóm 6 âm bật hơi mạnh gồm: p, t, k, q, c, ch. Các âm b, d, g, j, z, zh đều không bật hơi.',
  },
  {
    id: 'q-jqx-u',
    topic: 'Vận mẫu ü',
    question: 'Khi ghép thanh mẫu "q" với vận mẫu "ü" (thanh 4), cách viết Pinyin đúng là gì?',
    options: ['qǜ', 'qù', 'qü', 'quì'],
    correctAnswer: 'qù',
    explanation: 'Sau j, q, x (và y), chữ ü luôn bỏ hai dấu chấm nhưng vẫn phát âm tròn môi là ü (ví dụ: 去 qù).',
  },
  {
    id: 'q-tone-iu',
    topic: 'Đặt dấu thanh',
    question: 'Âm tiết "liu" mang thanh 2 (nghĩa: lưu lại) phải đặt dấu ở chữ nào?',
    options: ['líu', 'liú', 'líú', 'liǔ'],
    correctAnswer: 'liú',
    explanation: 'Theo ngoại lệ cặp đôi "iu" và "ui", dấu thanh luôn đặt lên nguyên âm đứng sau nên viết đúng là liú.',
  },
  {
    id: 'q-tone-ui',
    topic: 'Đặt dấu thanh',
    question: 'Âm tiết "hui" mang thanh 4 (nghĩa: biết, sẽ) viết đúng là:',
    options: ['hùi', 'huì', 'húi', 'huî'],
    correctAnswer: 'huì',
    explanation: 'Với "ui", dấu thanh đặt trên chữ "i" (đồng thời bỏ dấu chấm trên i) nên đáp án đúng là huì.',
  },
  {
    id: 'q-whole',
    topic: 'Âm tiết đọc thẳng',
    question: 'Nhóm nào gồm toàn các âm tiết đọc thẳng (整体认读音节)?',
    options: ['zhi, shi, ye, yuan', 'ba, pa, ma, fa', 'da, te, na, la', 'ga, ke, ha, bo'],
    correctAnswer: 'zhi, shi, ye, yuan',
    explanation: '16 âm tiết đọc thẳng gồm zhi, chi, shi, ri, zi, ci, si, yi, wu, yu, ye, yue, yuan, yin, yun, ying.',
  },
  {
    id: 'q-zero-initial',
    topic: 'Bán nguyên âm',
    question: 'Khi vận mẫu "ü" đứng một mình không có thanh mẫu, ta phải viết thành:',
    options: ['wü', 'yu', 'yi', 'wu'],
    correctAnswer: 'yu',
    explanation: 'Khi không có thanh mẫu dẫn đầu, i -> yi, u -> wu và ü -> yu (bỏ hai dấu chấm).',
  },
  {
    id: 'q-stroke-order',
    topic: 'Thuận bút',
    question: 'Khi viết chữ 国 (đất nước), nét cuối cùng phải là nét nào?',
    options: ['Nét sổ bên trái', 'Nét chấm bên trong 玉', 'Nét ngang đáy đóng kín khung', 'Nét ngang trên cùng'],
    correctAnswer: 'Nét ngang đáy đóng kín khung',
    explanation: 'Theo quy tắc "Vào trước đóng sau", ta viết khung mở trước, điền phần bên trong 玉 rồi mới kẻ nét đáy đóng khung.',
  },
  {
    id: 'q-radical',
    topic: 'Bộ thủ',
    question: 'Bộ thủ 氵 (ba chấm thủy) thường gợi ý nhóm nghĩa nào trong chữ Hán?',
    options: ['Cỏ cây và hoa lá', 'Nước và chất lỏng', 'Lời nói và giao tiếp', 'Mặt trời và thời gian'],
    correctAnswer: 'Nước và chất lỏng',
    explanation: '氵 là biến thể của 水 (nước), thường xuất hiện trong các chữ như 汉, 没, 洗, 海.',
  },
  {
    id: 'q-radical-sick',
    topic: 'Bộ thủ mở rộng',
    question: 'Bộ thủ 疒 (nạch) trong các chữ 病, 疼, 瘦 thường gợi ý ý nghĩa gì?',
    options: ['Quần áo và vải vóc', 'Bệnh tật và sức khỏe', 'Xe cộ và đường đi', 'Thức ăn và đồ uống'],
    correctAnswer: 'Bệnh tật và sức khỏe',
    explanation: 'Bộ 疒 mô phỏng người nằm trên giường bệnh, nên xuất hiện trong hầu hết từ vựng liên quan đến bệnh lý và triệu chứng.',
  },
  {
    id: 'q-radical-money',
    topic: 'Bộ thủ mở rộng',
    question: 'Chữ 贵 (đắt), 费 (chi phí), 货 (hàng hóa) đều có chung bộ thủ nào?',
    options: ['贝 (Bối — vỏ sò/tiền tệ)', '宀 (Miên — mái nhà)', '扌 (Tài gẩy — bàn tay)', '艹 (Thảo — cỏ cây)'],
    correctAnswer: '贝 (Bối — vỏ sò/tiền tệ)',
    explanation: 'Thời cổ dùng vỏ sò (贝) làm tiền trao đổi nên các chữ mang bộ 贝 thường gắn với tiền bạc, giá cả và mua bán.',
  },
  {
    id: 'q-number-er-liang',
    topic: 'Con số & Số đếm',
    question: 'Cách nói "hai ly trà sữa" tự nhiên nhất trong tiếng Trung là gì?',
    options: ['二杯奶茶', '两杯奶茶', '第二杯奶茶', '俩杯奶茶'],
    correctAnswer: '两杯奶茶',
    explanation: 'Khi đứng trước lượng từ (như 杯, 个, 本) để chỉ số lượng 2, tiếng Trung bắt buộc dùng 两 (liǎng), không dùng 二.',
  },
  {
    id: 'q-number-fraction',
    topic: 'Con số & Số đếm',
    question: 'Phân số 3/4 và số điện thoại chứa chữ số 1 được đọc chuẩn như thế nào?',
    options: [
      '四分之三 và số 1 đọc là yāo',
      '三分之四 và số 1 đọc là yī',
      '百分之三四 và số 1 đọc là èr',
      '四点三 và số 1 đọc là liǎng',
    ],
    correctAnswer: '四分之三 và số 1 đọc là yāo',
    explanation: 'Phân số tiếng Trung đọc mẫu số trước (四分之三 = 3/4), còn số 1 trong số điện thoại đọc là yāo để tránh nhầm với số 7 (qī).',
  },
];

export const PINYIN_COMBINER_INITIALS: string[] = [
  '',
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'zh',
  'ch',
  'sh',
  'r',
  'z',
  'c',
  's',
];

export const PINYIN_COMBINER_FINALS: string[] = [
  'a',
  'o',
  'e',
  'i',
  'u',
  'ü',
  'ai',
  'ei',
  'ao',
  'ou',
  'an',
  'en',
  'ang',
  'eng',
  'ong',
  'ia',
  'ie',
  'iu',
  'ui',
  'üe',
];

const VALID_SYLLABLES_LIST: string[] = [
  'a', 'o', 'e', 'yi', 'wu', 'yu', 'ai', 'ei', 'ao', 'ou', 'an', 'en', 'ang', 'eng', 'ya', 'ye', 'you', 'wei', 'yue',
  'ba', 'bo', 'bi', 'bu', 'bai', 'bei', 'bao', 'ban', 'ben', 'bang', 'beng', 'bie',
  'pa', 'po', 'pi', 'pu', 'pai', 'pei', 'pao', 'pou', 'pan', 'pen', 'pang', 'peng', 'pie',
  'ma', 'mo', 'me', 'mi', 'mu', 'mai', 'mei', 'mao', 'mou', 'man', 'men', 'mang', 'meng', 'mie', 'miu',
  'fa', 'fo', 'fu', 'fei', 'fou', 'fan', 'fen', 'fang', 'feng',
  'da', 'de', 'di', 'du', 'dai', 'dei', 'dao', 'dou', 'dan', 'dang', 'deng', 'dong', 'dia', 'die', 'diu', 'dui',
  'ta', 'te', 'ti', 'tu', 'tai', 'tao', 'tou', 'tan', 'tang', 'teng', 'tong', 'tie', 'tui',
  'na', 'ne', 'ni', 'nu', 'nü', 'nai', 'nei', 'nao', 'nan', 'nen', 'nang', 'neng', 'nong', 'nie', 'niu', 'nüe',
  'la', 'le', 'li', 'lu', 'lü', 'lai', 'lei', 'lao', 'lou', 'lan', 'lang', 'leng', 'long', 'lia', 'lie', 'liu', 'lüe',
  'ga', 'ge', 'gu', 'gai', 'gei', 'gao', 'gou', 'gan', 'gen', 'gang', 'geng', 'gong', 'gui',
  'ka', 'ke', 'ku', 'kai', 'kao', 'kou', 'kan', 'ken', 'kang', 'keng', 'kong', 'kui',
  'ha', 'he', 'hu', 'hai', 'hei', 'hao', 'hou', 'han', 'hen', 'hang', 'heng', 'hong', 'hui',
  'ji', 'ju', 'jia', 'jie', 'jiu', 'jue',
  'qi', 'qu', 'qia', 'qie', 'qiu', 'que',
  'xi', 'xu', 'xia', 'xie', 'xiu', 'xue',
  'zha', 'zhe', 'zhi', 'zhu', 'zhai', 'zhei', 'zhao', 'zhou', 'zhan', 'zhen', 'zhang', 'zheng', 'zhong', 'zhui',
  'cha', 'che', 'chi', 'chu', 'chai', 'chao', 'chou', 'chan', 'chen', 'chang', 'cheng', 'chong', 'chui',
  'sha', 'she', 'shi', 'shu', 'shai', 'shei', 'shao', 'shou', 'shan', 'shen', 'shang', 'sheng', 'shui',
  're', 'ri', 'ru', 'rao', 'rou', 'ran', 'ren', 'rang', 'reng', 'rong', 'rui',
  'za', 'ze', 'zi', 'zu', 'zai', 'zei', 'zao', 'zou', 'zan', 'zen', 'zang', 'zeng', 'zong', 'zui',
  'ca', 'ce', 'ci', 'cu', 'cai', 'cao', 'cou', 'can', 'cen', 'cang', 'ceng', 'cong', 'cui',
  'sa', 'se', 'si', 'su', 'sai', 'sao', 'sou', 'san', 'sen', 'sang', 'seng', 'song', 'sui',
];

export const VALID_COMBINED_SYLLABLES = new Set<string>(VALID_SYLLABLES_LIST);

export const PINYIN_SAMPLE_MAP: Record<string, PinyinSampleEntry> = {
  'ā': { hanzi: '啊', meaning: 'A! (thán từ)' },
  'āi': { hanzi: '哎', meaning: 'Ôi, ái' },
  'ài': { hanzi: '爱', meaning: 'Yêu, thích' },
  'ān': { hanzi: '安', meaning: 'Bình an' },
  'bā': { hanzi: '八', meaning: 'Số tám' },
  'bà': { hanzi: '爸', meaning: 'Bố' },
  'bái': { hanzi: '白', meaning: 'Màu trắng' },
  'bǎi': { hanzi: '百', meaning: 'Một trăm' },
  'bān': { hanzi: '班', meaning: 'Lớp học' },
  'bàn': { hanzi: '半', meaning: 'Một nửa' },
  'bāng': { hanzi: '帮', meaning: 'Giúp đỡ' },
  'bāo': { hanzi: '包', meaning: 'Túi, bao' },
  'bēi': { hanzi: '杯', meaning: 'Cái cốc' },
  'běi': { hanzi: '北', meaning: 'Hướng bắc' },
  'běn': { hanzi: '本', meaning: 'Quyển' },
  'bǐ': { hanzi: '笔', meaning: 'Cái bút' },
  'bié': { hanzi: '别', meaning: 'Đừng' },
  'bù': { hanzi: '不', meaning: 'Không' },
  'cài': { hanzi: '菜', meaning: 'Rau, món ăn' },
  'chá': { hanzi: '茶', meaning: 'Trà' },
  'chē': { hanzi: '车', meaning: 'Xe cộ' },
  'chī': { hanzi: '吃', meaning: 'Ăn' },
  'chū': { hanzi: '出', meaning: 'Ra ngoài' },
  'cì': { hanzi: '次', meaning: 'Lần' },
  'dà': { hanzi: '大', meaning: 'Lớn, to' },
  'dǎ': { hanzi: '打', meaning: 'Đánh, gọi' },
  'dào': { hanzi: '到', meaning: 'Đến nơi' },
  'děi': { hanzi: '得', meaning: 'Phải' },
  'dēng': { hanzi: '灯', meaning: 'Cái đèn' },
  'dì': { hanzi: '第', meaning: 'Thứ (số thứ tự)' },
  'dōng': { hanzi: '东', meaning: 'Hướng đông' },
  'dōu': { hanzi: '都', meaning: 'Đều' },
  'dú': { hanzi: '读', meaning: 'Đọc' },
  'duì': { hanzi: '对', meaning: 'Đúng' },
  'duō': { hanzi: '多', meaning: 'Nhiều' },
  'è': { hanzi: '饿', meaning: 'Đói bụng' },
  'fàn': { hanzi: '饭', meaning: 'Cơm, bữa ăn' },
  'fáng': { hanzi: '房', meaning: 'Phòng, nhà' },
  'fēi': { hanzi: '飞', meaning: 'Bay' },
  'fēn': { hanzi: '分', meaning: 'Phút, điểm' },
  'fēng': { hanzi: '风', meaning: 'Gió' },
  'fú': { hanzi: '服', meaning: 'Trang phục' },
  'gāo': { hanzi: '高', meaning: 'Cao' },
  'gē': { hanzi: '哥', meaning: 'Anh trai' },
  'gěi': { hanzi: '给', meaning: 'Đưa, cho' },
  'gēn': { hanzi: '跟', meaning: 'Cùng với' },
  'gōng': { hanzi: '工', meaning: 'Công việc' },
  'gǒu': { hanzi: '狗', meaning: 'Con chó' },
  'guì': { hanzi: '贵', meaning: 'Đắt, quý' },
  'hái': { hanzi: '还', meaning: 'Vẫn còn' },
  'hàn': { hanzi: '汉', meaning: 'Hán' },
  'hǎo': { hanzi: '好', meaning: 'Tốt, khỏe' },
  'hē': { hanzi: '喝', meaning: 'Uống' },
  'hēi': { hanzi: '黑', meaning: 'Màu đen' },
  'hěn': { hanzi: '很', meaning: 'Rất' },
  'hóng': { hanzi: '红', meaning: 'Màu đỏ' },
  'hòu': { hanzi: '后', meaning: 'Phía sau' },
  'hú': { hanzi: '湖', meaning: 'Cái hồ' },
  'huì': { hanzi: '会', meaning: 'Biết, sẽ' },
  'jī': { hanzi: '鸡', meaning: 'Con gà' },
  'jǐ': { hanzi: '几', meaning: 'Mấy' },
  'jiā': { hanzi: '家', meaning: 'Nhà' },
  'jiě': { hanzi: '姐', meaning: 'Chị gái' },
  'jiǔ': { hanzi: '九', meaning: 'Số chín' },
  'jiù': { hanzi: '就', meaning: 'Thì, liền' },
  'jū': { hanzi: '居', meaning: 'Cư trú' },
  'jǔ': { hanzi: '举', meaning: 'Giơ lên' },
  'jù': { hanzi: '句', meaning: 'Câu văn' },
  'jué': { hanzi: '觉', meaning: 'Cảm thấy' },
  'kāi': { hanzi: '开', meaning: 'Mở, lái xe' },
  'kàn': { hanzi: '看', meaning: 'Xem, nhìn' },
  'kě': { hanzi: '可', meaning: 'Có thể' },
  'kè': { hanzi: '课', meaning: 'Bài học' },
  'kǒu': { hanzi: '口', meaning: 'Miệng' },
  'kū': { hanzi: '哭', meaning: 'Khóc' },
  'lái': { hanzi: '来', meaning: 'Đến' },
  'lěng': { hanzi: '冷', meaning: 'Lạnh' },
  'lǐ': { hanzi: '里', meaning: 'Bên trong' },
  'lì': { hanzi: '丽', meaning: 'Đẹp' },
  'liú': { hanzi: '留', meaning: 'Ở lại, lưu' },
  'liù': { hanzi: '六', meaning: 'Số sáu' },
  'lù': { hanzi: '路', meaning: 'Con đường' },
  'lǜ': { hanzi: '绿', meaning: 'Màu xanh lá' },
  'lǘ': { hanzi: '驴', meaning: 'Con lừa' },
  'lüè': { hanzi: '略', meaning: 'Sơ lược' },
  'mā': { hanzi: '妈', meaning: 'Mẹ' },
  'má': { hanzi: '麻', meaning: 'Tê, gai' },
  'mǎ': { hanzi: '马', meaning: 'Con ngựa' },
  'mà': { hanzi: '骂', meaning: 'Mắng' },
  'mǎi': { hanzi: '买', meaning: 'Mua' },
  'mài': { hanzi: '卖', meaning: 'Bán' },
  'máng': { hanzi: '忙', meaning: 'Bận' },
  'māo': { hanzi: '猫', meaning: 'Con mèo' },
  'méi': { hanzi: '没', meaning: 'Không có' },
  'mén': { hanzi: '门', meaning: 'Cửa' },
  'mǐ': { hanzi: '米', meaning: 'Gạo' },
  'mù': { hanzi: '木', meaning: 'Gỗ, cây' },
  'nǎ': { hanzi: '哪', meaning: 'Nào' },
  'nà': { hanzi: '那', meaning: 'Kia, đó' },
  'nán': { hanzi: '男', meaning: 'Nam giới' },
  'nǎo': { hanzi: '脑', meaning: 'Bộ não' },
  'ne': { hanzi: '呢', meaning: 'Thế? còn?' },
  'néng': { hanzi: '能', meaning: 'Có thể' },
  'nǐ': { hanzi: '你', meaning: 'Bạn' },
  'niú': { hanzi: '牛', meaning: 'Con bò' },
  'nǚ': { hanzi: '女', meaning: 'Nữ giới' },
  'nüè': { hanzi: '虐', meaning: 'Ngược đãi' },
  'pǎo': { hanzi: '跑', meaning: 'Chạy' },
  'péng': { hanzi: '朋', meaning: 'Bạn bè' },
  'piào': { hanzi: '票', meaning: 'Vé' },
  'pù': { hanzi: '铺', meaning: 'Cửa tiệm' },
  'qī': { hanzi: '七', meaning: 'Số bảy' },
  'qǐ': { hanzi: '起', meaning: 'Dậy, lên' },
  'qì': { hanzi: '气', meaning: 'Không khí, giận' },
  'qiū': { hanzi: '秋', meaning: 'Mùa thu' },
  'qiú': { hanzi: '球', meaning: 'Quả bóng' },
  'qū': { hanzi: '区', meaning: 'Khu vực' },
  'qù': { hanzi: '去', meaning: 'Đi' },
  'què': { hanzi: '确', meaning: 'Chính xác' },
  'rè': { hanzi: '热', meaning: 'Nóng' },
  'rén': { hanzi: '人', meaning: 'Người' },
  'rì': { hanzi: '日', meaning: 'Ngày, mặt trời' },
  'ròu': { hanzi: '肉', meaning: 'Thịt' },
  'rú': { hanzi: '如', meaning: 'Như' },
  'sān': { hanzi: '三', meaning: 'Số ba' },
  'shān': { hanzi: '山', meaning: 'Núi' },
  'shàng': { hanzi: '上', meaning: 'Trên, đi lên' },
  'shǎo': { hanzi: '少', meaning: 'Ít' },
  'shéi': { hanzi: '谁', meaning: 'Ai' },
  'shí': { hanzi: '十', meaning: 'Số mười' },
  'shì': { hanzi: '是', meaning: 'Là' },
  'shǒu': { hanzi: '手', meaning: 'Bàn tay' },
  'shū': { hanzi: '书', meaning: 'Sách' },
  'shuǐ': { hanzi: '水', meaning: 'Nước' },
  'sì': { hanzi: '四', meaning: 'Số bốn' },
  'sòng': { hanzi: '送', meaning: 'Tặng, tiễn' },
  'suì': { hanzi: '岁', meaning: 'Tuổi' },
  'tā': { hanzi: '他', meaning: 'Anh ấy' },
  'tài': { hanzi: '太', meaning: 'Quá, lắm' },
  'tāng': { hanzi: '汤', meaning: 'Canh, súp' },
  'téng': { hanzi: '疼', meaning: 'Đau' },
  'tǐ': { hanzi: '体', meaning: 'Cơ thể' },
  'tiě': { hanzi: '铁', meaning: 'Sắt' },
  'tú': { hanzi: '图', meaning: 'Hình vẽ' },
  'tuǐ': { hanzi: '腿', meaning: 'Chân, đùi' },
  'wèi': { hanzi: '喂', meaning: 'A-lô' },
  'wǒ': { hanzi: '我', meaning: 'Tôi' },
  'wǔ': { hanzi: '五', meaning: 'Số năm' },
  'xī': { hanzi: '西', meaning: 'Hướng tây' },
  'xǐ': { hanzi: '洗', meaning: 'Rửa, giặt' },
  'xià': { hanzi: '下', meaning: 'Dưới, xuống' },
  'xiě': { hanzi: '写', meaning: 'Viết' },
  'xiè': { hanzi: '谢', meaning: 'Cảm ơn' },
  'xiū': { hanzi: '休', meaning: 'Nghỉ ngơi' },
  'xū': { hanzi: '需', meaning: 'Cần' },
  'xǔ': { hanzi: '许', meaning: 'Cho phép' },
  'xué': { hanzi: '学', meaning: 'Học' },
  'xuě': { hanzi: '雪', meaning: 'Tuyết' },
  'yā': { hanzi: '鸭', meaning: 'Con vịt' },
  'yě': { hanzi: '也', meaning: 'Cũng' },
  'yè': { hanzi: '夜', meaning: 'Ban đêm' },
  'yī': { hanzi: '一', meaning: 'Số một' },
  'yǐ': { hanzi: '椅', meaning: 'Cái ghế' },
  'yì': { hanzi: '意', meaning: 'Ý nghĩa' },
  'yǒu': { hanzi: '有', meaning: 'Có' },
  'yòu': { hanzi: '右', meaning: 'Bên phải' },
  'yú': { hanzi: '鱼', meaning: 'Con cá' },
  'yǔ': { hanzi: '雨', meaning: 'Cơn mưa' },
  'yuè': { hanzi: '月', meaning: 'Tháng, mặt trăng' },
  'zài': { hanzi: '在', meaning: 'Ở, đang' },
  'zǎo': { hanzi: '早', meaning: 'Buổi sáng, sớm' },
  'zhā': { hanzi: '扎', meaning: 'Cắm, châm' },
  'zhè': { hanzi: '这', meaning: 'Này' },
  'zhēn': { hanzi: '真', meaning: 'Thật' },
  'zhī': { hanzi: '知', meaning: 'Biết' },
  'zhǐ': { hanzi: '只', meaning: 'Chỉ' },
  'zhōng': { hanzi: '中', meaning: 'Ở giữa' },
  'zhù': { hanzi: '住', meaning: 'Sống, ở' },
  'zì': { hanzi: '字', meaning: 'Chữ viết' },
  'zǒu': { hanzi: '走', meaning: 'Đi bộ' },
  'zuì': { hanzi: '最', meaning: 'Nhất' },
};

const TONE_MAP: Record<string, string[]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

function applyToneMark(baseSyllable: string, tone: 1 | 2 | 3 | 4): {
  toned: string;
  targetVowel: string;
  ruleNote: string;
} {
  const toneIdx = tone - 1;
  const replaceChar = (vowel: string, index: number, note: string) => {
    const marked = TONE_MAP[vowel]?.[toneIdx] ?? vowel;
    return {
      toned: baseSyllable.slice(0, index) + marked + baseSyllable.slice(index + 1),
      targetVowel: vowel,
      ruleNote: note,
    };
  };

  const aIdx = baseSyllable.indexOf('a');
  if (aIdx !== -1) {
    return replaceChar('a', aIdx, 'Đặt dấu lên "a" vì "a" có độ ưu tiên cao nhất.');
  }

  const oIdx = baseSyllable.indexOf('o');
  if (oIdx !== -1) {
    return replaceChar('o', oIdx, 'Không có "a", đặt dấu lên "o".');
  }

  const eIdx = baseSyllable.indexOf('e');
  if (eIdx !== -1) {
    return replaceChar('e', eIdx, 'Không có "a" hoặc "o", đặt dấu lên "e".');
  }

  const iuIdx = baseSyllable.indexOf('iu');
  if (iuIdx !== -1) {
    return replaceChar('u', iuIdx + 1, 'Ngoại lệ cặp "iu" (viết tắt của iou): dấu luôn đặt lên "u".');
  }

  const uiIdx = baseSyllable.indexOf('ui');
  if (uiIdx !== -1) {
    return replaceChar('i', uiIdx + 1, 'Ngoại lệ cặp "ui" (viết tắt của uei): dấu luôn đặt lên "i" và bỏ chấm.');
  }

  const uDiaIdx = baseSyllable.indexOf('ü');
  if (uDiaIdx !== -1) {
    return replaceChar('ü', uDiaIdx, 'Đặt dấu lên nguyên âm "ü" (giữ hai chấm sau n/l).');
  }

  const iIdx = baseSyllable.indexOf('i');
  const uIdx = baseSyllable.indexOf('u');
  if (iIdx !== -1 && (uIdx === -1 || iIdx > uIdx)) {
    return replaceChar('i', iIdx, 'Đặt dấu lên "i" và bỏ dấu chấm tròn phía trên.');
  }

  if (uIdx !== -1) {
    return replaceChar('u', uIdx, 'Đặt dấu lên "u".');
  }

  return {
    toned: baseSyllable,
    targetVowel: '',
    ruleNote: 'Giữ nguyên âm tiết.',
  };
}

export interface PinyinCombineResult {
  rawSyllable: string;
  writtenBase: string;
  tonedSyllable: string;
  isValid: boolean;
  notes: string[];
  sample: PinyinSampleEntry | null;
}

export function combinePinyinSyllable(
  initial: string,
  final: string,
  tone: 1 | 2 | 3 | 4
): PinyinCombineResult {
  const rawSyllable = `${initial}${final}`;
  const notes: string[] = [];
  let writtenBase = rawSyllable;

  if (initial === '') {
    if (final === 'i') {
      writtenBase = 'yi';
      notes.push('Không có thanh mẫu: "i" thêm "y" ở đầu thành "yi".');
    } else if (final === 'u') {
      writtenBase = 'wu';
      notes.push('Không có thanh mẫu: "u" thêm "w" ở đầu thành "wu".');
    } else if (final === 'ü') {
      writtenBase = 'yu';
      notes.push('Không có thanh mẫu: "ü" thêm "y" và bỏ hai dấu chấm thành "yu".');
    } else if (final === 'ia') {
      writtenBase = 'ya';
      notes.push('Không có thanh mẫu: "ia" đổi thành "ya".');
    } else if (final === 'ie') {
      writtenBase = 'ye';
      notes.push('Không có thanh mẫu: "ie" đổi thành "ye".');
    } else if (final === 'iu') {
      writtenBase = 'you';
      notes.push('Không có thanh mẫu: "iu" khôi phục dạng đầy đủ và đổi thành "you".');
    } else if (final === 'ui') {
      writtenBase = 'wei';
      notes.push('Không có thanh mẫu: "ui" khôi phục dạng đầy đủ và đổi thành "wei".');
    } else if (final === 'üe') {
      writtenBase = 'yue';
      notes.push('Không có thanh mẫu: "üe" thêm "y" và bỏ hai chấm thành "yue".');
    }
  } else if (initial === 'j' || initial === 'q' || initial === 'x') {
    if (final === 'ü' || final === 'üe') {
      writtenBase = `${initial}${final.replace('ü', 'u')}`;
      notes.push(`Sau "${initial}", chữ "ü" luôn bỏ hai dấu chấm nhưng vẫn đọc tròn môi như "ü".`);
    }
  } else if ((initial === 'n' || initial === 'l') && (final === 'ü' || final === 'üe')) {
    notes.push(`Sau "${initial}", chữ "ü" bắt buộc giữ hai dấu chấm để phân biệt với "${initial}u".`);
  }

  if (
    (initial === 'zh' || initial === 'ch' || initial === 'sh' || initial === 'r' || initial === 'z' || initial === 'c' || initial === 's') &&
    final === 'i'
  ) {
    notes.push(`"${writtenBase}" là âm tiết đọc thẳng (整体认读音节): không đọc chữ "i" tách riêng.`);
  }

  if (final === 'iu' && initial !== '') {
    notes.push('"iu" là dạng rút gọn của "iou" khi có thanh mẫu đứng trước.');
  }
  if (final === 'ui' && initial !== '') {
    notes.push('"ui" là dạng rút gọn của "uei" khi có thanh mẫu đứng trước.');
  }

  const isValid = VALID_COMBINED_SYLLABLES.has(writtenBase);
  const { toned, ruleNote } = applyToneMark(writtenBase, tone);

  if (isValid) {
    notes.push(ruleNote);
  }

  const sample = isValid ? PINYIN_SAMPLE_MAP[toned] ?? null : null;

  return {
    rawSyllable,
    writtenBase,
    tonedSyllable: toned,
    isValid,
    notes,
    sample,
  };
}

const DIGIT_HANZI = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
const DIGIT_PINYIN = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];

function convertSectionUnder10000(
  num: number,
  isTopSection: boolean,
  allowLiangAtTwo: boolean,
): { hanzi: string; pinyin: string } {
  if (num === 0) {
    return { hanzi: '', pinyin: '' };
  }
  const thousands = Math.floor(num / 1000);
  const hundreds = Math.floor((num % 1000) / 100);
  const tens = Math.floor((num % 100) / 10);
  const ones = num % 10;

  const hParts: string[] = [];
  const pParts: string[] = [];
  let needZero = false;

  if (thousands > 0) {
    const useLiang = allowLiangAtTwo && thousands === 2;
    hParts.push(`${useLiang ? '两' : DIGIT_HANZI[thousands]}千`);
    pParts.push(`${useLiang ? 'liǎng' : DIGIT_PINYIN[thousands]}qiān`);
  } else if (!isTopSection) {
    needZero = true;
  }

  if (hundreds > 0) {
    if (needZero) {
      hParts.push('零');
      pParts.push('líng');
      needZero = false;
    }
    const useLiang = allowLiangAtTwo && hundreds === 2 && thousands === 0 && isTopSection;
    hParts.push(`${useLiang ? '两' : DIGIT_HANZI[hundreds]}百`);
    pParts.push(`${useLiang ? 'liǎng' : DIGIT_PINYIN[hundreds]}bǎi`);
  } else if (thousands > 0 && (tens > 0 || ones > 0)) {
    needZero = true;
  }

  if (tens > 0) {
    if (needZero) {
      hParts.push('零');
      pParts.push('líng');
      needZero = false;
    }
    if (tens === 1 && thousands === 0 && hundreds === 0 && isTopSection) {
      hParts.push('十');
      pParts.push('shí');
    } else {
      hParts.push(`${DIGIT_HANZI[tens]}十`);
      pParts.push(`${DIGIT_PINYIN[tens]}shí`);
    }
  } else if (hundreds > 0 && ones > 0) {
    needZero = true;
  }

  if (ones > 0) {
    if (needZero) {
      hParts.push('零');
      pParts.push('líng');
    }
    hParts.push(DIGIT_HANZI[ones]);
    pParts.push(DIGIT_PINYIN[ones]);
  }

  return {
    hanzi: hParts.join(''),
    pinyin: pParts.join(' '),
  };
}

function convertIntegerToChinese(
  n: number,
  allowLiangForLarge: boolean,
): { hanzi: string; pinyin: string } {
  if (n === 0) {
    return { hanzi: '零', pinyin: 'líng' };
  }
  const yiPart = Math.floor(n / 100_000_000);
  const wanPart = Math.floor((n % 100_000_000) / 10_000);
  const restPart = n % 10_000;

  const hParts: string[] = [];
  const pParts: string[] = [];

  if (yiPart > 0) {
    const conv =
      allowLiangForLarge && yiPart === 2
        ? { hanzi: '两', pinyin: 'liǎng' }
        : convertSectionUnder10000(yiPart, true, allowLiangForLarge);
    hParts.push(`${conv.hanzi}亿`);
    pParts.push(`${conv.pinyin} yì`);
  }

  if (wanPart > 0) {
    const conv =
      allowLiangForLarge && wanPart === 2 && yiPart === 0
        ? { hanzi: '两', pinyin: 'liǎng' }
        : convertSectionUnder10000(wanPart, yiPart === 0, allowLiangForLarge);
    hParts.push(`${conv.hanzi}万`);
    pParts.push(`${conv.pinyin} wàn`);
  } else if (yiPart > 0 && restPart > 0 && restPart >= 1000) {
    hParts.push('零');
    pParts.push('líng');
  }

  if (restPart > 0) {
    const isTop = yiPart === 0 && wanPart === 0;
    const conv = convertSectionUnder10000(restPart, isTop, allowLiangForLarge);
    hParts.push(conv.hanzi);
    pParts.push(conv.pinyin);
  }

  return {
    hanzi: hParts.join(''),
    pinyin: pParts.join(' ').replace(/\s+/g, ' ').trim(),
  };
}

export function convertNumberToChinese(
  input: string,
  mode: NumberConvertMode = 'cardinal',
): ConvertedChineseNumber {
  const cleaned = input.trim().replace(/,/g, '.').replace(/\s+/g, '');
  if (!cleaned) {
    return {
      hanzi: '',
      pinyin: '',
      explanationVi: 'Nhập một con số bất kỳ (0 đến 999.999.999, số thập phân hoặc số điện thoại).',
      isValid: false,
    };
  }

  if (mode === 'phone') {
    const digits = cleaned.replace(/[^0-9]/g, '');
    if (!digits) {
      return {
        hanzi: '',
        pinyin: '',
        explanationVi: 'Vui lòng nhập các chữ số 0–9 cho số điện thoại hoặc số phòng.',
        isValid: false,
      };
    }
    const hanziChars: string[] = [];
    const pinyinParts: string[] = [];
    let hasOne = false;
    for (const ch of digits) {
      const d = Number(ch);
      hanziChars.push(DIGIT_HANZI[d]);
      if (d === 1) {
        hasOne = true;
        pinyinParts.push('yāo');
      } else {
        pinyinParts.push(DIGIT_PINYIN[d]);
      }
    }
    return {
      hanzi: hanziChars.join(''),
      pinyin: pinyinParts.join(' '),
      explanationVi: hasOne
        ? 'Số điện thoại / số phòng đọc từng chữ số một; chữ số 1 đọc là yāo để tránh nhầm với số 7 (qī).'
        : 'Số điện thoại / số phòng luôn đọc tách rời từng chữ số từ trái sang phải.',
      isValid: true,
    };
  }

  if (!/^\d+(\.\d+)?$/.test(cleaned)) {
    return {
      hanzi: '',
      pinyin: '',
      explanationVi: 'Vui lòng chỉ nhập số nguyên hoặc số thập phân dương hợp lệ (ví dụ: 2026, 3.14, 15.8).',
      isValid: false,
    };
  }

  const [intStr, decStr] = cleaned.split('.');
  const intVal = Number(intStr);
  if (!Number.isFinite(intVal) || intVal > 999_999_999) {
    return {
      hanzi: '',
      pinyin: '',
      explanationVi: 'Hỗ trợ chuyển đổi chính xác từ 0 đến 999.999.999.',
      isValid: false,
    };
  }

  if (mode === 'ordinal') {
    const conv = convertIntegerToChinese(intVal, false);
    return {
      hanzi: `第${conv.hanzi}`,
      pinyin: `dì ${conv.pinyin}`,
      explanationVi:
        intVal === 2
          ? 'Số thứ tự ghép 第 (dì) trước số đếm; riêng thứ hai luôn dùng 第二 (dì èr), không dùng 第两.'
          : 'Số thứ tự trong tiếng Trung tạo bằng cách đặt tiền tố 第 (dì) ngay trước số đếm.',
      isValid: true,
    };
  }

  if (mode === 'currency') {
    const yuanConv =
      intVal === 2
        ? { hanzi: '两', pinyin: 'liǎng' }
        : convertIntegerToChinese(intVal, true);
    const paddedDec = (decStr ?? '').slice(0, 2).padEnd(2, '0');
    const jiao = Number(paddedDec[0] ?? '0');
    const fen = Number(paddedDec[1] ?? '0');

    const hParts = [`${yuanConv.hanzi}元`];
    const pParts = [`${yuanConv.pinyin} yuán`];
    const spokenParts = [`${yuanConv.hanzi}块`];

    if (jiao > 0) {
      hParts.push(`${DIGIT_HANZI[jiao]}角`);
      pParts.push(`${DIGIT_PINYIN[jiao]} jiǎo`);
      spokenParts.push(`${DIGIT_HANZI[jiao]}${fen > 0 ? '毛' : ''}`);
    } else if (fen > 0) {
      hParts.push('零');
      pParts.push('líng');
      spokenParts.push('零');
    }

    if (fen > 0) {
      hParts.push(`${DIGIT_HANZI[fen]}分`);
      pParts.push(`${DIGIT_PINYIN[fen]} fēn`);
      spokenParts.push(`${DIGIT_HANZI[fen]}分`);
    }

    return {
      hanzi: hParts.join(''),
      pinyin: pParts.join(' '),
      explanationVi: `Văn viết/hóa đơn dùng 元–角–分. Khẩu ngữ mua sắm hàng ngày thường nói: ${spokenParts.join('')}.`,
      isValid: true,
    };
  }

  const intConv = convertIntegerToChinese(intVal, !decStr);
  if (decStr && decStr.length > 0) {
    const decHanzi = decStr
      .split('')
      .map((ch) => DIGIT_HANZI[Number(ch)])
      .join('');
    const decPinyin = decStr
      .split('')
      .map((ch) => DIGIT_PINYIN[Number(ch)])
      .join(' ');
    return {
      hanzi: `${intConv.hanzi}点${decHanzi}`,
      pinyin: `${intConv.pinyin} diǎn ${decPinyin}`,
      explanationVi: 'Số thập phân đọc phần nguyên bình thường, thêm 点 (diǎn), rồi đọc từng chữ số sau dấu chấm.',
      isValid: true,
    };
  }

  let explanationVi = 'Đọc theo quy tắc gom 4 chữ số của tiếng Trung (个 – 十 – 百 – 千 – 万 – 亿).';
  if (intVal >= 10_000 && intVal < 100_000_000) {
    const wan = Math.floor(intVal / 10_000);
    const rem = intVal % 10_000;
    explanationVi = `Tiếng Trung tách mốc 万 (10.000): ${wan} 万${rem > 0 ? ` + ${rem}` : ''}.`;
  } else if (intVal >= 100_000_000) {
    const yi = Math.floor(intVal / 100_000_000);
    explanationVi = `Tiếng Trung tách mốc 亿 (100 triệu): ${yi} 亿 và phần còn lại theo mốc 万.`;
  } else if (intVal >= 10 && intVal < 20) {
    explanationVi = 'Số từ 10–19 đứng độc lập thường lược chữ 一 ở đầu (ví dụ 15 → 十五).';
  }

  return {
    hanzi: intConv.hanzi,
    pinyin: intConv.pinyin,
    explanationVi,
    isValid: true,
  };
}
