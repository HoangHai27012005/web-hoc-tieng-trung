import { MINI_DICTIONARY } from '../data/miniDictionary';
import type { ActiveTab, HskLevel, VocabWord } from '../types';

export interface AssistantAction {
  label: string;
  tab?: ActiveTab;
  openTutorial?: boolean;
}

export interface AssistantVocabMatch {
  hanzi: string;
  pinyin: string;
  meaning: string;
  hskLevel?: HskLevel;
  example?: string;
}

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
  vocabMatches?: AssistantVocabMatch[];
  source: 'local' | 'gemini';
}

interface AssistantKeywordRule {
  phrase: string;
  weight: number;
}

interface AssistantIntent {
  id: string;
  title: string;
  keywords: AssistantKeywordRule[];
  answer: string;
  actions?: AssistantAction[];
  adminOnly?: boolean;
  isGrammar?: boolean;
}

const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const DEPRECATED_GEMINI_MODELS = new Set(['gemini-2.5-flash', 'gemini-2.0-flash']);

const HANZI_REGEX = /[\u4e00-\u9fff]+/g;

export function normalizeViText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\u4e00-\u9fff\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(text: string): string[] {
  const normalized = normalizeViText(text);
  if (!normalized) {
    return [];
  }
  return normalized.split(' ').filter((token) => token.length > 0);
}

const ASSISTANT_INTENTS: AssistantIntent[] = [
  {
    id: 'greeting',
    title: 'Chào hỏi',
    keywords: [
      { phrase: 'xin chao', weight: 6 },
      { phrase: 'chao ban', weight: 6 },
      { phrase: 'chao', weight: 3 },
      { phrase: 'hello', weight: 5 },
      { phrase: 'hi', weight: 3 },
      { phrase: 'ban la ai', weight: 6 },
      { phrase: 'gioi thieu', weight: 4 },
      { phrase: 'giup duoc gi', weight: 5 },
    ],
    answer:
      'Chào bạn! Mình là Trợ lý HanziQuest.\nBạn có thể hỏi mình bất cứ lúc nào về:\n• Cách bắt đầu từ số 0, phát âm, nét viết & biến điệu\n• Ngữ pháp HSK 1–4 và cấu trúc đề thi HSK 3.0\n• Tra nhanh nghĩa, cách đọc của chữ Hán đang có trong app\n• Cách dùng Flashcard SRS, Lộ trình, Hội thoại, Phòng thi & Đồng bộ.',
    actions: [
      { label: 'Xem hướng dẫn từng bước', openTutorial: true },
      { label: 'Mở Quy tắc đọc', tab: 'rules' },
    ],
  },
  {
    id: 'beginner',
    title: 'Bắt đầu từ số 0',
    keywords: [
      { phrase: 'moi bat dau', weight: 8 },
      { phrase: 'hoc tu dau', weight: 8 },
      { phrase: 'bat dau tu dau', weight: 9 },
      { phrase: 'so 0', weight: 7 },
      { phrase: 'chua biet gi', weight: 8 },
      { phrase: 'nguoi moi', weight: 6 },
      { phrase: 'truoc hsk 1', weight: 8 },
      { phrase: 'nen tang', weight: 5 },
    ],
    answer:
      'Nếu mới bắt đầu từ số 0, bạn cứ đi theo 4 bước nhẹ nhàng này:\n1. Mở mục Quy tắc đọc để nắm 21 thanh mẫu, 36 vận mẫu, 4 thanh điệu và ghép âm.\n2. Học 1 bài ngắn mỗi ngày trong Lộ trình HSK 1 (3.0).\n3. Ôn lại từ bằng Flashcard SRS (chỉ bấm Quên hoặc Nhớ) khoảng 5–10 phút.\n4. Thử đóng vai ở mục Giao tiếp để nghe nói quen tai ngay từ đầu.',
    actions: [
      { label: 'Mở Quy tắc đọc', tab: 'rules' },
      { label: 'Mở Lộ trình HSK', tab: 'roadmap' },
    ],
  },
  {
    id: 'initials',
    title: '21 thanh mẫu',
    keywords: [
      { phrase: 'thanh mau', weight: 8 },
      { phrase: '21 thanh mau', weight: 10 },
      { phrase: 'phu am', weight: 6 },
      { phrase: 'zh ch sh', weight: 7 },
      { phrase: 'z c s', weight: 6 },
      { phrase: 'bat hoi', weight: 5 },
    ],
    answer:
      'Tiếng Trung có 21 thanh mẫu (gần giống phụ âm đầu), chia thành các nhóm dễ nhớ:\n• Âm môi: b, p, m, f\n• Âm đầu lưỡi: d, t, n, l\n• Âm gốc lưỡi: g, k, h\n• Âm mặt lưỡi: j, q, x\n• Âm đầu lưỡi trước: z, c, s\n• Âm đầu lưỡi sau (uốn lưỡi): zh, ch, sh, r\nMẹo nhanh: các âm p, t, k, q, c, ch đều bật hơi mạnh khi đọc.',
    actions: [{ label: 'Luyện 21 thanh mẫu', tab: 'rules' }],
  },
  {
    id: 'finals',
    title: '36 vận mẫu',
    keywords: [
      { phrase: 'van mau', weight: 8 },
      { phrase: '36 van mau', weight: 10 },
      { phrase: 'nguyen am', weight: 6 },
      { phrase: 'an ang', weight: 6 },
      { phrase: 'en eng', weight: 6 },
      { phrase: 'in ing', weight: 6 },
      { phrase: 'am mui', weight: 5 },
    ],
    answer:
      'Hệ thống có 36 vận mẫu (phần vần) gồm:\n• 6 vận mẫu đơn: a, o, e, i, u, ü\n• Vận mẫu kép: ai, ei, ao, ou, ia, ie, ua, uo, üe...\n• Vận mẫu mũi: n (đầu lưỡi) và ng (cuống lưỡi, ngân sâu hơn).\nBạn nên luyện phân biệt cặp an/ang, en/eng, in/ing ngay trong bảng Quy tắc đọc.',
    actions: [{ label: 'Luyện 36 vận mẫu', tab: 'rules' }],
  },
  {
    id: 'combine-jqx',
    title: 'Ghép âm & j/q/x + ü',
    keywords: [
      { phrase: 'ghep am', weight: 8 },
      { phrase: 'j q x', weight: 9 },
      { phrase: 'bo hai cham', weight: 8 },
      { phrase: 'u hai cham', weight: 7 },
      { phrase: 'jqx', weight: 9 },
      { phrase: 'ju qu xu', weight: 9 },
      { phrase: 'cach ghep', weight: 5 },
    ],
    answer:
      'Quy tắc vàng khi ghép âm với ü:\n• Khi j, q, x (và y) đứng trước ü, phải bỏ hai dấu chấm trên đầu: viết là ju, qu, xu, yu nhưng vẫn đọc tròn môi là ü.\n• Khi đi với n, l vẫn giữ nguyên dấu hai chấm để phân biệt: nǚ (nữ) khác nǔ (cố sức), lǜ (xanh lá) khác lù (đường).',
    actions: [{ label: 'Xem bảng ghép âm', tab: 'rules' }],
  },
  {
    id: 'tones',
    title: '4 thanh điệu & thanh nhẹ',
    keywords: [
      { phrase: 'thanh dieu', weight: 8 },
      { phrase: '4 thanh', weight: 8 },
      { phrase: 'bon thanh', weight: 7 },
      { phrase: 'thanh nhe', weight: 8 },
      { phrase: 'khinh thanh', weight: 8 },
      { phrase: 'thanh 1', weight: 5 },
      { phrase: 'thanh 2', weight: 5 },
      { phrase: 'thanh 3', weight: 5 },
      { phrase: 'thanh 4', weight: 5 },
    ],
    answer:
      'Tiếng Trung có 4 thanh chính và thanh nhẹ:\n• Thanh 1 (ā): ngang, cao và đều.\n• Thanh 2 (á): đi lên dứt khoát như dấu sắc.\n• Thanh 3 (ǎ): xuống thấp rồi hơi nhấc nhẹ.\n• Thanh 4 (à): rơi mạnh, ngắn và dứt khoát.\n• Thanh nhẹ (không dấu): đọc nhẹ, ngắn và thấp hơn âm trước (ví dụ: māma, xièxie).',
    actions: [{ label: 'Nghe mẫu thanh điệu', tab: 'rules' }],
  },
  {
    id: 'tone-placement',
    title: 'Quy tắc đặt dấu thanh',
    keywords: [
      { phrase: 'dat dau thanh', weight: 9 },
      { phrase: 'vi tri dau thanh', weight: 9 },
      { phrase: 'ghi dau pinyin', weight: 8 },
      { phrase: 'dau tren dau', weight: 7 },
      { phrase: 'iu ui', weight: 7 },
      { phrase: 'a o e i u', weight: 6 },
    ],
    answer:
      'Thứ tự ưu tiên đặt dấu thanh: a > o > e > i / u / ü.\n• Có a thì luôn đặt lên a (hǎo, tiān).\n• Không có a thì tìm o hoặc e (gěi, guó).\n• Riêng cặp iu và ui đứng cạnh nhau, dấu luôn đặt trên chữ cái đứng sau: liù, duì.\n• Khi đặt dấu lên i thì bỏ chấm tròn trên đầu chữ i.',
    actions: [{ label: 'Mở Quy tắc đọc', tab: 'rules' }],
  },
  {
    id: 'sandhi-yi',
    title: 'Biến điệu chữ 一',
    keywords: [
      { phrase: 'bien dieu yi', weight: 9 },
      { phrase: 'bien dieu chu 一', weight: 10 },
      { phrase: 'chu 一', weight: 8 },
      { phrase: 'bien dieu 一', weight: 10 },
      { phrase: 'doc la yi', weight: 7 },
      { phrase: 'bien dieu', weight: 5 },
      { phrase: '一', weight: 6 },
    ],
    answer:
      'Quy tắc biến điệu chữ 一 (yī):\n• Đứng một mình, đếm số, cuối từ hoặc sau 第: giữ nguyên thanh 1 (yī, dì yī).\n• Đứng trước thanh 4: đổi sang thanh 2 → yí (ví dụ: yí gè, yí yàng).\n• Đứng trước thanh 1, 2, 3: đổi sang thanh 4 → yì (ví dụ: yì tiān, yì qǐ).',
    isGrammar: true,
    actions: [{ label: 'Xem biến điệu đầy đủ', tab: 'rules' }],
  },
  {
    id: 'sandhi-bu',
    title: 'Biến điệu chữ 不',
    keywords: [
      { phrase: 'bien dieu bu', weight: 9 },
      { phrase: 'bien dieu chu 不', weight: 10 },
      { phrase: 'chu 不', weight: 8 },
      { phrase: 'bien dieu 不', weight: 10 },
      { phrase: 'bu shi', weight: 7 },
      { phrase: 'bu dui', weight: 7 },
      { phrase: '不', weight: 6 },
    ],
    answer:
      'Quy tắc biến điệu chữ 不 (bù):\n• Bình thường đọc là bù (thanh 4): bù hǎo, bù chī.\n• Khi đứng ngay trước một âm tiết thanh 4 khác, đổi sang thanh 2 → bú: bú shì, bú duì, bú qù, bú kèqi.',
    isGrammar: true,
    actions: [{ label: 'Xem biến điệu đầy đủ', tab: 'rules' }],
  },
  {
    id: 'sandhi-third',
    title: 'Biến điệu 2 thanh 3 liền nhau',
    keywords: [
      { phrase: '2 thanh 3', weight: 9 },
      { phrase: 'hai thanh 3', weight: 9 },
      { phrase: 'thanh 3 lien nhau', weight: 10 },
      { phrase: 'ni hao doc', weight: 7 },
      { phrase: 'ba thanh 3', weight: 8 },
    ],
    answer:
      'Khi hai âm tiết thanh 3 đứng liền nhau:\n• Chữ đầu tiên đổi cách đọc sang thanh 2, chữ sau giữ nguyên thanh 3.\n• Chữ viết phiên âm gốc vẫn giữ cả hai dấu 3 (nǐ hǎo nhưng đọc là ní hǎo; hěn hǎo đọc là hén hǎo).\n• Nếu 3 thanh 3 liền nhau thì tách cụm theo nghĩa để biến điệu.',
    isGrammar: true,
    actions: [{ label: 'Luyện biến điệu', tab: 'rules' }],
  },
  {
    id: 'strokes-basic',
    title: '8 nét cơ bản',
    keywords: [
      { phrase: '8 net', weight: 9 },
      { phrase: 'tam net', weight: 8 },
      { phrase: 'net co ban', weight: 9 },
      { phrase: 'net chu han', weight: 8 },
      { phrase: 'ngang so phay mac', weight: 8 },
      { phrase: 'hoc net', weight: 6 },
    ],
    answer:
      '8 nét cơ bản cấu tạo nên hầu hết chữ Hán:\n1. Chấm (点 diǎn)\n2. Ngang (横 héng)\n3. Sổ (竖 shù)\n4. Phẩy (撇 piě)\n5. Mác (捺 nà)\n6. Hất (提 tí)\n7. Móc (钩 gōu)\n8. Gập (折 zhé)\nBạn có thể tập vẽ trực tiếp theo ô 米字格 trong mục Luyện viết.',
    actions: [
      { label: 'Mở Quy tắc nét viết', tab: 'rules' },
      { label: 'Mở Luyện viết', tab: 'writing' },
    ],
  },
  {
    id: 'stroke-order',
    title: '7 quy tắc thuận bút',
    keywords: [
      { phrase: 'thuan but', weight: 10 },
      { phrase: '7 quy tac', weight: 8 },
      { phrase: 'bay quy tac', weight: 8 },
      { phrase: 'thu tu net', weight: 9 },
      { phrase: 'quy tac viet', weight: 8 },
      { phrase: 'viet truoc sau', weight: 7 },
    ],
    answer:
      '7 quy tắc thuận bút dễ nhớ nhất:\n1. Ngang trước, sổ sau\n2. Phẩy trước, mác sau\n3. Trên trước, dưới sau\n4. Trái trước, phải sau\n5. Ngoài trước, trong sau\n6. Vào trước, đóng sau (khung đóng cuối cùng)\n7. Giữa trước, hai bên sau (với chữ đối xứng như 小, 水).',
    actions: [{ label: 'Tập viết ngay', tab: 'writing' }],
  },
  {
    id: 'radicals',
    title: 'Bộ thủ chữ Hán',
    keywords: [
      { phrase: 'bo thu', weight: 9 },
      { phrase: 'nho chu han', weight: 7 },
      { phrase: 'phan tich chu han', weight: 8 },
      { phrase: '214 bo thu', weight: 9 },
      { phrase: 'meo nho chu', weight: 6 },
    ],
    answer:
      'Bộ thủ giúp bạn đoán nghĩa và nhớ chữ nhanh hơn gấp nhiều lần:\n• 亻(nhân đứng): liên quan đến con người (你, 他, 们)\n• 氵(ba chấm thủy): liên quan đến nước (河, 海, 洗)\n• 口 (khẩu): miệng, nói hoặc ăn (吃, 喝, 叫)\n• 讠(ngôn): lời nói, ngôn ngữ (说, 话, 语)\n• 艹 (thảo đầu): cây cối, hoa cỏ (茶, 花, 草).',
    actions: [{ label: 'Mở Luyện viết', tab: 'writing' }],
  },
  {
    id: 'grammar-de',
    title: 'Phân biệt 的 / 地 / 得',
    keywords: [
      { phrase: '的', weight: 8 },
      { phrase: '地', weight: 8 },
      { phrase: '得', weight: 8 },
      { phrase: 'ba chu de', weight: 9 },
      { phrase: 'phan biet de', weight: 8 },
      { phrase: 'de khac nhau', weight: 8 },
    ],
    answer:
      'Cả 3 đều đọc nhẹ là de, phân biệt cực dễ theo vị trí đứng sau:\n• 的 + Danh từ: chỉ sở hữu / bổ nghĩa (我的书 — sách của tôi, 好喝的茶).\n• 地 + Động từ: chỉ cách thức làm gì (慢慢地说 — nói một cách từ từ).\n• Động từ / Tính từ + 得 + Bổ ngữ mức độ: (跑得很快 — chạy rất nhanh).',
    isGrammar: true,
    actions: [{ label: 'Ôn ngữ pháp trong Lộ trình', tab: 'roadmap' }],
  },
  {
    id: 'grammar-er-liang',
    title: 'Phân biệt 二 và 两',
    keywords: [
      { phrase: '二', weight: 9 },
      { phrase: '两', weight: 9 },
      { phrase: 'er va liang', weight: 10 },
      { phrase: 'phan biet er', weight: 9 },
      { phrase: 'phan biet liang', weight: 9 },
      { phrase: 'phan biet hai', weight: 7 },
      { phrase: 'so hai', weight: 6 },
    ],
    answer:
      'Mẹo phân biệt nhanh 二 (èr) và 两 (liǎng):\n• Dùng 二 khi đếm số, đọc dãy số, số thứ tự hoặc hàng chục/đơn vị: 一二三, 第二 (thứ hai), 十二 (12), 二十 (20).\n• Dùng 两 trước lượng từ và chỉ số lượng cụ thể: 两个人 (2 người), 两杯茶 (2 ly trà), 两点 (2 giờ).\n• Với 百/千/万: hay nói 两千, 两万; riêng 百 có thể dùng 二百 hoặc 两百.',
    isGrammar: true,
    actions: [{ label: 'Mở Lộ trình HSK', tab: 'roadmap' }],
  },
  {
    id: 'grammar-hui-neng-keyi',
    title: 'Phân biệt 会 / 能 / 可以',
    keywords: [
      { phrase: '会', weight: 8 },
      { phrase: '能', weight: 8 },
      { phrase: '可以', weight: 8 },
      { phrase: 'hui neng keyi', weight: 10 },
      { phrase: 'phan biet co the', weight: 8 },
      { phrase: 'neng va keyi', weight: 9 },
    ],
    answer:
      'Cả 3 đều dịch là "có thể / biết", nhưng sắc thái khác nhau:\n• 会 (huì): kỹ năng phải học mới biết (我会说汉语) hoặc dự đoán khả năng xảy ra.\n• 能 (néng): có đủ năng lực, điều kiện thực tế (我今天能来 — hôm nay tôi đến được).\n• 可以 (kěyǐ): được phép, xin phép hoặc gợi ý (这里可以拍照吗？).',
    isGrammar: true,
    actions: [{ label: 'Luyện hội thoại thực tế', tab: 'conversation' }],
  },
  {
    id: 'grammar-youdian-yidian',
    title: 'Phân biệt 有点儿 / 一点儿',
    keywords: [
      { phrase: '有点儿', weight: 9 },
      { phrase: '一点儿', weight: 9 },
      { phrase: 'youdian', weight: 9 },
      { phrase: 'yidian', weight: 9 },
      { phrase: 'mot chut', weight: 6 },
    ],
    answer:
      'Hai cụm này khác cả vị trí lẫn sắc thái:\n• 有点儿 + Tính từ (hay mang ý chê nhẹ/không mong muốn): 今天有点儿冷 (hôm nay hơi lạnh).\n• Tính từ + 一点儿 (so sánh, khuyên nhẹ): 便宜一点儿吧 (rẻ hơn chút đi).\n• 一点儿 + Danh từ (một ít): 我想喝一点儿水.',
    isGrammar: true,
  },
  {
    id: 'grammar-le',
    title: 'Cách dùng chữ 了',
    keywords: [
      { phrase: '了', weight: 8 },
      { phrase: 'chu le', weight: 9 },
      { phrase: 'tro tu le', weight: 9 },
      { phrase: 'le 1 le 2', weight: 9 },
    ],
    answer:
      'Chữ 了 (le) có 2 vai trò chính:\n1. Đứng ngay sau động từ (了1): hành động đã hoàn thành (我买了两本书 — tôi đã mua 2 quyển sách).\n2. Đứng cuối câu (了2): báo sự thay đổi trạng thái mới (下雨了 — trời đổ mưa rồi; 我会说汉语了 — tôi biết nói rồi).\nLưu ý: khi phủ định quá khứ dùng 没(有) + Động từ và bỏ 了.',
    isGrammar: true,
  },
  {
    id: 'grammar-ba',
    title: 'Câu chữ 把',
    keywords: [
      { phrase: '把', weight: 9 },
      { phrase: 'cau chu ba', weight: 10 },
      { phrase: 'ba zi ju', weight: 9 },
      { phrase: 'dung chu ba', weight: 8 },
    ],
    answer:
      'Câu chữ 把 nhấn mạnh việc tác động và làm thay đổi trạng thái/vị trí của một vật xác định:\nCấu trúc: Chủ ngữ + 把 + Tân ngữ + Động từ + Thành phần khác.\nVí dụ: 请把门关上。(Hãy đóng cửa lại.)\nLưu ý: động từ sau 把 không đứng trơ trọi một mình, thường phải kèm 了, 完, 到, 在, 给 hoặc kết quả.',
    isGrammar: true,
  },
  {
    id: 'grammar-bei',
    title: 'Câu bị động chữ 被',
    keywords: [
      { phrase: '被', weight: 9 },
      { phrase: 'cau bi dong', weight: 10 },
      { phrase: 'cau chu bei', weight: 10 },
      { phrase: 'bi dong', weight: 7 },
    ],
    answer:
      'Câu chữ 被 dùng diễn tả ý bị động (bị/được làm gì):\nCấu trúc: Đối tượng chịu tác động + 被 + (Tác nhân) + Động từ + Thành phần khác.\nVí dụ: 我的手机被弟弟拿走了。(Điện thoại tôi bị em trai lấy mất rồi.)\nTrong khẩu ngữ thân mật cũng hay dùng 叫 hoặc 让 thay cho 被.',
    isGrammar: true,
  },
  {
    id: 'hsk4-renhe',
    title: 'Ngữ pháp 任何',
    keywords: [
      { phrase: '任何', weight: 10 },
      { phrase: 'renhe', weight: 10 },
      { phrase: 'bat ky', weight: 7 },
    ],
    answer:
      '任何 (rènhé — bất kỳ) thường đứng trước danh từ, hay kết hợp với 都 hoặc 也:\n• Khẳng định: 任何时间都可以。(Thời gian nào cũng được.)\n• Phủ định: 我没有任何问题。(Tôi không có bất kỳ vấn đề nào.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-yaoshi',
    title: 'Ngữ pháp 要是...就...',
    keywords: [
      { phrase: '要是', weight: 10 },
      { phrase: 'yaoshi', weight: 10 },
      { phrase: 'yaoshi jiu', weight: 10 },
      { phrase: 'neu thi', weight: 7 },
    ],
    answer:
      '要是……就…… (yàoshi... jiù... — nếu... thì...) dùng nhiều trong giao tiếp tự nhiên, gần nghĩa với 如果……就…….\nVí dụ: 要是明天下雨，我们就不去公园了。(Nếu mai trời mưa thì chúng ta không đi công viên nữa.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-suizhe',
    title: 'Ngữ pháp 随着',
    keywords: [
      { phrase: '随着', weight: 10 },
      { phrase: 'suizhe', weight: 10 },
      { phrase: 'cung voi', weight: 7 },
      { phrase: 'theo da', weight: 7 },
    ],
    answer:
      '随着 (suízhe — cùng với / theo đà) nêu sự thay đổi của sự vật đi kèm một điều kiện biến đổi:\nCấu trúc: 随着 + Danh từ/Cụm biến đổi, Chủ ngữ + Thay đổi.\nVí dụ: 随着时间的发展，生活越来越方便。(Theo thời gian, cuộc sống ngày càng tiện lợi.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-jiran',
    title: 'Ngữ pháp 既然...就...',
    keywords: [
      { phrase: '既然', weight: 10 },
      { phrase: 'jiran', weight: 10 },
      { phrase: 'da thi', weight: 6 },
    ],
    answer:
      '既然……就…… (jìrán... jiù... — đã... thì...) dùng khi vế trước là sự thật đã biết, vế sau đưa ra kết luận hoặc gợi ý:\nVí dụ: 既然你不想去，就在家休息吧。(Đã không muốn đi thì ở nhà nghỉ đi.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-buguan',
    title: 'Ngữ pháp 不管...都...',
    keywords: [
      { phrase: '不管', weight: 10 },
      { phrase: 'buguan', weight: 10 },
      { phrase: 'bat ke', weight: 7 },
      { phrase: 'du the nao', weight: 7 },
    ],
    answer:
      '不管……都…… (bùguǎn... dōu... — bất kể... đều...) nhấn mạnh kết quả không đổi trong mọi điều kiện:\nVí dụ: 不管多忙，我每天都会学汉语。(Bất kể bận đến đâu, mỗi ngày tôi đều học tiếng Trung.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-jinguan',
    title: 'Ngữ pháp 尽管...但是...',
    keywords: [
      { phrase: '尽管', weight: 10 },
      { phrase: 'jinguan', weight: 10 },
      { phrase: 'mac du', weight: 7 },
      { phrase: 'cho du', weight: 6 },
    ],
    answer:
      '尽管……但是/还是…… (jǐnguǎn... dànshì/háishi... — tuy rằng/mặc dù... nhưng...) nhấn mạnh sự đối lập thực tế:\nVí dụ: 尽管天气很冷，他还是坚持跑步。(Mặc dù trời rất lạnh, anh ấy vẫn kiên trì chạy bộ.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-bujin',
    title: 'Ngữ pháp 不仅...而且...',
    keywords: [
      { phrase: '不仅', weight: 10 },
      { phrase: 'bujin', weight: 10 },
      { phrase: '不仅 而且', weight: 10 },
      { phrase: 'khong nhung ma con', weight: 9 },
    ],
    answer:
      '不仅……而且…… (bùjǐn... érqiě... — không những... mà còn...) nối hai vế bổ sung mức độ tăng tiến:\nVí dụ: 她不仅汉语说得好，而且写字也很漂亮。(Cô ấy không những nói tiếng Trung hay mà viết chữ cũng đẹp.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-youyu',
    title: 'Ngữ pháp 由于',
    keywords: [
      { phrase: '由于', weight: 10 },
      { phrase: 'youyu', weight: 10 },
      { phrase: 'do boi vi', weight: 7 },
    ],
    answer:
      '由于 (yóuyú — do / bởi vì) mang sắc thái trang trọng hơn 因为, thường đứng ở đầu câu nguyên nhân và hay đi với 因此/所以:\nVí dụ: 由于下大雨，航班推迟了。(Do mưa lớn, chuyến bay bị hoãn.)',
    isGrammar: true,
  },
  {
    id: 'hsk4-tongguo',
    title: 'Ngữ pháp 通过',
    keywords: [
      { phrase: '通过', weight: 10 },
      { phrase: 'tongguo', weight: 10 },
      { phrase: 'thong qua', weight: 7 },
    ],
    answer:
      '通过 (tōngguò) có 3 nghĩa hay gặp:\n1. Đi qua nơi nào: 通过这个路口.\n2. Nhờ vào/thông qua cách nào: 通过练习，我进步很快。\n3. Thi đỗ / được thông qua: 我通过了HSK考试。',
    isGrammar: true,
  },
  {
    id: 'hsk4-yiwei',
    title: 'Ngữ pháp 以...为...',
    keywords: [
      { phrase: '以 为', weight: 9 },
      { phrase: 'yi wei', weight: 8 },
      { phrase: 'lay lam', weight: 8 },
      { phrase: '以', weight: 6 },
    ],
    answer:
      'Cấu trúc 以 A 为 B mang nghĩa "lấy A làm B" hoặc "coi A là B", thường dùng trong văn viết HSK 4:\nVí dụ: 我们以用户为中心。(Chúng tôi lấy người dùng làm trung tâm.) / 他以学习为乐。(Anh ấy lấy việc học làm niềm vui.)',
    isGrammar: true,
  },
  {
    id: 'exam-hsk1',
    title: 'Cấu trúc đề thi HSK 1 (3.0)',
    keywords: [
      { phrase: 'hsk 1', weight: 8 },
      { phrase: 'hsk1', weight: 8 },
      { phrase: 'de thi hsk 1', weight: 10 },
      { phrase: 'cau truc hsk 1', weight: 10 },
      { phrase: '40 cau', weight: 7 },
    ],
    answer:
      'Cấu trúc đề HSK 1 (chuẩn 3.0):\n• Tổng: 40 câu · khoảng 40 phút.\n• Tập trung nền tảng nghe hiểu và đọc hiểu cơ bản với 500 từ vựng sơ cấp 1.\nBạn có thể làm thử ngay trong Phòng thi HSK.',
    actions: [{ label: 'Vào Phòng thi HSK', tab: 'exam' }],
  },
  {
    id: 'exam-hsk2',
    title: 'Cấu trúc đề thi HSK 2 (3.0)',
    keywords: [
      { phrase: 'hsk 2', weight: 8 },
      { phrase: 'hsk2', weight: 8 },
      { phrase: 'de thi hsk 2', weight: 10 },
      { phrase: 'cau truc hsk 2', weight: 10 },
      { phrase: '60 cau', weight: 7 },
    ],
    answer:
      'Cấu trúc đề HSK 2 (chuẩn 3.0):\n• Tổng: 60 câu.\n• Kiểm tra kỹ năng nghe hiểu hội thoại ngắn và đọc hiểu tình huống sinh hoạt hằng ngày.\n• Tích lũy từ vựng ở bậc 2 chuẩn mới khoảng 1.272 từ.',
    actions: [{ label: 'Vào Phòng thi HSK', tab: 'exam' }],
  },
  {
    id: 'exam-hsk3',
    title: 'Cấu trúc đề thi HSK 3 (3.0)',
    keywords: [
      { phrase: 'hsk 3', weight: 8 },
      { phrase: 'hsk3', weight: 8 },
      { phrase: 'de thi hsk 3', weight: 10 },
      { phrase: 'cau truc hsk 3', weight: 10 },
      { phrase: '70 cau', weight: 5 },
    ],
    answer:
      'Cấu trúc đề HSK 3 (chuẩn 3.0):\n• Tổng: 70 câu.\n• Mở rộng sang giao tiếp học tập, du lịch và công việc cơ bản, kèm phần viết ngắn.\n• Nên kết hợp ôn lộ trình hằng ngày và nghe điền từ.',
    actions: [{ label: 'Vào Phòng thi HSK', tab: 'exam' }],
  },
  {
    id: 'exam-hsk4',
    title: 'Cấu trúc đề thi HSK 4 (3.0)',
    keywords: [
      { phrase: 'hsk 4', weight: 9 },
      { phrase: 'hsk4', weight: 9 },
      { phrase: 'de thi hsk 4', weight: 11 },
      { phrase: 'cau truc hsk 4', weight: 11 },
      { phrase: 'nhin tranh', weight: 7 },
      { phrase: '80 chu', weight: 8 },
    ],
    answer:
      'Cấu trúc đề HSK 4 (chuẩn 3.0):\n• Tổng: 70 câu.\n• Nghe hiểu: 32 câu.\n• Đọc hiểu: 32 câu.\n• Viết: 6 câu (gồm 5 câu nhìn tranh đặt câu và 1 đoạn văn ngắn khoảng 80 chữ).\nMẹo: ôn chắc từ khóa nối câu như 要是, 既然, 不管, 尽管, 随着, 不仅.',
    actions: [
      { label: 'Mở Phòng thi HSK', tab: 'exam' },
      { label: 'Mở Lộ trình HSK', tab: 'roadmap' },
    ],
  },
  {
    id: 'exam-hsk5',
    title: 'Cấu trúc đề thi HSK 5 (3.0)',
    keywords: [
      { phrase: 'hsk 5', weight: 9 },
      { phrase: 'hsk5', weight: 9 },
      { phrase: 'de thi hsk 5', weight: 11 },
      { phrase: 'cau truc hsk 5', weight: 11 },
      { phrase: '72 cau', weight: 8 },
      { phrase: '200 chu', weight: 8 },
    ],
    answer:
      'Cấu trúc đề HSK 5 (chuẩn 3.0):\n• Tổng: 72 câu.\n• Nghe hiểu: 35 câu.\n• Đọc hiểu: 35 câu.\n• Viết: 2 đoạn văn (khoảng 100 chữ và 200 chữ).\nMẹo: luyện tốc độ đọc lướt ý chính và viết bố cục rõ mở - thân - kết.',
    actions: [{ label: 'Mở Phòng thi HSK', tab: 'exam' }],
  },
  {
    id: 'exam-hsk6',
    title: 'Cấu trúc đề thi HSK 6 (3.0)',
    keywords: [
      { phrase: 'hsk 6', weight: 9 },
      { phrase: 'hsk6', weight: 9 },
      { phrase: 'de thi hsk 6', weight: 11 },
      { phrase: 'cau truc hsk 6', weight: 11 },
      { phrase: '82 cau', weight: 8 },
    ],
    answer:
      'Cấu trúc đề HSK 6 (chuẩn 3.0):\n• Tổng: 82 câu.\n• Yêu cầu đọc nhanh bài dài, nghe nắm sắc thái và viết mạch lạc ở trình độ cao.\nHãy duy trì thói quen đọc bài và luyện nghe đều mỗi ngày.',
    actions: [{ label: 'Mở Phòng thi HSK', tab: 'exam' }],
  },
  {
    id: 'exam-hskk',
    title: 'Thi nói HSKK 3–6',
    keywords: [
      { phrase: 'hskk', weight: 10 },
      { phrase: 'thi noi', weight: 9 },
      { phrase: 'khau ngu', weight: 7 },
      { phrase: 'hskk 3', weight: 10 },
      { phrase: 'hskk 4', weight: 10 },
      { phrase: 'hskk 5', weight: 10 },
      { phrase: 'hskk 6', weight: 10 },
    ],
    answer:
      'Ở chuẩn HSK 3.0, kỹ năng Nói (HSKK) được kết nối chặt với cấp 3–6:\n• Thường gồm các dạng nghe nhắc lại, trả lời câu hỏi ngắn, miêu tả tranh và trình bày quan điểm.\n• Bạn có thể luyện phản xạ nói hằng ngày trong mục Giao tiếp (đóng vai) và nghe nhại theo giọng đọc trong app.',
    actions: [
      { label: 'Mở Giao tiếp', tab: 'conversation' },
      { label: 'Mở Phòng thi HSK', tab: 'exam' },
    ],
  },
  {
    id: 'app-srs',
    title: 'Cách dùng Flashcard SRS',
    keywords: [
      { phrase: 'flashcard', weight: 9 },
      { phrase: 'srs', weight: 10 },
      { phrase: 'quen nho', weight: 9 },
      { phrase: 'nut quen', weight: 8 },
      { phrase: 'nut nho', weight: 8 },
      { phrase: 'lich on', weight: 8 },
      { phrase: 'the tu', weight: 7 },
    ],
    answer:
      'Flashcard SRS giúp bạn ôn từ đúng lúc sắp quên mà cực kỳ đơn giản:\n• Nhìn chữ Hán, nhẩm nghĩa và cách đọc rồi chạm thẻ để lật mặt sau.\n• Chỉ có 2 nút chọn: Quên (xếp lịch ôn lại sớm) và Nhớ (kéo giãn dần khoảng cách ngày ôn).\n• Mẹo: mỗi ngày chỉ cần dọn hết thẻ đến hạn là nhớ từ rất bền.',
    actions: [{ label: 'Mở Flashcard SRS', tab: 'flashcards' }],
  },
  {
    id: 'app-nav',
    title: 'Thanh điều hướng & phân trang ngang',
    keywords: [
      { phrase: 'dieu huong', weight: 8 },
      { phrase: 'thanh menu', weight: 8 },
      { phrase: 'phan trang', weight: 9 },
      { phrase: 'chuyen trang', weight: 7 },
      { phrase: 'vuot ngang', weight: 8 },
      { phrase: 'thanh ngang', weight: 7 },
    ],
    answer:
      'Các mục học được xếp gọn trên thanh điều hướng ngang (trên điện thoại nằm sát cạnh dưới, trên máy tính ở thanh trên/bên) để bạn chuyển nhanh chỉ 1 chạm.\nKhi danh sách từ hoặc bài học dài, bạn có thể bấm nút phân trang ngang hoặc vuốt để xem các trang tiếp theo.',
    actions: [{ label: 'Mở Tổng quan', tab: 'dashboard' }],
  },
  {
    id: 'app-writing',
    title: 'Luyện viết & Chính tả',
    keywords: [
      { phrase: 'luyen viet', weight: 9 },
      { phrase: 'chinh ta', weight: 9 },
      { phrase: 'o mi tu', weight: 9 },
      { phrase: '米字格', weight: 10 },
      { phrase: 'tap viet', weight: 8 },
    ],
    answer:
      'Mục Luyện viết có ô vuông chuẩn 米字格 giúp bạn căn đúng bố cục chữ Hán:\n• Hỗ trợ vẽ theo mẫu để quen tay, sau đó ẩn mẫu để tự nhớ nét.\n• Có thêm chế độ chính tả: nghe đọc và tự viết lại từ vừa học.\nDùng chuột hoặc chạm ngón tay trên điện thoại đều mượt.',
    actions: [{ label: 'Mở Luyện viết', tab: 'writing' }],
  },
  {
    id: 'app-conversation',
    title: 'Hội thoại & Nhập vai',
    keywords: [
      { phrase: 'hoi thoai', weight: 9 },
      { phrase: 'nhap vai', weight: 9 },
      { phrase: 'dong vai', weight: 9 },
      { phrase: 'giao tiep', weight: 8 },
      { phrase: 'roleplay', weight: 9 },
    ],
    answer:
      'Mục Giao tiếp có 2 cách luyện rất cuốn:\n• Nhập vai: trò chuyện theo tình huống thật và chọn câu đáp tự nhiên nhất kèm góp ý chi tiết.\n• Hội thoại theo bài: nghe từng câu, bật tắt phiên âm và chạm vào từ gạch chân để xem nghĩa ngay.',
    actions: [{ label: 'Mở Giao tiếp', tab: 'conversation' }],
  },
  {
    id: 'app-roadmap',
    title: 'Lộ trình HSK & Đặt ngày thi',
    keywords: [
      { phrase: 'lo trinh', weight: 9 },
      { phrase: 'ngay thi', weight: 9 },
      { phrase: 'muc tieu thi', weight: 9 },
      { phrase: 'dem nguoc', weight: 8 },
      { phrase: 'tong quan', weight: 6 },
    ],
    answer:
      'Bạn có thể chọn cấp HSK muốn theo đuổi trong mục Lộ trình và học lần lượt từng ngày.\nĐể tạo động lực, hãy vào Tổng quan và đặt ngày thi dự kiến — hệ thống sẽ hiện đếm ngược ngày thi ngay trên màn hình chính.',
    actions: [
      { label: 'Mở Lộ trình', tab: 'roadmap' },
      { label: 'Mở Tổng quan', tab: 'dashboard' },
    ],
  },
  {
    id: 'app-exam',
    title: 'Phòng thi HSK',
    keywords: [
      { phrase: 'phong thi', weight: 9 },
      { phrase: 'thi thu', weight: 9 },
      { phrase: 'lam de', weight: 8 },
      { phrase: 'nop bai', weight: 7 },
      { phrase: 'cham diem', weight: 7 },
    ],
    answer:
      'Phòng thi HSK mô phỏng đầy đủ trải nghiệm làm đề theo chuẩn HSK 3.0:\n• Có đồng hồ đếm ngược, phân chia phần Nghe, Đọc, Viết rõ ràng.\n• Nộp bài xong xem ngay điểm số, đáp án đúng và giải thích dễ hiểu cho từng câu.',
    actions: [{ label: 'Mở Phòng thi', tab: 'exam' }],
  },
  {
    id: 'app-listening',
    title: 'Luyện nghe & Điền từ',
    keywords: [
      { phrase: 'luyen nghe', weight: 9 },
      { phrase: 'dien tu', weight: 8 },
      { phrase: 'nghe hieu', weight: 8 },
      { phrase: 'toc do doc', weight: 8 },
      { phrase: 'giong doc', weight: 8 },
      { phrase: 'phat am', weight: 6 },
    ],
    answer:
      'Trong mục Luyện nghe, bạn sẽ nghe từng câu thoại và chọn/điền từ còn thiếu để rèn tai bắt từ khóa.\nMẹo: bạn có thể chỉnh tốc độ đọc chậm hơn hoặc chọn giọng Nam/Nữ tự nhiên trong mục Cài đặt.',
    actions: [
      { label: 'Mở Luyện nghe', tab: 'listening' },
      { label: 'Chỉnh giọng đọc', tab: 'settings' },
    ],
  },
  {
    id: 'app-import',
    title: 'Nhập tài liệu PDF / Ảnh OCR',
    keywords: [
      { phrase: 'nhap tu', weight: 8 },
      { phrase: 'pdf', weight: 8 },
      { phrase: 'ocr', weight: 10 },
      { phrase: 'quet anh', weight: 9 },
      { phrase: 'quet tai lieu', weight: 9 },
      { phrase: 'them bai hoc', weight: 7 },
    ],
    answer:
      'Bạn có thể đưa bài học hoặc sách giấy vào HanziQuest bằng mục Nhập liệu:\n• Tải ảnh chụp trang sách, tệp PDF hoặc dán đoạn văn tiếng Trung.\n• Chọn lại các từ muốn lưu rồi thêm thẳng vào kho ôn tập Flashcard.',
    actions: [{ label: 'Mở Nhập liệu', tab: 'import' }],
  },
  {
    id: 'app-friends',
    title: 'Bạn bè & Nhóm học',
    keywords: [
      { phrase: 'ban be', weight: 9 },
      { phrase: 'ket ban', weight: 9 },
      { phrase: 'nhom hoc', weight: 9 },
      { phrase: 'ma ket ban', weight: 9 },
      { phrase: 'chia se', weight: 6 },
    ],
    answer:
      'Học cùng bạn bè sẽ dễ giữ lửa hơn nhiều:\n• Mở mục Bạn bè để lấy mã kết bạn hoặc gửi liên kết mời bạn.\n• Xem chuỗi điểm danh của nhau để nhắc nhở ôn bài mỗi ngày.',
    actions: [{ label: 'Mở Bạn bè', tab: 'friends' }],
  },
  {
    id: 'app-sync',
    title: 'Đăng nhập & Đồng bộ 2 thiết bị',
    keywords: [
      { phrase: 'dang nhap', weight: 8 },
      { phrase: 'dong bo', weight: 9 },
      { phrase: '2 thiet bi', weight: 10 },
      { phrase: 'hai thiet bi', weight: 9 },
      { phrase: 'dien thoai may tinh', weight: 9 },
      { phrase: 'luu tien do', weight: 8 },
      { phrase: 'dam may', weight: 7 },
      { phrase: 'tai khoan', weight: 6 },
    ],
    answer:
      'Để học liền mạch trên cả điện thoại lẫn máy tính:\n• Hãy đăng nhập tài khoản ở mục Bạn bè hoặc biểu tượng tài khoản.\n• Toàn bộ từ vựng đã học, lịch ôn Flashcard, chuỗi điểm danh và bài đã hoàn thành sẽ tự động lưu trên mây để đồng bộ giữa 2 thiết bị.',
    actions: [{ label: 'Mở Đồng bộ & Bạn bè', tab: 'friends' }],
  },
  {
    id: 'app-theme',
    title: 'Đổi giao diện Sáng / Đọc sách / Tối',
    keywords: [
      { phrase: 'giao dien', weight: 8 },
      { phrase: 'doc sach', weight: 8 },
      { phrase: 'mau toi', weight: 8 },
      { phrase: 'dark mode', weight: 9 },
      { phrase: 'doi mau', weight: 8 },
      { phrase: 'bao ve mat', weight: 7 },
      { phrase: 'nen giay', weight: 8 },
    ],
    answer:
      'HanziQuest hỗ trợ 3 chế độ nhìn dịu mắt:\n• Sáng: rõ nét cho ban ngày.\n• Đọc sách: nền giấy ấm áp, rất êm mắt khi đọc chữ Hán lâu.\n• Màu tối: dịu nhẹ khi ôn bài buổi tối.\nBạn có thể đổi ngay trong mục Cài đặt.',
    actions: [{ label: 'Mở Cài đặt giao diện', tab: 'settings' }],
  },
  {
    id: 'app-gemini',
    title: 'Cấu hình Gemini AI Key',
    keywords: [
      { phrase: 'gemini', weight: 9 },
      { phrase: 'api key', weight: 9 },
      { phrase: 'key ai', weight: 9 },
      { phrase: 'bat ai', weight: 8 },
      { phrase: 'cau hinh ai', weight: 9 },
    ],
    answer:
      'Trợ lý nhanh mặc định luôn miễn phí và chạy ngay cả khi mất mạng.\nNếu muốn trò chuyện sâu hơn với Gemini AI hoặc quét ảnh thông minh, bạn chỉ cần mở mục Cài đặt → nhập khóa Gemini của riêng bạn rồi bấm Kiểm tra kết nối. Khóa chỉ lưu riêng trên trình duyệt của bạn.',
    actions: [{ label: 'Mở Cài đặt AI', tab: 'settings' }],
  },
  {
    id: 'app-tutorial',
    title: 'Xem lại hướng dẫn sử dụng',
    keywords: [
      { phrase: 'huong dan', weight: 9 },
      { phrase: 'tutorial', weight: 10 },
      { phrase: 'xem lai huong dan', weight: 11 },
      { phrase: 'cach dung app', weight: 9 },
      { phrase: 'su dung app', weight: 8 },
      { phrase: 'tour', weight: 7 },
    ],
    answer:
      'Bạn có thể mở lại phần hướng dẫn từng bước bất cứ lúc nào để nắm nhanh tất cả khu vực học trong HanziQuest. Bấm nút bên dưới để xem ngay nhé!',
    actions: [
      { label: 'Mở hướng dẫn từng bước', openTutorial: true },
      { label: 'Mở Cài đặt', tab: 'settings' },
    ],
  },
  {
    id: 'app-streak',
    title: 'Chuỗi điểm danh & Huy hiệu',
    keywords: [
      { phrase: 'diem danh', weight: 9 },
      { phrase: 'chuoi ngay', weight: 9 },
      { phrase: 'streak', weight: 9 },
      { phrase: 'huy hieu', weight: 9 },
      { phrase: 'xp', weight: 8 },
      { phrase: 'level', weight: 8 },
      { phrase: 'cap do', weight: 7 },
    ],
    answer:
      'HanziQuest tập trung vào thói quen thực chất nên không dùng điểm XP hay thanh Level.\nThay vào đó, app ghi nhận:\n• Chuỗi điểm danh hằng ngày khi bạn vào học đều đặn.\n• Huy hiệu thành tích khi hoàn thành hội thoại, nhập vai, lộ trình hoặc cột mốc từ vựng.',
    actions: [{ label: 'Xem Tổng quan', tab: 'dashboard' }],
  },
  {
    id: 'admin-overview',
    title: 'Hướng dẫn khu vực Quản trị',
    adminOnly: true,
    keywords: [
      { phrase: 'quan tri', weight: 9 },
      { phrase: 'admin', weight: 9 },
      { phrase: 'phat hanh', weight: 9 },
      { phrase: 'kho tai lieu', weight: 9 },
      { phrase: 'quan ly tai khoan', weight: 9 },
    ],
    answer:
      'Ở chế độ Quản trị, bạn có 4 khu vực chính:\n• Kho tài liệu mặc định: biên tập và phát hành từ vựng, hội thoại, nhập vai, đề thi.\n• Nhập liệu & OCR: trích xuất nhanh học liệu từ ảnh/PDF.\n• Quản lý tài khoản: theo dõi người học và quyền truy cập.\n• Cài đặt: chuyển xem thử góc nhìn học viên hoặc mở lại hướng dẫn.',
    actions: [
      { label: 'Mở Kho tài liệu', tab: 'manager' },
      { label: 'Mở Quản lý tài khoản', tab: 'accounts' },
      { label: 'Xem hướng dẫn Quản trị', openTutorial: true },
    ],
  },
];

function extractHanziTerms(text: string): string[] {
  const matches = text.match(HANZI_REGEX);
  if (!matches) {
    return [];
  }
  const unique = new Set<string>();
  for (const item of matches) {
    const trimmed = item.trim();
    if (trimmed) {
      unique.add(trimmed);
    }
  }
  return Array.from(unique);
}

function isLikelyDictionaryQuery(rawQuestion: string, normalizedQuestion: string): boolean {
  const hanziTerms = extractHanziTerms(rawQuestion);
  if (hanziTerms.length > 0 && normalizedQuestion.length <= 28) {
    return true;
  }
  const lookupPhrases = [
    'nghia la gi',
    'co nghia la',
    'co nghia gi',
    'tra tu',
    'tu nay nghia',
    'cach doc',
    'doc la gi',
    'pinyin cua',
    'tieng trung la',
    'la tu gi',
    'dich tu',
    'nghia cua',
  ];
  return lookupPhrases.some((phrase) => normalizedQuestion.includes(phrase));
}

function extractVietnameseSearchKeyword(normalizedQuestion: string): string | null {
  const patterns = [
    /(?:tra tu|nghia cua|pinyin cua|dich tu|tieng trung la|tieng trung)\s+(.+)$/,
    /^(.+?)\s+(?:nghia la gi|co nghia la gi|co nghia gi|doc la gi|la tu gi)$/,
  ];
  for (const pattern of patterns) {
    const match = normalizedQuestion.match(pattern);
    const candidate = match?.[1]?.trim();
    if (candidate && candidate.length >= 2 && candidate.length <= 30) {
      return candidate;
    }
  }
  return null;
}

function findVocabMatches(
  question: string,
  vocabularies: VocabWord[]
): AssistantVocabMatch[] {
  const hanziTerms = extractHanziTerms(question);
  const normalizedQuestion = normalizeViText(question);
  const viKeyword = extractVietnameseSearchKeyword(normalizedQuestion);

  const results: AssistantVocabMatch[] = [];
  const seenHanzi = new Set<string>();

  const pushMatch = (entry: AssistantVocabMatch) => {
    if (results.length >= 4 || seenHanzi.has(entry.hanzi)) {
      return;
    }
    seenHanzi.add(entry.hanzi);
    results.push(entry);
  };

  for (const term of hanziTerms) {
    const exactVocab = vocabularies.find((w) => w.hanzi === term);
    if (exactVocab) {
      pushMatch({
        hanzi: exactVocab.hanzi,
        pinyin: exactVocab.pinyin,
        meaning: exactVocab.meaning,
        hskLevel: exactVocab.hskLevel,
        example: exactVocab.exampleSentence
          ? exactVocab.exampleMeaning
            ? `${exactVocab.exampleSentence} (${exactVocab.exampleMeaning})`
            : exactVocab.exampleSentence
          : undefined,
      });
    }

    const exactMini = MINI_DICTIONARY[term];
    if (exactMini) {
      pushMatch({
        hanzi: term,
        pinyin: exactMini.pinyin,
        meaning: exactMini.meaning,
        hskLevel: exactMini.hskLevel,
      });
    }
  }

  if (results.length < 4 && hanziTerms.length > 0) {
    for (const term of hanziTerms) {
      if (term.length < 1) {
        continue;
      }
      for (const word of vocabularies) {
        if (results.length >= 4) {
          break;
        }
        if (word.hanzi.includes(term) || (word.hanzi.length >= 2 && term.includes(word.hanzi))) {
          pushMatch({
            hanzi: word.hanzi,
            pinyin: word.pinyin,
            meaning: word.meaning,
            hskLevel: word.hskLevel,
            example: word.exampleSentence
              ? word.exampleMeaning
                ? `${word.exampleSentence} (${word.exampleMeaning})`
                : word.exampleSentence
              : undefined,
          });
        }
      }

      if (results.length < 4) {
        for (const [hanzi, entry] of Object.entries(MINI_DICTIONARY)) {
          if (results.length >= 4) {
            break;
          }
          if (hanzi.includes(term) || (hanzi.length >= 2 && term.includes(hanzi))) {
            pushMatch({
              hanzi,
              pinyin: entry.pinyin,
              meaning: entry.meaning,
              hskLevel: entry.hskLevel,
            });
          }
        }
      }
    }
  }

  if (results.length < 4 && viKeyword) {
    for (const word of vocabularies) {
      if (results.length >= 4) {
        break;
      }
      const normalizedMeaning = normalizeViText(word.meaning);
      const normalizedPinyin = normalizeViText(word.pinyin);
      if (
        normalizedMeaning.includes(viKeyword) ||
        normalizedPinyin === viKeyword ||
        normalizedPinyin.replace(/\s+/g, '') === viKeyword.replace(/\s+/g, '')
      ) {
        pushMatch({
          hanzi: word.hanzi,
          pinyin: word.pinyin,
          meaning: word.meaning,
          hskLevel: word.hskLevel,
          example: word.exampleSentence
            ? word.exampleMeaning
              ? `${word.exampleSentence} (${word.exampleMeaning})`
              : word.exampleSentence
            : undefined,
        });
      }
    }

    if (results.length < 4) {
      for (const [hanzi, entry] of Object.entries(MINI_DICTIONARY)) {
        if (results.length >= 4) {
          break;
        }
        const normalizedMeaning = normalizeViText(entry.meaning);
        const normalizedPinyin = normalizeViText(entry.pinyin);
        if (normalizedMeaning.includes(viKeyword) || normalizedPinyin === viKeyword) {
          pushMatch({
            hanzi,
            pinyin: entry.pinyin,
            meaning: entry.meaning,
            hskLevel: entry.hskLevel,
          });
        }
      }
    }
  }

  return results;
}

function scoreIntent(
  intent: AssistantIntent,
  rawQuestion: string,
  normalizedQuestion: string,
  tokens: string[]
): number {
  let score = 0;
  const tokenSet = new Set(tokens);
  const rawLower = rawQuestion.toLowerCase();

  for (const rule of intent.keywords) {
    const hasHanzi = HANZI_REGEX.test(rule.phrase);
    HANZI_REGEX.lastIndex = 0;
    if (hasHanzi) {
      if (rule.phrase.includes(' ')) {
        const parts = rule.phrase.split(' ');
        if (parts.every((part) => rawLower.includes(part))) {
          score += rule.weight;
        }
      } else if (rawLower.includes(rule.phrase)) {
        score += rule.weight;
      }
      continue;
    }

    const normalizedPhrase = normalizeViText(rule.phrase);
    if (!normalizedPhrase) {
      continue;
    }

    if (normalizedPhrase.includes(' ')) {
      if (normalizedQuestion.includes(normalizedPhrase)) {
        score += rule.weight;
      } else {
        const phraseTokens = normalizedPhrase.split(' ');
        const matchedCount = phraseTokens.filter((t) => tokenSet.has(t)).length;
        if (phraseTokens.length >= 2 && matchedCount === phraseTokens.length) {
          score += rule.weight * 0.7;
        }
      }
    } else if (tokenSet.has(normalizedPhrase)) {
      score += rule.weight;
    } else if (normalizedPhrase.length >= 4 && normalizedQuestion.includes(normalizedPhrase)) {
      score += rule.weight * 0.65;
    }
  }

  return score;
}

export function askLocalAssistant(
  question: string,
  vocabularies: VocabWord[],
  isAdminView: boolean
): AssistantReply {
  const trimmed = question.trim();
  if (!trimmed) {
    return {
      text: 'Bạn hãy nhập câu hỏi hoặc một chữ Hán cần tra nhé!',
      source: 'local',
    };
  }

  const normalized = normalizeViText(trimmed);
  const tokens = tokenize(trimmed);
  const vocabMatches = findVocabMatches(trimmed, vocabularies);
  const dictQuery = isLikelyDictionaryQuery(trimmed, normalized);

  let bestIntent: AssistantIntent | null = null;
  let bestScore = 0;

  for (const intent of ASSISTANT_INTENTS) {
    if (intent.adminOnly && !isAdminView) {
      continue;
    }
    const score = scoreIntent(intent, trimmed, normalized, tokens);
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (vocabMatches.length > 0 && bestIntent?.isGrammar && bestScore >= 6) {
    return {
      text: `${bestIntent.answer}\n\nMình tìm thấy thêm thẻ từ liên quan ngay bên dưới để bạn bấm nghe phát âm.`,
      actions: bestIntent.actions,
      vocabMatches,
      source: 'local',
    };
  }

  if (vocabMatches.length > 0 && (dictQuery || bestScore < 6)) {
    const first = vocabMatches[0];
    const extraLine =
      vocabMatches.length > 1
        ? `Mình tìm thấy ${vocabMatches.length} từ khớp nhất trong kho từ vựng của ứng dụng.`
        : 'Bạn có thể bấm biểu tượng loa trên thẻ từ để nghe cách phát âm ngay.';
    const tipLine = first.hskLevel
      ? `Từ ${first.hanzi} (${first.pinyin}) thuộc cấp ${first.hskLevel}, nghĩa là "${first.meaning}".`
      : `Từ ${first.hanzi} (${first.pinyin}) có nghĩa là "${first.meaning}".`;
    return {
      text: `${tipLine}\n${extraLine}`,
      vocabMatches,
      actions: [
        { label: 'Ôn với Flashcard SRS', tab: 'flashcards' },
        { label: 'Tập viết chữ này', tab: 'writing' },
      ],
      source: 'local',
    };
  }

  if (bestIntent && bestScore >= 3) {
    return {
      text: bestIntent.answer,
      actions: bestIntent.actions,
      vocabMatches: vocabMatches.length > 0 ? vocabMatches : undefined,
      source: 'local',
    };
  }

  if (extractHanziTerms(trimmed).length > 0) {
    return {
      text: 'Chưa thấy từ này trong kho từ vựng đang mở trên máy.\nBạn thử kiểm tra lại chữ Hán, hoặc chuyển sang chế độ Gemini AI (cần nhập khóa trong Cài đặt) để được giải thích chi tiết hơn nhé.',
      actions: [
        { label: 'Mở Cài đặt Gemini AI', tab: 'settings' },
        { label: 'Mở Nhập liệu thêm từ', tab: 'import' },
      ],
      source: 'local',
    };
  }

  return {
    text: 'Mình chưa nắm rõ ý câu hỏi này lắm. Bạn thử hỏi ngắn gọn theo các gợi ý sau nhé:\n• "Mới học bắt đầu từ đâu?"\n• "Cấu trúc đề HSK 4 (3.0)?"\n• "Phân biệt 二 và 两" hoặc "的 / 地 / 得"\n• "Cách dùng Flashcard SRS?"\n• Hoặc gõ thẳng chữ Hán để tra nghĩa nhanh (ví dụ: 签证 nghĩa là gì?).',
    actions: [
      { label: 'Xem hướng dẫn từng bước', openTutorial: true },
      { label: 'Mở Quy tắc đọc', tab: 'rules' },
    ],
    source: 'local',
  };
}

function resolveGeminiModel(model?: string): string {
  const trimmed = (model ?? '').trim();
  if (!trimmed || DEPRECATED_GEMINI_MODELS.has(trimmed)) {
    return DEFAULT_GEMINI_MODEL;
  }
  return trimmed;
}

interface GeminiApiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

export async function askGeminiAssistant(params: {
  apiKey: string;
  model: string;
  question: string;
  vocabMatches: AssistantVocabMatch[];
  history: Array<{ role: 'user' | 'assistant'; text: string }>;
}): Promise<AssistantReply> {
  const apiKey = params.apiKey.trim();
  if (!apiKey) {
    throw new Error('Vui lòng nhập Gemini API Key trong phần Cài đặt.');
  }

  const safeModel = resolveGeminiModel(params.model);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const vocabContext =
    params.vocabMatches.length > 0
      ? `Các từ vựng liên quan tìm thấy trong ứng dụng:\n${params.vocabMatches
          .map(
            (v) =>
              `- ${v.hanzi} (${v.pinyin}): ${v.meaning}${v.hskLevel ? ` [${v.hskLevel}]` : ''}${v.example ? ` | Ví dụ: ${v.example}` : ''}`
          )
          .join('\n')}`
      : 'Không có thẻ từ trùng khớp trực tiếp trong kho từ hiện tại.';

  const systemInstructionText = [
    'Bạn là Trợ lý học tiếng Trung HanziQuest thân thiện, trả lời bằng tiếng Việt ngắn gọn, rõ ràng, dễ hiểu cho người Việt học tiếng Trung.',
    'Thông tin đúng về HanziQuest:',
    '- Bao gồm các mục: Tổng quan (có đặt ngày thi mục tiêu), Lộ trình HSK 3.0 theo từng ngày, Giao tiếp (nhập vai và hội thoại), Quy tắc đọc (21 thanh mẫu, 36 vận mẫu, thanh điệu, ghép âm, biến điệu, nét cơ bản), Flashcard SRS (chỉ có 2 nút Quên và Nhớ), Luyện viết (ô 米字格 và chính tả), Phòng thi HSK 3.0, Luyện nghe, Bạn bè & Đồng bộ giữa 2 thiết bị, Nhập liệu ảnh/PDF, Cài đặt (3 giao diện Sáng / Đọc sách / Màu tối).',
    '- Ứng dụng KHÔNG dùng XP hay Level; chỉ dùng chuỗi điểm danh hằng ngày và huy hiệu.',
    '- Không dùng thuật ngữ lập trình hay kỹ thuật khi giải thích cho người học.',
    '- Trình bày gọn gàng, tối đa khoảng 150–200 từ trừ khi người dùng yêu cầu chi tiết hơn.',
    vocabContext,
  ].join('\n');

  const recentHistory = params.history.slice(-6).map((item) => ({
    role: item.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: item.text }],
  }));

  const body = {
    systemInstruction: {
      parts: [{ text: systemInstructionText }],
    },
    contents: [
      ...recentHistory,
      {
        role: 'user',
        parts: [{ text: params.question.trim() }],
      },
    ],
    generationConfig: {
      temperature: 0.5,
      maxOutputTokens: 600,
    },
  };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await response.json()) as GeminiApiResponse;

  if (!response.ok) {
    throw new Error(data.error?.message || `Không thể kết nối tới Gemini (HTTP ${response.status}).`);
  }

  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? '')
    .join('')
    .trim();

  if (!text) {
    throw new Error('Gemini chưa trả về nội dung phù hợp.');
  }

  const localHint = askLocalAssistant(params.question, [], false);

  return {
    text,
    vocabMatches: params.vocabMatches.length > 0 ? params.vocabMatches : undefined,
    actions: localHint.actions,
    source: 'gemini',
  };
}
