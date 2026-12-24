import type { ExamSectionType, HskLevel, MockExam, MockExamQuestion } from '../types';

export interface ExamAiPromptOptions {
  difficulty: HskLevel;
  topic: string;
  questionCount: number;
  durationMinutes: number;
}

const VALID_HSK_LEVELS: HskLevel[] = ['HSK1', 'HSK2', 'HSK3', 'HSK4', 'Custom'];
const VALID_SECTIONS: ExamSectionType[] = ['listening', 'reading', 'grammar', 'cloze'];

export function createSeedExams(): MockExam[] {
  const createdAt = '2025-01-01T00:00:00.000Z';

  return [
    {
      id: 'exam-hsk1-real',
      title: 'Đề thi thử HSK 1 Thực chiến (Đề số 01)',
      description:
        'Đề mô phỏng HSK 1 gồm 8 câu hỏi trải đều 4 kỹ năng: Nghe hiểu, Đọc hiểu, Ngữ pháp cơ bản và Điền từ vào chỗ trống, có giải thích chi tiết bằng tiếng Việt.',
      difficulty: 'HSK1',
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
          options: ['Khách sạn / Nhà hàng Bắc Kinh', 'Trường đại học Bắc Kinh', 'Bệnh viện Bắc Kinh', 'Ga tàu Bắc Kinh'],
          correctAnswer: 'Khách sạn / Nhà hàng Bắc Kinh',
          explanation:
            'Trong câu nghe có từ "北京饭店" (Běijīng fàndiàn - nhà hàng/khách sạn Bắc Kinh) và "吃午饭" (ăn trưa).',
        },
        {
          id: 'hsk1-q2',
          section: 'listening',
          prompt: 'Nghe câu hỏi và chọn thời gian đúng:',
          audioText: '现在是上午九点半，我们十点去看电影吧。',
          passageHanzi: '现在是上午九点半，我们十点去看电影吧。',
          passagePinyin: 'Xiànzài shì shàngwǔ jiǔdiǎn bàn, wǒmen shídiǎn qù kàn diànyǐng ba.',
          options: ['10 giờ sáng đi xem phim', '9 giờ rưỡi đi xem phim', '10 giờ tối đi ăn cơm', '9 giờ sáng đi học'],
          correctAnswer: '10 giờ sáng đi xem phim',
          explanation:
            'Hiện tại là 9 giờ 30 sáng (上午九点半), còn thời gian đi xem phim là 10 giờ (十点去看电影).',
        },
        {
          id: 'hsk1-q3',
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
          id: 'hsk1-q4',
          section: 'reading',
          prompt: 'Đọc đoạn ngắn và trả lời: Tiểu Minh mua thứ gì?',
          passageHanzi: '今天天气很热，小明去商店买了两个苹果和一杯冷茶。',
          passagePinyin: 'Jīntiān tiānqì hěn rè, Xiǎomíng qù shāngdiàn mǎi le liǎng gè píngguǒ hé yì bēi lěngchá.',
          options: [
            'Hai quả táo và một ly trà lạnh',
            'Hai ly trà nóng và một quả táo',
            'Ba quả táo và một chai nước',
            'Một tách cà phê và bánh mì',
          ],
          correctAnswer: 'Hai quả táo và một ly trà lạnh',
          explanation:
            '"两个苹果" là hai quả táo, "一杯冷茶" là một ly trà lạnh.',
        },
        {
          id: 'hsk1-q5',
          section: 'grammar',
          prompt: 'Chọn câu có trật tự từ đúng chuẩn ngữ pháp HSK 1:',
          options: [
            '我明天上午九点去学校。',
            '我去学校明天上午九点。',
            '明天我九点上午去学校。',
            '我上午明天去九点学校。',
          ],
          correctAnswer: '我明天上午九点去学校。',
          explanation:
            'Trong tiếng Trung, trạng ngữ thời gian đặt trước động từ và xếp từ đơn vị lớn đến nhỏ: 明天 (ngày mai) → 上午 (buổi sáng) → 九点 (9 giờ).',
        },
        {
          id: 'hsk1-q6',
          section: 'grammar',
          prompt: 'Chọn từ nghi vấn thích hợp để hỏi số lượng dưới 10: "你家有___口人？"',
          options: ['几', '什么', '哪儿', '怎么'],
          correctAnswer: '几',
          explanation:
            'Dùng "几" (jǐ) kèm lượng từ "口" (kǒu) để hỏi số thành viên trong gia đình (thường dưới 10 người).',
        },
        {
          id: 'hsk1-q7',
          section: 'cloze',
          prompt: 'Chọn từ đúng điền vào chỗ trống: "桌子上___三本书。"',
          passageHanzi: '桌子上___三本书。',
          passagePinyin: 'Zhuōzi shàng ___ sān běn shū.',
          options: ['有', '是', '在', '去'],
          correctAnswer: '有',
          explanation:
            'Cấu trúc tồn tại "Địa điểm + 有 + Danh từ": 桌子上有三本书 (Trên bàn có ba quyển sách).',
        },
        {
          id: 'hsk1-q8',
          section: 'cloze',
          prompt: 'Chọn lượng từ đúng điền vào chỗ trống: "我想喝一___热茶。"',
          passageHanzi: '我想喝一___热茶。',
          passagePinyin: 'Wǒ xiǎng hē yì ___ rèchá.',
          options: ['杯', '个', '本', '块'],
          correctAnswer: '杯',
          explanation:
            'Lượng từ của đồ uống đựng trong cốc/ly là "杯" (bēi): 一杯热茶 (một ly trà nóng).',
        },
      ],
    },
    {
      id: 'exam-hsk2-real',
      title: 'Đề thi thử HSK 2 Thực chiến (Đề số 01)',
      description:
        'Đề thi thử HSK 2 gồm 8 câu tập trung vào so sánh 比, bổ ngữ trạng thái 得, động từ ly hợp, nghe hội thoại giao tiếp và đọc hiểu ngắn.',
      difficulty: 'HSK2',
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
          passagePinyin: 'Qù jīchǎng zuò gōnggòng qìchē tài màn le, wǒmen háishì dǎ chūzūchē qù ba.',
          options: ['Đi taxi', 'Đi xe buýt', 'Đi tàu điện ngầm', 'Đi bộ'],
          correctAnswer: 'Đi taxi',
          explanation:
            'Người nói chê xe buýt (公共汽车) quá chậm và đề nghị dùng "还是…吧" (vẫn nên…): 打出租车 (bắt taxi).',
        },
        {
          id: 'hsk2-q2',
          section: 'listening',
          prompt: 'Nghe đoạn thoại và chọn nhận xét đúng về thời tiết hôm nay:',
          audioText: '今天的天气比昨天暖和多了，但是晚上可能会下雨。',
          passageHanzi: '今天的天气比昨天暖和多了，但是晚上可能会下雨。',
          passagePinyin: 'Jīntiān de tiānqì bǐ zuótiān nuǎnhuo duō le, dànshì wǎnshang kěnéng huì xiàyǔ.',
          options: [
            'Hôm nay ấm hơn hôm qua nhiều, tối có thể mưa',
            'Hôm nay lạnh hơn hôm qua và đang mưa to',
            'Hôm qua ấm hơn hôm nay nhiều',
            'Tối nay chắc chắn trời nắng đẹp',
          ],
          correctAnswer: 'Hôm nay ấm hơn hôm qua nhiều, tối có thể mưa',
          explanation:
            '"比昨天暖和多了" nghĩa là ấm áp hơn hôm qua nhiều; "晚上可能会下雨" nghĩa là tối có thể sẽ mưa.',
        },
        {
          id: 'hsk2-q3',
          section: 'reading',
          prompt: 'Đọc đoạn sau và cho biết vì sao Tiểu Lý không đi đá bóng:',
          passageHanzi: '小李平时每天下午都去踢足球，可是这周他准备考试，每天都在图书馆复习。',
          passagePinyin: 'Xiǎolǐ píngshí měitiān xiàwǔ dōu qù tī zúqiú, kěshì zhè zhōu tā zhǔnbèi kǎoshì, měitiān dōu zài túshūguǎn fùxí.',
          options: [
            'Vì tuần này cậu ấy bận ôn thi ở thư viện',
            'Vì cậu ấy bị đau chân',
            'Vì trời mưa suốt cả tuần',
            'Vì cậu ấy không thích đá bóng nữa',
          ],
          correctAnswer: 'Vì tuần này cậu ấy bận ôn thi ở thư viện',
          explanation:
            'Cụm "准备考试，每天都在图书馆复习" giải thích rõ tuần này Tiểu Lý đang chuẩn bị thi và ngày nào cũng ôn bài ở thư viện.',
        },
        {
          id: 'hsk2-q4',
          section: 'reading',
          prompt: 'Đọc bảng thông báo ngắn và chọn kết luận đúng:',
          passageHanzi: '本店营业时间：上午九点到晚上九点半。周末不休息，欢迎光临！',
          passagePinyin: 'Běndiàn yíngyè shíjiān: shàngwǔ jiǔdiǎn dào wǎnshang jiǔdiǎn bàn. Zhōumò bù xiūxi, huānyíng guānglín!',
          options: [
            'Cuối tuần cửa hàng vẫn mở cửa bình thường',
            'Chủ nhật cửa hàng đóng cửa nghỉ',
            'Cửa hàng mở cửa đến 9 giờ tối',
            'Cửa hàng chỉ bán buổi sáng',
          ],
          correctAnswer: 'Cuối tuần cửa hàng vẫn mở cửa bình thường',
          explanation:
            '"周末不休息" có nghĩa là cuối tuần không nghỉ; giờ mở cửa từ 9:00 sáng đến 9:30 tối.',
        },
        {
          id: 'hsk2-q5',
          section: 'grammar',
          prompt: 'Chọn câu so sánh đúng ngữ pháp tiếng Trung:',
          options: [
            '他比我高五厘米。',
            '他比我很高五厘米。',
            '他很比我高五厘米。',
            '他比我五厘米高。',
          ],
          correctAnswer: '他比我高五厘米。',
          explanation:
            'Trong câu so sánh chữ 比, KHÔNG dùng phó từ mức độ như 很/非常 trước tính từ; số lượng chênh lệch (五厘米) đặt ngay sau tính từ.',
        },
        {
          id: 'hsk2-q6',
          section: 'grammar',
          prompt: 'Chọn câu dùng bổ ngữ trạng thái "得" chính xác:',
          options: [
            '她说汉语说得很流利。',
            '她说得汉语很流利。',
            '她汉语说很流利得。',
            '她得说汉语很流利。',
          ],
          correctAnswer: '她说汉语说得很流利。',
          explanation:
            'Khi động từ mang tân ngữ (说汉语) dùng với bổ ngữ trạng thái 得, phải lặp lại động từ: V + O + V + 得 + Adj (说汉语说得很流利).',
        },
        {
          id: 'hsk2-q7',
          section: 'cloze',
          prompt: 'Chọn từ đúng điền vào chỗ trống: "我已经去___两次上海了。"',
          passageHanzi: '我已经去___两次上海了。',
          passagePinyin: 'Wǒ yǐjīng qù ___ liǎng cì Shànghǎi le.',
          options: ['过', '着', '在', '得'],
          correctAnswer: '过',
          explanation:
            'Trợ từ động thái "过" (guò) đặt sau động từ biểu thị kinh nghiệm đã từng làm gì đó trong quá khứ.',
        },
        {
          id: 'hsk2-q8',
          section: 'cloze',
          prompt: 'Chọn từ nối phù hợp: "___下雨了，___我们还是按计划出发了。"',
          passageHanzi: '___下雨了，___我们还是按计划出发了。',
          passagePinyin: '___ xiàyǔ le, ___ wǒmen háishì àn jìhuà chūfā le.',
          options: ['虽然…但是…', '因为…所以…', '不但…而且…', '如果…就…'],
          correctAnswer: '虽然…但是…',
          explanation:
            'Hai vế mang quan hệ nhượng bộ đối lập (mặc dù trời mưa, nhưng chúng tôi vẫn xuất phát theo kế hoạch) nên dùng "虽然…但是…".',
        },
      ],
    },
    {
      id: 'exam-hsk3-real',
      title: 'Đề thi thử HSK 3 Thực chiến (Đề số 01)',
      description:
        'Đề thi thử HSK 3 gồm 8 câu chuyên sâu: câu chữ 把, quy tắc biến điệu 一/不, bổ ngữ kết quả/xu hướng, nghe tình huống công sở và đọc hiểu đoạn ngắn.',
      difficulty: 'HSK3',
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
          passagePinyin: 'Xiǎowáng, máfan nǐ bǎ zhè fèn hétong dǎyìn liǎng fèn, xiàwǔ kāihuì de shíhou yào yòng.',
          options: [
            'In bản hợp đồng thành 2 bản cho cuộc họp buổi chiều',
            'Gửi email hợp đồng cho khách hàng ngay bây giờ',
            'Dịch bản hợp đồng sang tiếng Anh trước buổi trưa',
            'Hủy cuộc họp buổi chiều vì chưa có hợp đồng',
          ],
          correctAnswer: 'In bản hợp đồng thành 2 bản cho cuộc họp buổi chiều',
          explanation:
            'Câu chữ 把: "把这份合同打印两份" (in bản hợp đồng này thành 2 bản) để dùng lúc họp chiều (下午开会的时候要用).',
        },
        {
          id: 'hsk3-q2',
          section: 'listening',
          prompt: 'Nghe câu nói và xác định thái độ của người nói:',
          audioText: '虽然这次比赛我们没拿到第一名，但是大家都尽力了，没关系，下次继续努力！',
          passageHanzi: '虽然这次比赛我们没拿到第一名，但是大家都尽力了，没关系，下次继续努力！',
          passagePinyin: 'Suīrán zhè cì bǐsài wǒmen méi nádào dì-yī míng, dànshì dàjiā dōu jìnlì le, méiguānxi, xiàcì jìxù nǔlì!',
          options: [
            'Động viên tích cực, không trách móc',
            'Tức giận vì đội không giành giải nhất',
            'Muốn bỏ cuộc không thi lần sau nữa',
            'Nghi ngờ kết quả cuộc thi không công bằng',
          ],
          correctAnswer: 'Động viên tích cực, không trách móc',
          explanation:
            'Cụm "大家都尽力了，没关系，下次继续努力" thể hiện tinh thần động viên rất tích cực.',
        },
        {
          id: 'hsk3-q3',
          section: 'reading',
          prompt: 'Đọc đoạn ngắn sau và chọn ý chính đúng nhất:',
          passageHanzi: '以前我习惯晚上十二点以后才睡觉，第二天上班总是觉得很困。后来我把手机放在客厅，十点半就上床休息，现在精力好多了。',
          passagePinyin: 'Yǐqián wǒ xíguàn wǎnshang shíèr diǎn yǐhòu cái shuìjiào, dì-èr tiān shàngbān zǒngshì juéde hěn kùn. Hòulái wǒ bǎ shǒujī fàng zài kètīng, shídiǎn bàn jiù shàngchuáng xiūxi, xiànzài jīnglì hǎo duō le.',
          options: [
            'Để điện thoại ngoài phòng khách và ngủ sớm giúp tinh thần tốt hơn hẳn',
            'Người viết bị mất điện thoại ở phòng khách',
            'Người viết phải làm thêm giờ đến 12 giờ đêm mỗi ngày',
            'Ngủ muộn giúp người viết làm việc hiệu quả hơn',
          ],
          correctAnswer: 'Để điện thoại ngoài phòng khách và ngủ sớm giúp tinh thần tốt hơn hẳn',
          explanation:
            'Người viết thay đổi thói quen bằng cách "把手机放在客厅" (để điện thoại ở phòng khách) và ngủ lúc 10:30, kết quả là "现在精力好多了" (tinh thần tốt hơn nhiều).',
        },
        {
          id: 'hsk3-q4',
          section: 'reading',
          prompt: 'Đọc đoạn văn ngắn và chọn thông tin ĐÚNG về quán ăn:',
          passageHanzi: '这家四川菜馆味道非常正宗，价格也不贵，就是周末人特别多，如果不提前预约，一般要排队半个小时以上。',
          passagePinyin: 'Zhè jiā Sìchuān càiguǎn wèidào fēicháng zhèngzōng, jiàgé yě bú guì, jiùshì zhōumò rén tèbié duō, rúguǒ bù tíqián yùyuē, yìbān yào páiduì bàn gè xiǎoshí yǐshàng.',
          options: [
            'Món ăn chuẩn vị, giá hợp lý nhưng cuối tuần nên đặt bàn trước',
            'Giá món ăn rất đắt nên ít khách vào cuối tuần',
            'Quán không nhận đặt bàn trước',
            'Chỉ cần xếp hàng 5 phút là có bàn vào cuối tuần',
          ],
          correctAnswer: 'Món ăn chuẩn vị, giá hợp lý nhưng cuối tuần nên đặt bàn trước',
          explanation:
            '"味道正宗" (chuẩn vị), "价格不贵" (giá không đắt), "如果不提前预约，一般要排队半个小时以上" (không đặt trước thường phải xếp hàng hơn 30 phút).',
        },
        {
          id: 'hsk3-q5',
          section: 'grammar',
          prompt: 'Chọn câu chữ 把 đúng ngữ pháp tiếng Trung:',
          options: [
            '请把窗户关上，外面风太大了。',
            '请把窗户关，外面风太大了。',
            '请关上把窗户，外面风太大了。',
            '请把不窗户关上，外面风太大了。',
          ],
          correctAnswer: '请把窗户关上，外面风太大了。',
          explanation:
            'Trong câu chữ 把, động từ chính không đứng trơ một mình mà cần thành phần bổ ngữ/trợ từ theo sau (关上 - đóng lại), và phủ định đặt trước 把.',
        },
        {
          id: 'hsk3-q6',
          section: 'grammar',
          prompt: 'Theo quy tắc biến điệu của "一" (yī) và "不" (bù), cách đọc nào sau đây ĐÚNG?',
          options: [
            '一 定 (yídìng) và 不 去 (bú qù)',
            '一 定 (yìdìng) và 不 去 (bù qù)',
            '一 天 (yí tiān) và 不 吃 (bú chī)',
            '一 个 (yī gè) và 不 对 (bù duì)',
          ],
          correctAnswer: '一 定 (yídìng) và 不 去 (bú qù)',
          explanation:
            'Cả "一" và "不" khi đứng trước âm tiết thanh 4 (như 定 dìng, 去 qù) đều biến điệu thành thanh 2: yídìng, bú qù.',
        },
        {
          id: 'hsk3-q7',
          section: 'cloze',
          prompt: 'Chọn từ đúng điền vào chỗ trống: "他把行李搬___楼上去了。"',
          passageHanzi: '他把行李搬___楼上去了。',
          passagePinyin: 'Tā bǎ xíngli bān ___ lóushàng qù le.',
          options: ['到', '完', '见', '好'],
          correctAnswer: '到',
          explanation:
            'Bổ ngữ kết quả "到 + địa điểm" (搬到楼上去 - khuân lên tới tầng trên) biểu thị hành động đưa vật tới đích cụ thể.',
        },
        {
          id: 'hsk3-q8',
          section: 'cloze',
          prompt: 'Chọn từ đúng điền vào chỗ trống: "除了英语以外，她___会说流利的汉语。"',
          passageHanzi: '除了英语以外，她___会说流利的汉语。',
          passagePinyin: 'Chúle Yīngyǔ yǐwài, tā ___ huì shuō liúlì de Hànyǔ.',
          options: ['还', '才', '就', '再'],
          correctAnswer: '还',
          explanation:
            'Cấu trúc "除了…以外，还…" (ngoài… ra, còn…) dùng để bổ sung thêm thông tin cùng chiều.',
        },
      ],
    },
  ];
}

export function buildExamAiPrompt(options: ExamAiPromptOptions): string {
  const topic = options.topic.trim() || 'Tổng hợp giao tiếp và ngữ pháp thực chiến';
  const difficulty = options.difficulty;
  const questionCount = Math.max(4, Math.min(30, Math.round(options.questionCount || 8)));
  const durationMinutes = Math.max(5, Math.min(90, Math.round(options.durationMinutes || 12)));

  return [
    `Bạn là chuyên gia biên soạn đề thi HSK tiếng Trung cho người Việt. Hãy tạo 1 đề thi thử (MockExam) trình độ ${difficulty} theo đúng cấu trúc JSON bên dưới.`,
    '',
    'THÔNG SỐ ĐỀ THI:',
    `- Trình độ: ${difficulty}`,
    `- Chủ đề trọng tâm: ${topic}`,
    `- Tổng số câu hỏi: đúng ${questionCount} câu`,
    `- Thời lượng làm bài: ${durationMinutes} phút`,
    `- Điểm đạt (passPercent): 60`,
    '',
    'YÊU CẦU CHẤT LƯỢNG CÂU HỎI:',
    '- Phân bổ đều 4 phần thi "section": "listening", "reading", "grammar", "cloze".',
    '- Với câu "listening": bắt buộc có trường "audioText" là câu/đoạn tiếng Trung Giản thể tự nhiên để đọc TTS, kèm "passageHanzi" và "passagePinyin".',
    '- Với câu "reading" và "cloze": có "passageHanzi" và "passagePinyin" rõ ràng, chính xác dấu thanh điệu.',
    '- Mỗi câu có đúng 4 đáp án khác nhau trong mảng "options", và "correctAnswer" phải trùng KHỚP CHÍNH XÁC 100% với 1 phần tử trong "options".',
    '- Mỗi câu có "explanation" bằng tiếng Việt giải thích súc tích vì sao đáp án đó đúng và bẫy sai thường gặp của người Việt.',
    '',
    'YÊU CẦU ĐỊNH DẠNG ĐẦU RA:',
    '- CHỈ trả về DUY NHẤT một JSON object hợp lệ (không thêm văn bản giải thích ngoài JSON).',
    '```json',
    '{',
    `  "title": "Đề thi thử ${difficulty} - ${topic}",`,
    '  "description": "Mô tả ngắn gọn nội dung và trọng tâm đề thi bằng tiếng Việt.",',
    `  "difficulty": "${difficulty}",`,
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

  const rawOptions = Array.isArray(obj.options)
    ? obj.options
        .map((opt) => asNonEmptyString(opt))
        .filter((opt) => opt.length > 0)
    : [];

  const uniqueOptions = Array.from(new Set(rawOptions));
  if (uniqueOptions.length < 2) {
    throw new Error(
      `Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} cần có ít nhất 2 lựa chọn hợp lệ trong "options".`
    );
  }

  const correctAnswer = asNonEmptyString(obj.correctAnswer);
  if (!correctAnswer || !uniqueOptions.includes(correctAnswer)) {
    throw new Error(
      `Đề thi ${examIndex + 1}, câu hỏi ${questionIndex + 1} có "correctAnswer" không khớp với bất kỳ phần tử nào trong "options".`
    );
  }

  const section = normalizeSection(obj.section);
  const passageHanzi = asNonEmptyString(obj.passageHanzi) || undefined;
  const passagePinyin = asNonEmptyString(obj.passagePinyin) || undefined;
  const audioText = asNonEmptyString(obj.audioText) || (section === 'listening' ? passageHanzi : undefined);
  const audioPath = asNonEmptyString(obj.audioPath) || undefined;
  const explanation =
    asNonEmptyString(obj.explanation) || `Đáp án đúng là "${correctAnswer}".`;

  return {
    id: `exam-${examIndex + 1}-q${questionIndex + 1}`,
    section,
    prompt,
    passageHanzi,
    passagePinyin,
    audioText,
    audioPath,
    options: uniqueOptions.slice(0, 4),
    correctAnswer,
    explanation,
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
  const rawDuration = typeof obj.durationMinutes === 'number' ? obj.durationMinutes : Number(obj.durationMinutes);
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
