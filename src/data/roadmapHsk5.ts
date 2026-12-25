import type { RoadmapTrack } from '../types';

export const HSK5_ROADMAP_TRACK: RoadmapTrack = {
  level: 'HSK5',
  title: 'HSK 5 — Chuyên sâu & Văn viết',
  subtitle: 'Làm chủ từ vựng kinh tế, công sở, xã hội và các cấu trúc nghị luận trang trọng trong đề thi HSK 3.0',
  hsk30TargetVocab: '~1.071 từ mới (HSK 3.0)',
  accentColor: '#EC4899',
  milestones: [
    {
      id: 'rm-hsk5-m1',
      order: 1,
      title: 'Chặng 1: Chiến lược công sở & Lập luận nhân quả',
      summary: 'Đọc hiểu báo cáo kinh doanh, trình bày nguyên nhân, giữ vững nguyên tắc đàm phán và kiểm soát rủi ro chuyên nghiệp.',
      days: [
        {
          id: 'rm-hsk5-d1',
          dayNumber: 1,
          title: 'Phân tích nguyên nhân trong báo cáo',
          theme: 'Kinh tế & Quản trị',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w1',
              hanzi: '效益',
              pinyin: 'xiàoyì',
              meaning: 'hiệu quả, lợi ích (kinh tế)',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '提高团队协作效率，才能真正提升公司的经济效益。',
              examplePinyin: 'Tígāo tuánduì xiézuò xiàolǜ, cái néng zhēnzhèng tíshēng gōngsī de jīngjì xiàoyì.',
              exampleMeaning: 'Nâng cao hiệu suất phối hợp nhóm mới có thể thực sự cải thiện hiệu quả kinh tế của công ty.',
              contextNotes: 'Hay đi kèm 经济效益 (hiệu quả kinh tế), 社会效益 (lợi ích xã hội), 提高效益 (nâng cao hiệu quả).'
            },
            {
              id: 'rm-hsk5-w2',
              hanzi: '衰退',
              pinyin: 'shuāituì',
              meaning: 'suy thoái, suy giảm',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '面对全球经济衰退，不少企业选择缩减非核心开支。',
              examplePinyin: 'Miànduì quánqiú jīngjì shuāituì, bùshǎo qǐyè xuǎnzé suōjiǎn fēi héxīn kāizhī.',
              exampleMeaning: 'Trước tình hình kinh tế toàn cầu suy thoái, không ít doanh nghiệp chọn cắt giảm chi tiêu ngoài cốt lõi.',
              contextNotes: 'Dùng cho kinh tế (经济衰退) hoặc trí nhớ, sức khỏe (记忆力衰退).'
            },
            {
              id: 'rm-hsk5-w3',
              hanzi: '规模',
              pinyin: 'guīmó',
              meaning: 'quy mô',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '经过五年发展，这家工厂的生产规模扩大了两倍。',
              examplePinyin: 'Jīngguò wǔ nián fāzhǎn, zhè jiā gōngchǎng de shēngchǎn guīmó kuòdà le liǎng bèi.',
              exampleMeaning: 'Sau năm năm phát triển, quy mô sản xuất của nhà máy này đã mở rộng gấp đôi.',
              contextNotes: 'Cụm hay gặp: 扩大规模 (mở rộng quy mô), 大规模 (quy mô lớn).'
            },
            {
              id: 'rm-hsk5-w4',
              hanzi: '亏损',
              pinyin: 'kuīsǔn',
              meaning: 'thua lỗ, thâm hụt',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '由于盲目扩张，该连锁品牌连续两个季度出现亏损。',
              examplePinyin: 'Yóuyú mángmù kuòzhāng, gāi liánsuǒ pǐnpái liánxù liǎng gè jìdù chūxiàn kuīsǔn.',
              exampleMeaning: 'Do mở rộng thiếu cân nhắc, thương hiệu chuỗi này bị thua lỗ hai quý liên tiếp.',
              contextNotes: 'Trái nghĩa trực tiếp với 盈利 (có lãi). Hay đi với 出现亏损 hoặc 扭亏为盈.'
            },
            {
              id: 'rm-hsk5-w5',
              hanzi: '盈利',
              pinyin: 'yínglì',
              meaning: 'sinh lời, có lãi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '调整定价策略后，这款新产品终于实现了盈利。',
              examplePinyin: 'Tiáozhěng dìngjià cèlüè hòu, zhè kuǎn xīn chǎnpǐn zhōngyú shíxiàn le yínglì.',
              exampleMeaning: 'Sau khi điều chỉnh chiến lược giá, sản phẩm mới này cuối cùng đã mang lại lợi nhuận.',
              contextNotes: 'Trong văn viết kinh doanh hay nói 实现盈利 (đạt được lợi nhuận).'
            },
            {
              id: 'rm-hsk5-w6',
              hanzi: '决策',
              pinyin: 'juécè',
              meaning: 'quyết sách, đưa ra quyết định chiến lược',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '准确的调研数据能帮助管理层做出更科学的决策。',
              examplePinyin: 'Zhǔnquè de diàoyán shùjù néng bāngzhù guǎnlǐcéng zuòchū gèng kēxué de juécè.',
              exampleMeaning: 'Dữ liệu khảo sát chính xác giúp ban lãnh đạo đưa ra quyết sách khoa học hơn.',
              contextNotes: 'Trang trọng hơn 决定, thường dùng cho cấp lãnh đạo hoặc vấn đề lớn.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g1',
              pattern: '之所以...是因为...',
              title: 'Nêu kết quả trước, giải thích nguyên nhân cốt lõi sau',
              explanationVi: 'Cấu trúc văn viết dùng để nhấn mạnh lý do thực sự đứng sau một kết quả đã biết. Mệnh đề sau 之所以 nêu kết quả hoặc hiện tượng, còn mệnh đề sau 是因为 chỉ ra nguyên nhân chính.',
              examples: [
                {
                  hanzi: '这家公司之所以能持续盈利，是因为它始终重视客户体验。',
                  pinyin: 'Zhè jiā gōngsī zhīsuǒyǐ néng chíxù yínglì, shì yīnwèi tā shǐzhōng zhòngshì kèhù tǐyàn.',
                  meaning: 'Sở dĩ công ty này có thể duy trì lợi nhuận là vì họ luôn coi trọng trải nghiệm khách hàng.'
                },
                {
                  hanzi: '项目之所以推迟，是因为核心团队尚未完成风险评估。',
                  pinyin: 'Xiàngmù zhīsuǒyǐ tuīchí, shì yīnwèi héxīn tuánduì shàngwèi wánchéng fēngxiǎn pínggū.',
                  meaning: 'Sở dĩ dự án bị hoãn là vì nhóm nòng cốt chưa hoàn tất việc đánh giá rủi ro.'
                }
              ],
              examTrapVi: 'Không đặt nguyên nhân ngay sau 之所以 và tránh lặp thêm 所以 ở vế sau. Sau 是因为 không dùng thêm từ dẫn kết quả như 因此.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q1',
                  prompt: 'Điền cặp từ phù hợp nhất: 门店销量____大幅下滑，____周边新开了两家大型商场。',
                  options: ['之所以……是因为……', '因为……之所以……', '虽然……是因为……', '之所以……所以……'],
                  correctAnswer: '之所以……是因为……',
                  explanationVi: 'Vế đầu là kết quả (doanh số giảm mạnh), vế sau giải thích nguyên nhân (mở thêm hai trung tâm thương mại), khớp hoàn toàn với 之所以……是因为…….'
                },
                {
                  id: 'rm-hsk5-q2',
                  prompt: 'Câu nào sau đây dùng đúng cấu trúc 之所以...是因为...?',
                  options: [
                    '他之所以成功，是因为他长期坚持学习。',
                    '他之所以长期坚持学习，是因为成功。',
                    '他之所以成功，所以他长期坚持学习。',
                    '之所以是因为他努力，他才通过了考试。'
                  ],
                  correctAnswer: '他之所以成功，是因为他长期坚持学习。',
                  explanationVi: 'Kết quả "thành công" phải đứng sau 之所以 và nguyên nhân "kiên trì học tập" đứng sau 是因为.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện viết đoạn phân tích',
            description: 'Viết 3–4 câu giải thích nguyên nhân tăng giảm doanh thu dùng 之所以……是因为…….',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk5-d2',
          dayNumber: 2,
          title: 'Nguyên tắc nghề nghiệp & Đàm phán',
          theme: 'Công sở & Đạo đức',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w7',
              hanzi: '妥协',
              pinyin: 'tuǒxié',
              meaning: 'thỏa hiệp, nhượng bộ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '在质量标准问题上，我们绝不能轻易向对方妥协。',
              examplePinyin: 'Zài zhìliàng biāozhǔn wèntí shàng, wǒmen jué bù néng qīngyì xiàng duìfāng tuǒxié.',
              exampleMeaning: 'Về vấn đề tiêu chuẩn chất lượng, chúng ta tuyệt đối không thể dễ dàng thỏa hiệp với đối phương.',
              contextNotes: 'Thường đi với 向……妥协 (nhượng bộ trước ai) hoặc 做出妥协 (đưa ra sự thỏa hiệp).'
            },
            {
              id: 'rm-hsk5-w8',
              hanzi: '原则',
              pinyin: 'yuánzé',
              meaning: 'nguyên tắc',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '无论合作多么重要，诚信始终是不可动摇的原则。',
              examplePinyin: 'Wúlùn hézuò duōme zhòngyào, chéngxìn shǐzhōng shì bùkě dòngyáo de yuánzé.',
              exampleMeaning: 'Dù hợp tác quan trọng đến đâu, uy tín vẫn luôn là nguyên tắc không thể lay chuyển.',
              contextNotes: 'Cụm hay gặp: 坚持原则 (giữ vững nguyên tắc), 原则性问题 (vấn đề mang tính nguyên tắc).'
            },
            {
              id: 'rm-hsk5-w9',
              hanzi: '利益',
              pinyin: 'lìyì',
              meaning: 'lợi ích',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '真正的共赢应当兼顾合作双方的长期利益。',
              examplePinyin: 'Zhēnzhèng de gòngyíng yīngdāng jiāngù hézuò shuāngfāng de chángqī lìyì.',
              exampleMeaning: 'Hợp tác cùng thắng thực sự cần tính đến lợi ích lâu dài của cả hai bên.',
              contextNotes: 'Khác với 好处 (lợi thế, điều tốt đời thường), 利益 dùng trong kinh tế, pháp luật, chính trị.'
            },
            {
              id: 'rm-hsk5-w10',
              hanzi: '谈判',
              pinyin: 'tánpàn',
              meaning: 'đàm phán, thương lượng',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '经过三轮艰难谈判，两家公司终于达成了一致意见。',
              examplePinyin: 'Jīngguò sān lún jiānnán tánpàn, liǎng jiā gōngsī zhōngyú dáchéng le yīzhì yìjiàn.',
              exampleMeaning: 'Sau ba vòng đàm phán khó khăn, hai công ty cuối cùng đã đạt được thống nhất.',
              contextNotes: 'Thường đi với 进行谈判 (tiến hành đàm phán), 谈判代表 (đại diện đàm phán).'
            },
            {
              id: 'rm-hsk5-w11',
              hanzi: '履行',
              pinyin: 'lǚxíng',
              meaning: 'thực hiện, thi hành (nghĩa vụ, hợp đồng)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Pháp luật',
              exampleSentence: '双方签署协议后，必须严格履行各自承诺的义务。',
              examplePinyin: 'Shuāngfāng qiānshǔ xiéyì hòu, bìxū yángé lǚxíng gèzì chéngnuò de yìwù.',
              exampleMeaning: 'Sau khi hai bên ký thỏa thuận, bắt buộc phải nghiêm túc thực hiện nghĩa vụ đã cam kết.',
              contextNotes: 'Thường kết hợp với 合同 (hợp đồng), 义务 (nghĩa vụ), 职责 (chức trách), 承诺 (lời hứa).'
            },
            {
              id: 'rm-hsk5-w12',
              hanzi: '违背',
              pinyin: 'wéibèi',
              meaning: 'làm trái, đi ngược lại',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Pháp luật',
              exampleSentence: '这种短期逐利的行为完全违背了企业的初衷。',
              examplePinyin: 'Zhè zhǒng duǎnqī zhúlì de xíngwéi wánquán wéibèi le qǐyè de chūzhōng.',
              exampleMeaning: 'Hành vi chạy theo lợi ích ngắn hạn này hoàn toàn đi ngược lại mục tiêu ban đầu của doanh nghiệp.',
              contextNotes: 'Thường đi với 原则 (nguyên tắc), 规律 (quy luật), 意愿 (nguyện vọng), 事实 (sự thật).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g2',
              pattern: '宁可...也不...',
              title: 'Thà chịu điều bất lợi còn hơn làm điều trái nguyên tắc',
              explanationVi: 'Biểu thị sự lựa chọn dứt khoát giữa hai phương án đều không lý tưởng: chấp nhận hy sinh ở vế 宁可 để kiên quyết từ chối vế 也不.',
              examples: [
                {
                  hanzi: '我们宁可损失部分订单，也不愿意违背服务承诺。',
                  pinyin: 'Wǒmen nìngkě sǔnshī bùfèn dìngdān, yě bù yuànyì wéibèi fúwù chéngnuò.',
                  meaning: 'Chúng tôi thà mất một phần đơn hàng chứ không muốn làm trái cam kết dịch vụ.'
                },
                {
                  hanzi: '她宁可多花两天核对数据，也不交出一份仓促的报告。',
                  pinyin: 'Tā nìngkě duō huā liǎng tiān héduì shùjù, yě bù jiāochū yī fèn cāngcù de bàogào.',
                  meaning: 'Cô ấy thà bỏ thêm hai ngày đối chiếu số liệu còn hơn nộp một bản báo cáo vội vàng.'
                }
              ],
              examTrapVi: 'Trong đề thi rất hay bẫy giữa 宁可……也不…… (thà… chứ không…) và 与其……不如…… (thay vì… thà rằng…). Lưu ý 宁可 diễn tả thái độ kiên định, chấp nhận thiệt thòi để giữ lập trường.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q3',
                  prompt: 'Chọn đáp án đúng: 他____放弃这笔奖金，____在安全检查上马虎。',
                  options: ['宁可……也不……', '因为……所以……', '不仅……而且……', '虽然……但是……'],
                  correctAnswer: '宁可……也不……',
                  explanationVi: 'Thể hiện quyết tâm thà từ bỏ tiền thưởng chứ không cẩu thả trong kiểm tra an toàn.'
                },
                {
                  id: 'rm-hsk5-q4',
                  prompt: 'Trong cấu trúc 宁可 A 也不 B, phương án người nói thực sự chấp nhận làm là:',
                  options: ['Phương án A', 'Phương án B', 'Cả A và B', 'Không phương án nào'],
                  correctAnswer: 'Phương án A',
                  explanationVi: 'Người nói chọn chấp nhận A (dù hơi thiệt) để kiên quyết tránh B.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Đóng vai thương lượng hợp đồng',
            description: 'Thực hành phản biện khéo léo nhưng giữ vững nguyên tắc khi đối tác ép giảm tiêu chuẩn.',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        },
        {
          id: 'rm-hsk5-d3',
          dayNumber: 3,
          title: 'Kiên định trước thách thức & Áp lực',
          theme: 'Phát triển sự nghiệp',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w13',
              hanzi: '障碍',
              pinyin: 'zhàng\'ài',
              meaning: 'chướng ngại, rào cản',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Phát triển bản thân',
              exampleSentence: '语言障碍曾让他刚到上海工作时感到十分困扰。',
              examplePinyin: 'Yǔyán zhàng\'ài céng ràng tā gāng dào Shànghǎi gōngzuò shí gǎndào shífēn kùnrǎo.',
              exampleMeaning: 'Rào cản ngôn ngữ từng khiến anh ấy rất bế tắc khi mới sang Thượng Hải làm việc.',
              contextNotes: 'Thường đi với 消除障碍 (loại bỏ rào cản), 心理障碍 (rào cản tâm lý), 沟通障碍 (trở ngại giao tiếp).'
            },
            {
              id: 'rm-hsk5-w14',
              hanzi: '克服',
              pinyin: 'kèfú',
              meaning: 'khắc phục, vượt qua',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Phát triển bản thân',
              exampleSentence: '只要方法得当，大多数技术难题都可以逐步克服。',
              examplePinyin: 'Zhǐyào fāngfǎ dédàng, dàduōshù jìshù nántí dōu kěyǐ zhúbù kèfú.',
              exampleMeaning: 'Chỉ cần phương pháp phù hợp, phần lớn khó khăn kỹ thuật đều có thể từng bước vượt qua.',
              contextNotes: 'Hay kết hợp với 困难 (khó khăn), 障碍 (chướng ngại), 弱点 (điểm yếu), 恐惧 (nỗi sợ).'
            },
            {
              id: 'rm-hsk5-w15',
              hanzi: '艰难',
              pinyin: 'jiānnán',
              meaning: 'gian nan, khó khăn vất vả',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK5',
              category: 'Phát triển bản thân',
              exampleSentence: '创业初期极其艰难，但团队成员始终没有轻言放弃。',
              examplePinyin: 'Chuàngyè chūqī jíqí jiānnán, dàn tuánduì chéngyuán shǐzhōng méiyǒu qīngyán fàngqì.',
              exampleMeaning: 'Giai đoạn đầu khởi nghiệp vô cùng gian nan, nhưng các thành viên chưa bao giờ dễ dàng bỏ cuộc.',
              contextNotes: 'Mức độ nặng và trang trọng hơn 困难, hay dùng với 时期 (giai đoạn), 决定 (quyết định), 历程 (hành trình).'
            },
            {
              id: 'rm-hsk5-w16',
              hanzi: '毅力',
              pinyin: 'yìlì',
              meaning: 'nghị lực, sự kiên trì bền bỉ',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Phát triển bản thân',
              exampleSentence: '备考高级中文不仅考验理解力，更考验长期的毅力。',
              examplePinyin: 'Bèikǎo gāojí Zhōngwén bùjǐn kǎoyàn lǐjiělì, gèng kǎoyàn chángqī de yìlì.',
              exampleMeaning: 'Ôn thi tiếng Trung nâng cao không chỉ thử thách khả năng hiểu mà còn thử thách nghị lực lâu dài.',
              contextNotes: 'Cụm hay gặp: 惊人的毅力 (nghị lực đáng nể), 凭着毅力 (nhờ vào sự bền bỉ).'
            },
            {
              id: 'rm-hsk5-w17',
              hanzi: '遭遇',
              pinyin: 'zāoyù',
              meaning: 'gặp phải (điều không may, thử thách)',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '该项目上线不久便遭遇了来自竞争对手的激烈挑战。',
              examplePinyin: 'Gāi xiàngmù shàngxiàn bùjiǔ biàn zāoyù le láizì jìngzhēng duìshǒu de jīliè tiǎozhàn.',
              exampleMeaning: 'Dự án vừa ra mắt chưa lâu đã gặp phải sự thách thức gay gắt từ đối thủ.',
              contextNotes: 'Chỉ dùng cho biến cố hoặc chuyện không mong muốn, không dùng cho chuyện vui.'
            },
            {
              id: 'rm-hsk5-w18',
              hanzi: '挽回',
              pinyin: 'wǎnhuí',
              meaning: 'vãn hồi, cứu vãn, lấy lại',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '公司迅速公布了赔偿方案，努力挽回消费者的信任。',
              examplePinyin: 'Gōngsī xùnsù gōngbù le péicháng fāng\'àn, nǔlì wǎnhuí xiāofèizhě de xìnrèn.',
              exampleMeaning: 'Công ty nhanh chóng công bố phương án bồi thường để nỗ lực lấy lại niềm tin người tiêu dùng.',
              contextNotes: 'Thường đi với 损失 (tổn thất), 信任 (niềm tin), 局面 (cục diện), 声誉 (danh tiếng).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g3',
              pattern: '哪怕...也...',
              title: 'Nhượng bộ giả định: cho dù... thì vẫn...',
              explanationVi: 'Dùng để giả định một tình huống cực đoan hoặc rất khó khăn nhưng kết quả hoặc quyết tâm ở vế sau vẫn không thay đổi.',
              examples: [
                {
                  hanzi: '哪怕遭遇再大的挫折，我们也会想办法挽回局面。',
                  pinyin: 'Nǎpà zāoyù zài dà de cuòzhé, wǒmen yě huì xiǎng bànfǎ wǎnhuí júmiàn.',
                  meaning: 'Cho dù gặp phải thất bại lớn đến đâu, chúng tôi vẫn sẽ tìm cách cứu vãn tình thế.'
                },
                {
                  hanzi: '哪怕每天只有二十分钟，坚持阅读也能带来明显进步。',
                  pinyin: 'Nǎpà měitiān zhǐyǒu èrshí fēnzhōng, jiānchí yuèdú yě néng dàilái míngxiǎn jìnbù.',
                  meaning: 'Cho dù mỗi ngày chỉ có hai mươi phút, kiên trì đọc sách cũng có thể mang lại tiến bộ rõ rệt.'
                }
              ],
              examTrapVi: '哪怕 đi cùng 也 ở vế sau để nêu giả định, gần nghĩa với 即使……也……. Đừng nhầm với 虽然……但是…… (dùng cho sự việc đã xảy ra thật).',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q5',
                  prompt: 'Hoàn thành câu: ____过程再艰难，只要有毅力，我们____能克服障碍。',
                  options: ['哪怕……也……', '之所以……是因为……', '因为……也……', '宁可……但是……'],
                  correctAnswer: '哪怕……也……',
                  explanationVi: 'Giả định mức độ khó khăn cực đại nhưng kết quả vẫn không đổi dùng 哪怕……也…….'
                },
                {
                  id: 'rm-hsk5-q6',
                  prompt: 'Sự khác nhau chính giữa 哪怕 và 虽然 là gì?',
                  options: [
                    '哪怕 nêu tình huống giả định, 虽然 nêu sự thật đã xảy ra.',
                    '哪怕 luôn đứng ở cuối câu, 虽然 đứng ở đầu câu.',
                    '哪怕 chỉ dùng trong văn nói, 虽然 chỉ dùng trong văn viết.',
                    'Hai từ hoàn toàn giống nhau, thay thế cho nhau trong mọi trường hợp.'
                  ],
                  correctAnswer: '哪怕 nêu tình huống giả định, 虽然 nêu sự thật đã xảy ra.',
                  explanationVi: '哪怕 thường giả định tình huống có thể chưa xảy ra và nhấn mạnh quyết tâm không đổi ở vế sau.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Nghe bài phát biểu vượt khó',
            description: 'Luyện nghe nắm ý chính và bắt từ khóa về nghị lực, giải pháp trong môi trường công sở.',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk5-d4',
          dayNumber: 4,
          title: 'Phòng ngừa rủi ro & Kiểm soát hậu quả',
          theme: 'Quản lý rủi ro',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w19',
              hanzi: '疏忽',
              pinyin: 'shūhū',
              meaning: 'sơ suất, lơ là',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '任何一次细微的疏忽，都可能引发严重的工程事故。',
              examplePinyin: 'Rènhé yī cì xìwēi de shūhū, dōu kěnéng yǐnfā yánzhòng de gōngchéng shìgù.',
              exampleMeaning: 'Bất kỳ sự sơ suất nhỏ nào cũng có thể gây ra sự cố công trình nghiêm trọng.',
              contextNotes: 'Hay gặp: 一时疏忽 (một phút lơ là), 工作疏忽 (sơ suất trong công việc).'
            },
            {
              id: 'rm-hsk5-w20',
              hanzi: '漏洞',
              pinyin: 'lòudòng',
              meaning: 'lỗ hổng (bảo mật, quy trình, lập luận)',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '技术人员连夜修复了系统漏洞，保护了用户隐私。',
              examplePinyin: 'Jìshù rényuán liányè xiūfù le xìtǒng lòudòng, bǎohù le yònghù yǐnsī.',
              exampleMeaning: 'Đội kỹ thuật đã thức xuyên đêm vá lỗ hổng hệ thống để bảo vệ quyền riêng tư người dùng.',
              contextNotes: 'Kết hợp phổ biến: 法律漏洞 (lỗ hổng pháp lý), 存在漏洞 (tồn tại lỗ hổng).'
            },
            {
              id: 'rm-hsk5-w21',
              hanzi: '隐患',
              pinyin: 'yǐnhuàn',
              meaning: 'mối nguy tiềm ẩn',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '定期检修能够提前排查安全隐患，避免意外发生。',
              examplePinyin: 'Dìngqī jiǎnxiū nénggòu tíqián páichá ānquán yǐnhuàn, bìmiǎn yìwài fāshēng.',
              exampleMeaning: 'Bảo dưỡng định kỳ giúp rà soát sớm mối nguy mất an toàn, tránh xảy ra sự cố ngoài ý muốn.',
              contextNotes: 'Cụm cố định trong tin tức: 安全隐患 (nguy cơ mất an toàn), 消除隐患 (loại bỏ mối nguy).'
            },
            {
              id: 'rm-hsk5-w22',
              hanzi: '失误',
              pinyin: 'shīwù',
              meaning: 'sai sót, sơ xuất khi thao tác',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '负责人主动承担了此次决策失误带来的全部责任。',
              examplePinyin: 'Fùzérén zhǔdòng chéngdān le cǐcì juécè shīwù dàilái de quánbù zérèn.',
              exampleMeaning: 'Người phụ trách đã chủ động nhận toàn bộ trách nhiệm do sai sót quyết sách lần này gây ra.',
              contextNotes: 'Nhấn mạnh việc làm sai do lỡ tay hoặc đánh giá nhầm (khác 错误 chỉ lỗi sai nói chung).'
            },
            {
              id: 'rm-hsk5-w23',
              hanzi: '遏制',
              pinyin: 'èzhì',
              meaning: 'kiềm chế, ngăn chặn (xu hướng xấu)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '只有加强监管，才能有效遏制不良风气的扩散。',
              examplePinyin: 'Zhǐyǒu jiāqiáng jiānguǎn, cái néng yǒuxiào èzhì bùliáng fēngqì de kuòsàn.',
              exampleMeaning: 'Chỉ khi tăng cường giám sát mới có thể ngăn chặn hiệu quả sự lan rộng của thói xấu.',
              contextNotes: 'Dùng cho xu hướng tiêu cực như lạm phát, gian lận, suy giảm.'
            },
            {
              id: 'rm-hsk5-w24',
              hanzi: '蔓延',
              pinyin: 'mànyán',
              meaning: 'lan rộng, lan tràn',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '如果不及时澄清事实，恐慌情绪很快就会在人群中蔓延。',
              examplePinyin: 'Rúguǒ bù jíshí chéngqīng shìshí, kǒnghuāng qíngxù hěn kuài jiù huì zài rénqún zhōng mànyán.',
              exampleMeaning: 'Nếu không kịp thời làm rõ sự thật, tâm lý hoang mang sẽ nhanh chóng lan rộng trong đám đông.',
              contextNotes: 'Thường đi với 情绪 (tâm lý), 趋势 (xu hướng tiêu cực), 火势 (đám cháy).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g4',
              pattern: '以免 / 以至于',
              title: 'Phân biệt mục đích phòng tránh (以免) và hậu quả mức độ cao (以至于)',
              explanationVi: '以免 đặt trước điều xấu muốn ngăn ngừa (nghĩa là "để tránh..."). 以至于 đặt trước kết quả bất ngờ hoặc nghiêm trọng do nguyên nhân phía trước gây ra (nghĩa là "đến mức mà...").',
              examples: [
                {
                  hanzi: '请提前备份重要文件，以免发生系统故障时丢失数据。',
                  pinyin: 'Qǐng tíqián bèifèn zhòngyào wénjiàn, yǐmiǎn fāshēng xìtǒng gùzhàng shí diūshī shùjù.',
                  meaning: 'Vui lòng sao lưu tài liệu quan trọng từ trước để tránh mất dữ liệu khi hệ thống gặp sự cố.'
                },
                {
                  hanzi: '他在复核时过于疏忽，以至于连明显的计算失误都没发现。',
                  pinyin: 'Tā zài fùhé shí guòyú shūhū, yǐzhìyú lián míngxiǎn de jìsuàn shīwù dōu méi fāxiàn.',
                  meaning: 'Anh ấy quá sơ suất lúc rà soát lại đến mức ngay cả lỗi tính toán rõ ràng cũng không phát hiện ra.'
                }
              ],
              examTrapVi: 'Đề thi HSK 5 rất hay đặt 免/以免 cạnh 以至于 để đánh lừa. Hãy nhớ: chưa xảy ra và muốn phòng ngừa thì chọn 以免; đã xảy ra như một hệ quả quá mức thì chọn 以至于.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q7',
                  prompt: 'Điền từ đúng: 出门前请仔细检查电源，____留下安全隐患。',
                  options: ['以免', '以至于', '从而', '鉴于'],
                  correctAnswer: '以免',
                  explanationVi: 'Hành động kiểm tra nguồn điện nhằm phòng ngừa nguy cơ chưa xảy ra nên phải dùng 以免.'
                },
                {
                  id: 'rm-hsk5-q8',
                  prompt: 'Điền từ đúng: 谣言传播得太快，____很多人产生了不必要的恐慌。',
                  options: ['以至于', '以免', '宁可', '哪怕'],
                  correctAnswer: '以至于',
                  explanationVi: 'Hậu quả "nhiều người hoang mang" xảy ra do mức độ lan truyền quá nhanh nên dùng 以至于.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn nhanh 24 từ Chặng 1',
            description: 'Lật thẻ Flashcards để ghi nhớ sâu các cặp từ kinh tế, đàm phán và quản lý rủi ro.',
            targetTab: 'flashcards'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk5-cp1',
        title: 'Kiểm tra Chặng 1: Công sở & Lập luận nhân quả',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk5-cp1-q1',
            prompt: 'Chọn cặp liên từ đúng: 该公司____在行业衰退期依然实现盈利，____提前做好了风险控制。',
            options: ['之所以……是因为……', '宁可……也不……', '哪怕……也……', '之所以……所以……'],
            correctAnswer: '之所以……是因为……',
            explanationVi: 'Vế trước nêu kết quả (vẫn có lãi trong giai đoạn suy thoái), vế sau giải thích nguyên nhân (kiểm soát rủi ro từ sớm).'
          },
          {
            id: 'rm-hsk5-cp1-q2',
            prompt: 'Trong bối cảnh ký kết hợp đồng, từ nào diễn đạt đúng nghĩa "thực hiện nghĩa vụ"?',
            options: ['履行义务', '违背义务', '挽回义务', '遏制义务'],
            correctAnswer: '履行义务',
            explanationVi: '履行 là động từ chuyên dùng với 义务 (nghĩa vụ), 合同 (hợp đồng), 职责 (chức trách).'
          },
          {
            id: 'rm-hsk5-cp1-q3',
            prompt: 'Điền từ phù hợp: 必须尽早修复流程____，____再次引发客户投诉。',
            options: ['漏洞 / 以免', '毅力 / 以至于', '规模 / 哪怕', '原则 / 之所以'],
            correctAnswer: '漏洞 / 以免',
            explanationVi: '流程漏洞 (lỗ hổng quy trình) và 以免 (để tránh lặp lại khiếu nại khách hàng).'
          },
          {
            id: 'rm-hsk5-cp1-q4',
            prompt: 'Chọn câu diễn đạt thái độ kiên quyết giữ nguyên tắc:',
            options: [
              '我们宁可推迟上市，也不忽视产品安全隐患。',
              '我们之所以推迟上市，是因为重视利润。',
              '虽然我们忽视隐患，但是产品很安全。',
              '产品存在安全隐患，以免影响销量。'
            ],
            correctAnswer: '我们宁可推迟上市，也不忽视产品安全隐患。',
            explanationVi: '宁可……也不…… diễn tả việc thà chấp nhận lùi lịch ra mắt chứ tuyệt đối không bỏ qua mối nguy an toàn.'
          },
          {
            id: 'rm-hsk5-cp1-q5',
            prompt: 'Từ 挽回 trong cụm 挽回信任 mang nghĩa gần nhất với:',
            options: ['Lấy lại, cứu vãn', 'Phát tán, lan rộng', 'Thỏa hiệp, nhượng bộ', 'Suy thoái, giảm sút'],
            correctAnswer: 'Lấy lại, cứu vãn',
            explanationVi: '挽回 dùng khi muốn khôi phục lại tổn thất, niềm tin hoặc cục diện đã bị ảnh hưởng.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk5-m2',
      order: 2,
      title: 'Chặng 2: Xã hội, Truyền thông & Tư duy phản biện',
      summary: 'Nắm vững cách nhận định khách quan, nhìn thấu bản chất vấn đề xã hội và phát triển lập luận so sánh sâu sắc trong bài đọc viết.',
      days: [
        {
          id: 'rm-hsk5-d5',
          dayNumber: 5,
          title: 'Truyền thông số & Dư luận xã hội',
          theme: 'Truyền thông & Báo chí',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w25',
              hanzi: '舆论',
              pinyin: 'yúlùn',
              meaning: 'dư luận',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Truyền thông',
              exampleSentence: '这一事件在网络上引发了广泛的舆论关注。',
              examplePinyin: 'Zhè yī shìjiàn zài wǎngluò shàng yǐnfā le guǎngfàn de yúlùn guānzhù.',
              exampleMeaning: 'Sự việc này đã thu hút sự quan tâm rộng rãi của dư luận trên mạng.',
              contextNotes: 'Hay đi kèm 舆论压力 (áp lực dư luận), 引导舆论 (định hướng dư luận).'
            },
            {
              id: 'rm-hsk5-w26',
              hanzi: '传播',
              pinyin: 'chuánbō',
              meaning: 'truyền bá, lan truyền',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Truyền thông',
              exampleSentence: '短视频平台大大加快了信息的传播速度。',
              examplePinyin: 'Duǎn shìpín píngtái dàdà jiākuài le xìnxī de chuánbō sùdù.',
              exampleMeaning: 'Các nền tảng video ngắn đã đẩy nhanh đáng kể tốc độ lan truyền thông tin.',
              contextNotes: 'Nghĩa trung tính, dùng cho thông tin, văn hóa, kiến thức (信息传播, 文化传播).'
            },
            {
              id: 'rm-hsk5-w27',
              hanzi: '客观',
              pinyin: 'kèguān',
              meaning: 'khách quan',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK5',
              category: 'Tư duy',
              exampleSentence: '撰写评论文章时，作者应当尽量保持客观冷静的态度。',
              examplePinyin: 'Zhuànxiě pínglùn wénzhāng shí, zuòzhě yīngdāng jǐnliàng bǎochí kèguān lěngjìng de tàidù.',
              exampleMeaning: 'Khi viết bài bình luận, tác giả nên cố gắng giữ thái độ khách quan và bình tĩnh.',
              contextNotes: 'Trái nghĩa với 主观 (chủ quan). Hay dùng 客观评价 (đánh giá khách quan).'
            },
            {
              id: 'rm-hsk5-w28',
              hanzi: '偏见',
              pinyin: 'piānjiàn',
              meaning: 'thiên kiến, định kiến',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '跨文化交流有助于消除彼此之间长期存在的偏见。',
              examplePinyin: 'Kuà wénhuà jiāoliú yǒuzhù yú xiāochú bǐcǐ zhījiān chángqī cúnzài de piānjiàn.',
              exampleMeaning: 'Giao lưu đa văn hóa giúp xóa bỏ những định kiến tồn tại lâu nay giữa đôi bên.',
              contextNotes: 'Thường đi với 产生偏见 (nảy sinh định kiến), 消除偏见 (xóa bỏ định kiến).'
            },
            {
              id: 'rm-hsk5-w29',
              hanzi: '谣言',
              pinyin: 'yáoyán',
              meaning: 'tin đồn thất thiệt',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Truyền thông',
              exampleSentence: '面对未经核实的消息，我们不要轻易相信和转发谣言。',
              examplePinyin: 'Miànduì wèi jīng héshí de xiāoxi, wǒmen bù yào qīngyì xiāngxìn hé zhuǎnfā yáoyán.',
              exampleMeaning: 'Trước thông tin chưa được kiểm chứng, chúng ta không nên dễ dàng tin và chia sẻ tin đồn.',
              contextNotes: 'Cụm cố định: 散布谣言 (tung tin đồn), 辟谣 (bác bỏ tin đồn).'
            },
            {
              id: 'rm-hsk5-w30',
              hanzi: '证实',
              pinyin: 'zhèngshí',
              meaning: 'xác thực, chứng thực',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Truyền thông',
              exampleSentence: '警方已发布通报，证实了该消息的真实性。',
              examplePinyin: 'Jǐngfāng yǐ fābù tōngbào, zhèngshí le gāi xiāoxi de zhēnshíxìng.',
              exampleMeaning: 'Cảnh sát đã ra thông báo, xác thực tính chính xác của thông tin này.',
              contextNotes: 'Hay xuất hiện trong tin tức: 据证实 (theo xác nhận), 得到证实 (được xác thực).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g5',
              pattern: '不可否认',
              title: 'Thừa nhận thực tế khách quan trước khi chuyển ý',
              explanationVi: 'Thường đặt ở đầu câu để thừa nhận một sự thật hiển nhiên không thể bác bỏ, sau đó hay dùng 但是 / 不过 để nêu thêm góc nhìn cân bằng hoặc phản biện.',
              examples: [
                {
                  hanzi: '不可否认，社交媒体加快了信息传播，但也增加了谣言扩散的风险。',
                  pinyin: 'Bùkě fǒurèn, shèjiāo méitǐ jiākuài le xìnxī chuánbō, dàn yě zēngjiā le yáoyán kuòsàn de fēngxiǎn.',
                  meaning: 'Không thể phủ nhận rằng mạng xã hội giúp thông tin lan nhanh hơn, nhưng cũng làm tăng nguy cơ phát tán tin đồn.'
                },
                {
                  hanzi: '不可否认的是，人工智能正在深刻改变我们的工作方式。',
                  pinyin: 'Bùkě fǒurèn de shì, réngōng zhìnéng zhèngzài shēnkè gǎibiàn wǒmen de gōngzuò fāngshì.',
                  meaning: 'Điều không thể phủ nhận là trí tuệ nhân tạo đang thay đổi sâu sắc cách làm việc của chúng ta.'
                }
              ],
              examTrapVi: '不可否认 mang sắc thái thừa nhận khách quan và trung lập. Sau 不可否认 không dùng từ phủ định kiểu 不是 để tránh phủ định kép gây sai nghĩa.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q9',
                  prompt: 'Điền cụm từ phù hợp mở đầu bài nghị luận: ____，线上办公确实提升了通勤效率，但团队凝聚力也面临挑战。',
                  options: ['不可否认', '归根结底', '以免', '宁可'],
                  correctAnswer: '不可否认',
                  explanationVi: 'Câu thừa nhận một mặt tích cực rõ ràng trước khi nêu hạn chế bằng 但, rất phù hợp với 不可否认.'
                },
                {
                  id: 'rm-hsk5-q10',
                  prompt: 'Cách dùng nào sau đây là chuẩn xác nhất?',
                  options: [
                    '不可否认的是，他的分析非常客观。',
                    '不可否认的是，他的分析不是不客观吗。',
                    '因为不可否认，所以他是对的。',
                    '他不可否认去北京了。'
                  ],
                  correctAnswer: '不可否认的是，他的分析非常客观。',
                  explanationVi: '不可否认的是 đứng đầu câu để dẫn một mệnh đề khẳng định rõ ràng, mang phong cách văn viết chuẩn.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Đọc hội thoại bàn về tin giả',
            description: 'Luyện cách trao đổi ý kiến khách quan và sử dụng từ vựng truyền thông trong đời sống.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk5-d6',
          dayNumber: 6,
          title: 'Nhìn nhận bản chất vấn đề xã hội',
          theme: 'Đời sống & Xã hội',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w31',
              hanzi: '现象',
              pinyin: 'xiànxiàng',
              meaning: 'hiện tượng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '年轻人热衷于夜间健身，已成为一种常见的都市现象。',
              examplePinyin: 'Niánqīngrén rèzhōng yú yèjiān jiànshēn, yǐ chéngwéi yī zhǒng chángjiàn de dūshì xiànxiàng.',
              exampleMeaning: 'Người trẻ đam mê tập gym ban đêm đã trở thành một hiện tượng phổ biến nơi đô thị.',
              contextNotes: 'Thường đi với 社会现象 (hiện tượng xã hội), 普遍现象 (hiện tượng phổ biến).'
            },
            {
              id: 'rm-hsk5-w32',
              hanzi: '根源',
              pinyin: 'gēnyuán',
              meaning: 'nguồn gốc sâu xa, căn nguyên',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Tư duy',
              exampleSentence: '解决冲突的关键在于找出矛盾产生的根源。',
              examplePinyin: 'Jiějué chōngtū de guānjiàn zàiyú zhǎochū máodùn chǎnshēng de gēnyuán.',
              exampleMeaning: 'Chìa khóa giải quyết xung đột nằm ở việc tìm ra căn nguyên phát sinh mâu thuẫn.',
              contextNotes: 'Thường chỉ nguyên nhân gốc rễ của vấn đề: 问题根源, 根源在于.'
            },
            {
              id: 'rm-hsk5-w33',
              hanzi: '矛盾',
              pinyin: 'máodùn',
              meaning: 'mâu thuẫn',
              partOfSpeech: 'Danh từ / Tính từ',
              hskLevel: 'HSK5',
              category: 'Tư duy',
              exampleSentence: '效率与公平之间的矛盾，需要在政策设计中寻找平衡。',
              examplePinyin: 'Xiàolǜ yǔ gōngpíng zhījiān de máodùn, xūyào zài zhèngcè shèjì zhōng xúnzhǎo pínghéng.',
              exampleMeaning: 'Mâu thuẫn giữa hiệu quả và công bằng cần tìm điểm cân bằng trong thiết kế chính sách.',
              contextNotes: 'Vừa làm danh từ (化解矛盾 - hóa giải mâu thuẫn), vừa làm tính từ (自相矛盾 - tự mâu thuẫn).'
            },
            {
              id: 'rm-hsk5-w34',
              hanzi: '鸿沟',
              pinyin: 'hónggōu',
              meaning: 'hố sâu ngăn cách, khoảng cách lớn',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '普及数字技能可以有效缩小不同群体之间的数字鸿沟。',
              examplePinyin: 'Pǔjí shùzì jìnéng kěyǐ yǒuxiào suōxiǎo bùtóng qúntǐ zhījiān de shùzì hónggōu.',
              exampleMeaning: 'Phổ cập kỹ năng số giúp thu hẹp hiệu quả khoảng cách số giữa các nhóm dân cư.',
              contextNotes: 'Hình ảnh ẩn dụ trang trọng: 数字鸿沟 (khoảng cách số), 跨越鸿沟 (vượt qua rào cản lớn).'
            },
            {
              id: 'rm-hsk5-w35',
              hanzi: '趋向',
              pinyin: 'qūxiàng',
              meaning: 'xu hướng, thiên hướng',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '近年来，消费者的饮食习惯逐渐趋向健康和低糖。',
              examplePinyin: 'Jìnnián lái, xiāofèizhě de yǐnshí xíguàn zhújiàn qūxiàng jiànkāng hé dītáng.',
              exampleMeaning: 'Những năm gần đây, thói quen ăn uống của người tiêu dùng dần hướng về lành mạnh và ít đường.',
              contextNotes: 'Động từ hay đi với 趋向于 / 趋向 + tính từ (趋向稳定 - dần ổn định).'
            },
            {
              id: 'rm-hsk5-w36',
              hanzi: '演变',
              pinyin: 'yǎnbiàn',
              meaning: 'diễn biến, chuyển hóa (qua thời gian dài)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '从书信到即时通讯，人们的社交方式经历了巨大的演变。',
              examplePinyin: 'Cóng shūxìn dào jíshí tōngxùn, rénmen de shèjiāo fāngshì jīnglì le jùdà de yǎnbiàn.',
              exampleMeaning: 'Từ thư tay đến nhắn tin tức thời, cách giao tiếp xã hội của con người đã trải qua sự chuyển hóa lớn.',
              contextNotes: 'Nhấn mạnh quá trình thay đổi từng bước qua thời gian dài (逐渐演变, 历史演变).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g6',
              pattern: '归根结底',
              title: 'Chốt lại bản chất cốt lõi của vấn đề (tựu trung lại)',
              explanationVi: 'Dùng khi muốn tổng kết một chuỗi phân tích dài và chỉ ra nguyên nhân sâu xa hoặc bản chất cuối cùng của sự việc.',
              examples: [
                {
                  hanzi: '城市交通拥堵看似复杂，归根结底还是规划与需求不匹配。',
                  pinyin: 'Chéngshì jiāotōng yōngdǔ kànsì fùzá, guīgēn jiédǐ háishì guīhuà yǔ xūqiú bù pǐpèi.',
                  meaning: 'Tắc nghẽn giao thông đô thị tưởng chừng phức tạp, nhưng tựu trung lại vẫn do quy hoạch chưa khớp với nhu cầu.'
                },
                {
                  hanzi: '归根结底，产品的口碑取决于它能否真正解决用户痛点。',
                  pinyin: 'Guīgēn jiédǐ, chǎnpǐn de kǒubēi qǔjué yú tā néngfǒu zhēnzhèng jiějué yònghù tòngdiǎn.',
                  meaning: 'Suy cho cùng, uy tín sản phẩm phụ thuộc vào việc nó có thực sự giải quyết được vấn đề của người dùng hay không.'
                }
              ],
              examTrapVi: 'Không dùng 归根结底 để kể chuyện theo trình tự thời gian như 最后 (cuối cùng). Nó bắt buộc dùng để kết luận bản chất hoặc lý do gốc rễ.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q11',
                  prompt: 'Điền cụm từ phù hợp: 很多职场矛盾看似难以调和，____往往源于沟通不畅。',
                  options: ['归根结底', '以至于', '针对', '鉴于'],
                  correctAnswer: '归根结底',
                  explanationVi: 'Vế sau chốt lại nguyên nhân gốc rễ (giao tiếp kém) của các mâu thuẫn công sở.'
                },
                {
                  id: 'rm-hsk5-q12',
                  prompt: 'Câu nào KHÔNG nên dùng 归根结底?',
                  options: [
                    '我们去了故宫、颐和园，归根结底去了长城。',
                    '归根结底，学习语言需要长期积累。',
                    '这一现象归根结底反映了社会观念的演变。',
                    '项目失败归根结底是因为缺乏市场调研。'
                  ],
                  correctAnswer: '我们去了故宫、颐和园，归根结底去了长城。',
                  explanationVi: 'Liệt kê địa điểm theo thứ tự thời gian phải dùng 最后, không dùng 归根结底.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện đọc hiểu bài báo xã hội',
            description: 'Thực hành làm đề dạng HSK 5 để rèn tốc độ nắm ý chính và tìm bản chất vấn đề.',
            targetTab: 'exam'
          }
        },
        {
          id: 'rm-hsk5-d7',
          dayNumber: 7,
          title: 'Giáo dục, Tài năng & So sánh giá trị',
          theme: 'Học thuật & Giáo dục',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w37',
              hanzi: '素质',
              pinyin: 'sùzhì',
              meaning: 'tố chất, phẩm chất, năng lực nền tảng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Giáo dục',
              exampleSentence: '现代教育更加注重提升学生的综合素质与实践能力。',
              examplePinyin: 'Xiàndài jiàoyù gèngjiā zhùzhòng tíshēng xuésheng de zōnghé sùzhì yǔ shíjiàn nénglì.',
              exampleMeaning: 'Giáo dục hiện đại ngày càng chú trọng nâng cao tố chất tổng hợp và năng lực thực hành của học sinh.',
              contextNotes: 'Cụm hay gặp: 综合素质 (tố chất tổng hợp), 心理素质 (bản lĩnh tâm lý).'
            },
            {
              id: 'rm-hsk5-w38',
              hanzi: '潜能',
              pinyin: 'qiánnéng',
              meaning: 'tiềm năng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Giáo dục',
              exampleSentence: '良好的激励机制能充分激发员工的创造潜能。',
              examplePinyin: 'Liánghǎo de jīlì jīzhì néng chōngfèn jīfā yuángōng de chuàngzào qiánnéng.',
              exampleMeaning: 'Cơ chế khích lệ tốt có thể khơi dậy tối đa tiềm năng sáng tạo của nhân viên.',
              contextNotes: 'Thường đi với 激发潜能 (khơi dậy tiềm năng), 挖掘潜能 (khai thác tiềm năng).'
            },
            {
              id: 'rm-hsk5-w39',
              hanzi: '培育',
              pinyin: 'péiyù',
              meaning: 'nuôi dưỡng, ươm tạo',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Giáo dục',
              exampleSentence: '高校正与企业合作，共同培育适应产业升级的新型人才。',
              examplePinyin: 'Gāoxiào zhèng yǔ qǐyè hézuò, gòngtóng péiyù shìyìng chǎnyè shēngjí de xīnxíng réncái.',
              exampleMeaning: 'Các trường đại học đang hợp tác cùng doanh nghiệp để cùng đào tạo nhân tài kiểu mới thích ứng nâng cấp ngành.',
              contextNotes: 'Sắc thái trang trọng hơn 培养, hay dùng cho nhân tài, thị trường, thương hiệu.'
            },
            {
              id: 'rm-hsk5-w40',
              hanzi: '启发',
              pinyin: 'qǐfā',
              meaning: 'gợi mở, truyền cảm hứng suy nghĩ',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Giáo dục',
              exampleSentence: '老师用生动的案例启发大家从不同角度思考问题。',
              examplePinyin: 'Lǎoshī yòng shēngdòng de ànlì qǐfā dàjiā cóng bùtóng jiǎodù sīkǎo wèntí.',
              exampleMeaning: 'Giáo viên dùng ví dụ sinh động để gợi mở mọi người tư duy từ nhiều góc độ khác nhau.',
              contextNotes: 'Hay nói 受到很大启发 (nhận được nhiều gợi mở sâu sắc).'
            },
            {
              id: 'rm-hsk5-w41',
              hanzi: '衡量',
              pinyin: 'héngliáng',
              meaning: 'đo lường, đánh giá (theo tiêu chí)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Tư duy',
              exampleSentence: '分数绝不是衡量一个人是否优秀的唯一标准。',
              examplePinyin: 'Fēnshù jué bù shì héngliáng yī gè rén shìfǒu yōuxiù de wéiyī biāozhǔn.',
              exampleMeaning: 'Điểm số tuyệt đối không phải tiêu chuẩn duy nhất để đánh giá một người có xuất sắc hay không.',
              contextNotes: 'Cụm cố định: 衡量标准 (tiêu chí đo lường), 权衡利弊 (cân nhắc lợi hại).'
            },
            {
              id: 'rm-hsk5-w42',
              hanzi: '僵化',
              pinyin: 'jiānghuà',
              meaning: 'cứng nhắc, xơ cứng',
              partOfSpeech: 'Động từ / Tính từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '过于僵化的考核制度往往会压抑年轻人的创新热情。',
              examplePinyin: 'Guòyú jiānghuà de kǎohé zhìdù wǎngwǎng huì yāyì niánqīngrén de chuàngxīn rèqíng.',
              exampleMeaning: 'Chế độ đánh giá quá cứng nhắc thường kìm hãm nhiệt huyết sáng tạo của người trẻ.',
              contextNotes: 'Dùng cho tư duy (思维僵化), chế độ (制度僵化), cơ chế (机制僵化).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g7',
              pattern: '与其说...不如说...',
              title: 'Đánh giá lại cách diễn đạt chính xác hơn',
              explanationVi: 'Dùng để so sánh hai cách nhìn nhận cùng một sự việc: cách nói sau 与其说 chưa hoàn toàn chuẩn xác, cách diễn đạt sau 不如说 mới phản ánh đúng bản chất hơn.',
              examples: [
                {
                  hanzi: '他与其说是在严厉批评，不如说是在启发学生独立思考。',
                  pinyin: 'Tā yǔqí shuō shì zài yánlì pīpíng, bùrú shuō shì zài qǐfā xuésheng dúlì sīkǎo.',
                  meaning: 'Nói thầy ấy đang phê bình nghiêm khắc thì chi bằng nói thầy đang gợi mở học sinh tư duy độc lập.'
                },
                {
                  hanzi: '这场胜利与其说是运气好，不如说是长期培育人才的结果。',
                  pinyin: 'Zhè chǎng shènglì yǔqí shuō shì yùnqì hǎo, bùrú shuō shì chángqī péiyù réncái de jiéguǒ.',
                  meaning: 'Thắng lợi này nói là nhờ may mắn thì đúng hơn là kết quả của việc bền bỉ ươm tạo nhân tài.'
                }
              ],
              examTrapVi: 'Đừng nhầm với 与其 A 不如 B (lựa chọn hành động nên làm hơn). Khi có thêm chữ 说, cấu trúc dùng để hiệu chỉnh góc nhìn hoặc định nghĩa lại bản chất sự việc.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q13',
                  prompt: 'Hoàn thành câu: 这份工作____带来高薪，____给了我锻炼综合素质的舞台。',
                  options: ['与其说……不如说……', '宁可……也不……', '之所以……是因为……', '针对……从而……'],
                  correctAnswer: '与其说……不如说……',
                  explanationVi: 'Câu điều chỉnh cách nhìn từ "mang lại lương cao" sang cách hiểu đúng hơn là "tạo cơ hội rèn luyện tố chất".'
                },
                {
                  id: 'rm-hsk5-q14',
                  prompt: 'Trong cấu trúc 与其说 A，不如说 B, người viết đánh giá cao cách diễn đạt nào hơn?',
                  options: ['Cách diễn đạt B', 'Cách diễn đạt A', 'Cả hai hoàn toàn sai', 'Không thể xác định'],
                  correctAnswer: 'Cách diễn đạt B',
                  explanationVi: 'Phần sau 不如说 luôn là nhận định mà tác giả cho là sát nghĩa và chính xác hơn.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Viết bài bình luận giáo dục ngắn',
            description: 'Tập diễn đạt góc nhìn tinh tế với cấu trúc 与其说……不如说…….',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk5-d8',
          dayNumber: 8,
          title: 'Nghiên cứu khoa học & Đổi mới sáng tạo',
          theme: 'Học thuật & Công nghệ',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w43',
              hanzi: '突破',
              pinyin: 'tūpò',
              meaning: 'đột phá, vượt qua giới hạn',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Học thuật',
              exampleSentence: '科研团队在新能源电池技术领域取得了重大突破。',
              examplePinyin: 'Kēyán tuánduì zài xīn néngyuán diànchí jìshù lǐngyù qǔdé le zhòngdà tūpò.',
              exampleMeaning: 'Nhóm nghiên cứu đã đạt được bước đột phá lớn trong lĩnh vực công nghệ pin năng lượng mới.',
              contextNotes: 'Thường đi với 取得突破 (đạt được đột phá), 突破瓶颈 (vượt qua điểm nghẽn).'
            },
            {
              id: 'rm-hsk5-w44',
              hanzi: '借鉴',
              pinyin: 'jièjiàn',
              meaning: 'tham khảo, học hỏi kinh nghiệm',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Học thuật',
              exampleSentence: '我们在推进改革时，应当合理借鉴国外的成功经验。',
              examplePinyin: 'Wǒmen zài tuījìn gǎigé shí, yīngdāng hélǐ jièjiàn guówài de chénggōng jīngyàn.',
              exampleMeaning: 'Khi thúc đẩy cải cách, chúng ta nên học hỏi hợp lý kinh nghiệm thành công của nước ngoài.',
              contextNotes: 'Hay dùng với 经验 (kinh nghiệm), 模式 (mô hình), 做法 (cách làm).'
            },
            {
              id: 'rm-hsk5-w45',
              hanzi: '成果',
              pinyin: 'chéngguǒ',
              meaning: 'thành quả, kết quả nghiên cứu',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Học thuật',
              exampleSentence: '这项历时三年的研究终于转化为可落地的科技成果。',
              examplePinyin: 'Zhè xiàng lìshí sān nián de yánjiū zhōngyú zhuǎnhuà wéi kě luòdì de kējì chéngguǒ.',
              exampleMeaning: 'Nghiên cứu kéo dài ba năm này cuối cùng đã chuyển hóa thành thành quả công nghệ ứng dụng được.',
              contextNotes: 'Trang trọng hơn 结果, hay đi với 科研成果 (thành quả nghiên cứu), 共享成果 (chia sẻ thành quả).'
            },
            {
              id: 'rm-hsk5-w46',
              hanzi: '验证',
              pinyin: 'yànzhèng',
              meaning: 'kiểm chứng, xác minh',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Học thuật',
              exampleSentence: '所有新算法在正式上线前，都必须经过反复实验验证。',
              examplePinyin: 'Suǒyǒu xīn suànfǎ zài zhèngshì shàngxiàn qián, dōu bìxū jīngguò fǎnfù shíyàn yànzhèng.',
              exampleMeaning: 'Mọi thuật toán mới trước khi vận hành chính thức đều phải qua kiểm chứng thực nghiệm lặp đi lặp lại.',
              contextNotes: 'Thường đi với 猜测 (phỏng đoán), 理论 (lý thuyết), 可行性 (tính khả thi).'
            },
            {
              id: 'rm-hsk5-w47',
              hanzi: '革新',
              pinyin: 'géxīn',
              meaning: 'cải tiến, đổi mới sâu sắc',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Công nghệ',
              exampleSentence: '工艺革新不仅降低了能耗，还显著缩短了生产周期。',
              examplePinyin: 'Gōngyì géxīn bùjǐn jiàngdī le nénghào, hái xiǎnzhù suōduǎn le shēngchǎn zhōuqī.',
              exampleMeaning: 'Cải tiến quy trình công nghệ không chỉ giảm tiêu hao năng lượng mà còn rút ngắn rõ rệt chu kỳ sản xuất.',
              contextNotes: 'Sắc thái mạnh hơn 改进, hay dùng với 技术革新 (đổi mới kỹ thuật).'
            },
            {
              id: 'rm-hsk5-w48',
              hanzi: '依据',
              pinyin: 'yījù',
              meaning: 'căn cứ, cơ sở',
              partOfSpeech: 'Danh từ / Giới từ',
              hskLevel: 'HSK5',
              category: 'Pháp luật',
              exampleSentence: '这一判断并非主观猜测，而是有充分的统计数据作为依据。',
              examplePinyin: 'Zhè yī pànduàn bìngfēi zhǔguān cāicè, érshì yǒu chōngfèn de tǒngjì shùjù zuòwéi yījù.',
              exampleMeaning: 'Nhận định này không phải phỏng đoán chủ quan mà có số liệu thống kê đầy đủ làm căn cứ.',
              contextNotes: 'Cụm hay gặp: 科学依据 (cơ sở khoa học), 法律依据 (căn cứ pháp lý).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g8',
              pattern: '在...的基础上',
              title: 'Nêu tiền đề để phát triển bước tiếp theo',
              explanationVi: 'Cấu trúc giới từ trang trọng nghĩa là "trên cơ sở của...", dùng khi một kết quả hoặc bước tiến mới được xây dựng từ nền tảng sẵn có.',
              examples: [
                {
                  hanzi: '我们在借鉴前人成果的基础上，完成了新一代材料的研发。',
                  pinyin: 'Wǒmen zài jièjiàn qiánrén chéngguǒ de jīchǔ shàng, wánchéng le xīn yī dài cáiliào de yánfā.',
                  meaning: 'Trên cơ sở tham khảo thành quả của người đi trước, chúng tôi đã hoàn tất nghiên cứu vật liệu thế hệ mới.'
                },
                {
                  hanzi: '双方应在平等互信的基础上继续深化合作。',
                  pinyin: 'Shuāngfāng yīng zài píngděng hùxìn de jīchǔ shàng jìxù shēnhuà hézuò.',
                  meaning: 'Hai bên nên tiếp tục làm sâu sắc hợp tác trên cơ sở bình đẳng và tin cậy lẫn nhau.'
                }
              ],
              examTrapVi: 'Phía giữa 在 và 的基础上 phải là danh từ hoặc cụm động từ mang tính tiền đề, nền tảng. Tránh thiếu chữ 在 ở đầu hoặc bỏ 上 ở cuối.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q15',
                  prompt: 'Điền cụm từ đúng: 团队____充分市场调研____，推出了这款升级产品。',
                  options: ['在……的基础上', '在……的过程中', '为了……的基础上', '从……的基础上'],
                  correctAnswer: '在……的基础上',
                  explanationVi: 'Khảo sát thị trường kỹ lưỡng là nền tảng để ra mắt sản phẩm nâng cấp, khớp đúng với 在……的基础上.'
                },
                {
                  id: 'rm-hsk5-q16',
                  prompt: 'Câu nào sắp xếp trật tự từ chuẩn xác?',
                  options: [
                    '新方案是在旧方案验证成功的基础上制定的。',
                    '新方案是在验证成功的基础上旧方案制定的。',
                    '在旧方案的基础上是验证成功制定新方案。',
                    '新方案制定在旧方案基础上的成功验证。'
                  ],
                  correctAnswer: '新方案是在旧方案验证成功的基础上制定的。',
                  explanationVi: 'Cụm 在……的基础上 làm trạng ngữ đặt trước động từ 制定, giữ trọn trật tự chuẩn của văn viết.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn bộ từ xã hội & học thuật',
            description: 'Củng cố 24 từ khóa Chặng 2 qua Flashcards để đọc hiểu bài báo dài nhẹ nhàng hơn.',
            targetTab: 'flashcards'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk5-cp2',
        title: 'Kiểm tra Chặng 2: Xã hội, Truyền thông & Phản biện',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk5-cp2-q1',
            prompt: 'Chọn cụm từ phù hợp mở đầu câu: ____，在线教育打破了地域限制，但自律性不足仍是常见难题。',
            options: ['不可否认', '归根结底', '从而', '以免'],
            correctAnswer: '不可否认',
            explanationVi: 'Thừa nhận ưu điểm hiển nhiên trước khi nêu nhược điểm bằng 但.'
          },
          {
            id: 'rm-hsk5-cp2-q2',
            prompt: 'Câu nào dùng từ kết hợp (collocation) tự nhiên nhất?',
            options: ['消除偏见', '克服谣言', '蔓延潜能', '违背成果'],
            correctAnswer: '消除偏见',
            explanationVi: '消除偏见 (xóa bỏ định kiến) là cụm cố định rất phổ biến trong HSK 5.'
          },
          {
            id: 'rm-hsk5-cp2-q3',
            prompt: 'Điền cặp từ đúng: 这部纪录片____在讲述科技史，____在引导观众反思人与自然的关系。',
            options: ['与其说……不如说……', '之所以……是因为……', '宁可……也不……', '哪怕……也……'],
            correctAnswer: '与其说……不如说……',
            explanationVi: 'Đưa ra cách diễn đạt sâu sắc và chuẩn xác hơn về giá trị cốt lõi của bộ phim tài liệu.'
          },
          {
            id: 'rm-hsk5-cp2-q4',
            prompt: 'Hoàn thành câu: 城市发展面临的种种难题，____在于资源分配不够均衡。',
            options: ['归根结底', '不可否认', '在……基础上', '以至于'],
            correctAnswer: '归根结底',
            explanationVi: 'Tổng kết nguyên nhân bản chất phía sau hàng loạt khó khăn.'
          },
          {
            id: 'rm-hsk5-cp2-q5',
            prompt: 'Chọn câu đúng ngữ pháp với 在...的基础上:',
            options: [
              '我们在多次实验验证的基础上优化了产品工艺。',
              '我们在多次实验验证的基础优化了产品工艺。',
              '在多次实验验证的基础上我们是了优化。',
              '我们优化了在基础上多次实验的产品。'
            ],
            correctAnswer: '我们在多次实验验证的基础上优化了产品工艺。',
            explanationVi: 'Phải giữ đầy đủ khung 在 + [nền tảng] + 的基础上 đặt trước vị ngữ chính.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk5-m3',
      order: 3,
      title: 'Chặng 3: Chính sách, Phát triển bền vững & Học thuật',
      summary: 'Hoàn thiện năng lực đọc hiểu văn bản chính sách, phân tích lợi thế cạnh tranh, vấn đề môi trường và kết nối chuỗi lập luận chặt chẽ.',
      days: [
        {
          id: 'rm-hsk5-d9',
          dayNumber: 9,
          title: 'Chính sách công & Giải pháp trọng tâm',
          theme: 'Chính sách & Pháp luật',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w49',
              hanzi: '举措',
              pinyin: 'jǔcuò',
              meaning: 'biện pháp, động thái chính sách',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Chính sách',
              exampleSentence: '政府出台了一系列务实举措，支持中小微企业渡过难关。',
              examplePinyin: 'Zhèngfǔ chūtái le yī xìliè wùshí jǔcuò, zhīchí zhōngxiǎowēi qǐyè dùguò nánguān.',
              exampleMeaning: 'Chính phủ đã ban hành hàng loạt biện pháp thiết thực để hỗ trợ doanh nghiệp vừa và nhỏ vượt qua khó khăn.',
              contextNotes: 'Rất hay xuất hiện trong báo chí: 采取举措, 务实举措, 改革举措.'
            },
            {
              id: 'rm-hsk5-w50',
              hanzi: '推行',
              pinyin: 'tuīxíng',
              meaning: 'triển khai, áp dụng rộng rãi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Chính sách',
              exampleSentence: '自去年起，这座城市全面推行了生活垃圾分类制度。',
              examplePinyin: 'Zì qùnián qǐ, zhè zuò chéngshì quánmiàn tuīxíng le shēnghuó lājī fēnlèi zhìdù.',
              exampleMeaning: 'Từ năm ngoái, thành phố này đã triển khai toàn diện chế độ phân loại rác thải sinh hoạt.',
              contextNotes: 'Thường đi với 政策 (chính sách), 制度 (chế độ), 方案 (phương án).'
            },
            {
              id: 'rm-hsk5-w51',
              hanzi: '整治',
              pinyin: 'zhěngzhì',
              meaning: 'chấn chỉnh, xử lý triệt để',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Chính sách',
              exampleSentence: '相关部门开展了专项行动，集中整治违规占道经营现象。',
              examplePinyin: 'Xiāngguān bùmén kāizhǎn le zhuānxiàng xíngdòng, jízhōng zhěngzhì wéiguī zhàndào jīngyíng xiànxiàng.',
              exampleMeaning: 'Cơ quan chức năng đã mở chiến dịch chuyên đề nhằm chấn chỉnh tình trạng lấn chiếm lòng đường kinh doanh trái phép.',
              contextNotes: 'Dùng cho môi trường, trật tự thị trường, hành vi sai phạm.'
            },
            {
              id: 'rm-hsk5-w52',
              hanzi: '落实',
              pinyin: 'luòshí',
              meaning: 'thực hiện đến nơi đến chốn, đưa vào thực tế',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Chính sách',
              exampleSentence: '再好的规划，如果不能严格落实，也只能停留在纸面上。',
              examplePinyin: 'Zài hǎo de guīhuà, rúguǒ bù néng yángé luòshí, yě zhǐ néng tíngliú zài zhǐmiàn shàng.',
              exampleMeaning: 'Quy hoạch có hay đến đâu, nếu không thực hiện nghiêm túc thì cũng chỉ nằm trên giấy.',
              contextNotes: 'Từ khóa kinh điển của HSK 5: 落实政策 (triển khai chính sách), 落实责任 (quy rõ trách nhiệm).'
            },
            {
              id: 'rm-hsk5-w53',
              hanzi: '规范',
              pinyin: 'guīfàn',
              meaning: 'quy chuẩn, chuẩn mực / làm cho chuẩn hóa',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Pháp luật',
              exampleSentence: '行业协会制定了新的服务规范，以提升整体市场秩序。',
              examplePinyin: 'Hángyè xiéhuì zhìdìng le xīn de fúwù guīfàn, yǐ tíshēng zhěngtǐ shìchǎng zhìxù.',
              exampleMeaning: 'Hiệp hội ngành hàng đã xây dựng quy chuẩn dịch vụ mới nhằm nâng cao trật tự thị trường chung.',
              contextNotes: 'Vừa là danh từ (行业规范), vừa là động từ (规范市场行为).'
            },
            {
              id: 'rm-hsk5-w54',
              hanzi: '监督',
              pinyin: 'jiāndū',
              meaning: 'giám sát',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Pháp luật',
              exampleSentence: '公众的积极监督，有助于确保公共资金使用公开透明。',
              examplePinyin: 'Gōngzhòng de jījí jiāndū, yǒuzhù yú quèbǎo gōnggòng zījīn shǐyòng gōngkāi tòumíng.',
              exampleMeaning: 'Sự giám sát tích cực của công chúng giúp bảo đảm việc sử dụng ngân sách công minh bạch.',
              contextNotes: 'Thường đi với 接受监督 (chịu sự giám sát), 监督机制 (cơ chế giám sát).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g9',
              pattern: '针对...',
              title: 'Hướng thẳng vào một đối tượng hoặc vấn đề cụ thể',
              explanationVi: 'Giới từ chuyên dùng trong báo cáo và tin tức, có nghĩa là "nhắm vào...", "đối với (vấn đề cụ thể)...", đứng ngay trước đối tượng mà hành động hoặc giải pháp hướng tới.',
              examples: [
                {
                  hanzi: '针对部分地区停车难的问题，市政府推行了智慧停车举措。',
                  pinyin: 'Zhēnduì bùfèn dìqū tíngchē nán de wèntí, shì zhèngfǔ tuīxíng le zhìhuì tíngchē jǔcuò.',
                  meaning: 'Nhằm giải quyết tình trạng khó đỗ xe ở một số khu vực, chính quyền thành phố đã triển khai giải pháp đỗ xe thông minh.'
                },
                {
                  hanzi: '这项培训课程是专门针对刚入职的新员工设计的。',
                  pinyin: 'Zhè xiàng péixùn kèchéng shì zhuānmén zhēnduì gāng rùzhí de xīn yuángōng shèjì de.',
                  meaning: 'Khóa đào tạo này được thiết kế riêng cho các nhân viên mới nhận việc.'
                }
              ],
              examTrapVi: 'Phân biệt 针对 và 对于: 对于 có phạm vi rộng, dùng để nêu thái độ hoặc quan điểm chung; còn 针对 nhấn mạnh tính mục tiêu rõ ràng, đưa ra giải pháp trực tiếp cho một vấn đề hoặc nhóm đối tượng cụ thể.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q17',
                  prompt: 'Điền giới từ chuẩn nhất: ____老旧小区改造难题，街道办制定了分阶段落实方案。',
                  options: ['针对', '凭借', '鉴于', '从而'],
                  correctAnswer: '针对',
                  explanationVi: 'Giải pháp phân giai đoạn hướng thẳng vào vấn đề cụ thể là cải tạo khu dân cư cũ nên dùng 针对.'
                },
                {
                  id: 'rm-hsk5-q18',
                  prompt: 'Câu nào thể hiện rõ sắc thái nhắm đúng mục tiêu của 针对?',
                  options: [
                    '监管部门针对虚假广告开展了专项整治。',
                    '针对今天的天气，我觉得很不错。',
                    '针对我而言，每天喝茶是一种习惯。',
                    '他针对昨天迟到，所以今天早到了。'
                  ],
                  correctAnswer: '监管部门针对虚假广告开展了专项整治。',
                  explanationVi: '虚假广告 (quảng cáo sai sự thật) là mục tiêu xử lý trực tiếp của hành động chấn chỉnh.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nghe bản tin chính sách',
            description: 'Tập nắm bắt nhanh cấu trúc "vấn đề — giải pháp" trong các đoạn tin thời sự ngắn.',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk5-d10',
          dayNumber: 10,
          title: 'Cạnh tranh thị trường & Lợi thế thực lực',
          theme: 'Kinh tế & Thương mại',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w55',
              hanzi: '专利',
              pinyin: 'zhuānlì',
              meaning: 'bằng sáng chế, độc quyền sáng chế',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '截至年底，该企业已累计获得两百多项国际发明专利。',
              examplePinyin: 'Jiézhì niándǐ, gāi qǐyè yǐ lěijì huòdé liǎngbǎi duō xiàng guójì fāmíng zhuānlì.',
              exampleMeaning: 'Tính đến cuối năm, doanh nghiệp này đã tích lũy hơn hai trăm bằng sáng chế quốc tế.',
              contextNotes: 'Hay đi với 申请专利 (đăng ký bằng sáng chế), 专利保护 (bảo hộ sáng chế).'
            },
            {
              id: 'rm-hsk5-w56',
              hanzi: '实力',
              pinyin: 'shílì',
              meaning: 'thực lực, năng lực thực chất',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '在激烈的市场竞争中，最终说话的还是过硬的技术实力。',
              examplePinyin: 'Zài jīliè de shìchǎng jìngzhēng zhōng, zuìzhōng shuōhuà de háishì guòyìng de jìshù shílì.',
              exampleMeaning: 'Trong cạnh tranh thị trường gay gắt, yếu tố quyết định cuối cùng vẫn là thực lực công nghệ vững vàng.',
              contextNotes: 'Cụm hay gặp: 综合实力 (thực lực tổng hợp), 增强实力 (nâng cao thực lực).'
            },
            {
              id: 'rm-hsk5-w57',
              hanzi: '信誉',
              pinyin: 'xìnyù',
              meaning: 'uy tín, danh tiếng đáng tin cậy',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '多年来坚持准时交付，为这家供应商积累了极佳的商业信誉。',
              examplePinyin: 'Duōnián lái jiānchí zhǔnshí jiāofù, wèi zhè jiā gōngyìngshāng jīlěi le jíjiā de shāngyè xìnyù.',
              exampleMeaning: 'Kiên trì giao hàng đúng hạn suốt nhiều năm đã giúp nhà cung cấp này gây dựng uy tín thương mại tuyệt vời.',
              contextNotes: 'Dùng cho tổ chức, doanh nghiệp (商业信誉, 维护信誉).'
            },
            {
              id: 'rm-hsk5-w58',
              hanzi: '赢得',
              pinyin: 'yíngdé',
              meaning: 'giành được, chiếm được',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Công sở',
              exampleSentence: '优质的售后服务为品牌赢得了大量回头客。',
              examplePinyin: 'Yōuzhì de shòuhòu fúwù wèi pǐnpái yíngdé le dàliàng huítóukè.',
              exampleMeaning: 'Dịch vụ hậu mãi chất lượng đã mang về cho thương hiệu lượng lớn khách hàng quay lại.',
              contextNotes: 'Hay kết hợp với 尊重 (sự tôn trọng), 信任 (niềm tin), 市场 (thị trường), 掌声 (tràng pháo tay).'
            },
            {
              id: 'rm-hsk5-w59',
              hanzi: '份额',
              pinyin: 'fèn\'é',
              meaning: 'thị phần, phần tỷ trọng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '本土品牌凭借高性价比，逐步扩大了国内市场份额。',
              examplePinyin: 'Běntǔ pǐnpái píngjiè gāo xìngjiàbǐ, zhúbù kuòdà le guónèi shìchǎng fèn\'é.',
              exampleMeaning: 'Các thương hiệu nội địa dựa vào mức giá hợp lý so với chất lượng đã từng bước mở rộng thị phần trong nước.',
              contextNotes: 'Cụm cố định trong báo cáo kinh tế: 市场份额 (thị phần).'
            },
            {
              id: 'rm-hsk5-w60',
              hanzi: '占据',
              pinyin: 'zhànjù',
              meaning: 'chiếm giữ, nắm giữ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '新能源车型如今在城市家庭购车清单中占据了重要位置。',
              examplePinyin: 'Xīn néngyuán chēxíng rújīn zài chéngshì jiātíng gòuchē qīngdān zhōng zhànjù le zhòngyào wèizhì.',
              exampleMeaning: 'Các dòng xe năng lượng mới hiện nay chiếm vị trí quan trọng trong danh sách chọn mua xe của gia đình thành thị.',
              contextNotes: 'Hay đi với 重要位置 (vị trí quan trọng), 主导地位 (vị thế chủ đạo), 优势 (ưu thế).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g10',
              pattern: '凭借...',
              title: 'Nêu năng lực, lợi thế hoặc phương tiện làm chỗ dựa thành công',
              explanationVi: 'Giới từ trang trọng gần nghĩa với "dựa vào...", "nhờ vào...", nhưng thường nhấn mạnh thực lực, chứng nhận, lợi thế hay điều kiện rõ ràng giúp đạt được thành tích.',
              examples: [
                {
                  hanzi: '这家科技公司凭借多项核心专利，成功赢得了海外大订单。',
                  pinyin: 'Zhè jiā kējì gōngsī píngjiè duō xiàng héxīn zhuānlì, chénggōng yíngdé le hǎiwài dà dìngdān.',
                  meaning: 'Nhờ sở hữu nhiều bằng sáng chế cốt lõi, công ty công nghệ này đã giành được đơn hàng lớn ở nước ngoài.'
                },
                {
                  hanzi: '他凭借扎实的专业实力和良好信誉，迅速晋升为部门负责人。',
                  pinyin: 'Tā píngjiè zhāshí de zhuānyè shílì hé liánghǎo xìnyù, xùnsù jìnshēng wéi bùmén fùzérén.',
                  meaning: 'Dựa vào thực lực chuyên môn vững chắc và uy tín tốt, anh ấy nhanh chóng được thăng chức trưởng bộ phận.'
                }
              ],
              examTrapVi: 'Không dùng 凭借 cho nguyên nhân tiêu cực (như lười biếng, bất cẩn). Nó chỉ dùng cho lợi thế, bằng cấp, kinh nghiệm hoặc điều kiện tích cực giúp đạt kết quả.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q19',
                  prompt: 'Điền từ phù hợp: 该老字号餐厅____独特配方与诚信经营，在当地占据了很高口碑。',
                  options: ['凭借', '鉴于', '以免', '针对'],
                  correctAnswer: '凭借',
                  explanationVi: 'Công thức độc đáo và kinh doanh uy tín là lợi thế tích cực giúp nhà hàng đạt thành công, khớp với 凭借.'
                },
                {
                  id: 'rm-hsk5-q20',
                  prompt: 'Câu nào dùng sai từ 凭借?',
                  options: [
                    '他凭借经常迟到，最终被公司辞退了。',
                    '她凭借出色的双语能力通过了面试。',
                    '球队凭借顽强斗志赢得了决赛。',
                    '企业凭借技术优势扩大了市场份额。'
                  ],
                  correctAnswer: '他凭借经常迟到，最终被公司辞退了。',
                  explanationVi: 'Thường xuyên đi muộn là nguyên nhân tiêu cực, phải dùng 因为 hoặc 由于, không dùng 凭借.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Đóng vai thuyết trình năng lực công ty',
            description: 'Tập giới thiệu bằng sáng chế, uy tín và lợi thế cạnh tranh với đối tác lớn.',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        },
        {
          id: 'rm-hsk5-d11',
          dayNumber: 11,
          title: 'Môi trường, Biến đổi khí hậu & Bối cảnh hành động',
          theme: 'Môi trường & Năng lượng',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk5-w61',
              hanzi: '排放',
              pinyin: 'páifàng',
              meaning: 'phát thải, xả thải',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Môi trường',
              exampleSentence: '各国正共同努力减少工业生产中的温室气体排放。',
              examplePinyin: 'Gèguó zhèng gòngtóng nǔlì jiǎnshǎo gōngyè shēngchǎn zhōng de wēnshì qìtǐ páifàng.',
              exampleMeaning: 'Các quốc gia đang cùng nỗ lực giảm lượng phát thải khí nhà kính trong sản xuất công nghiệp.',
              contextNotes: 'Cụm hay gặp: 碳排放 (phát thải carbon), 减少排放 (giảm phát thải).'
            },
            {
              id: 'rm-hsk5-w62',
              hanzi: '稀缺',
              pinyin: 'xīquē',
              meaning: 'khan hiếm',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK5',
              category: 'Môi trường',
              exampleSentence: '淡水资源在一些干旱地区变得越来越稀缺。',
              examplePinyin: 'Dànshuǐ zīyuán zài yīxiē gānhàn dìqū biànde yuèláiyuè xīquē.',
              exampleMeaning: 'Nguồn nước ngọt tại một số vùng khô hạn đang trở nên ngày càng khan hiếm.',
              contextNotes: 'Thường đi với 资源 (tài nguyên), 人才 (nhân tài hiếm).'
            },
            {
              id: 'rm-hsk5-w63',
              hanzi: '枯竭',
              pinyin: 'kūjié',
              meaning: 'cạn kiệt',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Môi trường',
              exampleSentence: '过度开采会导致化石能源加速枯竭。',
              examplePinyin: 'Guòdù kāicǎi huì dǎozhì huàshí néngyuán jiāsù kūjié.',
              exampleMeaning: 'Khai thác quá mức sẽ khiến năng lượng hóa thạch cạn kiệt nhanh chóng.',
              contextNotes: 'Còn dùng bóng cho cảm hứng sáng tạo (灵感枯竭 - cạn kiệt ý tưởng).'
            },
            {
              id: 'rm-hsk5-w64',
              hanzi: '呼吁',
              pinyin: 'hūyù',
              meaning: 'kêu gọi',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '环保组织呼吁市民少用一次性塑料制品。',
              examplePinyin: 'Huánbǎo zǔzhī hūyù shìmín shǎo yòng yīcìxìng sùliào zhìpǐn.',
              exampleMeaning: 'Tổ chức bảo vệ môi trường kêu gọi người dân hạn chế dùng đồ nhựa một lần.',
              contextNotes: 'Thường mang tính cộng đồng, công ích: 强烈呼吁 (kêu gọi mạnh mẽ).'
            },
            {
              id: 'rm-hsk5-w65',
              hanzi: '倡导',
              pinyin: 'chàngdǎo',
              meaning: 'cổ vũ, khởi xướng, đề xướng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '社区积极倡导绿色出行，鼓励居民骑行或搭乘地铁。',
              examplePinyin: 'Shèqū jījí chàngdǎo lǜsè chūxíng, gǔlì jūmín qíxíng huò dāchéng dìtiě.',
              exampleMeaning: 'Khu dân cư tích cực đề xướng di chuyển xanh, khuyến khích cư dân đạp xe hoặc đi tàu điện ngầm.',
              contextNotes: 'Hay đi với 绿色生活 (lối sống xanh), 理性消费 (tiêu dùng lý trí).'
            },
            {
              id: 'rm-hsk5-w66',
              hanzi: '生态',
              pinyin: 'shēngtài',
              meaning: 'sinh thái',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Môi trường',
              exampleSentence: '经济发展绝不能以破坏脆弱的自然生态为代价。',
              examplePinyin: 'Jīngjì fāzhǎn jué bù néng yǐ pòhuài cuìruò de zìrán shēngtài wéi dàijià.',
              exampleMeaning: 'Phát triển kinh tế tuyệt đối không thể đánh đổi bằng việc phá hủy hệ sinh thái tự nhiên mong manh.',
              contextNotes: 'Cụm phổ biến: 生态环境 (môi trường sinh thái), 生态平衡 (cân bằng sinh thái).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g11',
              pattern: '鉴于...',
              title: 'Xét thấy bối cảnh thực tế để đưa ra quyết định chính thức',
              explanationVi: 'Liên từ văn viết rất trang trọng (tương đương "xét thấy...", "căn cứ vào tình hình..."). Đặt ở đầu câu để nêu hoàn cảnh khách quan làm lý do cho thông báo hoặc biện pháp ở vế sau.',
              examples: [
                {
                  hanzi: '鉴于传统能源面临枯竭风险，各国纷纷加快了清洁能源布局。',
                  pinyin: 'Jiànyú chuántǒng néngyuán miànlín kūjié fēngxiǎn, gèguó fēnfēn jiākuài le qīngjié néngyuán bùjú.',
                  meaning: 'Xét thấy năng lượng truyền thống đối mặt nguy cơ cạn kiệt, các nước đồng loạt đẩy nhanh đầu tư năng lượng sạch.'
                },
                {
                  hanzi: '鉴于近期降雨量偏少，当地呼吁全体居民节约用水。',
                  pinyin: 'Jiànyú jìnqī jiàngyǔliàng piānshǎo, dāngdì hūyù quántǐ jūmín jiéyuē yòngshuǐ.',
                  meaning: 'Xét thấy lượng mưa gần đây ít hơn bình thường, địa phương kêu gọi toàn thể người dân tiết kiệm nước.'
                }
              ],
              examTrapVi: '鉴于 chỉ dùng trong thông báo, nghị luận, văn bản hành chính. Đừng đặt 鉴于 trong lời thoại thân mật hàng ngày kiểu “鉴于我饿了，我去吃饭” vì sẽ rất gượng gạo.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q21',
                  prompt: 'Điền từ đúng cho thông báo chính thức: ____极端天气频繁出现，组委会决定将户外活动改为线上举行。',
                  options: ['鉴于', '凭借', '从而', '哪怕'],
                  correctAnswer: '鉴于',
                  explanationVi: 'Thời tiết cực đoan là tình hình thực tế làm căn cứ ra quyết định thông báo chính thức, phù hợp nhất với 鉴于.'
                },
                {
                  id: 'rm-hsk5-q22',
                  prompt: 'Trong văn bản nào sau đây từ 鉴于 được dùng phù hợp nhất?',
                  options: [
                    'Thông báo điều chỉnh lịch trình hoặc báo cáo chính sách.',
                    'Tin nhắn rủ bạn thân đi ăn trưa.',
                    'Lời chào hỏi khi mới gặp mặt.',
                    'Câu hỏi đường ngắn gọn ngoài phố.'
                  ],
                  correctAnswer: 'Thông báo điều chỉnh lịch trình hoặc báo cáo chính sách.',
                  explanationVi: '鉴于 là liên từ mang phong cách văn viết, hành chính và học thuật rõ nét.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Đọc hội thoại về lối sống xanh',
            description: 'Thực hành trao đổi về bảo vệ sinh thái và sử dụng các cụm từ 倡导, 呼吁, 排放.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk5-d12',
          dayNumber: 12,
          title: 'Tương lai bền vững & Chuỗi tác động dài hạn',
          theme: 'Tổng kết học thuật',
          estimatedMinutes: 35,
          words: [
            {
              id: 'rm-hsk5-w67',
              hanzi: '促进',
              pinyin: 'cùjìn',
              meaning: 'thúc đẩy',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '互联互通的基础设施建设将有力促进区域经贸往来。',
              examplePinyin: 'Hùlián hùtōng de jīchǔ shèshī jiànshè jiāng yǒulì cùjìn qūyù jīngmào wǎnglái.',
              exampleMeaning: 'Xây dựng hạ tầng kết nối liên thông sẽ thúc đẩy mạnh mẽ giao lưu kinh tế thương mại khu vực.',
              contextNotes: 'Thường đi với 发展 (phát triển), 交流 (giao lưu), 合作 (hợp tác).'
            },
            {
              id: 'rm-hsk5-w68',
              hanzi: '协调',
              pinyin: 'xiétiáo',
              meaning: 'điều phối, hài hòa',
              partOfSpeech: 'Động từ / Tính từ',
              hskLevel: 'HSK5',
              category: 'Quản trị',
              exampleSentence: '大型跨部门项目离不开高效透明的沟通与协调。',
              examplePinyin: 'Dàxíng kuà bùmén xiàngmù líbùkāi gāoxiào tòumíng de gōutōng yǔ xiétiáo.',
              exampleMeaning: 'Dự án lớn liên phòng ban không thể thiếu sự giao tiếp và điều phối hiệu quả, minh bạch.',
              contextNotes: 'Cụm hay gặp: 协调发展 (phát triển hài hòa), 统筹协调 (điều phối tổng thể).'
            },
            {
              id: 'rm-hsk5-w69',
              hanzi: '转型',
              pinyin: 'zhuǎnxíng',
              meaning: 'chuyển đổi mô hình',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '许多传统制造企业正在积极探索数字化转型路径。',
              examplePinyin: 'Xǔduō chuántǒng zhìzào qǐyè zhèngzài jījí tànsuǒ shùzìhuà zhuǎnxíng lùjìng.',
              exampleMeaning: 'Nhiều doanh nghiệp sản xuất truyền thống đang tích cực tìm kiếm lộ trình chuyển đổi số.',
              contextNotes: 'Từ khóa cực nóng: 数字化转型 (chuyển đổi số), 绿色转型 (chuyển đổi xanh).'
            },
            {
              id: 'rm-hsk5-w70',
              hanzi: '繁荣',
              pinyin: 'fánróng',
              meaning: 'phồn vinh, thịnh vượng',
              partOfSpeech: 'Tính từ / Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '持续的创新活力是文化市场保持繁荣的根本动力。',
              examplePinyin: 'Chíxù de chuàngxīn huólì shì wénhuà shìchǎng bǎochí fánróng de gēnběn dònglì.',
              exampleMeaning: 'Sức sống sáng tạo bền bỉ là động lực căn bản giúp thị trường văn hóa duy trì sự phồn vinh.',
              contextNotes: 'Thường đi với 经济繁荣 (kinh tế thịnh vượng), 共同繁荣 (cùng phồn vinh).'
            },
            {
              id: 'rm-hsk5-w71',
              hanzi: '格局',
              pinyin: 'géjú',
              meaning: 'cục diện, tầm vóc tư duy',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK5',
              category: 'Kinh tế',
              exampleSentence: '新技术浪潮正在重塑全球科技产业的竞争格局。',
              examplePinyin: 'Xīn jìshù làngcháo zhèngzài chóngsù quánqiú kējì chǎnyè de jìngzhēng géjú.',
              exampleMeaning: 'Làn sóng công nghệ mới đang định hình lại cục diện cạnh tranh của ngành công nghiệp công nghệ toàn cầu.',
              contextNotes: 'Hay dùng trong cả vĩ mô (国际格局) lẫn cá nhân (眼界格局 - tầm nhìn).'
            },
            {
              id: 'rm-hsk5-w72',
              hanzi: '延续',
              pinyin: 'yánxù',
              meaning: 'duy trì tiếp nối, kéo dài liên tục',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK5',
              category: 'Xã hội',
              exampleSentence: '唯有不断注入现代元素，古老的手工艺才能长久延续下去。',
              examplePinyin: 'Wéiyǒu bùduàn zhùrù xiàndài yuánsù, gǔlǎo de shǒugōngyì cái néng chángjiǔ yánxù xiàqù.',
              exampleMeaning: 'Chỉ khi không ngừng thổi vào yếu tố hiện đại, nghề thủ công cổ truyền mới có thể tiếp nối lâu dài.',
              contextNotes: 'Thường đi với 传统 (truyền thống), 趋势 (xu hướng), 生命力 (sức sống).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk5-g12',
              pattern: '从而...',
              title: 'Kết nối hành động trước với kết quả tốt hơn, tiếp nối sau',
              explanationVi: 'Liên từ văn viết dùng ở đầu vế thứ hai (thường sau dấu phẩy) để chỉ ra kết quả, mục tiêu đạt được từ điều kiện, biện pháp ở vế thứ nhất (nghĩa gần với "nhờ đó mà...", "qua đó...").',
              examples: [
                {
                  hanzi: '企业加快了数字化转型，从而显著提升了整体运营效率。',
                  pinyin: 'Qǐyè jiākuài le shùzìhuà zhuǎnxíng, cóng\'ér xiǎnzhù tíshēng le zhěngtǐ yùnyíng xiàolǜ.',
                  meaning: 'Doanh nghiệp đẩy nhanh chuyển đổi số, qua đó nâng cao rõ rệt hiệu suất vận hành chung.'
                },
                {
                  hanzi: '我们加强了各方协调，从而促进了这一长期项目的顺利延续。',
                  pinyin: 'Wǒmen jiāqiáng le gèfāng xiétiáo, cóng\'ér cùjìn le zhè yī chángqī xiàngmù de shùnlì yánxù.',
                  meaning: 'Chúng tôi tăng cường điều phối giữa các bên, nhờ đó thúc đẩy dự án dài hạn này tiếp nối thuận lợi.'
                }
              ],
              examTrapVi: 'Không dùng 从而 đứng ở đầu câu độc lập như 因此 (vì vậy). Vế trước của 从而 luôn nêu phương pháp/điều kiện dẫn trực tiếp đến kết quả ở vế sau.',
              quickQuiz: [
                {
                  id: 'rm-hsk5-q23',
                  prompt: 'Điền liên từ chuẩn nhất: 双方进一步优化了物流网络，____大幅降低了跨区域运输成本。',
                  options: ['从而', '以免', '宁可', '鉴于'],
                  correctAnswer: '从而',
                  explanationVi: 'Tối ưu mạng lưới hậu cần là biện pháp ở vế trước, dẫn đến kết quả tích cực là giảm chi phí vận chuyển.'
                },
                {
                  id: 'rm-hsk5-q24',
                  prompt: 'Câu nào sử dụng 从而 đúng chuẩn văn viết?',
                  options: [
                    '新政策简化了审批流程，从而激发了市场活力。',
                    '从而今天下雨了，我们取消了郊游。',
                    '他非常努力学习，从而没有考上。',
                    '我们必须早点出发，从而迟到。'
                  ],
                  correctAnswer: '新政策简化了审批流程，从而激发了市场活力。',
                  explanationVi: '从而 nối trực tiếp từ biện pháp (đơn giản hóa thủ tục) tới kết quả tiếp nối hợp lý (khơi dậy sức sống thị trường).'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Thi thử tổng hợp HSK 5',
            description: 'Kiểm tra toàn diện từ vựng học thuật và 12 cấu trúc văn viết đã hoàn thành.',
            targetTab: 'exam'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk5-cp3',
        title: 'Kiểm tra Chặng 3: Chính sách, Bền vững & Học thuật',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk5-cp3-q1',
            prompt: 'Điền giới từ đúng: ____城市老旧管网频频漏水，水务局决定全面推行更新改造举措。',
            options: ['鉴于', '从而', '以免', '凭借'],
            correctAnswer: '鉴于',
            explanationVi: 'Xét thấy thực tế khách quan là đường ống cũ hay rò rỉ để ban hành biện pháp hành chính, chọn 鉴于.'
          },
          {
            id: 'rm-hsk5-cp3-q2',
            prompt: 'Chọn câu diễn đạt tự nhiên nhất:',
            options: [
              '企业凭借核心专利赢得了广阔的市场份额。',
              '企业鉴于核心专利赢得了广阔的市场份额。',
              '企业宁可核心专利赢得了广阔的市场份额。',
              '企业针对核心专利赢得了广阔的市场份额。'
            ],
            correctAnswer: '企业凭借核心专利赢得了广阔的市场份额。',
            explanationVi: '凭借 đứng trước lợi thế thực lực (bằng sáng chế cốt lõi) dẫn tới kết quả thành công.'
          },
          {
            id: 'rm-hsk5-cp3-q3',
            prompt: 'Cụm từ nào thể hiện nghĩa "chấn chỉnh tình trạng quảng cáo sai sự thật"?',
            options: ['针对虚假广告开展整治', '延续虚假广告开展整治', '枯竭虚假广告开展整治', '协调虚假广告开展整治'],
            correctAnswer: '针对虚假广告开展整治',
            explanationVi: '针对……开展整治 là cấu trúc tin tức kinh điển trong tiếng Trung.'
          },
          {
            id: 'rm-hsk5-cp3-q4',
            prompt: 'Hoàn thành câu: 城市积极倡导绿色转型，____实现了生态保护与经济繁荣的双赢。',
            options: ['从而', '哪怕', '之所以', '与其说'],
            correctAnswer: '从而',
            explanationVi: 'Vế sau là kết quả tốt đẹp đạt được nhờ biện pháp chuyển đổi xanh ở vế trước.'
          },
          {
            id: 'rm-hsk5-cp3-q5',
            prompt: 'Nghĩa chính xác nhất của từ 落实 trong cụm 落实环保举措 là:',
            options: ['Đưa vào thực hiện cụ thể, đến nơi đến chốn', 'Kêu gọi cộng đồng hưởng ứng', 'Cạn kiệt tài nguyên thiên nhiên', 'Ngăn chặn tin đồn lan rộng'],
            correctAnswer: 'Đưa vào thực hiện cụ thể, đến nơi đến chốn',
            explanationVi: '落实 nhấn mạnh việc biến chính sách, kế hoạch trên giấy thành hành động thực tế có kết quả.'
          }
        ]
      }
    }
  ]
};
