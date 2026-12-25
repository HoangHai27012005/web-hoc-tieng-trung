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

export interface CommonRadicalItem {
  id: string;
  symbol: string;
  viName: string;
  hanziName: string;
  pinyin: string;
  originMeaning: string;
  tip: string;
  examples: RadicalExample[];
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

export const COMMON_RADICALS: CommonRadicalItem[] = [
  {
    id: 'ren',
    symbol: '亻',
    viName: 'Nhân đứng',
    hanziName: '单人旁',
    pinyin: 'rén',
    originMeaning: 'Con người, hành động liên quan đến người',
    tip: 'Thường nằm ở bên trái chữ Hán; biến thể từ chữ 人.',
    examples: [
      { hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn' },
      { hanzi: '他', pinyin: 'tā', meaning: 'Anh ấy' },
      { hanzi: '们', pinyin: 'men', meaning: 'Các, bọn (số nhiều)' },
    ],
  },
  {
    id: 'kou',
    symbol: '口',
    viName: 'Khẩu',
    hanziName: '口字旁',
    pinyin: 'kǒu',
    originMeaning: 'Cái miệng, lời nói, ăn uống, tiếng động',
    tip: 'Nhìn thấy bộ 口 thường gợi ý đến phát âm, ăn uống hoặc từ cảm thán.',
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
    originMeaning: 'Phụ nữ, quan hệ gia đình phía nữ',
    tip: 'Gặp bộ 女 thường liên quan đến mẹ, chị, em gái hoặc chữ 好.',
    examples: [
      { hanzi: '妈', pinyin: 'mā', meaning: 'Mẹ' },
      { hanzi: '她', pinyin: 'tā', meaning: 'Cô ấy' },
      { hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt, đẹp' },
    ],
  },
  {
    id: 'shui',
    symbol: '氵',
    viName: 'Ba chấm thủy',
    hanziName: '三点水',
    pinyin: 'shuǐ',
    originMeaning: 'Nước, chất lỏng, sông biển, rửa ráy',
    tip: 'Gồm 2 nét chấm trên và 1 nét hất từ dưới lên ở bên trái.',
    examples: [
      { hanzi: '没', pinyin: 'méi', meaning: 'Không có' },
      { hanzi: '汉', pinyin: 'hàn', meaning: 'Hán (tiếng Hán)' },
      { hanzi: '洗', pinyin: 'xǐ', meaning: 'Rửa, giặt' },
    ],
  },
  {
    id: 'mu',
    symbol: '木',
    viName: 'Mộc',
    hanziName: '木字旁',
    pinyin: 'mù',
    originMeaning: 'Cây cối, gỗ, đồ vật làm bằng gỗ',
    tip: 'Chữ có bộ 木 thường chỉ loại cây, quả hoặc bàn ghế bằng gỗ.',
    examples: [
      { hanzi: '本', pinyin: 'běn', meaning: 'Quyển (lượng từ)' },
      { hanzi: '杯', pinyin: 'bēi', meaning: 'Cái cốc' },
      { hanzi: '桌', pinyin: 'zhuō', meaning: 'Cái bàn' },
    ],
  },
  {
    id: 'huo',
    symbol: '火',
    viName: 'Hỏa',
    hanziName: '火字旁',
    pinyin: 'huǒ',
    originMeaning: 'Lửa, nhiệt độ, nấu nướng, ánh sáng',
    tip: 'Khi nằm dưới đáy chữ thường biến thành 4 nét chấm (灬).',
    examples: [
      { hanzi: '火', pinyin: 'huǒ', meaning: 'Lửa' },
      { hanzi: '热', pinyin: 'rè', meaning: 'Nóng' },
      { hanzi: '点', pinyin: 'diǎn', meaning: 'Giờ, chút ít' },
    ],
  },
  {
    id: 'xin',
    symbol: '心 / 忄',
    viName: 'Tâm (đứng/nằm)',
    hanziName: '心字底 / 竖心旁',
    pinyin: 'xīn',
    originMeaning: 'Trái tim, cảm xúc, suy nghĩ, tâm trạng',
    tip: 'Nằm bên trái viết thành 忄, nằm bên dưới giữ nguyên dạng 心.',
    examples: [
      { hanzi: '想', pinyin: 'xiǎng', meaning: 'Muốn, nhớ, nghĩ' },
      { hanzi: '忙', pinyin: 'máng', meaning: 'Bận rộn' },
      { hanzi: '您', pinyin: 'nín', meaning: 'Ngài, ông/bà' },
    ],
  },
  {
    id: 'yan',
    symbol: '讠',
    viName: 'Ngôn',
    hanziName: '言字旁',
    pinyin: 'yán',
    originMeaning: 'Lời nói, ngôn ngữ, giao tiếp',
    tip: 'Dạng giản thể viết cực gọn ở bên trái với 2 nét.',
    examples: [
      { hanzi: '说', pinyin: 'shuō', meaning: 'Nói' },
      { hanzi: '话', pinyin: 'huà', meaning: 'Lời nói' },
      { hanzi: '谢', pinyin: 'xiè', meaning: 'Cảm ơn' },
    ],
  },
  {
    id: 'shou',
    symbol: '扌',
    viName: 'Tài gẩy (Thủ)',
    hanziName: '提手旁',
    pinyin: 'shǒu',
    originMeaning: 'Bàn tay, động tác cầm, nắm, đánh, đẩy',
    tip: 'Gặp bộ 扌 gần như chắc chắn là động từ liên quan đến tay.',
    examples: [
      { hanzi: '打', pinyin: 'dǎ', meaning: 'Đánh, gọi (điện)' },
      { hanzi: '找', pinyin: 'zhǎo', meaning: 'Tìm kiếm' },
      { hanzi: '把', pinyin: 'bǎ', meaning: 'Cầm; giới từ 把' },
    ],
  },
  {
    id: 'ri',
    symbol: '日',
    viName: 'Nhật',
    hanziName: '日字旁',
    pinyin: 'rì',
    originMeaning: 'Mặt trời, ngày, thời gian, ánh sáng',
    tip: 'Dáng chữ hẹp và cao, bên trong có 1 nét ngang (khác 目 có 2 nét).',
    examples: [
      { hanzi: '明', pinyin: 'míng', meaning: 'Sáng, ngày mai' },
      { hanzi: '时', pinyin: 'shí', meaning: 'Thời gian' },
      { hanzi: '早', pinyin: 'zǎo', meaning: 'Sớm' },
    ],
  },
  {
    id: 'yue',
    symbol: '月',
    viName: 'Nguyệt',
    hanziName: '月字旁',
    pinyin: 'yuè',
    originMeaning: 'Mặt trăng, tháng; khi làm bộ thủ còn nghĩa thịt/cơ thể',
    tip: 'Nét đầu bên trái là nét phẩy dài, bên trong có 2 nét ngang.',
    examples: [
      { hanzi: '月', pinyin: 'yuè', meaning: 'Tháng, trăng' },
      { hanzi: '朋', pinyin: 'péng', meaning: 'Bạn bè' },
      { hanzi: '服', pinyin: 'fú', meaning: 'Quần áo (yīfu)' },
    ],
  },
  {
    id: 'cao',
    symbol: '艹',
    viName: 'Thảo đầu',
    hanziName: '草字头',
    pinyin: 'cǎo',
    originMeaning: 'Cỏ cây, hoa lá, rau quả, thảo mộc',
    tip: 'Luôn đội ở phía trên đầu chữ, giống hai chồi cỏ nhỏ.',
    examples: [
      { hanzi: '茶', pinyin: 'chá', meaning: 'Trà' },
      { hanzi: '菜', pinyin: 'cài', meaning: 'Rau, món ăn' },
      { hanzi: '花', pinyin: 'huā', meaning: 'Bông hoa' },
    ],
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
