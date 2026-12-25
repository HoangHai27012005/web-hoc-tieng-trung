import type { ExamSectionType, ExamTrack, HskLevel, MockExam, MockExamQuestion } from '../types';

export type HskWrittenLevel = 'HSK1' | 'HSK2' | 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6';
export type HskSpeakingLevel = 'HSK3' | 'HSK4' | 'HSK5' | 'HSK6';

export interface HskWrittenBlueprint {
  level: HskWrittenLevel;
  listening: number;
  reading: number;
  writing: number;
  total: number;
  durationLabel: string;
  summary: string;
}

export interface HskSpeakingBlueprint {
  level: HskSpeakingLevel;
  questionCount: number;
  durationLabel: string;
  tasks: string;
}

export const HSK_WRITTEN_BLUEPRINTS: Record<HskWrittenLevel, HskWrittenBlueprint> = {
  HSK1: {
    level: 'HSK1',
    listening: 20,
    reading: 20,
    writing: 0,
    total: 40,
    durationLabel: '~40 phút',
    summary: 'Cơ bản: Nghe hiểu & Đọc hiểu (không có phần Viết)',
  },
  HSK2: {
    level: 'HSK2',
    listening: 25,
    reading: 25,
    writing: 10,
    total: 60,
    durationLabel: '~60 phút',
    summary: 'Sơ cấp nâng cao: Bắt đầu có 10 câu Viết ngắn',
  },
  HSK3: {
    level: 'HSK3',
    listening: 30,
    reading: 30,
    writing: 10,
    total: 70,
    durationLabel: '~83 phút',
    summary: 'Trung cấp đầu: Nghe – Đọc – Viết câu hoàn chỉnh',
  },
  HSK4: {
    level: 'HSK4',
    listening: 32,
    reading: 32,
    writing: 6,
    total: 70,
    durationLabel: '~85 phút',
    summary: 'Trung cấp: Đọc đoạn dài & Viết câu theo từ khóa',
  },
  HSK5: {
    level: 'HSK5',
    listening: 35,
    reading: 35,
    writing: 2,
    total: 72,
    durationLabel: '~105 phút',
    summary: 'Trung cao cấp: Đọc hiểu sâu & Viết 2 đoạn văn ngắn',
  },
  HSK6: {
    level: 'HSK6',
    listening: 40,
    reading: 40,
    writing: 2,
    total: 82,
    durationLabel: '~125 phút',
    summary: 'Cao cấp: Đọc hiểu học thuật & Viết tóm tắt/bình luận',
  },
};

export const HSK_SPEAKING_BLUEPRINTS: Record<HskSpeakingLevel, HskSpeakingBlueprint> = {
  HSK3: {
    level: 'HSK3',
    questionCount: 15,
    durationLabel: '~15 phút',
    tasks: 'Nghe – nhắc lại, mô tả tranh, trả lời cá nhân',
  },
  HSK4: {
    level: 'HSK4',
    questionCount: 5,
    durationLabel: '~20 phút',
    tasks: 'Thuật lại, mô tả tranh dài hơn, xử lý tình huống',
  },
  HSK5: {
    level: 'HSK5',
    questionCount: 5,
    durationLabel: '~23 phút',
    tasks: 'Phân tích vấn đề xã hội, diễn đạt logic',
  },
  HSK6: {
    level: 'HSK6',
    questionCount: 5,
    durationLabel: '~23 phút',
    tasks: 'Thảo luận chuyên sâu, lập luận mạch lạc',
  },
};

export interface ExamAiPromptOptions {
  difficulty: HskLevel;
  track?: ExamTrack;
  topic: string;
  questionCount: number;
  durationMinutes: number;
}

const VALID_HSK_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'HSK5', 'HSK6', 'Custom'];
const VALID_SECTIONS: ExamSectionType[] = [
  'listening',
  'reading',
  'writing',
  'speaking',
  'grammar',
  'cloze',
];

export function createSeedExams(): MockExam[] {
  const createdAt = '2025-01-01T00:00:00.000Z';

  return [
    {
      id: 'exam-hsk1-real',
      title: 'Đề thi thử HSK 1 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 1 gồm 6 câu hỏi trọng tâm: 3 câu Nghe hiểu và 3 câu Đọc hiểu (không có phần Viết), sát cấu trúc HSK 3.0.',
      difficulty: 'HSK1',
      track: 'written',
      durationMinutes: 10,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk1-q1',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và chọn địa điểm người nói đang nhắc tới:',
          audioText: '请问，北京饭店怎么走？我想去那里吃午饭。',
          passageHanzi: '请问，北京饭店怎么走？我想去那里吃午饭。',
          passagePinyin: 'Qǐngwèn, Běijīng fàndiàn zěnme zǒu? Wǒ xiǎng qù nàlǐ chī wǔfàn.',
          options: [
            'Khách sạn / Nhà hàng Bắc Kinh',
            'Trường đại học Bắc Kinh',
            'Bệnh viện Bắc Kinh',
            'Ga tàu Bắc Kinh',
          ],
          correctAnswer: 'Khách sạn / Nhà hàng Bắc Kinh',
          explanation:
            'Trong câu nghe có từ "北京饭店" (nhà hàng/khách sạn Bắc Kinh) và "吃午饭" (ăn trưa).',
        },
        {
          id: 'hsk1-q2',
          section: 'listening',
          prompt: 'Nghe câu nói và chọn thời gian đi xem phim:',
          audioText: '现在是上午九点半，我们十点去看电影吧。',
          passageHanzi: '现在是上午九点半，我们十点去看电影吧。',
          passagePinyin: 'Xiànzài shì shàngwǔ jiǔdiǎn bàn, wǒmen shídiǎn qù kàn diànyǐng ba.',
          options: [
            '10 giờ sáng đi xem phim',
            '9 giờ rưỡi đi xem phim',
            '10 giờ tối đi ăn cơm',
            '9 giờ sáng đi học',
          ],
          correctAnswer: '10 giờ sáng đi xem phim',
          explanation:
            'Hiện tại là 9 giờ 30 sáng (上午九点半), còn thời gian đi xem phim là 10 giờ (十点去看电影).',
        },
        {
          id: 'hsk1-q3',
          section: 'listening',
          prompt: 'Nghe câu nói và cho biết người nói muốn uống gì:',
          audioText: '今天很冷，我想喝一杯热茶，不喝冷水。',
          passageHanzi: '今天很冷，我想喝一杯热茶，不喝冷水。',
          passagePinyin: 'Jīntiān hěn lěng, wǒ xiǎng hē yì bēi rèchá, bù hē lěngshuǐ.',
          options: ['Một ly trà nóng', 'Một ly nước lạnh', 'Một tách cà phê đá', 'Một chai nước cam'],
          correctAnswer: 'Một ly trà nóng',
          explanation: '"一杯热茶" nghĩa là một ly trà nóng, "不喝冷水" là không uống nước lạnh.',
        },
        {
          id: 'hsk1-q4',
          section: 'reading',
          prompt: 'Đọc câu sau và chọn nghĩa đúng nhất:',
          passageHanzi: '我妈妈是医生，她在医院工作。',
          passagePinyin: 'Wǒ māma shì yīshēng, tā zài yīyuàn gōngzuò.',
          options: [
            'Mẹ tôi là bác sĩ, bà làm việc ở bệnh viện.',
            'Mẹ tôi là giáo viên, bà làm việc ở trường học.',
            'Mẹ tôi bị ốm, bà đang ở bệnh viện.',
            'Mẹ tôi đi bệnh viện thăm bạn.',
          ],
          correctAnswer: 'Mẹ tôi là bác sĩ, bà làm việc ở bệnh viện.',
          explanation:
            '"医生" (yīshēng) là bác sĩ, "在医院工作" (zài yīyuàn gōngzuò) là làm việc tại bệnh viện.',
        },
        {
          id: 'hsk1-q5',
          section: 'reading',
          prompt: 'Đọc đoạn ngắn và trả lời: Tiểu Minh mua thứ gì?',
          passageHanzi: '今天天气很热，小明去商店买了两个苹果和一杯冷茶。',
          passagePinyin:
            'Jīntiān tiānqì hěn rè, Xiǎomíng qù shāngdiàn mǎi le liǎng gè píngguǒ hé yì bēi lěngchá.',
          options: [
            'Hai quả táo và một ly trà lạnh',
            'Hai ly trà nóng và một quả táo',
            'Ba quả táo và một chai nước',
            'Một tách cà phê và bánh mì',
          ],
          correctAnswer: 'Hai quả táo và một ly trà lạnh',
          explanation: '"两个苹果" là hai quả táo, "一杯冷茶" là một ly trà lạnh.',
        },
        {
          id: 'hsk1-q6',
          section: 'reading',
          prompt: 'Chọn từ đúng điền vào chỗ trống: "桌子上___三本书。"',
          passageHanzi: '桌子上___三本书。',
          passagePinyin: 'Zhuōzi shàng ___ sān běn shū.',
          options: ['有', '是', '在', '去'],
          correctAnswer: '有',
          explanation:
            'Cấu trúc tồn tại "Địa điểm + 有 + Danh từ": 桌子上有三本书 (Trên bàn có ba quyển sách).',
        },
      ],
    },
    {
      id: 'exam-hsk2-real',
      title: 'Đề thi thử HSK 2 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 2 gồm 6 câu: 2 Nghe hiểu, 2 Đọc hiểu và 2 Viết ngắn (sắp xếp câu và tự viết câu ngắn theo từ gợi ý).',
      difficulty: 'HSK2',
      track: 'written',
      durationMinutes: 12,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk2-q1',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và cho biết người nói sẽ đi sân bay bằng phương tiện gì:',
          audioText: '去机场坐公共汽车太慢了，我们还是打出租车去吧。',
          passageHanzi: '去机场坐公共汽车太慢了，我们还是打出租车去吧。',
          passagePinyin:
            'Qù jīchǎng zuò gōnggòng qìchē tài màn le, wǒmen háishì dǎ chūzūchē qù ba.',
          options: ['Đi taxi', 'Đi xe buýt', 'Đi tàu điện ngầm', 'Đi bộ'],
          correctAnswer: 'Đi taxi',
          explanation:
            'Người nói chê xe buýt (公共汽车) quá chậm và đề nghị "还是打出租车去吧" (vẫn nên bắt taxi đi thôi).',
        },
        {
          id: 'hsk2-q2',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và chọn nhận xét đúng về thời tiết hôm nay:',
          audioText: '今天的天气比昨天暖和多了，但是晚上可能会下雨。',
          passageHanzi: '今天的天气比昨天暖和多了，但是晚上可能会下雨。',
          passagePinyin:
            'Jīntiān de tiānqì bǐ zuótiān nuǎnhuo duō le, dànshì wǎnshang kěnéng huì xiàyǔ.',
          options: [
            'Hôm nay ấm hơn hôm qua nhiều, tối có thể mưa',
            'Hôm nay lạnh hơn hôm qua và đang mưa to',
            'Hôm qua ấm hơn hôm nay nhiều',
            'Tối nay chắc chắn trời nắng đẹp',
          ],
          correctAnswer: 'Hôm nay ấm hơn hôm qua nhiều, tối có thể mưa',
          explanation:
            '"比昨天暖和多了" là ấm hơn hôm qua nhiều; "晚上可能会下雨" là tối có thể sẽ mưa.',
        },
        {
          id: 'hsk2-q3',
          section: 'reading',
          prompt: 'Đọc đoạn sau và cho biết vì sao Tiểu Lý không đi đá bóng:',
          passageHanzi:
            '小李平时每天下午都去踢足球，可是这周他准备考试，每天都在图书馆复习。',
          passagePinyin:
            'Xiǎolǐ píngshí měitiān xiàwǔ dōu qù tī zúqiú, kěshì zhè zhōu tā zhǔnbèi kǎoshì, měitiān dōu zài túshūguǎn fùxí.',
          options: [
            'Vì tuần này cậu ấy bận ôn thi ở thư viện',
            'Vì cậu ấy bị đau chân',
            'Vì trời mưa suốt cả tuần',
            'Vì cậu ấy không thích đá bóng nữa',
          ],
          correctAnswer: 'Vì tuần này cậu ấy bận ôn thi ở thư viện',
          explanation:
            'Cụm "准备考试，每天都在图书馆复习" cho biết tuần này Tiểu Lý ôn thi ở thư viện.',
        },
        {
          id: 'hsk2-q4',
          section: 'reading',
          prompt: 'Đọc bảng thông báo ngắn và chọn kết luận đúng:',
          passageHanzi: '本店营业时间：上午九点到晚上九点半。周末不休息，欢迎光临！',
          passagePinyin:
            'Běndiàn yíngyè shíjiān: shàngwǔ jiǔdiǎn dào wǎnshang jiǔdiǎn bàn. Zhōumò bù xiūxi, huānyíng guānglín!',
          options: [
            'Cuối tuần cửa hàng vẫn mở cửa bình thường',
            'Chủ nhật cửa hàng đóng cửa nghỉ',
            'Cửa hàng mở cửa đến 9 giờ tối',
            'Cửa hàng chỉ bán buổi sáng',
          ],
          correctAnswer: 'Cuối tuần cửa hàng vẫn mở cửa bình thường',
          explanation: '"周末不休息" nghĩa là cuối tuần không nghỉ; mở cửa đến 9:30 tối.',
        },
        {
          id: 'hsk2-q5',
          section: 'writing',
          writingType: 'choice',
          prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh: [比 / 五厘米 / 我 / 高 / 他]',
          passageHanzi: '比 / 五厘米 / 我 / 高 / 他',
          passagePinyin: 'bǐ / wǔ límǐ / wǒ / gāo / tā',
          options: [
            '他比我高五厘米。',
            '他比我五厘米高。',
            '我高他比五厘米。',
            '他五厘米比我高。',
          ],
          correctAnswer: '他比我高五厘米。',
          explanation:
            'Cấu trúc so sánh chữ 比 có số lượng cụ thể: A + 比 + B + Tính từ + Số lượng (他比我高五厘米).',
        },
        {
          id: 'hsk2-q6',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Dùng từ gợi ý "已经" (đã) và "两次" (hai lần) viết 1 câu tiếng Trung hoàn chỉnh nói về việc từng đi một thành phố.',
          passageHanzi: '关键词：已经、两次',
          passagePinyin: 'Guānjiàncí: yǐjīng, liǎng cì',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '我已经去过两次上海了。(Wǒ yǐjīng qù guo liǎng cì Shànghǎi le. — Tôi đã từng đi Thượng Hải hai lần rồi.)',
          explanation:
            'Kết hợp "已经" trước động từ, trợ từ kinh nghiệm "过" sau động từ và bổ ngữ động lượng "两次" trước tân ngữ địa điểm.',
        },
      ],
    },
    {
      id: 'exam-hsk3-real',
      title: 'Đề thi thử HSK 3 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 3 gồm 6 câu: 2 Nghe hiểu công sở & đời sống, 2 Đọc hiểu đoạn ngắn và 2 Viết câu hoàn chỉnh (câu chữ 把 & từ khóa).',
      difficulty: 'HSK3',
      track: 'written',
      durationMinutes: 15,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk3-q1',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và cho biết người nói nhờ đồng nghiệp làm việc gì:',
          audioText: '小王，麻烦你把这份合同打印两份，下午开会的时候要用。',
          passageHanzi: '小王，麻烦你把这份合同打印两份，下午开会的时候要用。',
          passagePinyin:
            'Xiǎowáng, máfan nǐ bǎ zhè fèn hétong dǎyìn liǎng fèn, xiàwǔ kāihuì de shíhou yào yòng.',
          options: [
            'In bản hợp đồng thành 2 bản cho cuộc họp buổi chiều',
            'Gửi email hợp đồng cho khách hàng ngay bây giờ',
            'Dịch bản hợp đồng sang tiếng Anh trước buổi trưa',
            'Hủy cuộc họp buổi chiều vì chưa có hợp đồng',
          ],
          correctAnswer: 'In bản hợp đồng thành 2 bản cho cuộc họp buổi chiều',
          explanation:
            'Câu chữ 把: "把这份合同打印两份" (in bản hợp đồng này thành 2 bản) để dùng lúc họp chiều.',
        },
        {
          id: 'hsk3-q2',
          section: 'listening',
          prompt: 'Nghe câu nói và xác định thái độ của người nói:',
          audioText:
            '虽然这次比赛我们没拿到第一名，但是大家都尽力了，没关系，下次继续努力！',
          passageHanzi:
            '虽然这次比赛我们没拿到第一名，但是大家都尽力了，没关系，下次继续努力！',
          passagePinyin:
            'Suīrán zhè cì bǐsài wǒmen méi nádào dì-yī míng, dànshì dàjiā dōu jìnlì le, méiguānxi, xiàcì jìxù nǔlì!',
          options: [
            'Động viên tích cực, không trách móc',
            'Tức giận vì đội không giành giải nhất',
            'Muốn bỏ cuộc không thi lần sau nữa',
            'Nghi ngờ kết quả cuộc thi không công bằng',
          ],
          correctAnswer: 'Động viên tích cực, không trách móc',
          explanation:
            'Cụm "大家都尽力了，没关系，下次继续努力" thể hiện tinh thần động viên tích cực.',
        },
        {
          id: 'hsk3-q3',
          section: 'reading',
          prompt: 'Đọc đoạn ngắn sau và chọn ý chính đúng nhất:',
          passageHanzi:
            '以前我习惯晚上十二点以后才睡觉，第二天上班总是觉得很困。后来我把手机放在客厅，十点半就上床休息，现在精力好多了。',
          passagePinyin:
            'Yǐqián wǒ xíguàn wǎnshang shíèr diǎn yǐhòu cái shuìjiào, dì-èr tiān shàngbān zǒngshì juéde hěn kùn. Hòulái wǒ bǎ shǒujī fàng zài kètīng, shídiǎn bàn jiù shàngchuáng xiūxi, xiànzài jīnglì hǎo duō le.',
          options: [
            'Để điện thoại ngoài phòng khách và ngủ sớm giúp tinh thần tốt hơn hẳn',
            'Người viết bị mất điện thoại ở phòng khách',
            'Người viết phải làm thêm giờ đến 12 giờ đêm mỗi ngày',
            'Ngủ muộn giúp người viết làm việc hiệu quả hơn',
          ],
          correctAnswer:
            'Để điện thoại ngoài phòng khách và ngủ sớm giúp tinh thần tốt hơn hẳn',
          explanation:
            'Người viết thay đổi thói quen bằng cách để điện thoại ngoài phòng khách và ngủ lúc 10:30, kết quả là "精力好多了".',
        },
        {
          id: 'hsk3-q4',
          section: 'reading',
          prompt: 'Đọc đoạn văn ngắn và chọn thông tin ĐÚNG về quán ăn:',
          passageHanzi:
            '这家四川菜馆味道非常正宗，价格也不贵，就是周末人特别多，如果不提前预约，一般要排队半个小时以上。',
          passagePinyin:
            'Zhè jiā Sìchuān càiguǎn wèidào fēicháng zhèngzōng, jiàgé yě bú guì, jiùshì zhōumò rén tèbié duō, rúguǒ bù tíqián yùyuē, yìbān yào páiduì bàn gè xiǎoshí yǐshàng.',
          options: [
            'Món ăn chuẩn vị, giá hợp lý nhưng cuối tuần nên đặt bàn trước',
            'Giá món ăn rất đắt nên ít khách vào cuối tuần',
            'Quán không nhận đặt bàn trước',
            'Chỉ cần xếp hàng 5 phút là có bàn vào cuối tuần',
          ],
          correctAnswer:
            'Món ăn chuẩn vị, giá hợp lý nhưng cuối tuần nên đặt bàn trước',
          explanation:
            '"味道正宗" (chuẩn vị), "价格不贵" (giá hợp lý), cuối tuần không đặt trước phải xếp hàng hơn 30 phút.',
        },
        {
          id: 'hsk3-q5',
          section: 'writing',
          writingType: 'choice',
          prompt: 'Chọn câu chữ 把 được sắp xếp đúng chuẩn ngữ pháp HSK 3:',
          options: [
            '请把窗户关上，外面风太大了。',
            '请把窗户关，外面风太大了。',
            '请关上把窗户，外面风太大了。',
            '请把不窗户关上，外面风太大了。',
          ],
          correctAnswer: '请把窗户关上，外面风太大了。',
          explanation:
            'Trong câu chữ 把, động từ cần có bổ ngữ/trợ từ đi kèm (关上) và không để động từ đơn âm tiết đứng trơ.',
        },
        {
          id: 'hsk3-q6',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Dùng cấu trúc "除了…以外，还…" viết 1 câu hoàn chỉnh giới thiệu kỹ năng hoặc sở thích của một người.',
          passageHanzi: '结构：除了……以外，还……',
          passagePinyin: 'Jiégòu: chúle... yǐwài, hái...',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '除了英语以外，她还会说流利的汉语。(Chúle Yīngyǔ yǐwài, tā hái huì shuō liúlì de Hànyǔ. — Ngoài tiếng Anh ra, cô ấy còn nói được tiếng Trung lưu loát.)',
          explanation:
            'Cấu trúc "除了 A 以外，主语 + 还 + B" dùng để bổ sung thêm thông tin cùng chiều (ngoài A ra còn B).',
        },
      ],
    },
    {
      id: 'exam-hsk4-real',
      title: 'Đề thi thử HSK 4 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 4 gồm 6 câu: 2 Nghe hiểu suy luận, 2 Đọc hiểu đoạn dài và 2 Viết câu theo cấu trúc/từ khóa trung cấp.',
      difficulty: 'HSK4',
      track: 'written',
      durationMinutes: 15,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk4-q1',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và cho biết ý chính người nói muốn khuyên điều gì:',
          audioText:
            '工作再忙也要注意身体，每天抽出二十分钟散步，不仅能缓解压力，还能提高工作效率。',
          passageHanzi:
            '工作再忙也要注意身体，每天抽出二十分钟散步，不仅能缓解压力，还能提高工作效率。',
          passagePinyin:
            'Gōngzuò zài máng yě yào zhùyì shēntǐ, měitiān chōuchū èrshí fēnzhōng sànbù, bùjǐn néng huǎnjiě yālì, hái néng tígāo gōngzuò xiàolǜ.',
          options: [
            'Dù bận vẫn nên dành 20 phút đi bộ mỗi ngày để giảm áp lực và tăng hiệu suất',
            'Nên xin nghỉ việc khi cảm thấy công việc quá bận rộn',
            'Đi bộ buổi tối sẽ làm giảm hiệu suất làm việc ngày hôm sau',
            'Chỉ cần tập thể dục vào cuối tuần là đủ',
          ],
          correctAnswer:
            'Dù bận vẫn nên dành 20 phút đi bộ mỗi ngày để giảm áp lực và tăng hiệu suất',
          explanation:
            'Cấu trúc "再……也……" (dù… đến mấy cũng…) và "不仅……还……" (không những… mà còn…) nhấn mạnh lợi ích của việc đi bộ 20 phút mỗi ngày.',
        },
        {
          id: 'hsk4-q2',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và cho biết vì sao chuyến bay bị đổi giờ:',
          audioText:
            '各位旅客，由于目的地天气原因，原定于下午三点起飞的航班将推迟一小时，请大家耐心等待。',
          passageHanzi:
            '各位旅客，由于目的地天气原因，原定于下午三点起飞的航班将推迟一小时，请大家耐心等待。',
          passagePinyin:
            'Gèwèi lǚkè, yóuyú mùdìdì tiānqì yuányīn, yuándìng yú xiàwǔ sāndiǎn qǐfēi de hángbān jiāng tuīchí yì xiǎoshí, qǐng dàjiā nàixīn děngdài.',
          options: [
            'Do thời tiết tại điểm đến nên chuyến bay hoãn 1 tiếng',
            'Do máy bay gặp sự cố kỹ thuật nên hủy chuyến',
            'Chuyến bay sẽ cất cánh sớm hơn 1 tiếng',
            'Hành khách phải đổi sang chuyến bay ngày mai',
          ],
          correctAnswer: 'Do thời tiết tại điểm đến nên chuyến bay hoãn 1 tiếng',
          explanation:
            '"由于目的地天气原因" (do nguyên nhân thời tiết ở điểm đến) và "推迟一小时" (hoãn 1 tiếng).',
        },
        {
          id: 'hsk4-q3',
          section: 'reading',
          prompt: 'Đọc đoạn văn sau và chọn nhận định phù hợp nhất:',
          passageHanzi:
            '很多人买书时总觉得越多越好，结果买回家却一直放在书架上。其实，真正有价值的不是你拥有多少本书，而是你认真读完并能运用到生活中的那几本。',
          passagePinyin:
            'Hěnduō rén mǎishū shí zǒng juéde yuè duō yuè hǎo, jiéguǒ mǎi huíjiā què yìzhí fàng zài shūjià shàng. Qíshí, zhēnzhèng yǒu jiàzhí de búshì nǐ yōngyǒu duōshao běn shū, érshì nǐ rènzhēn dúwán bìng néng yùnyòng dào shēnghuó zhōng de nà jǐ běn.',
          options: [
            'Giá trị của sách nằm ở việc đọc kỹ và áp dụng vào đời sống chứ không phải mua thật nhiều',
            'Nên mua càng nhiều sách để trưng bày trên kệ càng tốt',
            'Sách giấy ngày nay không còn giá trị sử dụng nữa',
            'Chỉ nên đọc sách chuyên ngành, không nên đọc sách kỹ năng',
          ],
          correctAnswer:
            'Giá trị của sách nằm ở việc đọc kỹ và áp dụng vào đời sống chứ không phải mua thật nhiều',
          explanation:
            'Cấu trúc "不是……而是……" (không phải… mà là…) khẳng định điều quan trọng là đọc kỹ và vận dụng vào cuộc sống.',
        },
        {
          id: 'hsk4-q4',
          section: 'reading',
          prompt: 'Đọc đoạn sau và chọn từ thích hợp điền vào chỗ trống:',
          passageHanzi: '在团队合作中，成员之间相互信任和及时沟通___重要。',
          passagePinyin:
            'Zài tuánduì hézuò zhōng, chéngyuán zhījiān xiānghù xìnrèn hé jíshí gōutōng ___ zhòngyào.',
          options: ['极其', '稍微', '几乎', '偶尔'],
          correctAnswer: '极其',
          explanation:
            '"极其" (vô cùng, hết sức) là phó từ mức độ cao phù hợp với "重要" (quan trọng) trong ngữ cảnh làm việc nhóm.',
        },
        {
          id: 'hsk4-q5',
          section: 'writing',
          writingType: 'choice',
          prompt:
            'Sắp xếp các cụm từ sau thành câu HSK 4 đúng: [顺利 / 这项任务 / 完成了 / 大家 / 共同努力下 / 在]',
          passageHanzi: '顺利 / 这项任务 / 完成了 / 大家 / 共同努力下 / 在',
          passagePinyin: 'shùnlì / zhè xiàng rènwu / wánchéng le / dàjiā / gòngtóng nǔlì xià / zài',
          options: [
            '在大家共同努力下，顺利完成了这项任务。',
            '这项任务在大家共同努力下完成了顺利。',
            '大家在顺利完成了这项任务共同努力下。',
            '顺利在大家共同努力下这项任务完成了。',
          ],
          correctAnswer: '在大家共同努力下，顺利完成了这项任务。',
          explanation:
            'Cấu trúc "在……下" (dưới sự… của…) đặt làm trạng ngữ đầu câu, theo sau là trạng ngữ "顺利" + động từ "完成了" + tân ngữ "这项任务".',
        },
        {
          id: 'hsk4-q6',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Dùng 3 từ khóa "养成" (hình thành thói quen), "习惯" (thói quen), "坚持" (kiên trì) viết 1–2 câu tiếng Trung hoàn chỉnh.',
          passageHanzi: '关键词：养成、习惯、坚持',
          passagePinyin: 'Guānjiàncí: yǎngchéng, xíguàn, jiānchí',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '只要每天坚持练习听力，就能慢慢养成良好的学习习惯。(Zhǐyào měitiān jiānchí liànxí tīnglì, jiù néng mànmàn yǎngchéng liánghǎo de xuéxí xíguàn. — Chỉ cần kiên trì luyện nghe mỗi ngày thì có thể dần hình thành thói quen học tập tốt.)',
          explanation:
            'Cụm cố định "养成……习惯" (hình thành thói quen…) kết hợp với "坚持 + V" tạo câu HSK 4 chuẩn xác, tự nhiên.',
        },
      ],
    },
    {
      id: 'exam-hsk5-real',
      title: 'Đề thi thử HSK 5 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 5 gồm 6 câu: 2 Nghe hiểu chuyên sâu, 2 Đọc hiểu lập luận và 2 bài Viết đoạn văn ngắn (80 chữ) theo từ khóa và chủ đề.',
      difficulty: 'HSK5',
      track: 'written',
      durationMinutes: 18,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk5-q1',
          section: 'listening',
          prompt: 'Nghe đoạn bình luận và xác định quan điểm chính của người nói về làm việc từ xa:',
          audioText:
            '远程办公确实节省了通勤时间，让员工能更灵活地安排生活，但如果缺乏面对面的交流，团队凝聚力和创新效率也容易受到影响。',
          passageHanzi:
            '远程办公确实节省了通勤时间，让员工能更灵活地安排生活，但如果缺乏面对面的交流，团队凝聚力和创新效率也容易受到影响。',
          passagePinyin:
            'Yuǎnchéng bàngōng quèshí jiéshěng le tōngqín shíjiān, ràng yuángōng néng gèng línghuó de ānpái shēnghuó, dàn rúguǒ quēfá miànduìmiàn de jiāoliú, tuánduì níngjùlì hé chuàngxīn xiàolǜ yě róngyì shòudào yǐngxiǎng.',
          options: [
            'Làm việc từ xa có ưu điểm tiết kiệm thời gian nhưng cũng tiềm ẩn hạn chế về gắn kết nhóm',
            'Làm việc từ xa hoàn toàn vượt trội và nên thay thế văn phòng truyền thống',
            'Làm việc từ xa làm tăng thời gian đi lại của nhân viên',
            'Giao tiếp trực tiếp không ảnh hưởng đến sự sáng tạo của nhóm',
          ],
          correctAnswer:
            'Làm việc từ xa có ưu điểm tiết kiệm thời gian nhưng cũng tiềm ẩn hạn chế về gắn kết nhóm',
          explanation:
            'Người nói dùng cặp "确实……但如果……" để đánh giá hai mặt: lợi ích (节省通勤时间, 灵活安排生活) và rủi ro (影响团队凝聚力和创新效率).',
        },
        {
          id: 'hsk5-q2',
          section: 'listening',
          prompt: 'Nghe đoạn tin ngắn và chọn kết luận chính xác về thói quen tiêu dùng xanh:',
          audioText:
            '最新调查显示，超过七成的年轻消费者愿意为环保包装支付略高的价格，这促使越来越多企业加快绿色转型。',
          passageHanzi:
            '最新调查显示，超过七成的年轻消费者愿意为环保包装支付略高的价格，这促使越来越多企业加快绿色转型。',
          passagePinyin:
            'Zuìxīn diàochá xiǎnshì, chāoguò qīchéng de niánqīng xiāofèizhě yuànyì wèi huánbǎo bāozhuāng zhīfù lüègāo de jiàgé, zhè cùshǐ yuèláiyuè duō qǐyè jiākuài lǜsè zhuǎnxíng.',
          options: [
            'Xu hướng chuộng bao bì thân thiện môi trường của giới trẻ thúc đẩy doanh nghiệp chuyển đổi xanh',
            'Người tiêu dùng trẻ từ chối mua sản phẩm có bao bì bảo vệ môi trường',
            'Doanh nghiệp đang giảm đầu tư vào sản xuất xanh vì chi phí thấp',
            'Chưa tới một nửa người trẻ quan tâm đến vấn đề môi trường',
          ],
          correctAnswer:
            'Xu hướng chuộng bao bì thân thiện môi trường của giới trẻ thúc đẩy doanh nghiệp chuyển đổi xanh',
          explanation:
            '"超过七成" (hơn 70%) sẵn sàng trả giá nhỉnh hơn cho bao bì xanh, từ đó "促使……企业加快绿色转型" (thúc đẩy doanh nghiệp tăng tốc chuyển đổi xanh).',
        },
        {
          id: 'hsk5-q3',
          section: 'reading',
          prompt: 'Đọc đoạn văn sau và chọn tiêu đề phù hợp nhất:',
          passageHanzi:
            '面对信息爆炸的时代，学会筛选信息比盲目收集更重要。与其每天花几个小时刷碎片化内容，不如定期精读几篇有深度的文章，建立自己的知识体系。',
          passagePinyin:
            'Miànduì xìnxī bàozhà de shídài, xuéhuì shāixuǎn xìnxī bǐ mángmù shōují gèng zhòngyào. Yǔqí měitiān huā jǐ gè xiǎoshí shuā suìpiànhuà nèiróng, bùrú dìngqī jīngdú jǐ piān yǒu shēndù de wénzhāng, jiànlì zìjǐ de zhīshi tǐxì.',
          options: [
            'Trong thời đại bùng nổ thông tin, chọn lọc và đọc sâu quan trọng hơn lướt tin rời rạc',
            'Cách tăng tốc độ lướt mạng xã hội mỗi ngày',
            'Vì sao không nên đọc các bài viết chuyên sâu',
            'Bí quyết thu thập càng nhiều dữ liệu càng tốt',
          ],
          correctAnswer:
            'Trong thời đại bùng nổ thông tin, chọn lọc và đọc sâu quan trọng hơn lướt tin rời rạc',
          explanation:
            'Cấu trúc "与其……不如……" (thà… còn hơn…) nhấn mạnh việc đọc sâu (精读) để xây dựng hệ thống tri thức thay vì lướt nội dung rời rạc (碎片化内容).',
        },
        {
          id: 'hsk5-q4',
          section: 'reading',
          prompt: 'Chọn từ chính xác nhất điền vào chỗ trống trong đoạn văn:',
          passageHanzi:
            '这项传统手工艺凝聚了几代人的智慧，然而随着现代工业的发展，它正___失传的危机。',
          passagePinyin:
            'Zhè xiàng chuántǒng shǒugōngyì níngjù le jǐ dài rén de zhìhuì, ránér suízhe xiàndài gōngyè de fāzhǎn, tā zhèng ___ shīchuán de wēijī.',
          options: ['面临', '面向', '面对面', '临近'],
          correctAnswer: '面临',
          explanation:
            '"面临 + 危机 / 挑战 / 困难" (đối mặt với khủng hoảng/thách thức) là kết hợp từ chuẩn mực ở trình độ HSK 5.',
        },
        {
          id: 'hsk5-q5',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Viết 1 đoạn văn ngắn (khoảng 70–90 chữ Hán) sử dụng đầy đủ 5 từ khóa sau: 挑战 (thử thách), 克服 (khắc phục), 收获 (thu hoạch), 信心 (niềm tin), 难忘 (khó quên).',
          passageHanzi: '关键词：挑战、克服、收获、信心、难忘',
          passagePinyin: 'Guānjiàncí: tiǎozhàn, kèfú, shōuhuò, xìnxīn, nánwàng',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '去年我第一次用汉语参加演讲比赛，对我来说是一次巨大的挑战。起初我非常紧张，但每天反复练习，最终克服了恐惧。虽然没有拿到第一名，可我收获了宝贵的经验和满满的信心，这段经历令我非常难忘。(Qùnián wǒ dì-yī cì yòng Hànyǔ cānjiā yǎnjiǎng bǐsài, duì wǒ lái shuō shì yí cì jùdà de tiǎozhàn. Qǐchū wǒ fēicháng jǐnzhāng, dàn měitiān fǎnfù liànxí, zuìzhōng kèfú le kǒngjù. Suīrán méiyǒu nádào dì-yī míng, kě wǒ shōuhuò le bǎoguì de jīngyàn hé mǎnmǎn de xìnxīn, zhè duàn jīnglì lìng wǒ fēicháng nánwàng.)',
          explanation:
            'Bài viết HSK 5 phần 1 cần lồng ghép tự nhiên cả 5 từ khóa vào một câu chuyện mạch lạc có mở đầu, diễn biến và bài học rút ra.',
        },
        {
          id: 'hsk5-q6',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Viết 1 đoạn văn ngắn (khoảng 80 chữ Hán) trình bày suy nghĩ của bạn về tầm quan trọng của việc học ngoại ngữ trong thời đại toàn cầu hóa.',
          passageHanzi: '题目：谈谈学习外语的重要性',
          passagePinyin: 'Tímù: Tántan xuéxí wàiyǔ de zhòngyàoxìng',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '在全球化时代，掌握一门外语不仅能拓宽我们的视野，还能带来更多职业发展机会。通过学习外语，我们可以直接了解不同国家的文化与思维方式，减少沟通障碍。因此，持续提升外语能力已经成为现代人不可或缺的竞争力。(Zài quánqiúhuà shídài, zhǎngwò yì mén wàiyǔ bùjǐn néng tuòkuān wǒmen de shìyě, hái néng dàilái gèng duō zhíyè fāzhǎn jīhuì. Tōngguò xuéxí wàiyǔ, wǒmen kěyǐ zhíjiē liǎojiě bùtóng guójiā de wénhuà yǔ sīwéi fāngshì, jiǎnshǎo gōutōng zhàngài. Yīncǐ, chíxù tíshēng wàiyǔ nénglì yǐjīng chéngwéi xiàndàirén bùkě huòquē de jìngzhēnglì.)',
          explanation:
            'Nên triển khai theo bố cục 3 phần rõ ràng: luận điểm mở đầu (不仅…还…), dẫn chứng/phân tích (通过…) và kết luận (因此…).',
        },
      ],
    },
    {
      id: 'exam-hsk6-real',
      title: 'Đề thi thử HSK 6 (Chuẩn HSK 3.0)',
      description:
        'Đề mô phỏng HSK 6 gồm 6 câu: 2 Nghe hiểu học thuật, 2 Đọc hiểu – phát hiện lỗi ngữ bệnh và 2 bài Viết tóm tắt / bình luận chuyên sâu.',
      difficulty: 'HSK6',
      track: 'written',
      durationMinutes: 20,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hsk6-q1',
          section: 'listening',
          prompt: 'Nghe đoạn trích học thuật và chọn nhận định đúng về vai trò của trí tuệ nhân tạo trong giáo dục:',
          audioText:
            '人工智能能够依据学生的学习轨迹提供个性化辅导，显著减轻教师的重复性工作；但教育的核心在于人格塑造与情感共鸣，这是算法难以替代的。',
          passageHanzi:
            '人工智能能够依据学生的学习轨迹提供个性化辅导，显著减轻教师的重复性工作；但教育的核心在于人格塑造与情感共鸣，这是算法难以替代的。',
          passagePinyin:
            'Réngōng zhìnéng nénggòu yījù xuéshēng de xuéxí guǐjì tígōng gèxìnghuà fǔdǎo, xiǎnzhù jiǎnqīng jiàoshī de chóngfùxìng gōngzuò; dàn jiàoyù de héxīn zàiyú réngé sùzào yǔ qínggǎn gòngmíng, zhè shì suànfǎ nányǐ tìdài de.',
          options: [
            'AI hỗ trợ cá nhân hóa học tập rất tốt nhưng không thể thay thế giá trị nhân cách và cảm xúc của giáo viên',
            'AI sẽ sớm thay thế hoàn toàn vai trò của người thầy trong lớp học',
            'AI không giúp ích gì cho việc giảm tải công việc lặp lại của giáo viên',
            'Thuật toán có thể tạo ra sự đồng cảm cảm xúc tốt hơn con người',
          ],
          correctAnswer:
            'AI hỗ trợ cá nhân hóa học tập rất tốt nhưng không thể thay thế giá trị nhân cách và cảm xúc của giáo viên',
          explanation:
            'Vế sau dấu chấm phẩy nhấn mạnh "教育的核心在于人格塑造与情感共鸣，这是算法难以替代的" (cốt lõi giáo dục là bồi dưỡng nhân cách và đồng cảm cảm xúc, điều thuật toán khó thay thế).',
        },
        {
          id: 'hsk6-q2',
          section: 'listening',
          prompt: 'Nghe đoạn phân tích kinh tế và xác định nguyên nhân chính giúp đô thị phát triển bền vững:',
          audioText:
            '城市更新并非简单地大拆大建，而是在保留历史文脉的基础上，完善公共交通与公共空间，使居民的获得感持续增强。',
          passageHanzi:
            '城市更新并非简单地大拆大建，而是在保留历史文脉的基础上，完善公共交通与公共空间，使居民的获得感持续增强。',
          passagePinyin:
            'Chéngshì gēngxīn bìngfēi jiǎndān de dàchāi dàjiàn, érshì zài bǎoliú lìshǐ wénmài de jīchǔ shàng, wánshàn gōnggòng jiāotōng yǔ gōnggòng kōngjiān, shǐ jūmín de huòdégǎn chíxù zēngqiáng.',
          options: [
            'Giữ gìn mạch văn hóa lịch sử kết hợp hoàn thiện hạ tầng công cộng cho cư dân',
            'Phá bỏ toàn bộ khu phố cũ để xây dựng trung tâm thương mại',
            'Hạn chế phát triển giao thông công cộng để bảo tồn di tích',
            'Chỉ tập trung mở rộng diện tích đô thị ra vùng ngoại ô',
          ],
          correctAnswer:
            'Giữ gìn mạch văn hóa lịch sử kết hợp hoàn thiện hạ tầng công cộng cho cư dân',
          explanation:
            'Cấu trúc "并非……而是……" phủ định cách làm "大拆大建" và đề cao "保留历史文脉" + "完善公共交通与公共空间".',
        },
        {
          id: 'hsk6-q3',
          section: 'reading',
          prompt: 'Chọn câu KHÔNG mắc lỗi ngữ bệnh (病句) theo chuẩn HSK 6:',
          options: [
            '通过这次深入调研，我们找到了制约项目进度的根本原因。',
            '通过这次深入调研，使我们找到了制约项目进度的根本原因。',
            '能否保持终身学习的态度，是决定一个人取得成功的关键因素。',
            '他不仅精通多国语言，而且还对古代建筑有非常浓厚的兴致和水平。',
          ],
          correctAnswer: '通过这次深入调研，我们找到了制约项目进度的根本原因。',
          explanation:
            'Câu 2 thiếu chủ ngữ do dùng cả "通过" và "使"; câu 3 lệch hai mặt – một mặt ("能否" vs "取得成功"); câu 4 ghép sai động từ – tân ngữ ("有……水平" không tự nhiên với "浓厚").',
        },
        {
          id: 'hsk6-q4',
          section: 'reading',
          prompt: 'Chọn cặp từ chính xác nhất điền vào đoạn văn học thuật:',
          passageHanzi:
            '保护非物质文化遗产既要尊重其历史原真性，又要结合当代审美进行创新表达，使其在新时代___出新的生命力，而不是沦为博物馆里___的标本。',
          passagePinyin:
            'Bǎohù fēiwùzhì wénhuà yíchǎn jì yào zūnzhòng qí lìshǐ yuánzhēnxìng, yòu yào jiéhé dāngdài shěnměi jìnxíng chuàngxīn biǎodá, shǐ qí zài xīn shídài ___ chū xīn de shēngmìnglì, ér búshì lúnwéi bówùguǎn lǐ ___ de biāoběn.',
          options: ['焕发 / 冰冷', '爆发 / 寒冷', '散发 / 冷静', '激发 / 凄凉'],
          correctAnswer: '焕发 / 冰冷',
          explanation:
            '"焕发生命力" (bừng lên sức sống mới) là cụm từ cố định chuẩn văn viết, đối lập với "冰冷的标本" (mẫu vật lạnh lẽo trong bảo tàng).',
        },
        {
          id: 'hsk6-q5',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Đọc đoạn tư liệu dưới đây và viết lại bản tóm tắt ngắn gọn (60–90 chữ Hán) giữ nguyên các mốc sự kiện cốt lõi, không thêm bình luận cá nhân.',
          passageHanzi:
            '青年画家林远曾在北京奔波多年却始终无人问津。一次偶然的机会，他回到家乡写生，被清晨薄雾中的梯田与老屋深深打动。此后三年，他潜心描绘乡村四季的细微变化，并将作品发布到线上平台。没想到，这些朴实而真挚的画作迅速引发关注，不仅让他举办了个人画展，也带动了家乡的乡村旅游。',
          passagePinyin:
            'Qīngnián huàjiā Lín Yuǎn céng zài Běijīng bēnbō duōnián què shǐzhōng wúrén wènjīn. Yí cì ǒurán de jīhuì, tā huídào jiāxiāng xiěshēng, bèi qīngchén bówù zhōng de tītián yǔ lǎowū shēnshēn dǎdòng. Cǐhòu sānnián, tā qiánxīn miáohuì xiāngcūn sìjì de xìwēi biànhuà, bìng jiāng zuòpǐn fābù dào xiànshàng píngtái. Méixiǎngdào, zhèxiē pǔshí ér zhēnzhì de huàzuò xùnsù yǐnfā guānzhù, bùjǐn ràng tā jǔbàn le gèrén huàzhǎn, yě dàidòng le jiāxiāng de xiāngcūn lǚyóu.',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '青年画家林远在北京多年未受关注。一次回乡写生时，他被家乡景色打动，随后用三年时间潜心创作乡村题材画作并发布到网上。这些真挚的作品迅速走红，不仅助他办成个展，还带动了当地乡村旅游。(Qīngnián huàjiā Lín Yuǎn zài Běijīng duōnián wèi shòu guānzhù. Yí cì huíxiāng xiěshēng shí, tā bèi jiāxiāng jǐngsè dǎdòng, suíhòu yòng sānnián shíjiān qiánxīn chuàngzuò xiāngcūn tícái huàzuò bìng fābù dào wǎngshàng. Zhèxiē zhēnzhì de zuòpǐn xùnsù zǒuhóng, bùjǐn zhù tā bànchéng gèzhǎn, hái dàidòng le dāngdì xiāngcūn lǚyóu.)',
          explanation:
            'Kỹ thuật viết tóm tắt HSK 6 (缩写): giữ đầy đủ nhân vật (林远), bước ngoặt (回乡写生), hành động (三年潜心创作并发布线上) và kết quả kép (个人画展 + 带动乡村旅游).',
        },
        {
          id: 'hsk6-q6',
          section: 'writing',
          writingType: 'text',
          prompt:
            'Viết đoạn bình luận ngắn (80–120 chữ Hán) về chủ đề: "Số hóa di sản văn hóa có giúp giới trẻ đến gần hơn với truyền thống không?"',
          passageHanzi: '议论题：文化遗产数字化是否有助于年轻人亲近传统？',
          passagePinyin: 'Yìlùntí: Wénhuà yíchǎn shùzìhuà shìfǒu yǒuzhùyú niánqīngrén qīnjìn chuántǒng?',
          options: [],
          correctAnswer: '',
          sampleAnswer:
            '我认为文化遗产数字化极大地拉近了年轻人与传统的距离。借助虚拟展馆、互动影像和短视频，原本遥远的历史文物变得鲜活可感，激发了年轻一代的探索兴趣。当然，数字化只是手段而非目的，唯有在创新呈现的同时坚守文化内涵，才能让传统真正融入当代生活。(Wǒ rènwéi wénhuà yíchǎn shùzìhuà jídà de lājìn le niánqīngrén yǔ chuántǒng de jùlí. Jièzhù xūnǐ zhǎnguǎn, hùdòng yǐngxiàng hé duǎnshìpín, yuánběn yáoyuǎn de lìshǐ wénwù biànde xiānhuó kěgǎn, jīfā le niánqīng yídài de tànsuǒ xìngqù. Dāngrán, shùzìhuà zhǐshì shǒuduàn ér fēi mùdì, wéiyǒu zài chuàngxīn chéngxiàn de tóngshí jiānshǒu wénhuà nèihán, cáinéng ràng chuántǒng zhēnzhèng róngrù dāngdài shēnghuó.)',
          explanation:
            'Bài bình luận HSK 6 đạt điểm cao khi nêu rõ lập trường, đưa ví dụ công cụ số hóa cụ thể và bổ sung góc nhìn phản biện cân bằng ("当然……唯有……才能……").',
        },
      ],
    },
    {
      id: 'exam-hskk3-real',
      title: 'Đề thi Nói HSKK Sơ cấp – HSK 3 (HSK 3.0)',
      description:
        'Mô phỏng bài thi Nói HSKK 3.0 trình độ HSK 3 gồm 4 nhiệm vụ: 2 câu Nghe – nhắc lại, 1 mô tả tình huống và 1 trả lời câu hỏi cá nhân.',
      difficulty: 'HSK3',
      track: 'speaking',
      durationMinutes: 15,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hskk3-q1',
          section: 'speaking',
          prompt: 'Phần 1 – Nghe và nhắc lại nguyên văn câu sau (chú ý ngắt nhịp và thanh điệu):',
          audioText: '明天上午九点，我们在学校门口见面，一起去图书馆复习。',
          passageHanzi: '明天上午九点，我们在学校门口见面，一起去图书馆复习。',
          passagePinyin:
            'Míngtiān shàngwǔ jiǔdiǎn, wǒmen zài xuéxiào ménkǒu jiànmiàn, yìqǐ qù túshūguǎn fùxí.',
          speakingCueVi:
            'Nghe kỹ 2 lần, chú ý cụm thời gian (明天上午九点), địa điểm (学校门口) và mục đích (去图书馆复习). Nhắc lại trôi chảy, rõ thanh 3 ở "上午、九点、一起".',
          sampleAnswer:
            '明天上午九点，我们在学校门口见面，一起去图书馆复习。(Míngtiān shàngwǔ jiǔdiǎn, wǒmen zài xuéxiào ménkǒu jiànmiàn, yìqǐ qù túshūguǎn fùxí.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Câu nghe – nhắc lại đánh giá độ chính xác của thanh điệu, biến điệu thanh 3 và khả năng giữ nguyên cấu trúc câu.',
        },
        {
          id: 'hskk3-q2',
          section: 'speaking',
          prompt: 'Phần 1 – Nghe và nhắc lại nguyên văn câu sau:',
          audioText: '虽然学汉语有点儿难，但是我觉得非常有意思。',
          passageHanzi: '虽然学汉语有点儿难，但是我觉得非常有意思。',
          passagePinyin: 'Suīrán xué Hànyǔ yǒudiǎnr nán, dànshì wǒ juéde fēicháng yǒuyìsi.',
          speakingCueVi:
            'Giữ chắc cặp liên từ "虽然……但是……" và âm cuốn lưỡi nhẹ ở "有点儿" (yǒudiǎnr). Nói với ngữ điệu tự nhiên.',
          sampleAnswer:
            '虽然学汉语有点儿难，但是我觉得非常有意思。(Suīrán xué Hànyǔ yǒudiǎnr nán, dànshì wǒ juéde fēicháng yǒuyìsi.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Chú ý phân biệt "有点儿 + Adj" (hơi…) và nhấn nhẹ vào vế sau "非常有意思" để thể hiện thái độ tích cực.',
        },
        {
          id: 'hskk3-q3',
          section: 'speaking',
          prompt:
            'Phần 2 – Mô tả tình huống: Hãy miêu tả khung cảnh một gia đình đang cùng nhau nấu ăn và trò chuyện vui vẻ trong bếp vào dịp cuối tuần.',
          passageHanzi: '情景描述：周末一家人在厨房做饭',
          passagePinyin: 'Qíngjǐng miáoshù: Zhōumò yìjiārén zài chúfáng zuòfàn',
          speakingCueVi:
            'Gợi ý dàn ý 4 câu: (1) Thời gian & địa điểm (Cuối tuần, trong bếp). (2) Ai đang làm gì (Bố mẹ nấu ăn, con phụ rửa rau). (3) Không khí ra sao (Mọi người vừa làm vừa trò chuyện rất vui). (4) Cảm nhận của bạn.',
          sampleAnswer:
            '周末的下午，一家人正在厨房里一起做晚饭。爸爸在炒菜，妈妈在准备汤，孩子在旁边帮忙洗菜。大家一边做饭一边聊天，笑得很开心。我觉得这样一家人在一起的时光特别温暖。(Zhōumò de xiàwǔ, yìjiārén zhèngzài chúfáng lǐ yìqǐ zuò wǎnfàn. Bàba zài chǎocài, māma zài zhǔnbèi tāng, háizi zài pángbiān bāngmáng xǐcài. Dàjiā yìbiān zuòfàn yìbiān liáotiān, xiào de hěn kāixīn. Wǒ juéde zhèyàng yìjiārén zài yìqǐ de shíguāng tèbié wēnnuǎn.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Dùng mẫu "正在……", "一边……一边……" và câu cảm nhận kết bài sẽ giúp bài mô tả HSKK 3 đầy đủ ý và tự nhiên.',
        },
        {
          id: 'hskk3-q4',
          section: 'speaking',
          prompt:
            'Phần 3 – Trả lời câu hỏi cá nhân: "Cuối tuần bạn thường làm gì để thư giãn? Hãy nói khoảng 40–60 giây."',
          passageHanzi: '问题：周末你一般怎么放松？',
          passagePinyin: 'Wèntí: Zhōumò nǐ yìbān zěnme fàngsōng?',
          speakingCueVi:
            'Gợi ý cấu trúc: Nêu 2 hoạt động chính (ví dụ: nghe nhạc/đọc sách/đi cà phê với bạn), nêu lý do vì sao thích và cảm giác sau khi thư giãn.',
          sampleAnswer:
            '平时工作学习比较忙，所以周末我喜欢好好放松一下。周六上午我一般会睡个懒觉，然后去公园散步或者锻炼身体。下午我常约朋友喝咖啡聊天，或者在家看一部中国电影。这样不仅能休息好，还能让我下周更有精力。(Píngshí gōngzuò xuéxí bǐjiào máng, suǒyǐ zhōumò wǒ xǐhuan hǎohao fàngsōng yíxià. Zhōuliù shàngwǔ wǒ yìbān huì shuì ge lǎnjiào, ránhòu qù gōngyuán sànbù huòzhě duànliàn shēntǐ. Xiàwǔ wǒ cháng yuē péngyou hē kāfēi liáotiān, huòzhě zài jiā kàn yí bù Zhōngguó diànyǐng. Zhèyàng bùjǐn néng xiūxi hǎo, hái néng ràng wǒ xiàzhōu gèng yǒu jīnglì.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Sử dụng từ nối thời gian (周六上午、下午) và cặp "不仅……还……" giúp bài nói có cấu trúc rõ ràng, đạt chuẩn HSKK 3.',
        },
      ],
    },
    {
      id: 'exam-hskk4-real',
      title: 'Đề thi Nói HSKK Trung cấp – HSK 4 (HSK 3.0)',
      description:
        'Mô phỏng bài thi Nói HSKK 3.0 trình độ HSK 4 gồm 3 nhiệm vụ: Thuật lại đoạn nghe, Mô tả tình huống dài và Xử lý tình huống thực tế.',
      difficulty: 'HSK4',
      track: 'speaking',
      durationMinutes: 20,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hskk4-q1',
          section: 'speaking',
          prompt: 'Phần 1 – Nghe đoạn ngắn sau rồi thuật lại bằng lời của bạn:',
          audioText:
            '小陈刚换了新工作，离家比较远。为了不迟到，他每天提前半小时出门，还在地铁上听中文播客。坚持两个月后，他不仅适应了新环境，汉语听力也提高了很多。',
          passageHanzi:
            '小陈刚换了新工作，离家比较远。为了不迟到，他每天提前半小时出门，还在地铁上听中文播客。坚持两个月后，他不仅适应了新环境，汉语听力也提高了很多。',
          passagePinyin:
            'Xiǎochén gāng huàn le xīn gōngzuò, lí jiā bǐjiào yuǎn. Wèile bù chídào, tā měitiān tíqián bàn xiǎoshí chūmén, hái zài dìtiě shàng tīng Zhōngwén bōkè. Jiānchí liǎng gè yuè hòu, tā bùjǐn shìyìng le xīn huánjìng, Hànyǔ tīnglì yě tígāo le hěnduō.',
          speakingCueVi:
            'Ghi nhớ 4 ý chính: Tiểu Trần đổi việc mới xa nhà → đi sớm 30 phút để không trễ → tranh thủ nghe podcast tiếng Trung trên tàu điện → sau 2 tháng vừa quen việc vừa tiến bộ nghe.',
          sampleAnswer:
            '小陈最近换了一份离家较远的工作。为了准时上班，他每天提早半小时出发，并利用坐地铁的时间听中文播客。两个月以后，他不但适应了新工作，汉语听力水平也进步很大。(Xiǎochén zuìjìn huàn le yí fèn lí jiā jiào yuǎn de gōngzuò. Wèile zhǔnshí shàngbān, tā měitiān tízǎo bàn xiǎoshí chūfā, bìng lìyòng zuò dìtiě de shíjiān tīng Zhōngwén bōkè. Liǎng gè yuè yǐhòu, tā búdàn shìyìng le xīn gōngzuò, Hànyǔ tīnglì shuǐpíng yě jìnbù hěndà.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Khi thuật lại ở HSKK 4, không cần học thuộc từng chữ; chỉ cần giữ đủ nhân vật, hành động và kết quả bằng diễn đạt tự nhiên.',
        },
        {
          id: 'hskk4-q2',
          section: 'speaking',
          prompt:
            'Phần 2 – Mô tả tình huống mở rộng: Hãy mô tả một thư viện hiện đại nơi mọi người đang tự học, đọc sách và thảo luận nhóm.',
          passageHanzi: '情景描述：现代化图书馆里的学习氛围',
          passagePinyin: 'Qíngjǐng miáoshù: Xiàndàihuà túshūguǎn lǐ de xuéxí fēnwéi',
          speakingCueVi:
            'Triển khai theo trình tự không gian: Toàn cảnh (rộng, sáng, nhiều kệ sách) → Chi tiết các nhóm người (sinh viên dùng máy tính, người đọc sách yên tĩnh, nhóm thảo luận ở phòng kính) → Cảm nhận về giá trị của thư viện.',
          sampleAnswer:
            '这是一座宽敞明亮的现代化图书馆，大厅里排列着整齐的书架。靠窗的座位上，不少年轻人正戴着耳机专心看书或使用笔记本电脑查阅资料；旁边的玻璃讨论室里，几位同学正在低声交流方案。整个环境既安静又充满学习热情，让人一走进来就想静下心来提升自己。(Zhè shì yí zuò kuānchǎng míngliàng de xiàndàihuà túshūguǎn, dàtīng lǐ páiliè zhe zhěngqí de shūjià. Kàochuāng de zuòwèi shàng, bùshǎo niánqīngrén zhèng dài zhe ěrjī zhuānxīn kànshū huò shǐyòng bǐjìběn diànnǎo cháyuè zīliào; pángbiān de bōli tǎolùnshì lǐ, jǐ wèi tóngxué zhèngzài dīshēng jiāoliú fāngàn. Zhěnggè huánjìng jì ānjìng yòu chōngmǎn xuéxí rèqíng, ràng rén yì zǒu jìnlái jiù xiǎng jìngxià xīn lái tíshēng zìjǐ.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Dùng các định ngữ không gian (靠窗的座位上、旁边的讨论室里) và cấu trúc "既……又……" giúp bài mô tả HSKK 4 sinh động và chặt chẽ.',
        },
        {
          id: 'hskk4-q3',
          section: 'speaking',
          prompt:
            'Phần 3 – Xử lý tình huống: Bạn đặt mua một món quà sinh nhật trực tuyến cho bạn thân nhưng sát ngày mới phát hiện giao nhầm mẫu. Bạn sẽ xử lý thế nào?',
          passageHanzi: '情景应对：网购生日礼物发错货怎么办？',
          passagePinyin: 'Qíngjǐng yìngduì: Wǎnggòu shēngrì lǐwù fācuò huò zěnme bàn?',
          speakingCueVi:
            'Trình bày theo 3 bước: (1) Giữ bình tĩnh, chụp ảnh và liên hệ chăm sóc khách hàng đổi/hoàn tiền. (2) Phương án dự phòng để kịp sinh nhật (mua trực tiếp ở cửa hàng gần nhà hoặc làm thiệp viết tay). (3) Bài học kinh nghiệm cho lần sau (đặt sớm hơn).',
          sampleAnswer:
            '遇到这种情况，我会先保持冷静，马上拍照并联系客服说明发错货的情况，申请退换。同时，为了不耽误朋友的生日，我会马上去附近的商场挑选一份相似的小礼物，再亲手写一张祝福卡片。今后网购重要礼物时，我一定会提前一周下单，给自己留出处理意外的时间。(Yùdào zhè zhǒng qíngkuàng, wǒ huì xiān bǎochí lěngjìng, mǎshàng pāizhào bìng liánxì kèfú shuōmíng fācuò huò de qíngkuàng, shēnqǐng tuìhuàn. Tóngshí, wèile bù dānwu péngyou de shēngrì, wǒ huì mǎshàng qù fùjìn de shāngchǎng tiāoxuǎn yí fèn xiāngsì de xiǎo lǐwù, zài qīnshǒu xiě yì zhāng zhùfú kǎpiàn. Jīnhòu wǎnggòu zhòngyào lǐwù shí, wǒ yídìng huì tíqián yì zhōu xiàdān, gěi zìjǐ liúchū chǔlǐ yìwài de shíjiān.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Bài xử lý tình huống HSKK 4 cần tính thực tế, có trình tự trước–sau (先……同时……今后……) và giọng điệu bình tĩnh, hợp lý.',
        },
      ],
    },
    {
      id: 'exam-hskk5-real',
      title: 'Đề thi Nói HSKK Cao cấp – HSK 5 (HSK 3.0)',
      description:
        'Mô phỏng bài thi Nói HSKK 3.0 trình độ HSK 5 gồm 3 nhiệm vụ: Phân tích vấn đề xã hội, Diễn đạt logic và Phản biện hai chiều.',
      difficulty: 'HSK5',
      track: 'speaking',
      durationMinutes: 23,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hskk5-q1',
          section: 'speaking',
          prompt:
            'Phần 1 – Phân tích vấn đề xã hội: Ngày càng nhiều người trẻ thích xem video ngắn thay vì đọc sách dài. Bạn nhìn nhận hiện tượng này như thế nào?',
          passageHanzi: '社会话题：年轻人更偏好短视频而非长篇阅读',
          passagePinyin: 'Shèhuì huàtí: Niánqīngrén gèng piānhào duǎnshìpín ér fēi chángpiān yuèdú',
          speakingCueVi:
            'Gợi ý cấu trúc 3 tầng: (1) Nguyên nhân (nhịp sống nhanh, giải trí tức thì, thông tin trực quan). (2) Hệ quả (khó tập trung sâu, tư duy dễ bị phân mảnh). (3) Giải pháp cân bằng (dùng video ngắn để mở rộng kiến thức nhanh, nhưng duy trì đọc sâu mỗi tuần).',
          sampleAnswer:
            '短视频流行与现代生活节奏加快密切相关，它形式直观，能让人们在碎片时间迅速获取信息。不过，长期依赖短视频容易削弱专注力和深度思考能力。因此，我们不必完全排斥短视频，但应该有意识地控制刷屏时间，把重要精力留给系统阅读。(Duǎnshìpín liúxíng yǔ xiàndài shēnghuó jiézòu jiākuài mìqiè xiāngguān, tā xíngshì zhíguān, néng ràng rénmen zài suìpiàn shíjiān xùnsù huòqǔ xìnxī. Búguò, chángqī yīlài duǎnshìpín róngyì xuēruò zhuānzhùlì hé shēndù sīkǎo nénglì. Yīncǐ, wǒmen búbì wánquán páichì duǎnshìpín, dàn yīnggāi yǒuyìshí de kòngzhì shuāpíng shíjiān, bǎ zhòngyào jīnglì liúgěi xìtǒng yuèdú.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Ở trình độ HSKK 5, giám khảo chấm cao lập luận khách quan, dùng từ học thuật vừa phải (密切相关、削弱、系统阅读) và kết luận có giải pháp.',
        },
        {
          id: 'hskk5-q2',
          section: 'speaking',
          prompt:
            'Phần 2 – Diễn đạt logic: Theo bạn, khi chọn công việc đầu tiên sau tốt nghiệp, "mức lương" hay "cơ hội học hỏi" quan trọng hơn? Hãy lập luận rõ ràng.',
          passageHanzi: '逻辑表达：毕业第一份工作，薪资还是成长机会更重要？',
          passagePinyin: 'Luójí biǎodá: Bìyè dì-yī fèn gōngzuò, xīnzī háishì chéngzhǎng jīhuì gèng zhòngyào?',
          speakingCueVi:
            'Nêu rõ quan điểm ngay câu đầu → Đưa 2 luận điểm hỗ trợ (ví dụ: năng lực tích lũy quyết định thu nhập dài hạn; môi trường tốt mở rộng mối quan hệ) → Thừa nhận mức lương tối thiểu vẫn cần để ổn định cuộc sống → Kết luận.',
          sampleAnswer:
            '在保证基本生活开销的前提下，我认为第一份工作更重要的是成长机会。首先，职场初期积累的专业能力和解决问题的思维，会直接决定未来几年的薪资上限。其次，优秀的团队和导师能帮助新人少走弯路。当然，合理的薪酬同样是对价值的认可，两者并非完全对立，但若必须取舍，我会优先看重长期发展空间。(Zài bǎozhèng jīběn shēnghuó kāixiāo de qiántí xià, wǒ rènwéi dì-yī fèn gōngzuò gèng zhòngyào de shì chéngzhǎng jīhuì. Shǒuxiān, zhíchǎng chūqī jīlěi de zhuānyè nénglì hé jiějué wèntí de sīwéi, huì zhíjiē juédìng wèilái jǐnián de xīnzī shàngxiàn. Qícì, yōuxiù de tuánduì hé dǎoshī néng bāngzhù xīnrén shǎo zǒu wānlù. Dāngrán, hélǐ de xīnchóu tóngyàng shì duì jiàzhí de rènkě, liǎngzhě bìngfēi wánquán duìlì, dàn ruò bìxū qǔshě, wǒ huì yōuxiān kànzhòng chángqī fāzhǎn kōngjiān.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Sử dụng chuỗi liên kết logic "在……前提下 → 首先 → 其次 → 当然 → 若必须取舍" giúp bài nói mạch lạc, thuyết phục.',
        },
        {
          id: 'hskk5-q3',
          section: 'speaking',
          prompt:
            'Phần 3 – Trình bày quan điểm từ tư liệu nghe: Nghe nhận định sau và phát biểu ý kiến của bạn (đồng ý hay không đồng ý, vì sao?).',
          audioText: '有人说，科技越发达，人与人之间的真实距离反而越远。',
          passageHanzi: '有人说，科技越发达，人与人之间的真实距离反而越远。',
          passagePinyin: 'Yǒurén shuō, kējì yuè fādá, rén yǔ rén zhījiān de zhēnshí jùlí fǎnér yuè yuǎn.',
          speakingCueVi:
            'Phân tích hai chiều: Công nghệ xóa bỏ khoảng cách địa lý (gọi video, nhắn tin tức thì), nhưng nếu lạm dụng màn hình khi ở cạnh nhau sẽ tạo khoảng cách tâm lý. Chốt lại: khoảng cách do cách con người sử dụng công nghệ quyết định.',
          sampleAnswer:
            '我认为这句话只说对了一半。一方面，即时通讯和视频通话让身处异地的亲友随时保持联系，大大拉近了空间距离。另一方面，如果人们聚会时只顾着低头看手机，确实会减少面对面的情感交流。归根结底，科技本身只是工具，拉近还是疏远彼此，取决于我们如何使用它。(Wǒ rènwéi zhè jù huà zhǐ shuōduì le yíbàn. Yì fāngmiàn, jíshí tōngxùn hé shìpín tōnghuà ràng shēnchǔ yìdì de qīnyǒu suíshí bǎochí liánxì, dàdà lājìn le kōngjiān jùlí. Lìng yì fāngmiàn, rúguǒ rénmen jùhuì shí zhǐgù zhe dītóu kàn shǒujī, quèshí huì jiǎnshǎo miànduìmiàn de qínggǎn jiāoliú. Guīgēn jiédǐ, kējì běnshēn zhǐshì gōngjù, lājìn háishì shūyuǎn bǐcǐ, qǔjué yú wǒmen rúhé shǐyòng tā.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Cách mở bài biện chứng ("只说对了一半") kết hợp "一方面……另一方面……归根结底……" là khung lập luận rất hiệu quả cho HSKK 5.',
        },
      ],
    },
    {
      id: 'exam-hskk6-real',
      title: 'Đề thi Nói HSKK Chuyên sâu – HSK 6 (HSK 3.0)',
      description:
        'Mô phỏng bài thi Nói HSKK 3.0 trình độ HSK 6 gồm 3 nhiệm vụ thảo luận chuyên sâu, lập luận học thuật và đánh giá chính sách – văn hóa.',
      difficulty: 'HSK6',
      track: 'speaking',
      durationMinutes: 23,
      passPercent: 60,
      createdAt,
      questions: [
        {
          id: 'hskk6-q1',
          section: 'speaking',
          prompt:
            'Phần 1 – Thảo luận chuyên sâu: Trong bối cảnh trí tuệ nhân tạo tạo sinh (AIGC) phát triển mạnh, giá trị cốt lõi của sáng tạo con người nằm ở đâu?',
          passageHanzi: '深度讨论：在生成式人工智能时代，人类创造力的核心价值何在？',
          passagePinyin:
            'Shēndù tǎolùn: Zài shēngchéngshì réngōng zhìnéng shídài, rénlèi chuàngzàolì de héxīn jiàzhí hézài?',
          speakingCueVi:
            'Phân tích theo 3 lớp: (1) AI mạnh ở tổng hợp dữ liệu và tái tổ hợp quy luật cũ. (2) Con người sở hữu trải nghiệm sống, ý thức đạo đức, cảm xúc thật và khả năng đặt câu hỏi đột phá. (3) Tương lai là hợp tác người–máy (人机协作), không phải đối đầu.',
          sampleAnswer:
            '生成式人工智能擅长基于海量数据进行高效整合与风格模仿，但人类创造力的核心价值在于真实的情感体验、独立的价值判断以及提出全新问题的能力。艺术与科学的突破往往源于对现实的共情与反思，这是数据统计难以复制的。因此，未来的关键并非人与机器对抗，而是善用技术拓展人类想象力的边界，实现更高层次的人机协作。(Shēngchéngshì réngōng zhìnéng shàncháng jīyú hǎiliàng shùjù jìnxíng gāoxiào zhěnghé yǔ fēnggé mófǎng, dàn rénlèi chuàngzàolì de héxīn jiàzhí zàiyú zhēnshí de qínggǎn tǐyàn, dúlì de jiàzhí pànduàn yǐjí tíchū quánxīn wèntí de nénglì. Yìshù yǔ kēxué de tūpò wǎngwǎng yuányú duì xiànshí de gòngqíng yǔ fǎnsī, zhè shì shùjù tǒngjì nányǐ fùzhì de. Yīncǐ, wèilái de guānjiàn bìngfēi rén yǔ jīqì duìkàng, érshì shànyòng jìshù tuòzhǎn rénlèi xiǎngxiànglì de biānjiè, shíxiàn gèng gāo céngcì de rénjī xiézuò.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Bài nói HSKK 6 cần vốn từ vựng trừu tượng chính xác (整合、价值判断、共情与反思、人机协作) và mạch lập luận sâu sắc.',
        },
        {
          id: 'hskk6-q2',
          section: 'speaking',
          prompt:
            'Phần 2 – Lập luận chính sách đô thị: Làm thế nào để cân bằng giữa phát triển kinh tế du lịch và bảo tồn bản sắc văn hóa địa phương?',
          passageHanzi: '政策与文化：如何平衡旅游经济发展与地方文化保护？',
          passagePinyin:
            'Zhèngcè yǔ wénhuà: Rúhé pínghéng lǚyóu jīngjì fāzhǎn yǔ dìfāng wénhuà bǎohù?',
          speakingCueVi:
            'Nêu mâu thuẫn cốt lõi (thương mại hóa quá mức làm mất bản sắc vs bảo tồn khép kín thiếu nguồn lực) → Đề xuất 2 trụ cột giải pháp (quy hoạch bền vững + trao quyền cho cộng đồng bản địa hưởng lợi) → Kết luận tầm nhìn dài hạn.',
          sampleAnswer:
            '旅游开发与文化保护之间常存在张力：过度商业化会令古镇千篇一律，但脱离经济支撑的保护又难以持久。要实现双赢，首先应坚持保护优先的规划原则，控制游客承载量，避免破坏原始风貌；其次，要让当地居民真正参与并分享旅游收益，把传统文化转化为活态传承的动力。唯有尊重文化的独特性，旅游业才能行稳致远。(Lǚyóu kāifā yǔ wénhuà bǎohù zhījiān cháng cúnzài zhānglì: guòdù shāngyèhuà huì lìng gǔzhèn qiānpiān yílǜ, dàn tuōlí jīngjì zhīchēng de bǎohù yòu nányǐ chíjiǔ. Yào shíxiàn shuāngyíng, shǒuxiān yīng jiānchí bǎohù yōuxiān de guīhuà yuánzé, kòngzhì yóukè chéngzàiliàng, bìmiǎn pòhuài yuánshǐ fēngmào; qícì, yào ràng dāngdì jūmín zhēnzhèng cānyù bìng fēnxiǎng lǚyóu shōuyì, bǎ chuántǒng wénhuà zhuǎnhuà wéi huótài chuánchéng de dònglì. Wéiyǒu zūnzhòng wénhuà de dútèxìng, lǚyóuyè cáinéng xíngwěn zhìyuǎn.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Dùng thành ngữ đúng ngữ cảnh ("千篇一律", "行稳致远") cùng cấu trúc phân tích nguyên nhân – giải pháp nâng cao điểm biểu đạt HSKK 6.',
        },
        {
          id: 'hskk6-q3',
          section: 'speaking',
          prompt:
            'Phần 3 – Phản biện & mở rộng: Nghe nhận định sau và đưa ra bài bình luận mạch lạc trong 2 phút.',
          audioText: '在快速变化的社会里，跨学科学习比单一领域的深耕更有优势。',
          passageHanzi: '在快速变化的社会里，跨学科学习比单一领域的深耕更有优势。',
          passagePinyin:
            'Zài kuàisù biànhuà de shèhuì lǐ, kuàxuékē xuéxí bǐ dānyī lǐngyù de shēngēng gèng yǒu yōushì.',
          speakingCueVi:
            'Đánh giá sắc thái hai mặt: Học liên ngành mở rộng góc nhìn và tạo sáng kiến giao thoa; tuy nhiên nếu thiếu chuyên môn nền tảng sẽ dễ "biết rộng nhưng nông". Đề xuất mô hình nhân tài chữ T (T型人才): sâu một trụ cột, rộng nhiều lĩnh vực.',
          sampleAnswer:
            '跨学科学习确实能打破思维定式，帮助人们在复杂问题中找到创新方案。然而，如果缺乏在某一核心领域的扎实深耕，所谓的跨界往往会流于表面，难以形成真正壁垒。因此，更理想的模式是培养“T型人才”：既在主攻方向上具备专业深度，又在相关学科保持开放视野，把深度与广度有机结合起来。(Kuàxuékē xuéxí quèshí néng dǎpò sīwéi dìngshì, bāngzhù rénmen zài fùzá wèntí zhōng zhǎodào chuàngxīn fāngàn. Ránér, rúguǒ quēfá zài mǒu yì héxīn lǐngyù de zhāshi shēngēng, suǒwèi de kuàjiè wǎngwǎng huì liúyú biǎomiàn, nányǐ xíngchéng zhēnzhèng bìlěi. Yīncǐ, gèng lǐxiǎng de móshì shì péiyǎng T-xíng réncái: jì zài zhǔgōng fāngxiàng shàng jùbèi zhuānyè shēndù, yòu zài xiāngguān xuékē bǎochí kāifàng shìyě, bǎ shēndù yǔ guǎngdù yǒujī jiéhé qǐlái.)',
          options: [],
          correctAnswer: '',
          explanation:
            'Lập luận biện chứng đưa ra khái niệm "T型人才" giúp bài nói sắc sảo, thuyết phục và đạt chuẩn diễn đạt HSKK 6.',
        },
      ],
    },
  ];
}

export function buildExamAiPrompt(options: ExamAiPromptOptions): string {
  const topic = options.topic.trim() || 'Tổng hợp giao tiếp và ngữ pháp thực chiến';
  const difficulty = options.difficulty;
  const track: ExamTrack = options.track === 'speaking' ? 'speaking' : 'written';
  const questionCount = Math.max(3, Math.min(30, Math.round(options.questionCount || 6)));
  const durationMinutes = Math.max(5, Math.min(130, Math.round(options.durationMinutes || 15)));

  if (track === 'speaking') {
    return [
      `Bạn là chuyên gia biên soạn đề thi Nói HSKK (chuẩn HSK 3.0) tiếng Trung cho người Việt. Hãy tạo 1 đề thi Nói (MockExam) trình độ ${difficulty} theo đúng cấu trúc JSON bên dưới.`,
      '',
      'THÔNG SỐ ĐỀ THI NÓI HSKK 3.0:',
      `- Trình độ: ${difficulty}`,
      '- Hình thức (track): "speaking"',
      `- Chủ đề trọng tâm: ${topic}`,
      `- Tổng số nhiệm vụ nói: đúng ${questionCount} câu`,
      `- Thời lượng làm bài: ${durationMinutes} phút`,
      '- Điểm đạt (passPercent): 60',
      '',
      'YÊU CẦU CHẤT LƯỢNG CÂU HỎI NÓI:',
      '- Mọi câu hỏi đều có "section": "speaking", "options": [], "correctAnswer": "".',
      '- Thiết kế đa dạng nhiệm vụ phù hợp trình độ (Nghe – nhắc lại / Thuật lại có "audioText"; Mô tả tình huống; Trả lời cá nhân / Phân tích vấn đề xã hội / Thảo luận chuyên sâu).',
      '- Mỗi câu bắt buộc có "speakingCueVi" (dàn ý gợi ý nói bằng tiếng Việt), "sampleAnswer" (bài nói mẫu tiếng Trung Giản thể kèm Pinyin), và "explanation" (tiêu chí chấm điểm & lưu ý phát âm/diễn đạt bằng tiếng Việt).',
      '',
      'YÊU CẦU ĐỊNH DẠNG ĐẦU RA:',
      '- CHỈ trả về DUY NHẤT một JSON object hợp lệ (không thêm văn bản giải thích ngoài JSON).',
      '```json',
      '{',
      `  "title": "Đề thi Nói HSKK ${difficulty} - ${topic}",`,
      '  "description": "Mô tả ngắn gọn nội dung bài thi Nói bằng tiếng Việt.",',
      `  "difficulty": "${difficulty}",`,
      '  "track": "speaking",',
      `  "durationMinutes": ${durationMinutes},`,
      '  "passPercent": 60,',
      '  "questions": [',
      '    {',
      '      "section": "speaking",',
      '      "prompt": "Nghe và nhắc lại hoặc trình bày quan điểm về chủ đề sau:",',
      '      "audioText": "明天上午九点，我们一起去图书馆复习。",',
      '      "passageHanzi": "明天上午九点，我们一起去图书馆复习。",',
      '      "passagePinyin": "Míngtiān shàngwǔ jiǔdiǎn, wǒmen yìqǐ qù túshūguǎn fùxí.",',
      '      "speakingCueVi": "Gợi ý dàn ý và lưu ý phát âm bằng tiếng Việt.",',
      '      "sampleAnswer": "Bài nói mẫu bằng tiếng Trung kèm Pinyin.",',
      '      "options": [],',
      '      "correctAnswer": "",',
      '      "explanation": "Tiêu chí đánh giá và lưu ý diễn đạt bằng tiếng Việt."',
      '    }',
      '  ]',
      '}',
      '```',
    ].join('\n');
  }

  const sectionGuide =
    difficulty === 'HSK1'
      ? '- Phân bổ đều 2 phần thi chuẩn HSK 1 (3.0): "listening" và "reading" (KHÔNG tạo phần "writing").'
      : '- Phân bổ đều 3 phần thi chuẩn HSK 3.0: "listening", "reading" và "writing". Với phần "writing", có thể dùng "writingType": "choice" (sắp xếp câu 4 đáp án) hoặc "writingType": "text" (tự viết câu/đoạn văn với "options": [], "correctAnswer": "", và bắt buộc có "sampleAnswer").';

  return [
    `Bạn là chuyên gia biên soạn đề thi HSK (chuẩn HSK 3.0) tiếng Trung cho người Việt. Hãy tạo 1 đề thi thử (MockExam) trình độ ${difficulty} theo đúng cấu trúc JSON bên dưới.`,
    '',
    'THÔNG SỐ ĐỀ THI:',
    `- Trình độ: ${difficulty}`,
    '- Hình thức (track): "written"',
    `- Chủ đề trọng tâm: ${topic}`,
    `- Tổng số câu hỏi: đúng ${questionCount} câu`,
    `- Thời lượng làm bài: ${durationMinutes} phút`,
    '- Điểm đạt (passPercent): 60',
    '',
    'YÊU CẦU CHẤT LƯỢNG CÂU HỎI:',
    sectionGuide,
    '- Với câu "listening": bắt buộc có trường "audioText" là câu/đoạn tiếng Trung Giản thể tự nhiên để đọc TTS, kèm "passageHanzi" và "passagePinyin".',
    '- Với câu "reading": có "passageHanzi" và "passagePinyin" rõ ràng, chính xác dấu thanh điệu.',
    '- Với câu trắc nghiệm: mỗi câu có đúng 4 đáp án khác nhau trong mảng "options", và "correctAnswer" phải trùng KHỚP CHÍNH XÁC 100% với 1 phần tử trong "options".',
    '- Với câu "writing" dạng "writingType": "text": để "options": [], "correctAnswer": "", và cung cấp "sampleAnswer" (bài viết mẫu tiếng Trung kèm Pinyin và dịch Việt).',
    '- Mỗi câu có "explanation" bằng tiếng Việt giải thích súc tích.',
    '',
    'YÊU CẦU ĐỊNH DẠNG ĐẦU RA:',
    '- CHỈ trả về DUY NHẤT một JSON object hợp lệ (không thêm văn bản giải thích ngoài JSON).',
    '```json',
    '{',
    `  "title": "Đề thi thử ${difficulty} - ${topic}",`,
    '  "description": "Mô tả ngắn gọn nội dung và trọng tâm đề thi bằng tiếng Việt.",',
    `  "difficulty": "${difficulty}",`,
    '  "track": "written",',
    `  "durationMinutes": ${durationMinutes},`,
    '  "passPercent": 60,',
    '  "questions": [',
    '    {',
    '      "section": "listening",',
    '      "prompt": "Nghe đoạn thoại và chọn đáp án đúng nhất:",',
    '      "audioText": "请问，去地铁站怎么走？",',
    '      "passageHanzi": "请问，去地铁站怎么走？",',
    '      "passagePinyin": "Qǐngwèn, qù dìtiězhàn zěnme zǒu?",',
    '      "options": ["Đáp án A", "Đáp án B", "Đáp án C", "Đáp án D"],',
    '      "correctAnswer": "Đáp án A",',
    '      "explanation": "Giải thích chi tiết bằng tiếng Việt."',
    '    }',
    '  ]',
    '}',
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

function normalizeSection(value: unknown): ExamSectionType {
  const str = asNonEmptyString(value) as ExamSectionType;
  if (VALID_SECTIONS.includes(str)) {
    return str;
  }
  return 'reading';
}

function normalizeDifficulty(value: unknown): HskLevel {
  const str = asNonEmptyString(value) as HskLevel;
  if (VALID_HSK_LEVELS.includes(str)) {
    return str;
  }
  return 'HSK2';
}

function normalizeTrack(value: unknown, questions: MockExamQuestion[]): ExamTrack {
  const str = asNonEmptyString(value);
  if (str === 'speaking' || str === 'written') {
    return str;
  }
  if (questions.length > 0 && questions.every((q) => q.section === 'speaking')) {
    return 'speaking';
  }
  return 'written';
}

function normalizeWritingType(
  value: unknown,
  section: ExamSectionType,
  optionCount: number
): 'choice' | 'text' | undefined {
  const str = asNonEmptyString(value);
  if (str === 'text' || str === 'choice') {
    return str;
  }
  if (section === 'writing') {
    return optionCount >= 2 ? 'choice' : 'text';
  }
  return undefined;
}

function normalizeQuestion(
  raw: unknown,
  examIndex: number,
  questionIndex: number
): MockExamQuestion {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} không đúng định dạng object.`);
  }
  const obj = raw as Record<string, unknown>;
  const prompt = asNonEmptyString(obj.prompt);
  if (!prompt) {
    throw new Error(`Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} bị thiếu nội dung "prompt".`);
  }

  const section = normalizeSection(obj.section);
  const rawOptions = Array.isArray(obj.options)
    ? obj.options
        .map((opt) => asNonEmptyString(opt))
        .filter((opt) => opt.length > 0)
    : [];
  const uniqueOptions = Array.from(new Set(rawOptions));
  const writingType = normalizeWritingType(obj.writingType, section, uniqueOptions.length);
  const isOpenEnded = section === 'speaking' || writingType === 'text';

  let options: string[] = [];
  let correctAnswer = '';

  if (!isOpenEnded) {
    if (uniqueOptions.length < 2) {
      throw new Error(
        `Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} cần có ít nhất 2 lựa chọn hợp lệ trong "options".`
      );
    }

    correctAnswer = asNonEmptyString(obj.correctAnswer);
    if (!correctAnswer || !uniqueOptions.includes(correctAnswer)) {
      throw new Error(
        `Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} có "correctAnswer" không khớp với bất kỳ phần tử nào trong "options".`
      );
    }
    if (uniqueOptions.length > 4) {
      const distractors = uniqueOptions.filter((opt) => opt !== correctAnswer).slice(0, 3);
      options = uniqueOptions.filter((opt) => opt === correctAnswer || distractors.includes(opt)).slice(0, 4);
    } else {
      options = uniqueOptions;
    }
  }

  const passageHanzi = asNonEmptyString(obj.passageHanzi) || undefined;
  const passagePinyin = asNonEmptyString(obj.passagePinyin) || undefined;
  const audioText =
    asNonEmptyString(obj.audioText) || (section === 'listening' ? passageHanzi : undefined);
  const audioPath = asNonEmptyString(obj.audioPath) || undefined;
  const sampleAnswer = asNonEmptyString(obj.sampleAnswer) || undefined;
  const speakingCueVi = asNonEmptyString(obj.speakingCueVi) || undefined;
  const explanation =
    asNonEmptyString(obj.explanation) ||
    (isOpenEnded
      ? sampleAnswer
        ? `Tham khảo đáp án mẫu: ${sampleAnswer}`
        : 'Tự đối chiếu bài làm với tiêu chí chấm điểm và câu mẫu.'
      : `Đáp án đúng là "${correctAnswer}".`);

  return {
    id: `exam-${examIndex + 1}-q${questionIndex + 1}`,
    section,
    prompt,
    passageHanzi,
    passagePinyin,
    audioText,
    audioPath,
    options,
    correctAnswer,
    explanation,
    writingType,
    sampleAnswer,
    speakingCueVi,
  };
}

function normalizeExam(
  raw: unknown,
  examIndex: number
): Omit<MockExam, 'id' | 'createdAt'> {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Đề thi thứ ${examIndex + 1} không đúng định dạng object JSON.`);
  }
  const obj = raw as Record<string, unknown>;
  const title = asNonEmptyString(obj.title);
  if (!title) {
    throw new Error(`Đề thi thứ ${examIndex + 1} bị thiếu tiêu đề "title".`);
  }

  if (!Array.isArray(obj.questions) || obj.questions.length === 0) {
    throw new Error(`Đề thi "${title}" bị thiếu danh sách câu hỏi "questions".`);
  }

  const questions = obj.questions.map((q, qIdx) => normalizeQuestion(q, examIndex, qIdx));
  const track = normalizeTrack(obj.track, questions);
  const rawDuration =
    typeof obj.durationMinutes === 'number' ? obj.durationMinutes : Number(obj.durationMinutes);
  const durationMinutes =
    Number.isFinite(rawDuration) && rawDuration >= 1 && rawDuration <= 180
      ? Math.round(rawDuration)
      : Math.max(5, Math.round(questions.length * 1.5));

  const rawPass = typeof obj.passPercent === 'number' ? obj.passPercent : Number(obj.passPercent);
  const passPercent =
    Number.isFinite(rawPass) && rawPass >= 30 && rawPass <= 100 ? Math.round(rawPass) : 60;

  return {
    title,
    description:
      asNonEmptyString(obj.description) || 'Đề thi thử HSK tùy chỉnh do AI tạo.',
    difficulty: normalizeDifficulty(obj.difficulty),
    track,
    durationMinutes,
    passPercent,
    questions,
    isCustom: true,
  };
}

export function parseExamAiJson(rawJson: string): Array<Omit<MockExam, 'id' | 'createdAt'>> {
  const cleaned = stripCodeFences(rawJson);
  if (!cleaned) {
    throw new Error('Vui lòng dán nội dung JSON đề thi trước khi nhập.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(
      'JSON không hợp lệ. Vui lòng kiểm tra dấu ngoặc, dấu phẩy hoặc sao chép nguyên khối JSON từ AI.'
    );
  }

  let rawList: unknown[];
  if (Array.isArray(parsed)) {
    rawList = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const record = parsed as Record<string, unknown>;
    if (Array.isArray(record.exams)) {
      rawList = record.exams;
    } else {
      rawList = [parsed];
    }
  } else {
    throw new Error('Dữ liệu JSON phải là một đề thi (object) hoặc danh sách đề thi (array).');
  }

  if (rawList.length === 0) {
    throw new Error('Danh sách đề thi JSON đang trống.');
  }

  return rawList.map((item, idx) => normalizeExam(item, idx));
}
