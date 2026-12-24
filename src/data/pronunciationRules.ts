export type PronunciationCategory = 'basics' | 'sandhi' | 'linking';

export interface PronunciationExample {
  hanzi: string;
  writtenPinyin: string;
  spokenPinyin: string;
  meaning: string;
  note: string;
}

export interface PronunciationQuickCheck {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface PronunciationRule {
  id: string;
  category: PronunciationCategory;
  title: string;
  summary: string;
  formula: string;
  tips: string[];
  examples: PronunciationExample[];
  quickCheck: PronunciationQuickCheck;
}

export interface PronunciationRuleGroup {
  id: PronunciationCategory;
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  rules: PronunciationRule[];
}

export const PRONUNCIATION_RULE_GROUPS: PronunciationRuleGroup[] = [
  {
    id: 'basics',
    title: 'Phát âm & Thanh điệu nền tảng cho người mới',
    subtitle: 'Nắm chắc 4 thanh điệu, thanh nhẹ, nhóm âm uốn lưỡi và quy tắc viết vần ü để đọc chuẩn ngay từ đầu.',
    badge: 'Nền tảng',
    accentColor: 'emerald',
    rules: [
      {
        id: 'basic-tones-neutral',
        category: 'basics',
        title: '4 Thanh điệu & Thanh nhẹ (轻声)',
        summary: 'Tiếng Trung có 4 thanh điệu chính quyết định nghĩa của từ và 1 thanh nhẹ đọc ngắn, thả lỏng, không ghi dấu thanh.',
        formula: 'Thanh 1 (ā) · Thanh 2 (á) · Thanh 3 (ǎ) · Thanh 4 (à) + Thanh nhẹ (a)',
        tips: [
          'Thanh 1 (ā): đọc cao, đều và kéo ngang giọng như ngân nốt cao.',
          'Thanh 2 (á): đọc đi lên dứt khoát từ trung bình lên cao, giống dấu sắc nhưng nhẹ hơn ở cuối.',
          'Thanh 3 (ǎ): hạ thấp xuống đáy giọng rồi hơi nhấc lên; khi nói nhanh thường chỉ đọc nửa thanh 3 (trầm thấp).',
          'Thanh 4 (à): rơi nhanh và mạnh từ cao xuống thấp, dứt khoát.',
          'Thanh nhẹ (轻声): đọc ngắn bằng nửa âm tiết thường, nhẹ và không nhấn trọng âm (hay gặp ở từ láy, hậu tố).',
        ],
        examples: [
          {
            hanzi: '妈 · 麻 · 马 · 骂',
            writtenPinyin: 'mā · má · mǎ · mà',
            spokenPinyin: 'mā · má · mǎ · mà',
            meaning: 'Mẹ · cây gai · con ngựa · mắng',
            note: 'Cùng âm "ma" nhưng đổi thanh điệu sẽ đổi hoàn toàn nghĩa.',
          },
          {
            hanzi: '妈妈',
            writtenPinyin: 'māma',
            spokenPinyin: 'mā · ma',
            meaning: 'Mẹ',
            note: 'Chữ 妈 thứ hai mất dấu thanh, đọc nhẹ và ngắn hơn hẳn chữ đầu.',
          },
          {
            hanzi: '谢谢',
            writtenPinyin: 'xièxie',
            spokenPinyin: 'xiè · xie',
            meaning: 'Cảm ơn',
            note: 'Chữ 谢 đầu rơi mạnh thanh 4, chữ sau thả lỏng thành thanh nhẹ.',
          },
          {
            hanzi: '东西',
            writtenPinyin: 'dōngxi',
            spokenPinyin: 'dōng · xi',
            meaning: 'Đồ vật, thứ gì đó',
            note: 'Đọc "dōngxi" (thanh nhẹ) nghĩa là đồ vật; nếu đọc đủ "dōngxī" nghĩa là hướng Đông - Tây.',
          },
        ],
        quickCheck: {
          question: 'Từ "东西" mang nghĩa "đồ vật" được phát âm thế nào?',
          options: ['dōngxī (cả hai đều thanh 1)', 'dōngxi (chữ sau thanh nhẹ)', 'dóngxī (thanh 2 + thanh 1)', 'dòngxì (cả hai đều thanh 4)'],
          correctAnswer: 'dōngxi (chữ sau thanh nhẹ)',
          explanation: 'Khi mang nghĩa "đồ vật", chữ 西 mất thanh điệu gốc và đọc thanh nhẹ: dōngxi.',
        },
      },
      {
        id: 'basic-flat-vs-retroflex',
        category: 'basics',
        title: 'Âm đầu lưỡi thẳng (z/c/s) vs Uốn lưỡi (zh/ch/sh/r)',
        summary: 'Phân biệt rõ vị trí đặt lưỡi giữa nhóm âm thẳng răng và nhóm âm cong đầu lưỡi để tránh nhầm các từ cực thông dụng.',
        formula: 'z / c / s (lưỡi thẳng sát răng)  ≠  zh / ch / sh / r (cuộn đầu lưỡi lên vòm miệng)',
        tips: [
          'Nhóm z / c / s: giữ đầu lưỡi thẳng, chạm nhẹ mặt sau răng cửa trên, không cong lưỡi.',
          'Nhóm zh / ch / sh / r: cuộn đầu lưỡi hướng lên vòm miệng cứng, luồng hơi đi qua nghe trầm và dày hơn.',
          'Cặp bật hơi: c (thẳng + bật hơi mạnh) và ch (uốn lưỡi + bật hơi mạnh). Đặt tờ giấy trước miệng sẽ thấy giấy rung rõ.',
          'Khi z/c/s/zh/ch/sh/r đi với "i", KHÔNG đọc là "i" tiếng Việt mà giữ nguyên khẩu hình kéo dài âm "ư" câm.',
        ],
        examples: [
          {
            hanzi: '四 vs 十',
            writtenPinyin: 'sì vs shí',
            spokenPinyin: 'sì vs shí',
            meaning: 'Số 4 vs Số 10',
            note: 'sì giữ lưỡi thẳng (âm xì nhẹ), shí cuộn đầu lưỡi lên trên.',
          },
          {
            hanzi: '早 vs 找',
            writtenPinyin: 'zǎo vs zhǎo',
            spokenPinyin: 'zǎo vs zhǎo',
            meaning: 'Sớm vs Tìm kiếm',
            note: 'zǎo lưỡi thẳng không bật hơi; zhǎo cuộn lưỡi rõ ràng.',
          },
          {
            hanzi: '吃饭',
            writtenPinyin: 'chīfàn',
            spokenPinyin: 'chīfàn',
            meaning: 'Ăn cơm',
            note: 'ch vừa uốn lưỡi vừa bật hơi mạnh, vần "i" đọc như âm "ư" ngắn.',
          },
          {
            hanzi: '老师',
            writtenPinyin: 'lǎoshī',
            spokenPinyin: 'lǎoshī',
            meaning: 'Thầy / Cô giáo',
            note: 'shī uốn lưỡi, không đọc thành "si" như tiếng Việt.',
          },
        ],
        quickCheck: {
          question: 'Cặp từ nào minh họa đúng sự khác biệt giữa âm lưỡi thẳng và âm uốn lưỡi?',
          options: ['四 (sì - số 4) và 十 (shí - số 10)', '妈 (mā) và 马 (mǎ)', '你 (nǐ) và 好 (hǎo)', '不 (bù) và 一 (yī)'],
          correctAnswer: '四 (sì - số 4) và 十 (shí - số 10)',
          explanation: '四 (sì) dùng âm đầu lưỡi thẳng "s", còn 十 (shí) dùng âm uốn lưỡi "sh".',
        },
      },
      {
        id: 'basic-jqx-umlaut',
        category: 'basics',
        title: 'Quy tắc j / q / x đi với ü bỏ hai chấm',
        summary: 'Thanh mẫu j, q, x không bao giờ ghép với âm u thường. Khi ghép với ü, Pinyin lược bỏ hai chấm thành ju, qu, xu nhưng cách đọc vẫn giữ nguyên âm ü tròn môi.',
        formula: 'j / q / x + ü  →  viết ju / qu / xu (vẫn đọc âm ü)',
        tips: [
          'Nhớ câu thần chú: "j, q, x gặp ü thì bỏ mũ hai chấm" (ju, qu, xu, jue, que, xue, juan, quan, xuan).',
          'Miệng chu tròn nhỏ như thổi sáo rồi phát âm "i" → bạn sẽ ra đúng âm "ü".',
          'Riêng n và l vẫn phải GIỮ nguyên hai chấm (nǚ, lǜ) vì n, l có thể đi với cả u thường (nǔ, lù).',
        ],
        examples: [
          {
            hanzi: '去',
            writtenPinyin: 'qù',
            spokenPinyin: 'qǜ (đọc tròn môi ü)',
            meaning: 'Đi',
            note: 'Viết là qù nhưng tuyệt đối không đọc thành "chu/cu", phải chu môi đọc âm ü.',
          },
          {
            hanzi: '学习',
            writtenPinyin: 'xuéxí',
            spokenPinyin: 'xüéxí',
            meaning: 'Học tập',
            note: 'xué thực chất là x + üe, đọc mềm và tròn môi ở âm đầu.',
          },
          {
            hanzi: '句子',
            writtenPinyin: 'jùzi',
            spokenPinyin: 'jǜ · zi',
            meaning: 'Câu văn',
            note: 'jù đọc âm ü kết hợp chữ 子 thanh nhẹ phía sau.',
          },
          {
            hanzi: '女人',
            writtenPinyin: 'nǚrén',
            spokenPinyin: 'nǚrén',
            meaning: 'Phụ nữ',
            note: 'Chữ n đi với ü bắt buộc giữ dấu hai chấm để phân biệt với nu (nǔlì - nỗ lực).',
          },
        ],
        quickCheck: {
          question: 'Khi thấy Pinyin "qù" (去 - đi), bạn phải đọc nguyên âm nào?',
          options: ['Đọc như "u" trong tiếng Việt', 'Chu tròn môi đọc âm "ü" (qǜ)', 'Đọc như âm "ô"', 'Đọc như âm "ư"'],
          correctAnswer: 'Chu tròn môi đọc âm "ü" (qǜ)',
          explanation: 'j, q, x không bao giờ đi với u thường. Chữ u trong qù thực chất là ü đã lược bỏ hai chấm.',
        },
      },
    ],
  },
  {
    id: 'sandhi',
    title: 'Quy tắc Biến điệu & Nối âm (Bắt buộc nhớ khi đọc)',
    subtitle: 'Trong sách thường ghi thanh điệu gốc, nhưng người bản xứ luôn đổi thanh theo ngữ cảnh khi phát âm.',
    badge: 'Biến điệu',
    accentColor: 'amber',
    rules: [
      {
        id: 'sandhi-tone-3',
        category: 'sandhi',
        title: 'Biến điệu 2 thanh 3 & chuỗi 3 thanh 3 liên tiếp',
        summary: 'Khi hai âm tiết thanh 3 đứng sát nhau, âm tiết đầu tiên tự động biến thành thanh 2 để cổ họng không bị khựng.',
        formula: 'Thanh 3 + Thanh 3 → Thanh 2 + Thanh 3 (nǐ hǎo → ní hǎo)',
        tips: [
          '2 thanh 3 liền nhau: chữ thứ nhất đổi thành thanh 2, chữ thứ hai giữ nguyên thanh 3.',
          '3 thanh 3 liền nhau: chia theo cụm nghĩa rồi biến điệu. Nếu cụm là 2+1 (ví dụ 展览+馆), hai chữ đầu đọc thanh 2 (zhánlánguǎn).',
          'Nếu cụm 3 thanh 3 có cấu trúc 1+2 (ví dụ 我 + 很好), chữ giữa đổi thanh 2 (wǒ hén hǎo) hoặc đọc nối mượt thành wó hén hǎo.',
          'Lưu ý quan trọng: Pinyin trên mặt chữ vẫn viết thanh 3 gốc (nǐ hǎo), chỉ biến đổi khi NÓI.',
        ],
        examples: [
          {
            hanzi: '你好',
            writtenPinyin: 'nǐ hǎo',
            spokenPinyin: 'ní hǎo',
            meaning: 'Xin chào',
            note: 'nǐ (thanh 3) đứng trước hǎo (thanh 3) → đọc thành ní hǎo.',
          },
          {
            hanzi: '可以',
            writtenPinyin: 'kěyǐ',
            spokenPinyin: 'kéyǐ',
            meaning: 'Có thể, được',
            note: 'kě biến thành ké để nối mượt sang yǐ.',
          },
          {
            hanzi: '我很好',
            writtenPinyin: 'wǒ hěn hǎo',
            spokenPinyin: 'wó hén hǎo',
            meaning: 'Tôi rất khỏe',
            note: 'Chuỗi 3 thanh 3: hěn đổi thành hén, khi nói nhanh wǒ cũng nhẹ nhàng chuyển lên wó.',
          },
          {
            hanzi: '水果',
            writtenPinyin: 'shuǐguǒ',
            spokenPinyin: 'shuíguǒ',
            meaning: 'Hoa quả, trái cây',
            note: 'shuǐ (thanh 3) + guǒ (thanh 3) → đọc shuíguǒ.',
          },
        ],
        quickCheck: {
          question: 'Cụm từ "可以" (Pinyin gốc: kěyǐ) khi đọc chuẩn sẽ phát âm như thế nào?',
          options: ['kěyǐ (giữ nguyên hai thanh 3)', 'kéyǐ (chữ đầu đổi thành thanh 2)', 'kěyí (chữ sau đổi thành thanh 2)', 'kèyǐ (chữ đầu đổi thành thanh 4)'],
          correctAnswer: 'kéyǐ (chữ đầu đổi thành thanh 2)',
          explanation: 'Theo quy tắc 3 + 3 → 2 + 3, âm tiết thanh 3 đứng trước (kě) đổi thành thanh 2 (ké).',
        },
      },
      {
        id: 'sandhi-yi',
        category: 'sandhi',
        title: 'Biến điệu chữ "一" (yī)',
        summary: 'Chữ 一 có thanh gốc là thanh 1 (yī), nhưng khi đứng trước từ khác sẽ đổi sang thanh 2 hoặc thanh 4 tùy thanh điệu của chữ phía sau.',
        formula: 'Số đếm/thứ tự → yī | Trước thanh 4 → yí | Trước thanh 1, 2, 3 → yì',
        tips: [
          'Đứng một mình, đếm số (一二三), số thứ tự (第一), số phòng/điện thoại hoặc đứng cuối từ (统一): giữ nguyên thanh 1 (yī).',
          'Đứng trước chữ mang thanh 4 (như 个 gè, 样 yàng): đổi thành thanh 2 (yí).',
          'Đứng trước chữ mang thanh 1, 2, 3 (như 天 tiān, 年 nián, 起 qǐ): đổi thành thanh 4 (yì).',
          'Mẹo nhớ nhanh: "一 sợ thanh 4 thì đi lên (yí), gặp 1-2-3 thì đi xuống (yì)".',
        ],
        examples: [
          {
            hanzi: '第一',
            writtenPinyin: 'dì-yī',
            spokenPinyin: 'dì-yī',
            meaning: 'Thứ nhất',
            note: 'Số thứ tự nên giữ nguyên thanh 1 gốc: yī.',
          },
          {
            hanzi: '一个',
            writtenPinyin: 'yī gè',
            spokenPinyin: 'yí gè',
            meaning: 'Một cái / một người',
            note: 'Trước gè (thanh 4 gốc) nên 一 đổi thành thanh 2: yí gè.',
          },
          {
            hanzi: '一样',
            writtenPinyin: 'yīyàng',
            spokenPinyin: 'yíyàng',
            meaning: 'Giống nhau',
            note: 'yàng là thanh 4 → 一 đổi thành thanh 2: yíyàng.',
          },
          {
            hanzi: '一天 · 一年 · 一起',
            writtenPinyin: 'yītiān · yīnián · yīqǐ',
            spokenPinyin: 'yìtiān · yìnián · yìqǐ',
            meaning: 'Một ngày · Một năm · Cùng nhau',
            note: 'Trước thanh 1 (tiān), thanh 2 (nián), thanh 3 (qǐ) → 一 đều đọc thanh 4: yì.',
          },
        ],
        quickCheck: {
          question: 'Cụm từ "一起" (cùng nhau, qǐ là thanh 3) đọc đúng biến điệu là gì?',
          options: ['yīqǐ (thanh 1)', 'yíqǐ (thanh 2)', 'yìqǐ (thanh 4)', 'yiqǐ (thanh nhẹ)'],
          correctAnswer: 'yìqǐ (thanh 4)',
          explanation: 'Chữ 一 đứng trước thanh 1, 2 hoặc 3 đều biến thành thanh 4 (yì). Vì qǐ là thanh 3 nên đọc là yìqǐ.',
        },
      },
      {
        id: 'sandhi-bu',
        category: 'sandhi',
        title: 'Biến điệu chữ "不" (bù)',
        summary: 'Chữ 不 mặc định đọc thanh 4 (bù), nhưng cứ hễ đứng ngay trước một chữ thanh 4 khác thì bắt buộc đổi thành thanh 2 (bú).',
        formula: 'Mặc định → bù | Trước thanh 4 → bú (bùshì → búshì)',
        tips: [
          'Trước thanh 1, 2, 3 hoặc đứng một mình: giữ nguyên thanh 4 (bùhǎo, bùnéng, bùchī).',
          'Trước thanh 4: đổi ngay sang thanh 2 (búshì, búqù, búyào, búduì).',
          'Trong dạng câu hỏi chính phản (đi hay không đi: 去不去), chữ 不 nằm giữa thường đọc thanh nhẹ (qù bu qù).',
        ],
        examples: [
          {
            hanzi: '不好 · 不能',
            writtenPinyin: 'bùhǎo · bùnéng',
            spokenPinyin: 'bùhǎo · bùnéng',
            meaning: 'Không tốt · Không thể',
            note: 'hǎo (thanh 3) và néng (thanh 2) không phải thanh 4 → giữ nguyên bù.',
          },
          {
            hanzi: '不是',
            writtenPinyin: 'bùshì',
            spokenPinyin: 'búshì',
            meaning: 'Không phải',
            note: 'shì là thanh 4 → 不 đổi lên thanh 2: búshì.',
          },
          {
            hanzi: '不去',
            writtenPinyin: 'bùqù',
            spokenPinyin: 'búqù',
            meaning: 'Không đi',
            note: 'qù là thanh 4 → 不 đọc thành búqù.',
          },
          {
            hanzi: '不要',
            writtenPinyin: 'bùyào',
            spokenPinyin: 'búyào',
            meaning: 'Đừng / Không muốn',
            note: 'yào là thanh 4 → 不 đọc thành búyào.',
          },
        ],
        quickCheck: {
          question: 'Trong các từ sau, từ nào đọc chữ "不" thành thanh 2 (bú)?',
          options: ['不好 (bùhǎo)', '不能 (bùnéng)', '不去 (bùqù)', '不喝 (bùhē)'],
          correctAnswer: '不去 (bùqù)',
          explanation: 'Vì 去 (qù) mang thanh 4 nên 不 đứng trước nó đổi thành thanh 2: búqù.',
        },
      },
    ],
  },
  {
    id: 'linking',
    title: 'Quy tắc Nối từ & Từ đặc thù dễ nhầm',
    subtitle: 'Hiểu bản chất nối cụm từ với 的/地/得, phân biệt 二/两, 会/能/可以, 有点儿/一点儿, 了 và câu chữ 把.',
    badge: 'Nối từ & Ngữ pháp',
    accentColor: 'sky',
    rules: [
      {
        id: 'linking-three-de',
        category: 'linking',
        title: '3 chữ "de" nối cụm từ: 的 · 地 · 得',
        summary: 'Cả 3 trợ từ kết cấu này đều đọc là thanh nhẹ "de", nhưng mỗi chữ đảm nhận một vai trò nối từ hoàn toàn khác nhau trong câu.',
        formula: 'Định ngữ + 的 + Danh từ  |  Trạng ngữ + 地 + Động từ  |  Động từ + 得 + Bổ ngữ',
        tips: [
          '白勺的 (的): luôn đứng TRƯỚC danh từ để nối phần sở hữu hoặc miêu tả (của ai, như thế nào).',
          '土也地 (地): luôn đứng TRƯỚC động từ để miêu tả cách thức, thái độ khi làm hành động đó.',
          '双人得 (得): luôn đứng SAU động từ/tính từ để đánh giá kết quả, mức độ (nói tốt lắm, chạy nhanh lắm).',
          'Mẹo siêu nhanh: nhìn chữ ngay SAU nó — Danh từ dùng 的, Động từ dùng 地; còn đứng ngay sau Động từ để khen/chê mức độ thì dùng 得.',
        ],
        examples: [
          {
            hanzi: '我的书',
            writtenPinyin: 'wǒ de shū',
            spokenPinyin: 'wǒ · de · shū',
            meaning: 'Sách của tôi',
            note: '书 (sách) là danh từ → dùng 的 nối chủ sở hữu với danh từ.',
          },
          {
            hanzi: '慢慢地说',
            writtenPinyin: 'mànmàn de shuō',
            spokenPinyin: 'mànmàn · de · shuō',
            meaning: 'Nói một cách chậm rãi',
            note: '说 (nói) là động từ → dùng 地 nối trạng ngữ 慢慢 với động từ.',
          },
          {
            hanzi: '说得很好',
            writtenPinyin: 'shuō de hěn hǎo',
            spokenPinyin: 'shuō · de · hén hǎo',
            meaning: 'Nói rất hay / rất giỏi',
            note: '得 đứng sau động từ 说 để dẫn ra mức độ 很好.',
          },
          {
            hanzi: '跑得很快',
            writtenPinyin: 'pǎo de hěn kuài',
            spokenPinyin: 'pǎo · de · hěn kuài',
            meaning: 'Chạy rất nhanh',
            note: 'Động từ 跑 + 得 + bổ ngữ mức độ 很快.',
          },
        ],
        quickCheck: {
          question: 'Điền chữ "de" đúng vào chỗ trống: 他汉语说___很好。(Anh ấy nói tiếng Trung rất giỏi.)',
          options: ['的', '地', '得', '都'],
          correctAnswer: '得',
          explanation: 'Đứng sau động từ 说 (nói) để đánh giá mức độ 很好 (rất tốt) bắt buộc phải dùng 得.',
        },
      },
      {
        id: 'linking-er-vs-liang',
        category: 'linking',
        title: 'Từ đặc thù: 二 (èr) vs 两 (liǎng)',
        summary: 'Cả hai đều có nghĩa là số 2, nhưng 二 dùng cho chữ số/thứ tự, còn 两 dùng để đếm số lượng đi kèm lượng từ.',
        formula: 'Đếm số / Thứ tự / Số chục → 二  |  Số lượng + Lượng từ → 两',
        tips: [
          'Dùng 二 khi: đếm 1-2-3 (一、二、三), số thứ tự (第二 - thứ hai), ngày tháng (二月 - tháng 2), số có hàng đơn vị hoặc hàng chục (十二 - 12, 二十 - 20).',
          'Dùng 两 khi đứng ngay trước lượng từ: 两个人 (2 người), 两杯咖啡 (2 ly cà phê), 两点 (2 giờ).',
          'Lưu ý đặc biệt: 2 giờ đọc là 两点 (liǎng diǎn), KHÔNG nói 二点.',
        ],
        examples: [
          {
            hanzi: '第二 · 十二',
            writtenPinyin: 'dì-èr · shí\'èr',
            spokenPinyin: 'dì-èr · shí-èr',
            meaning: 'Thứ hai · Số 12',
            note: 'Số thứ tự và số ghép hàng đơn vị luôn dùng 二.',
          },
          {
            hanzi: '两杯咖啡',
            writtenPinyin: 'liǎng bēi kāfēi',
            spokenPinyin: 'liǎng bēi kāfēi',
            meaning: 'Hai ly cà phê',
            note: '杯 (ly) là lượng từ → bắt buộc dùng 两.',
          },
          {
            hanzi: '两个人',
            writtenPinyin: 'liǎng gè rén',
            spokenPinyin: 'liǎng · ge · rén',
            meaning: 'Hai người',
            note: '个 là lượng từ phổ biến nhất → dùng 两, không nói 二个人.',
          },
        ],
        quickCheck: {
          question: 'Cách nói đúng của "hai ly cà phê" trong tiếng Trung là gì?',
          options: ['二杯咖啡 (èr bēi kāfēi)', '两杯咖啡 (liǎng bēi kāfēi)', '第二杯咖啡 (dì-èr bēi kāfēi)', '十二杯咖啡 (shí\'èr bēi kāfēi)'],
          correctAnswer: '两杯咖啡 (liǎng bēi kāfēi)',
          explanation: 'Đứng trước lượng từ 杯 (ly/cốc) để chỉ số lượng 2 phải dùng 两.',
        },
      },
      {
        id: 'linking-hui-neng-keyi',
        category: 'linking',
        title: 'Từ đặc thù: 会 · 能 · 可以 (Đều dịch là "có thể")',
        summary: 'Người Việt rất hay dùng lẫn 3 động từ năng nguyện này. Hãy phân biệt theo: kỹ năng đã học (会), điều kiện/khả năng (能), và sự cho phép (可以).',
        formula: '会 (kỹ năng học được)  |  能 (năng lực / điều kiện)  |  可以 (xin phép / lịch sự)',
        tips: [
          '会 (huì): dùng cho kỹ năng phải học mới biết làm như nói ngoại ngữ, lái xe, bơi lội, nấu ăn.',
          '能 (néng): nhấn mạnh năng lực thể chất hoặc điều kiện thực tế có cho phép hay không (hôm nay rảnh nên đến được, uống được 3 cốc).',
          '可以 (kěyǐ): dùng khi xin phép lịch sự, cho phép làm gì hoặc đưa ra gợi ý.',
          'Phủ định xin phép (không được làm gì): thường dùng 不能 hoặc 不可以, không dùng 不会.',
        ],
        examples: [
          {
            hanzi: '我会说汉语',
            writtenPinyin: 'wǒ huì shuō Hànyǔ',
            spokenPinyin: 'wǒ huì shuō Hànyǔ',
            meaning: 'Tôi biết nói tiếng Trung',
            note: 'Nói tiếng Trung là kỹ năng học tập được → dùng 会.',
          },
          {
            hanzi: '我明天能来',
            writtenPinyin: 'wǒ míngtiān néng lái',
            spokenPinyin: 'wǒ míngtiān néng lái',
            meaning: 'Ngày mai tôi có thể đến',
            note: 'Điều kiện thời gian cho phép → dùng 能.',
          },
          {
            hanzi: '我可以进来吗？',
            writtenPinyin: 'wǒ kěyǐ jìnlái ma?',
            spokenPinyin: 'wǒ kéyǐ jìnlái ma?',
            meaning: 'Tôi có thể vào trong không?',
            note: 'Xin phép lịch sự → dùng 可以 (lưu ý kěyǐ biến điệu thành kéyǐ).',
          },
        ],
        quickCheck: {
          question: 'Bạn muốn nói "Tôi biết nấu món Trung Quốc" (kỹ năng đã học), nên chọn từ nào?',
          options: ['会 (huì)', '能 (néng)', '可以 (kěyǐ)', '要 (yào)'],
          correctAnswer: '会 (huì)',
          explanation: 'Nấu ăn là kỹ năng phải học mới biết, nên dùng 会: 我会做中国菜.',
        },
      },
      {
        id: 'linking-youdianr-yidianr',
        category: 'linking',
        title: 'Từ đặc thù: 有点儿 vs 一点儿 & Âm uốn lưỡi 儿化',
        summary: 'Hai cụm từ chỉ khác nhau một chữ nhưng đứng ở hai vị trí trái ngược nhau và mang sắc thái hoàn toàn khác biệt.',
        formula: '有点儿 + Tính từ (hơi... phàn nàn)  |  Tính từ / Động từ + 一点儿 (một chút)',
        tips: [
          '有点儿 đứng TRƯỚC tính từ, thường mang sắc thái không hài lòng nhẹ (hơi đắt, hơi mệt, hơi lạnh).',
          '一点儿 đứng SAU tính từ để so sánh/đề nghị (rẻ hơn chút, chậm lại chút) hoặc đứng SAU động từ + trước danh từ (uống chút nước).',
          'Âm uốn lưỡi 儿化: khi đọc 有点儿 (yǒudiǎnr) hay 一点儿 (yìdiǎnr), KHÔNG đọc tách thành "ér" mà uốn cong lưỡi ngay cuối vần "diǎn" để tạo âm trượt tự nhiên.',
        ],
        examples: [
          {
            hanzi: '有点儿贵',
            writtenPinyin: 'yǒudiǎnr guì',
            spokenPinyin: 'yóudiǎnr guì',
            meaning: 'Hơi đắt một chút',
            note: '有点儿 đứng trước tính từ 贵, biểu thị sự chê nhẹ; yǒu + diǎn biến điệu thành yóudiǎnr.',
          },
          {
            hanzi: '便宜一点儿',
            writtenPinyin: 'piányi yīdiǎnr',
            spokenPinyin: 'piányi yìdiǎnr',
            meaning: 'Rẻ hơn một chút đi',
            note: '一点儿 đứng sau tính từ 便宜; chữ 一 trước thanh 3 đọc là yìdiǎnr.',
          },
          {
            hanzi: '喝一点儿水',
            writtenPinyin: 'hē yīdiǎnr shuǐ',
            spokenPinyin: 'hē yìdiǎnr shuǐ',
            meaning: 'Uống một chút nước',
            note: 'Động từ 喝 + 一点儿 + Danh từ 水.',
          },
        ],
        quickCheck: {
          question: 'Câu nào diễn đạt đúng ý "Cái này hơi đắt" (mang sắc thái phàn nàn nhẹ)?',
          options: ['这个贵有点儿', '这个有点儿贵', '这个一点儿贵', '这个贵一点儿'],
          correctAnswer: '这个有点儿贵',
          explanation: '有点儿 luôn đứng TRƯỚC tính từ để diễn đạt "hơi..." với sắc thái không hài lòng: 有点儿贵.',
        },
      },
      {
        id: 'linking-le-and-ba',
        category: 'linking',
        title: 'Chữ "了" (le) & Câu chữ "把" (bǎ)',
        summary: 'Hai cấu trúc cốt lõi giúp câu tiếng Trung tự nhiên như người bản xứ: 了 đánh dấu sự hoàn thành hoặc thay đổi, còn 把 nhấn mạnh sự xử lý tân ngữ.',
        formula: 'Động từ + 了 (đã xong) / Cuối câu + 了 (thay đổi)  |  Chủ ngữ + 把 + Tân ngữ + Động từ + Kết quả',
        tips: [
          '了 đứng ngay sau động từ: nhấn mạnh hành động đã hoàn thành (我买了咖啡 - tôi đã mua cà phê).',
          '了 đứng cuối câu: báo hiệu một trạng thái mới vừa xuất hiện (下雨了 - trời mưa rồi, 太好了 - tốt quá rồi).',
          'Câu chữ 把 đưa tân ngữ lên trước động từ để nhấn mạnh tác động làm thay đổi vị trí hoặc trạng thái của vật đó.',
          'Trong câu chữ 把, động từ KHÔNG đứng trơ trọi một mình mà phải có thành phần đi kèm (như 给我, 关上, 放在桌子上).',
        ],
        examples: [
          {
            hanzi: '我买了咖啡',
            writtenPinyin: 'wǒ mǎi le kāfēi',
            spokenPinyin: 'wǒ mǎi · le · kāfēi',
            meaning: 'Tôi đã mua cà phê rồi',
            note: '了 đứng ngay sau động từ 买 biểu thị việc mua đã hoàn thành.',
          },
          {
            hanzi: '下雨了',
            writtenPinyin: 'xiàyǔ le',
            spokenPinyin: 'xiàyǔ · le',
            meaning: 'Trời đổ mưa rồi',
            note: '了 đứng cuối câu báo hiệu sự thay đổi trạng thái (trước không mưa, giờ mưa rồi).',
          },
          {
            hanzi: '把书给我',
            writtenPinyin: 'bǎ shū gěi wǒ',
            spokenPinyin: 'bǎ shū géi wǒ',
            meaning: 'Đưa quyển sách cho tôi',
            note: '把 đưa tân ngữ 书 (sách) lên trước động từ 给 (đưa) + đích đến 我.',
          },
          {
            hanzi: '把门关上',
            writtenPinyin: 'bǎ mén guānshang',
            spokenPinyin: 'bǎ mén guān · shang',
            meaning: 'Đóng cửa lại',
            note: 'Tác động lên 门 (cửa) với kết quả rõ ràng là 关上 (đóng lại).',
          },
        ],
        quickCheck: {
          question: 'Câu nào sử dụng đúng cấu trúc câu chữ 把 (bǎ)?',
          options: ['我把书看', '把书给我', '我给把书', '书把我给'],
          correctAnswer: '把书给我',
          explanation: 'Cấu trúc chuẩn là 把 + Tân ngữ (书) + Động từ (给) + Thành phần kết quả/đích đến (我).',
        },
      },
    ],
  },
];

export const ALL_PRONUNCIATION_RULES: PronunciationRule[] = PRONUNCIATION_RULE_GROUPS.flatMap(
  (group) => group.rules
);
