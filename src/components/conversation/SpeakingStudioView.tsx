import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Disc,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Settings,
  Shuffle,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  isAudioRecordingSupported,
  revokeRecordedAudioUrl,
  startAudioRecording,
  type AudioRecordingHandle,
} from '../../services/audioRecorderService';
import {
  evaluateSpeakingWithAi,
  getAiProviderLabel,
  hasConfiguredAiKey,
  resolveActiveAiConfig,
  type SpeakingEvaluationResult,
} from '../../services/geminiService';
import {
  isSpeechRecognitionSupported,
  startChineseSpeechRecognition,
  type SpeechSessionHandle,
} from '../../services/speechRecognitionService';
import { compareChineseWithLcs } from '../../utils/speakingLcs';
import {
  buildExpectedToneCurve,
  evaluateToneContour,
  extractPitchContourFromAudioBlob,
  extractToneSequenceFromPinyin,
} from '../../utils/pitchAnalysis';
import { AudioButton } from '../common/AudioButton';
import type { HskLevel } from '../../types';

type StudioTab = 'shadowing' | 'minitalk';
type ShadowingSource = 'vocab' | 'topics' | 'minimal-pairs';
type LevelFilter = 'ALL' | 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6';

interface ShadowingItem {
  id: string;
  label: string;
  level: HskLevel;
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip?: string;
}

interface MiniTalkKeyword {
  hanzi: string;
  pinyin: string;
  meaning: string;
}

interface MiniTalkPrompt {
  id: string;
  level: 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6';
  title: string;
  promptVi: string;
  targetSeconds: number;
  minHanzi: number;
  keywords: MiniTalkKeyword[];
  sampleHanzi: string;
  samplePinyin: string;
  sampleMeaning: string;
}

const TOPIC_SENTENCES: ShadowingItem[] = [
  {
    id: 'sp-t1',
    label: 'Chào hỏi & Làm quen',
    level: 'HSK1',
    hanzi: '你好，很高兴认识你，请问你叫什么名字？',
    pinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ, qǐngwèn nǐ jiào shénme míngzi?',
    meaning: 'Xin chào, rất vui được quen bạn, xin hỏi bạn tên là gì?',
    tip: 'Biến điệu hai thanh 3 liên tiếp: 你好 đọc ní hǎo.',
  },
  {
    id: 'sp-t2',
    label: 'Gọi món & Đồ uống',
    level: 'HSK1',
    hanzi: '我要一杯冰美式咖啡，少糖，谢谢。',
    pinyin: 'Wǒ yào yī bēi bīng Měishì kāfēi, shǎo táng, xièxie.',
    meaning: 'Tôi muốn một ly cà phê Americano đá, ít đường, cảm ơn.',
    tip: '一 trước thanh 1 đọc thanh 4: yì bēi.',
  },
  {
    id: 'sp-t3',
    label: 'Hỏi đường & Di chuyển',
    level: 'HSK2',
    hanzi: '请问，从这里去地铁站怎么走？远不远？',
    pinyin: 'Qǐngwèn, cóng zhèlǐ qù dìtiězhàn zěnme zǒu? Yuǎn bu yuǎn?',
    meaning: 'Xin hỏi, từ đây đi đến ga tàu điện ngầm đi thế nào? Có xa không?',
    tip: 'Ngắt nhịp nhẹ sau 请问 và 地铁站 để câu tự nhiên hơn.',
  },
  {
    id: 'sp-t4',
    label: 'Mua sắm & Mặc cả',
    level: 'HSK2',
    hanzi: '这件衣服很好看，我可以试穿一下吗？',
    pinyin: 'Zhè jiàn yīfu hěn hǎokàn, wǒ kěyǐ shìchuān yīxià ma?',
    meaning: 'Bộ quần áo này rất đẹp, tôi có thể mặc thử một chút không?',
    tip: 'Chú ý thanh nhẹ ở chữ fu trong 衣服 (yīfu).',
  },
  {
    id: 'sp-t5',
    label: 'Đặt lịch & Công việc',
    level: 'HSK3',
    hanzi: '明天下午两点开会，请大家提前准备好资料。',
    pinyin: 'Míngtiān xiàwǔ liǎng diǎn kāihuì, qǐng dàjiā tíqián zhǔnbèi hǎo zīliào.',
    meaning: 'Hai giờ chiều mai họp, mời mọi người chuẩn bị sẵn tài liệu trước nhé.',
    tip: '2 giờ đọc 两点 (liǎng diǎn), không đọc 二点.',
  },
  {
    id: 'sp-t6',
    label: 'Chia sẻ thói quen',
    level: 'HSK3',
    hanzi: '我每天早上都坚持跑步半个小时，感觉精神多了。',
    pinyin: 'Wǒ měitiān zǎoshang dōu jiānchí pǎobù bàn gè xiǎoshí, gǎnjué jīngshén duō le.',
    meaning: 'Mỗi sáng tôi đều kiên trì chạy bộ nửa tiếng, cảm thấy tinh thần phấn chấn hơn hẳn.',
    tip: 'Nhấn nhẹ vào 坚持 (kiên trì) và 精神多了 (khỏe khoắn hơn nhiều).',
  },
  {
    id: 'sp-t7',
    label: 'Thảo luận công sở',
    level: 'HSK4',
    hanzi: '我觉得这个方案很实用，不过成本方面还需要再讨论一下。',
    pinyin: 'Wǒ juéde zhège fāng\'àn hěn shíyòng, bùguò chéngběn fāngmiàn hái xūyào zài tǎolùn yīxià.',
    meaning: 'Tôi thấy phương án này rất thiết thực, tuy nhiên về mặt chi phí vẫn cần bàn thêm một chút.',
    tip: 'Ngừng nhẹ trước 不过 để tạo giọng góp ý lịch sự.',
  },
  {
    id: 'sp-t8',
    label: 'Bày tỏ quan điểm',
    level: 'HSK5',
    hanzi: '随着科技的发展，人们的沟通方式变得越来越便捷了。',
    pinyin: 'Suízhe kējì de fāzhǎn, rénmen de gōutōng fāngshì biànde yuèláiyuè biànjié le.',
    meaning: 'Cùng với sự phát triển của công nghệ, cách giao tiếp của con người ngày càng tiện lợi hơn.',
    tip: 'Đọc liền mạch cụm 随着科技的发展 rồi hạ giọng nhẹ ở 越来越便捷了.',
  },
];

const MINIMAL_PAIRS: ShadowingItem[] = [
  {
    id: 'mp-1',
    label: 'Thanh 3 vs Thanh 4 (mǎi / mài)',
    level: 'HSK1',
    hanzi: '我想买水果，他正在卖水果。',
    pinyin: 'Wǒ xiǎng mǎi shuǐguǒ, tā zhèngzài mài shuǐguǒ.',
    meaning: 'Tôi muốn mua hoa quả, anh ấy đang bán hoa quả.',
    tip: '买 (mǎi — mua) hạ trầm thanh 3; 卖 (mài — bán) rơi nhanh thanh 4.',
  },
  {
    id: 'mp-2',
    label: 'Âm thẳng s vs Uốn lưỡi sh (sì / shí)',
    level: 'HSK1',
    hanzi: '四是四，十是十，十四是十四，四十是四十。',
    pinyin: 'Sì shì sì, shí shì shí, shísì shì shísì, sìshí shì sìshí.',
    meaning: 'Bốn là bốn, mười là mười, mười bốn là mười bốn, bốn mươi là bốn mươi.',
    tip: 'Đọc chậm 0.75x trước: 四 (đầu lưỡi thẳng, thanh 4) — 十 (uốn lưỡi, thanh 2).',
  },
  {
    id: 'mp-3',
    label: 'Cặp j / q / x (ch / kh / x mặt lưỡi)',
    level: 'HSK2',
    hanzi: '七个阿姨来摘果，七个花篮手中提。',
    pinyin: 'Qī gè āyí lái zhāi guǒ, qī gè huālán shǒuzhōng tí.',
    meaning: 'Bảy cô dì đến hái quả, bảy giỏ hoa xách trên tay.',
    tip: '七 (qī) bật hơi mạnh, đầu lưỡi đặt sau răng dưới.',
  },
  {
    id: 'mp-4',
    label: 'Phân biệt thanh điệu (shuìjiào / shuǐjiǎo)',
    level: 'HSK2',
    hanzi: '我吃了一盘水饺，然后就去睡觉了。',
    pinyin: 'Wǒ chī le yī pán shuǐjiǎo, ránhòu jiù qù shuìjiào le.',
    meaning: 'Tôi ăn một đĩa sủi cảo, sau đó liền đi ngủ.',
    tip: '水饺 (shuǐjiǎo — sủi cảo, đọc biến điệu shuíjiǎo) vs 睡觉 (shuìjiào — đi ngủ, hai thanh 4).',
  },
  {
    id: 'mp-5',
    label: 'Âm đầu lưỡi z / c / s vs zh / ch / sh',
    level: 'HSK2',
    hanzi: '早上吃包子，中午吃炒饭，晚上吃面条。',
    pinyin: 'Zǎoshang chī bāozi, zhōngwǔ chī chǎofàn, wǎnshang chī miàntiáo.',
    meaning: 'Sáng ăn bánh bao, trưa ăn cơm rang, tối ăn mì sợi.',
    tip: 'Tách rõ 早 (zǎo thẳng lưỡi) và 中 / 吃 / 炒 (zh / ch uốn lưỡi).',
  },
  {
    id: 'mp-6',
    label: 'Bật hơi b/p, d/t, g/k',
    level: 'HSK3',
    hanzi: '爸爸怕胖，天天跑步锻炼身体。',
    pinyin: 'Bàba pà pàng, tiāntiān pǎobù duànliàn shēntǐ.',
    meaning: 'Bố sợ béo, ngày nào cũng chạy bộ rèn luyện sức khỏe.',
    tip: '爸 (b) không bật hơi; 怕 / 胖 / 跑 (p) bật luồng hơi rõ từ hai môi.',
  },
  {
    id: 'mp-7',
    label: 'Vận mẫu mũi trước -n vs mũi sau -ng',
    level: 'HSK3',
    hanzi: '新朋友今天晚上请我们去安静的餐厅吃饭。',
    pinyin: 'Xīn péngyou jīntiān wǎnshang qǐng wǒmen qù ānjìng de cāntīng chīfàn.',
    meaning: 'Người bạn mới tối nay mời chúng tôi đến nhà hàng yên tĩnh ăn cơm.',
    tip: 'Đặt đầu lưỡi chạm lợi ở 新 / 今 / 安 (-n) và mở họng vang ở 朋 / 请 / 静 / 厅 (-ng).',
  },
];

const MINI_TALK_PROMPTS: MiniTalkPrompt[] = [
  {
    id: 'mt-hsk1',
    level: 'HSK1',
    title: 'Tự giới thiệu bản thân',
    promptVi: 'Hãy giới thiệu ngắn gọn tên, quốc tịch, nghề nghiệp hoặc sở thích của bạn trong 2–3 câu.',
    targetSeconds: 30,
    minHanzi: 12,
    keywords: [
      { hanzi: '叫', pinyin: 'jiào', meaning: 'tên là' },
      { hanzi: '越南', pinyin: 'Yuènán', meaning: 'Việt Nam' },
      { hanzi: '喜欢', pinyin: 'xǐhuan', meaning: 'thích' },
      { hanzi: '学习', pinyin: 'xuéxí', meaning: 'học tập' },
    ],
    sampleHanzi: '大家好，我叫小明，我是越南人。我非常喜欢学习中文，也很喜欢喝咖啡。',
    samplePinyin: 'Dàjiā hǎo, wǒ jiào Xiǎomíng, wǒ shì Yuènán rén. Wǒ fēicháng xǐhuan xuéxí Zhōngwén, yě hěn xǐhuan hē kāfēi.',
    sampleMeaning: 'Chào mọi người, tôi tên là Tiểu Minh, tôi là người Việt Nam. Tôi rất thích học tiếng Trung và cũng rất thích uống cà phê.',
  },
  {
    id: 'mt-hsk2',
    level: 'HSK2',
    title: 'Kế hoạch cuối tuần của bạn',
    promptVi: 'Cuối tuần này bạn định làm gì, đi với ai và đi bằng phương tiện gì?',
    targetSeconds: 45,
    minHanzi: 18,
    keywords: [
      { hanzi: '周末', pinyin: 'zhōumò', meaning: 'cuối tuần' },
      { hanzi: '打算', pinyin: 'dǎsuàn', meaning: 'dự định' },
      { hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè' },
      { hanzi: '一起', pinyin: 'yīqǐ', meaning: 'cùng nhau' },
    ],
    sampleHanzi: '这个周末我打算和朋友一起去公园散步，然后去一家新开的餐厅吃中国菜。',
    samplePinyin: 'Zhège zhōumò wǒ dǎsuàn hé péngyou yīqǐ qù gōngyuán sànbù, ránhòu qù yī jiā xīn kāi de cāntīng chī Zhōngguó cài.',
    sampleMeaning: 'Cuối tuần này tôi định đi dạo công viên cùng bạn, sau đó đến một nhà hàng mới mở ăn món Trung Quốc.',
  },
  {
    id: 'mt-hsk3',
    level: 'HSK3',
    title: 'Một thói quen tốt cho sức khỏe',
    promptVi: 'Chia sẻ một thói quen giúp bạn khỏe mạnh hơn mỗi ngày và vì sao bạn duy trì nó.',
    targetSeconds: 60,
    minHanzi: 24,
    keywords: [
      { hanzi: '习惯', pinyin: 'xíguàn', meaning: 'thói quen' },
      { hanzi: '锻炼', pinyin: 'duànliàn', meaning: 'tập luyện' },
      { hanzi: '健康', pinyin: 'jiànkāng', meaning: 'sức khỏe' },
      { hanzi: '坚持', pinyin: 'jiānchí', meaning: 'kiên trì' },
    ],
    sampleHanzi: '我认为早睡早起和每天锻炼是非常好的习惯。虽然工作很忙，但我一直坚持运动，这样对身体健康很有帮助。',
    samplePinyin: 'Wǒ rènwéi zǎoshuì zǎoqǐ hé měitiān duànliàn shì fēicháng hǎo de xíguàn. Suīrán gōngzuò hěn máng, dàn wǒ yīzhí jiānchí yùndòng, zhèyàng duì shēntǐ jiànkāng hěn yǒu bāngzhù.',
    sampleMeaning: 'Tôi cho rằng ngủ sớm dậy sớm và tập luyện mỗi ngày là thói quen rất tốt. Dù công việc bận rộn, tôi vẫn luôn kiên trì vận động để tốt cho sức khỏe.',
  },
  {
    id: 'mt-hsk4',
    level: 'HSK4',
    title: 'Học online hay học trực tiếp hiệu quả hơn?',
    promptVi: 'Nêu quan điểm của bạn về ưu điểm của học trực tuyến và cách cân bằng để học hiệu quả nhất.',
    targetSeconds: 75,
    minHanzi: 32,
    keywords: [
      { hanzi: '方便', pinyin: 'fāngbiàn', meaning: 'tiện lợi' },
      { hanzi: '效率', pinyin: 'xiàolǜ', meaning: 'hiệu suất' },
      { hanzi: '交流', pinyin: 'jiāoliú', meaning: 'giao lưu' },
      { hanzi: '安排', pinyin: 'ānpái', meaning: 'sắp xếp' },
    ],
    sampleHanzi: '网上学习最大的优点是时间安排非常方便，可以随时复习。不过面对面交流更容易保持专注，所以我建议把两种方式结合起来，提高学习效率。',
    samplePinyin: 'Wǎngshàng xuéxí zuì dà de yōudiǎn shì shíjiān ānpái fēicháng fāngbiàn, kěyǐ suíshí fùxí. Bùguò miànduìmiàn jiāoliú gèng róngyì bǎochí zhuānzhù, suǒyǐ wǒ jiànyì bǎ liǎng zhǒng fāngshì jiéhé qǐlái, tígāo xuéxí xiàolǜ.',
    sampleMeaning: 'Ưu điểm lớn nhất của học online là sắp xếp thời gian rất tiện lợi, ôn tập mọi lúc. Tuy nhiên trao đổi trực tiếp dễ tập trung hơn nên tôi khuyên kết hợp cả hai cách để tăng hiệu suất.',
  },
  {
    id: 'mt-hsk5',
    level: 'HSK5',
    title: 'Áp lực công việc và cách cân bằng cuộc sống',
    promptVi: 'Trình bày suy nghĩ của bạn về nguyên nhân áp lực ở người trẻ hiện nay và 2 giải pháp thiết thực.',
    targetSeconds: 90,
    minHanzi: 40,
    keywords: [
      { hanzi: '压力', pinyin: 'yālì', meaning: 'áp lực' },
      { hanzi: '平衡', pinyin: 'pínghéng', meaning: 'cân bằng' },
      { hanzi: '调整', pinyin: 'tiáozhěng', meaning: 'điều chỉnh' },
      { hanzi: '心态', pinyin: 'xīntài', meaning: 'tâm thế' },
    ],
    sampleHanzi: '如今很多年轻人在工作和生活中面临较大压力。想要找到平衡，一方面要合理规划时间、避免过度熬夜，另一方面也要学会及时调整心态，多与家人朋友沟通。',
    samplePinyin: 'Rújīn hěn duō niánqīngrén zài gōngzuò hé shēnghuó zhōng miànlín jiào dà yālì. Xiǎng yào zhǎodào pínghéng, yī fāngmiàn yào hélǐ guīhuà shíjiān, bìmiǎn guòdù áoyè, lìng yī fāngmiàn yě yào xuéhuì jíshí tiáozhěng xīntài, duō yǔ jiārén péngyou gōutōng.',
    sampleMeaning: 'Ngày nay nhiều người trẻ đối mặt với áp lực lớn trong công việc và cuộc sống. Muốn tìm sự cân bằng, một mặt cần lập kế hoạch thời gian hợp lý, tránh thức khuya quá độ, mặt khác cần học cách điều chỉnh tâm thế và chia sẻ nhiều hơn với gia đình, bạn bè.',
  },
  {
    id: 'mt-hsk6',
    level: 'HSK6',
    title: 'Ảnh hưởng của Trí tuệ nhân tạo tới nghề nghiệp tương lai',
    promptVi: 'Phân tích ngắn gọn cơ hội và thách thức của AI đối với thị trường lao động và năng lực con người cần rèn luyện.',
    targetSeconds: 100,
    minHanzi: 48,
    keywords: [
      { hanzi: '人工智能', pinyin: 'réngōng zhìnéng', meaning: 'trí tuệ nhân tạo' },
      { hanzi: '契机', pinyin: 'qìjī', meaning: 'thời cơ' },
      { hanzi: '创新', pinyin: 'chuàngxīn', meaning: 'đổi mới sáng tạo' },
      { hanzi: '适应', pinyin: 'shìyìng', meaning: 'thích ứng' },
    ],
    sampleHanzi: '不可否认，人工智能在提升生产效率的同时，也对部分传统岗位带来了挑战。但与其焦虑，不如将其视为自我升级的契机，持续培养创新思维和跨领域沟通能力，主动适应时代变化。',
    samplePinyin: 'Bùkě fǒurèn, réngōng zhìnéng zài tíshēng shēngchǎn xiàolǜ de tóngshí, yě duì bùfèn chuántǒng gǎngwèi dàilái le tiǎozhàn. Dàn yǔqí jiāolǜ, bùrú jiāng qí shìwéi zìwǒ shēngjí de qìjī, chíxù péiyǎng chuàngxīn sīwéi hé kuà lǐngyù gōutōng nénglì, zhǔdòng shìyìng shídài biànhuà.',
    sampleMeaning: 'Không thể phủ nhận rằng trí tuệ nhân tạo vừa nâng cao năng suất vừa tạo thách thức cho một số vị trí truyền thống. Nhưng thay vì lo âu, hãy coi đó là thời cơ nâng cấp bản thân, không ngừng rèn tư duy sáng tạo và khả năng giao tiếp liên ngành để chủ động thích ứng.',
  },
];

const LEVEL_FILTERS: LevelFilter[] = ['ALL', 'HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6'];

function countHanziChars(text: string): number {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export const SpeakingStudioView: React.FC = () => {
  const { vocabularies, settings, setActiveTab } = useApp();

  const [studioTab, setStudioTab] = useState<StudioTab>('shadowing');

  const [shadowSource, setShadowSource] = useState<ShadowingSource>('topics');
  const [vocabLevelFilter, setVocabLevelFilter] = useState<LevelFilter>('HSK1');
  const [preferVocabExample, setPreferVocabExample] = useState<boolean>(true);
  const [shadowIndex, setShadowIndex] = useState<number>(0);
  const [shadowTranscript, setShadowTranscript] = useState<string>('');
  const [isShadowListening, setIsShadowListening] = useState<boolean>(false);
  const [shadowSpeechError, setShadowSpeechError] = useState<string | null>(null);
  const [isShadowRecording, setIsShadowRecording] = useState<boolean>(false);
  const [shadowAudioUrl, setShadowAudioUrl] = useState<string | null>(null);
  const [shadowRecordError, setShadowRecordError] = useState<string | null>(null);
  const [userPitchCurve, setUserPitchCurve] = useState<number[] | null>(null);
  const [pitchAnalyzing, setPitchAnalyzing] = useState<boolean>(false);
  const [pitchInsufficient, setPitchInsufficient] = useState<boolean>(false);

  const [talkLevel, setTalkLevel] = useState<MiniTalkPrompt['level']>('HSK2');
  const [talkTranscript, setTalkTranscript] = useState<string>('');
  const [isTalkListening, setIsTalkListening] = useState<boolean>(false);
  const [talkSpeechError, setTalkSpeechError] = useState<string | null>(null);
  const [isTalkRecording, setIsTalkRecording] = useState<boolean>(false);
  const [talkAudioUrl, setTalkAudioUrl] = useState<string | null>(null);
  const [talkRecordError, setTalkRecordError] = useState<string | null>(null);
  const [talkElapsedSec, setTalkElapsedSec] = useState<number>(0);
  const [talkTimerRunning, setTalkTimerRunning] = useState<boolean>(false);
  const [showTalkSample, setShowTalkSample] = useState<boolean>(false);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<SpeakingEvaluationResult | null>(null);

  const speechHandleRef = useRef<SpeechSessionHandle | null>(null);
  const recorderHandleRef = useRef<AudioRecordingHandle | null>(null);
  const shadowAudioRef = useRef<string | null>(null);
  const talkAudioRef = useRef<string | null>(null);
  const pitchRequestIdRef = useRef<number>(0);

  const speechSupported = useMemo(() => isSpeechRecognitionSupported(), []);
  const recordingSupported = useMemo(() => isAudioRecordingSupported(), []);
  const hasAiKey = hasConfiguredAiKey(settings);
  const activeAiConfig = resolveActiveAiConfig(settings);

  useEffect(() => {
    shadowAudioRef.current = shadowAudioUrl;
  }, [shadowAudioUrl]);

  useEffect(() => {
    talkAudioRef.current = talkAudioUrl;
  }, [talkAudioUrl]);

  useEffect(() => {
    return () => {
      speechHandleRef.current?.abort();
      recorderHandleRef.current?.cancel();
      revokeRecordedAudioUrl(shadowAudioRef.current);
      revokeRecordedAudioUrl(talkAudioRef.current);
    };
  }, []);

  useEffect(() => {
    if (!talkTimerRunning) {
      return;
    }
    const timer = window.setInterval(() => {
      setTalkElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [talkTimerRunning]);

  const shadowingList = useMemo<ShadowingItem[]>(() => {
    if (shadowSource === 'topics') {
      return TOPIC_SENTENCES;
    }
    if (shadowSource === 'minimal-pairs') {
      return MINIMAL_PAIRS;
    }
    const pool = vocabularies.filter((w) =>
      vocabLevelFilter === 'ALL' ? true : w.hskLevel === vocabLevelFilter,
    );
    const sliced = pool.slice(0, 120);
    return sliced.map((w) => {
      const useEx = preferVocabExample && Boolean(w.exampleSentence?.trim());
      return {
        id: w.id,
        label: w.category || w.hskLevel,
        level: w.hskLevel,
        hanzi: useEx ? w.exampleSentence!.trim() : w.hanzi.trim(),
        pinyin: useEx ? (w.examplePinyin?.trim() || w.pinyin) : w.pinyin,
        meaning: useEx ? (w.exampleMeaning?.trim() || w.meaning) : w.meaning,
        tip: useEx ? `Từ khóa chính: ${w.hanzi} (${w.pinyin}) — ${w.meaning}` : w.contextNotes,
      };
    });
  }, [shadowSource, vocabularies, vocabLevelFilter, preferVocabExample]);

  const safeShadowIndex =
    shadowingList.length > 0 ? ((shadowIndex % shadowingList.length) + shadowingList.length) % shadowingList.length : 0;
  const currentShadowItem = shadowingList[safeShadowIndex] ?? null;

  const shadowDiff = useMemo(() => {
    if (!currentShadowItem || !shadowTranscript.trim()) {
      return null;
    }
    return compareChineseWithLcs(currentShadowItem.hanzi, shadowTranscript);
  }, [currentShadowItem, shadowTranscript]);

  const expectedTones = useMemo(
    () => (currentShadowItem ? extractToneSequenceFromPinyin(currentShadowItem.pinyin) : []),
    [currentShadowItem],
  );

  const expectedPitchCurve = useMemo(
    () => buildExpectedToneCurve(expectedTones, 32),
    [expectedTones],
  );

  const toneEvaluation = useMemo(() => {
    if (!userPitchCurve || expectedTones.length === 0) {
      return null;
    }
    return evaluateToneContour(expectedTones, userPitchCurve);
  }, [expectedTones, userPitchCurve]);

  const pitchChartMetrics = useMemo(() => {
    const svgWidth = Math.max(560, expectedTones.length * 46);
    const svgHeight = 196;
    const padLeft = 42;
    const padRight = 18;
    const padTop = 32;
    const padBottom = 26;
    const plotW = svgWidth - padLeft - padRight;
    const plotH = svgHeight - padTop - padBottom;

    const toPoint = (val: number, index: number, total: number) => {
      const x = total <= 1 ? padLeft + plotW / 2 : padLeft + (index / (total - 1)) * plotW;
      const y = padTop + ((5 - Math.max(1, Math.min(5, val))) / 4) * plotH;
      return { x, y };
    };

    const buildPath = (values: number[]) =>
      values
        .map((v, i) => {
          const p = toPoint(v, i, values.length);
          return `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        })
        .join(' ');

    return {
      svgWidth,
      svgHeight,
      padLeft,
      padRight,
      padTop,
      padBottom,
      plotW,
      plotH,
      expectedPath: buildPath(expectedPitchCurve),
      userPath: userPitchCurve ? buildPath(userPitchCurve) : '',
      valueToY: (val: number) => padTop + ((5 - val) / 4) * plotH,
    };
  }, [expectedTones.length, expectedPitchCurve, userPitchCurve]);

  const currentTalkPrompt = useMemo(
    () => MINI_TALK_PROMPTS.find((item) => item.level === talkLevel) ?? MINI_TALK_PROMPTS[0],
    [talkLevel],
  );

  const talkOfflineStats = useMemo(() => {
    const text = talkTranscript.trim();
    const hanziCount = countHanziChars(text);
    const matchedKeywords = currentTalkPrompt.keywords.filter((kw) => text.includes(kw.hanzi));
    const kwRatio =
      currentTalkPrompt.keywords.length > 0
        ? matchedKeywords.length / currentTalkPrompt.keywords.length
        : 0;
    const lengthRatio = Math.min(1, hanziCount / Math.max(1, currentTalkPrompt.minHanzi));
    const offlineScore = text ? Math.round((kwRatio * 0.6 + lengthRatio * 0.4) * 100) : 0;
    return {
      hanziCount,
      matchedKeywords,
      offlineScore,
    };
  }, [talkTranscript, currentTalkPrompt]);

  const stopActiveSpeech = () => {
    speechHandleRef.current?.stop();
    speechHandleRef.current = null;
    setIsShadowListening(false);
    setIsTalkListening(false);
  };

  const resetShadowState = () => {
    stopActiveSpeech();
    if (isShadowRecording && recorderHandleRef.current) {
      recorderHandleRef.current.cancel();
      recorderHandleRef.current = null;
      setIsShadowRecording(false);
    }
    pitchRequestIdRef.current += 1;
    revokeRecordedAudioUrl(shadowAudioRef.current);
    setShadowAudioUrl(null);
    setShadowTranscript('');
    setShadowSpeechError(null);
    setShadowRecordError(null);
    setUserPitchCurve(null);
    setPitchAnalyzing(false);
    setPitchInsufficient(false);
  };

  const resetTalkState = () => {
    stopActiveSpeech();
    if (isTalkRecording && recorderHandleRef.current) {
      recorderHandleRef.current.cancel();
      recorderHandleRef.current = null;
      setIsTalkRecording(false);
    }
    revokeRecordedAudioUrl(talkAudioRef.current);
    setTalkAudioUrl(null);
    setTalkTranscript('');
    setTalkElapsedSec(0);
    setTalkTimerRunning(false);
    setTalkSpeechError(null);
    setTalkRecordError(null);
    setAiResult(null);
    setAiError(null);
  };

  const handleToggleShadowSpeech = () => {
    if (isShadowListening) {
      stopActiveSpeech();
      return;
    }
    setShadowSpeechError(null);
    const handle = startChineseSpeechRecognition({
      onTranscript: (text) => setShadowTranscript(text),
      onError: (msg) => {
        setShadowSpeechError(msg);
        setIsShadowListening(false);
      },
      onEnd: () => {
        setIsShadowListening(false);
        speechHandleRef.current = null;
      },
    });
    if (handle) {
      speechHandleRef.current = handle;
      setIsShadowListening(true);
    }
  };

  const handleToggleShadowRecord = async () => {
    setShadowRecordError(null);
    if (isShadowRecording && recorderHandleRef.current) {
      const clip = await recorderHandleRef.current.stop();
      recorderHandleRef.current = null;
      setIsShadowRecording(false);
      if (clip) {
        revokeRecordedAudioUrl(shadowAudioRef.current);
        setShadowAudioUrl(clip.blobUrl);
        const requestId = pitchRequestIdRef.current + 1;
        pitchRequestIdRef.current = requestId;
        setPitchAnalyzing(true);
        setPitchInsufficient(false);
        setUserPitchCurve(null);
        void extractPitchContourFromAudioBlob(clip.blob).then((curve) => {
          if (pitchRequestIdRef.current !== requestId) {
            return;
          }
          setPitchAnalyzing(false);
          if (curve && curve.length >= 4) {
            setUserPitchCurve(curve);
            setPitchInsufficient(false);
          } else {
            setUserPitchCurve(null);
            setPitchInsufficient(true);
          }
        });
      }
      return;
    }
    try {
      const handle = await startAudioRecording();
      recorderHandleRef.current = handle;
      setIsShadowRecording(true);
    } catch (error) {
      setShadowRecordError(error instanceof Error ? error.message : 'Không thể bắt đầu thu âm.');
    }
  };

  const handleToggleTalkSpeech = () => {
    if (isTalkListening) {
      stopActiveSpeech();
      setTalkTimerRunning(false);
      return;
    }
    setTalkSpeechError(null);
    const existing = talkTranscript.trim();
    const handle = startChineseSpeechRecognition({
      onTranscript: (text) => {
        setTalkTranscript(existing ? `${existing} ${text}` : text);
      },
      onError: (msg) => {
        setTalkSpeechError(msg);
        setIsTalkListening(false);
        setTalkTimerRunning(false);
      },
      onEnd: () => {
        setIsTalkListening(false);
        setTalkTimerRunning(false);
        speechHandleRef.current = null;
      },
    });
    if (handle) {
      speechHandleRef.current = handle;
      setIsTalkListening(true);
      setTalkTimerRunning(true);
    }
  };

  const handleToggleTalkRecord = async () => {
    setTalkRecordError(null);
    if (isTalkRecording && recorderHandleRef.current) {
      const clip = await recorderHandleRef.current.stop();
      recorderHandleRef.current = null;
      setIsTalkRecording(false);
      setTalkTimerRunning(false);
      if (clip) {
        revokeRecordedAudioUrl(talkAudioRef.current);
        setTalkAudioUrl(clip.blobUrl);
      }
      return;
    }
    try {
      const handle = await startAudioRecording();
      recorderHandleRef.current = handle;
      setIsTalkRecording(true);
      setTalkTimerRunning(true);
    } catch (error) {
      setTalkRecordError(error instanceof Error ? error.message : 'Không thể bắt đầu thu âm.');
    }
  };

  const handleEvaluateTalkWithAi = async () => {
    if (!hasAiKey || !talkTranscript.trim()) {
      return;
    }
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await evaluateSpeakingWithAi({
        aiConfig: activeAiConfig,
        promptVi: `${currentTalkPrompt.title}: ${currentTalkPrompt.promptVi}`,
        expectedHanzi: currentTalkPrompt.sampleHanzi,
        spokenText: talkTranscript,
        level: currentTalkPrompt.level,
      });
      setAiResult(res);
    } catch (error) {
      setAiError(
        error instanceof Error
          ? error.message
          : `Không thể chấm điểm bằng ${getAiProviderLabel(activeAiConfig.provider)}.`,
      );
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-600 rounded-2xl p-5 sm:p-6 text-white shadow-md border-b-4 border-teal-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider">
              <Mic className="w-3.5 h-3.5" />
              <span>Phòng Luyện Nói Thông Minh</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Đọc nhại chuẩn phát âm &amp; Phản xạ HSKK
            </h2>
            <p className="text-emerald-50 text-xs sm:text-sm font-semibold max-w-2xl">
              Luyện nói thành tiếng mỗi ngày: chấm khớp từng chữ bằng thuật toán LCS, thu âm nghe lại giọng mình và nhận góp ý tự nhiên từ Trợ lý AI.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-2xl bg-black/15 border border-white/20 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={() => {
                stopActiveSpeech();
                setStudioTab('shadowing');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                studioTab === 'shadowing'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              1. Đọc nhại (Shadowing)
            </button>
            <button
              type="button"
              onClick={() => {
                stopActiveSpeech();
                setStudioTab('minitalk');
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer ${
                studioTab === 'minitalk'
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              2. Phản xạ HSKK Mini-Talk
            </button>
          </div>
        </div>
      </div>

      {studioTab === 'shadowing' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'topics', label: 'Câu giao tiếp theo chủ đề' },
                    { id: 'minimal-pairs', label: 'Cặp âm & Thanh điệu dễ nhầm' },
                    { id: 'vocab', label: 'Từ vựng HSK 1–6' },
                  ] as { id: ShadowingSource; label: string }[]
                ).map((src) => (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => {
                      setShadowSource(src.id);
                      setShadowIndex(0);
                      resetShadowState();
                    }}
                    className={`px-3.5 py-2 rounded-xl border-2 text-xs sm:text-sm font-extrabold cursor-pointer ${
                      shadowSource === src.id
                        ? 'bg-teal-600 text-white border-teal-700'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {src.label}
                  </button>
                ))}
              </div>

              {shadowingList.length > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setShadowIndex((prev) => (prev + 7) % shadowingList.length);
                    resetShadowState();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Đổi câu ngẫu nhiên</span>
                </button>
              )}
            </div>

            {shadowSource === 'vocab' && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {LEVEL_FILTERS.map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        setVocabLevelFilter(lvl);
                        setShadowIndex(0);
                        resetShadowState();
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-extrabold cursor-pointer ${
                        vocabLevelFilter === lvl
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lvl === 'ALL' ? 'Tất cả' : lvl}
                    </button>
                  ))}
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferVocabExample}
                    onChange={(e) => {
                      setPreferVocabExample(e.target.checked);
                      resetShadowState();
                    }}
                    className="accent-teal-600 w-4 h-4"
                  />
                  <span>Ưu tiên đọc cả câu ví dụ</span>
                </label>
              </div>
            )}
          </div>

          {!currentShadowItem ? (
            <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center text-sm font-bold text-slate-500">
              Chưa có từ vựng nào ở cấp độ này để luyện đọc nhại.
            </div>
          ) : (
            <div className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 border border-teal-200 text-xs font-extrabold">
                    {currentShadowItem.level}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold">
                    {currentShadowItem.label}
                  </span>
                  <span className="text-xs font-extrabold text-slate-400">
                    Câu {safeShadowIndex + 1} / {shadowingList.length}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setShadowIndex((prev) => prev - 1);
                      resetShadowState();
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    aria-label="Câu trước"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShadowIndex((prev) => prev + 1);
                      resetShadowState();
                    }}
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                    aria-label="Câu tiếp theo"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-5 space-y-3 text-center">
                {shadowDiff ? (
                  <p className="font-hanzi text-2xl sm:text-3xl font-black leading-relaxed">
                    {shadowDiff.chars.map((item, idx) => (
                      <span
                        key={idx}
                        className={
                          item.isPunctuation
                            ? 'text-slate-400'
                            : item.matched
                              ? 'text-emerald-600'
                              : 'text-rose-500 underline decoration-wavy decoration-rose-400'
                        }
                      >
                        {item.char}
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className="font-hanzi text-2xl sm:text-3xl font-black text-slate-900 leading-relaxed">
                    {currentShadowItem.hanzi}
                  </p>
                )}

                <p className="text-sm sm:text-base font-extrabold text-teal-700">
                  {currentShadowItem.pinyin}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-600">
                  {currentShadowItem.meaning}
                </p>

                {currentShadowItem.tip && (
                  <p className="inline-block text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                    {currentShadowItem.tip}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                  <AudioButton
                    text={currentShadowItem.hanzi}
                    size="md"
                    variant="primary"
                    label="Nghe mẫu 1.0x"
                    speechRate={1.0}
                  />
                  <AudioButton
                    text={currentShadowItem.hanzi}
                    size="md"
                    variant="pill"
                    label="Nghe chậm 0.75x"
                    speechRate={0.75}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={!speechSupported}
                  onClick={handleToggleShadowSpeech}
                  className={`btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isShadowListening
                      ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700 animate-pulse'
                      : 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700'
                  }`}
                >
                  {isShadowListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>
                    {isShadowListening ? 'Đang nghe... Nhấn để dừng' : 'Đọc nhại chấm điểm (Micro)'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={!recordingSupported}
                  onClick={() => void handleToggleShadowRecord()}
                  className={`btn-gamified inline-flex items-center gap-2 px-5 py-3 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                    isShadowRecording
                      ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700 animate-pulse'
                      : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700'
                  }`}
                >
                  {isShadowRecording ? <Square className="w-4 h-4 fill-current" /> : <Disc className="w-4 h-4" />}
                  <span>{isShadowRecording ? 'Dừng thu âm' : 'Thu âm nghe lại giọng mình'}</span>
                </button>

                {(shadowTranscript || shadowAudioUrl) && (
                  <button
                    type="button"
                    onClick={resetShadowState}
                    className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Thử lại</span>
                  </button>
                )}
              </div>

              {!speechSupported && (
                <p className="text-center text-xs font-semibold text-slate-500">
                  Mẹo: Mở ứng dụng trên Chrome hoặc Edge để bật nhận diện giọng nói tiếng Trung (zh-CN).
                </p>
              )}

              {(shadowSpeechError || shadowRecordError) && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-bold text-rose-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{shadowSpeechError || shadowRecordError}</span>
                </div>
              )}

              {shadowDiff && (
                <div
                  className={`rounded-2xl border-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    shadowDiff.accuracyPercent >= 80
                      ? 'bg-emerald-50 border-emerald-300'
                      : shadowDiff.accuracyPercent >= 50
                        ? 'bg-amber-50 border-amber-300'
                        : 'bg-rose-50 border-rose-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="text-sm font-black text-slate-900">
                        Độ khớp phát âm: {shadowDiff.accuracyPercent}% ({shadowDiff.matchedCount}/{shadowDiff.totalCount} chữ)
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700">
                      Máy nghe được: <span className="font-hanzi font-bold text-slate-900">{shadowTranscript}</span>
                    </p>
                    <p className="text-[11px] font-bold text-slate-500">
                      Chữ xanh = khớp chính xác · Chữ đỏ gạch chân = cần đọc rõ hơn.
                    </p>
                  </div>
                  <div className="text-3xl font-black text-teal-700 shrink-0">
                    {shadowDiff.accuracyPercent}%
                  </div>
                </div>
              )}

              {shadowAudioUrl && (
                <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-extrabold text-sky-900">
                    <Volume2 className="w-4 h-4 text-sky-600" />
                    <span>Bản thu âm giọng của bạn (so sánh với giọng mẫu):</span>
                  </div>
                  <audio controls src={shadowAudioUrl} className="w-full sm:w-72 h-10" />
                </div>
              )}

              {expectedTones.length > 0 && (
                <div className="rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-teal-600 shrink-0" />
                      <h4 className="text-sm font-black text-slate-900">
                        Đường cong cao độ thanh điệu
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-extrabold text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="inline-block w-5 border-t-2 border-dashed border-teal-600" />
                        <span>Chuẩn (nét đứt)</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="inline-block w-5 border-t-[3px] border-amber-500 rounded-full" />
                        <span>Giọng bạn (nét liền)</span>
                      </span>
                      {toneEvaluation && (
                        <span
                          className={`px-2.5 py-0.5 rounded-full border text-xs font-black ${
                            toneEvaluation.overallScore >= 70
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                              : toneEvaluation.overallScore >= 45
                                ? 'bg-amber-50 border-amber-300 text-amber-800'
                                : 'bg-rose-50 border-rose-300 text-rose-700'
                          }`}
                        >
                          Điểm thanh điệu: {toneEvaluation.overallScore}%
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl bg-white border border-slate-200 p-2 overflow-x-auto">
                    <svg
                      viewBox={`0 0 ${pitchChartMetrics.svgWidth} ${pitchChartMetrics.svgHeight}`}
                      className="w-full h-auto min-w-[460px]"
                      role="img"
                      aria-label="Biểu đồ đường cong cao độ thanh điệu"
                    >
                      {[5, 4, 3, 2, 1].map((level) => {
                        const y = pitchChartMetrics.valueToY(level);
                        return (
                          <g key={level}>
                            <line
                              x1={pitchChartMetrics.padLeft}
                              y1={y}
                              x2={pitchChartMetrics.svgWidth - pitchChartMetrics.padRight}
                              y2={y}
                              stroke="#94a3b8"
                              strokeOpacity={level === 1 || level === 5 ? 0.38 : 0.2}
                              strokeWidth={1}
                              strokeDasharray={level === 3 ? '3 3' : undefined}
                            />
                            <text
                              x={pitchChartMetrics.padLeft - 10}
                              y={y + 4}
                              textAnchor="end"
                              fontSize="11"
                              fontWeight="700"
                              fill="#64748b"
                            >
                              {level}
                            </text>
                          </g>
                        );
                      })}

                      {expectedTones.map((item, idx) => {
                        const segW = pitchChartMetrics.plotW / expectedTones.length;
                        const xCenter = pitchChartMetrics.padLeft + segW * (idx + 0.5);
                        const xStart = pitchChartMetrics.padLeft + segW * idx;
                        const toneLabel = item.tone === 0 ? 'nhẹ' : `T${item.tone}`;
                        const chipStatus = toneEvaluation?.syllableScores[idx]?.status;
                        const toneColor =
                          chipStatus === 'good'
                            ? '#059669'
                            : chipStatus === 'close'
                              ? '#d97706'
                              : chipStatus === 'off'
                                ? '#e11d48'
                                : '#0d9488';
                        return (
                          <g key={`${item.syllable}-${idx}`}>
                            {idx > 0 && (
                              <line
                                x1={xStart}
                                y1={pitchChartMetrics.padTop}
                                x2={xStart}
                                y2={pitchChartMetrics.svgHeight - pitchChartMetrics.padBottom}
                                stroke="#94a3b8"
                                strokeOpacity={0.28}
                                strokeDasharray="3 4"
                                strokeWidth={1}
                              />
                            )}
                            <text
                              x={xCenter}
                              y={18}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="800"
                              fill={toneColor}
                            >
                              {toneLabel}
                            </text>
                            <text
                              x={xCenter}
                              y={pitchChartMetrics.svgHeight - 8}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="700"
                              fill="#64748b"
                            >
                              {item.syllable.length > 7 ? `${item.syllable.slice(0, 6)}…` : item.syllable}
                            </text>
                          </g>
                        );
                      })}

                      {pitchChartMetrics.expectedPath && (
                        <path
                          d={pitchChartMetrics.expectedPath}
                          fill="none"
                          stroke="#0d9488"
                          strokeWidth={3}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="7 5"
                        />
                      )}

                      {pitchChartMetrics.userPath && (
                        <path
                          d={pitchChartMetrics.userPath}
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth={3.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </svg>
                  </div>

                  {pitchAnalyzing && (
                    <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Đang phân tích đường cong cao độ từ bản thu âm...</span>
                    </div>
                  )}

                  {pitchInsufficient && !pitchAnalyzing && (
                    <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2">
                      Chưa đủ tín hiệu giọng rõ để vẽ biểu đồ cao độ — hãy nói gần micro hơn.
                    </p>
                  )}

                  {!userPitchCurve && !pitchAnalyzing && !pitchInsufficient && (
                    <p className="text-xs font-semibold text-slate-500">
                      Bấm &ldquo;Thu âm nghe lại giọng mình&rdquo; để hệ thống vẽ đè đường cong cao độ giọng nói thật của bạn lên đường chuẩn.
                    </p>
                  )}

                  {toneEvaluation && toneEvaluation.syllableScores.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {toneEvaluation.syllableScores.map((s, idx) => {
                        const toneText = s.tone === 0 ? 'nhẹ' : `T${s.tone}`;
                        const statusStyle =
                          s.status === 'good'
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : s.status === 'close'
                              ? 'bg-amber-50 border-amber-300 text-amber-800'
                              : 'bg-rose-50 border-rose-300 text-rose-800';
                        const statusText =
                          s.status === 'good'
                            ? 'Chuẩn'
                            : s.status === 'close'
                              ? 'Gần đúng'
                              : 'Lệch';
                        return (
                          <span
                            key={`${s.syllable}-${idx}`}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-extrabold ${statusStyle}`}
                          >
                            <span>{s.syllable}</span>
                            <span className="opacity-75">({toneText})</span>
                            <span>· {statusText}</span>
                          </span>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {studioTab === 'minitalk' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mr-1">
                Cấp đề HSKK:
              </span>
              {MINI_TALK_PROMPTS.map((item) => (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => {
                    setTalkLevel(item.level);
                    setShowTalkSample(false);
                    resetTalkState();
                  }}
                  className={`px-3 py-1.5 rounded-xl border-2 text-xs font-extrabold cursor-pointer ${
                    talkLevel === item.level
                      ? 'bg-teal-600 text-white border-teal-700'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.level}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-black">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>
                {talkElapsedSec}s / mục tiêu {currentTalkPrompt.targetSeconds}s
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border-2 border-slate-200 border-b-4 p-5 sm:p-6 space-y-5">
            <div className="space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-lg bg-teal-100 text-teal-800 border border-teal-200 text-xs font-extrabold">
                Đề nói {currentTalkPrompt.level} · Tối thiểu ~{currentTalkPrompt.minHanzi} chữ Hán
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {currentTalkPrompt.title}
              </h3>
              <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                {currentTalkPrompt.promptVi}
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Từ khóa gợi ý (nói lồng ghép để đạt điểm cao):
              </div>
              <div className="flex flex-wrap gap-2">
                {currentTalkPrompt.keywords.map((kw) => {
                  const used = talkTranscript.includes(kw.hanzi);
                  return (
                    <span
                      key={kw.hanzi}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                        used
                          ? 'bg-emerald-100 text-emerald-900 border-emerald-400'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      {used && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                      <span className="font-hanzi text-sm font-black">{kw.hanzi}</span>
                      <span className="text-teal-700">{kw.pinyin}</span>
                      <span className="text-slate-500">({kw.meaning})</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={!speechSupported}
                onClick={handleToggleTalkSpeech}
                className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isTalkListening
                    ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-700 animate-pulse'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-700'
                }`}
              >
                {isTalkListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isTalkListening ? 'Đang nghe... Nhấn dừng' : 'Nói bằng Micro (STT)'}</span>
              </button>

              <button
                type="button"
                disabled={!recordingSupported}
                onClick={() => void handleToggleTalkRecord()}
                className={`btn-gamified inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-sm border-b-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isTalkRecording
                    ? 'bg-amber-500 hover:bg-amber-600 text-white border-amber-700 animate-pulse'
                    : 'bg-sky-500 hover:bg-sky-400 text-white border-sky-700'
                }`}
              >
                {isTalkRecording ? <Square className="w-4 h-4 fill-current" /> : <Disc className="w-4 h-4" />}
                <span>{isTalkRecording ? 'Dừng thu âm' : 'Thu âm nghe lại'}</span>
              </button>

              <button
                type="button"
                onClick={resetTalkState}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Làm mới</span>
              </button>
            </div>

            {(talkSpeechError || talkRecordError) && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs font-bold text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{talkSpeechError || talkRecordError}</span>
              </div>
            )}

            <textarea
              value={talkTranscript}
              onChange={(e) => setTalkTranscript(e.target.value)}
              rows={4}
              placeholder="Bấm Micro để nói bài trình bày tiếng Trung của bạn (hoặc gõ bổ sung / chỉnh sửa trực tiếp tại đây)..."
              className="w-full rounded-2xl border-2 border-slate-200 focus:border-teal-500 focus:outline-none p-4 font-hanzi text-base text-slate-900 bg-slate-50 focus:bg-white"
            />

            {talkAudioUrl && (
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-extrabold text-sky-900 inline-flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-sky-600" />
                  <span>Nghe lại bài nói của bạn:</span>
                </span>
                <audio controls src={talkAudioUrl} className="w-full sm:w-72 h-10" />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="text-[11px] font-extrabold uppercase text-slate-400">Từ khóa đã dùng</div>
                <div className="text-xl font-black text-teal-700 mt-0.5">
                  {talkOfflineStats.matchedKeywords.length} / {currentTalkPrompt.keywords.length}
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="text-[11px] font-extrabold uppercase text-slate-400">Độ dài câu nói</div>
                <div className="text-xl font-black text-slate-900 mt-0.5">
                  {talkOfflineStats.hanziCount} / {currentTalkPrompt.minHanzi} chữ
                </div>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
                <div className="text-[11px] font-extrabold uppercase text-emerald-700">Điểm chấm nhanh Offline</div>
                <div className="text-xl font-black text-emerald-700 mt-0.5">
                  {talkOfflineStats.offlineScore} / 100
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-violet-200 bg-violet-50/70 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-violet-800">
                  <Sparkles className="w-4 h-4" />
                  <span>AI nhận xét &amp; sửa câu nói tự nhiên</span>
                </span>
                {hasAiKey ? (
                  <button
                    type="button"
                    disabled={aiLoading || !talkTranscript.trim()}
                    onClick={() => void handleEvaluateTalkWithAi()}
                    className="btn-gamified inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-xs font-extrabold border-b-4 border-violet-800 cursor-pointer"
                  >
                    {aiLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang chấm bài nói...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Nhờ AI chấm &amp; góp ý</span>
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab('settings')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-violet-100 text-violet-700 border-2 border-violet-300 text-xs font-extrabold cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>Cài AI Key trong Cài đặt</span>
                  </button>
                )}
              </div>

              {!hasAiKey && (
                <p className="text-xs font-semibold text-violet-900">
                  Bạn vẫn luyện nói và chấm điểm offline bình thường! Thêm API Key trong Cài đặt nếu muốn AI sửa câu tự nhiên như người bản xứ.
                </p>
              )}

              {aiError && (
                <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                  {aiError}
                </div>
              )}

              {aiResult && (
                <div className="rounded-2xl bg-white border border-violet-200 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-black text-slate-900">
                      Điểm AI đánh giá: <span className="text-violet-700">{aiResult.score}/100</span>
                    </span>
                    <span className="text-xs font-bold text-emerald-700">{aiResult.encouragement}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                    {aiResult.naturalness}
                  </p>
                  {aiResult.corrections.length > 0 && (
                    <ul className="space-y-1 text-xs font-semibold text-slate-700 list-disc pl-5">
                      {aiResult.corrections.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                  )}
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase text-emerald-800">
                        Câu nói gợi ý tự nhiên hơn
                      </span>
                      <AudioButton text={aiResult.suggestedHanzi} size="sm" variant="subtle" />
                    </div>
                    <p className="font-hanzi text-base font-bold text-slate-900">{aiResult.suggestedHanzi}</p>
                    {aiResult.suggestedPinyin && (
                      <p className="text-xs font-bold text-teal-700">{aiResult.suggestedPinyin}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => setShowTalkSample((prev) => !prev)}
                className="text-xs font-extrabold text-teal-700 hover:text-teal-900 cursor-pointer"
              >
                {showTalkSample ? 'Ẩn bài nói mẫu tham khảo' : 'Xem bài nói mẫu tham khảo'}
              </button>
              {showTalkSample && (
                <div className="mt-2.5 rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-500">Bài nói mẫu ({currentTalkPrompt.level})</span>
                    <AudioButton text={currentTalkPrompt.sampleHanzi} size="sm" variant="pill" label="Nghe mẫu" />
                  </div>
                  <p className="font-hanzi text-base font-bold text-slate-900">{currentTalkPrompt.sampleHanzi}</p>
                  <p className="text-xs font-bold text-teal-700">{currentTalkPrompt.samplePinyin}</p>
                  <p className="text-xs font-semibold text-slate-600">{currentTalkPrompt.sampleMeaning}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
