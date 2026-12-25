import type { RoadmapTrack } from '../types';

export const HSK3_ROADMAP_TRACK: RoadmapTrack = {
  level: 'HSK3',
  title: 'Lộ trình HSK 3 (HSK 3.0)',
  subtitle: 'Chuyển từ câu giao tiếp đơn giản sang diễn đạt mạch lạc, xử lý tình huống đời sống và công việc tự nhiên',
  hsk30TargetVocab: '~973 từ (HSK 3.0)',
  accentColor: '#F59E0B',
  milestones: [
    {
      id: 'rm-hsk3-m1',
      order: 1,
      title: 'Cột mốc 1: Sắp xếp cuộc sống & Xử lý tình huống',
      summary: 'Thành thạo câu chữ 把, câu bị động 被, trình tự hành động và bổ ngữ kết quả trong giao tiếp hằng ngày.',
      days: [
        {
          id: 'rm-hsk3-d1',
          dayNumber: 1,
          title: 'Dọn dẹp & xử lý đồ vật với câu chữ 把',
          theme: 'Sinh hoạt hằng ngày & sắp xếp',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d1-w1',
              hanzi: '整理',
              pinyin: 'zhěnglǐ',
              meaning: 'sắp xếp, dọn dẹp gọn gàng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '我把桌子上的文件整理好了。',
              examplePinyin: 'Wǒ bǎ zhuōzi shàng de wénjiàn zhěnglǐ hǎo le.',
              exampleMeaning: 'Tôi đã sắp xếp gọn gàng tài liệu trên bàn rồi.',
              contextNotes: 'Thường đi với tài liệu, phòng ốc, quần áo, ghi chú.'
            },
            {
              id: 'rm-hsk3-d1-w2',
              hanzi: '打扫',
              pinyin: 'dǎsǎo',
              meaning: 'quét dọn, lau chùi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '周末我们一起把客厅打扫一下吧。',
              examplePinyin: 'Zhōumò wǒmen yìqǐ bǎ kètīng dǎsǎo yíxià ba.',
              exampleMeaning: 'Cuối tuần chúng ta cùng quét dọn phòng khách chút nhé.',
              contextNotes: 'Hay kết hợp với 房间 (phòng), 卫生 (vệ sinh), 客厅 (phòng khách).'
            },
            {
              id: 'rm-hsk3-d1-w3',
              hanzi: '收拾',
              pinyin: 'shōushi',
              meaning: 'thu dọn, đóng gói',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '快把行李收拾好，我们要出发了。',
              examplePinyin: 'Kuài bǎ xíngli shōushi hǎo, wǒmen yào chūfā le.',
              exampleMeaning: 'Mau thu dọn hành lý xong đi, chúng ta sắp xuất phát rồi.',
              contextNotes: 'Dùng khi gom đồ lại gọn gàng hoặc chuẩn bị hành lý đi xa.'
            },
            {
              id: 'rm-hsk3-d1-w4',
              hanzi: '搬',
              pinyin: 'bān',
              meaning: 'chuyển, dời, khiêng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '请你帮我把这把椅子搬到阳台上。',
              examplePinyin: 'Qǐng nǐ bāng wǒ bǎ zhè bǎ yǐzi bān dào yángtái shàng.',
              exampleMeaning: 'Bạn giúp tôi khiêng cái ghế này ra ban công nhé.',
              contextNotes: 'Chỉ hành động di chuyển vật nặng hoặc chuyển nhà (搬家).'
            },
            {
              id: 'rm-hsk3-d1-w5',
              hanzi: '擦',
              pinyin: 'cā',
              meaning: 'lau, chùi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '她把窗户擦得非常干净。',
              examplePinyin: 'Tā bǎ chuānghu cā de fēicháng gānjìng.',
              exampleMeaning: 'Cô ấy lau cửa sổ rất sạch sẽ.',
              contextNotes: 'Thường đi với 玻璃 (kính), 黑板 (bảng đen), 汗 (mồ hôi).'
            },
            {
              id: 'rm-hsk3-d1-w6',
              hanzi: '扔',
              pinyin: 'rēng',
              meaning: 'vứt, ném',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '别忘了把厨房里的垃圾扔掉。',
              examplePinyin: 'Bié wàng le bǎ chúfáng lǐ de lājī rēng diào.',
              exampleMeaning: 'Đừng quên vứt rác trong bếp đi nhé.',
              contextNotes: 'Hay đi kèm bổ ngữ kết quả 掉 để nhấn mạnh bỏ hẳn đi.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d1-g1',
              pattern: 'S + 把 + O + V + Thành phần khác',
              title: 'Câu chữ 把 (xử lý đối tượng cụ thể)',
              explanationVi: 'Dùng khi muốn nhấn mạnh việc chủ ngữ tác động lên một đồ vật hoặc người cụ thể, làm đối tượng thay đổi vị trí hoặc trạng thái. Phía sau động từ bắt buộc phải có thành phần bổ sung (như 了, 好, 完, 到..., 干净...).',
              examples: [
                {
                  hanzi: '我把旧衣服整理好了。',
                  pinyin: 'Wǒ bǎ jiù yīfu zhěnglǐ hǎo le.',
                  meaning: 'Tôi đã sắp xếp xong quần áo cũ rồi.'
                },
                {
                  hanzi: '请把门关上，外面有点冷。',
                  pinyin: 'Qǐng bǎ mén guān shàng, wàimiàn yǒudiǎn lěng.',
                  meaning: 'Làm ơn đóng cửa lại, bên ngoài hơi lạnh.'
                }
              ],
              examTrapVi: 'Không được nói động từ trơ trụi ở cuối câu như "我把书看" mà phải có kết quả hoặc bổ ngữ đi kèm như "我把书看完了". Ngoài ra, phó từ phủ định 不/没 và động từ năng nguyện 想/要/应该 phải đứng trước 把.',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d1-g1-q1',
                  prompt: 'Chọn câu đúng ngữ pháp với chữ 把:',
                  options: [
                    '我把房间打扫。',
                    '我把房间打扫干净了。',
                    '我打扫把房间干净了。',
                    '我把不房间打扫干净。'
                  ],
                  correctAnswer: '我把房间打扫干净了。',
                  explanationVi: 'Động từ sau 把 phải có thành phần khác đi kèm (干净了) để chỉ kết quả xử lý đối tượng.'
                },
                {
                  id: 'rm-hsk3-d1-g1-q2',
                  prompt: 'Vị trí đúng của từ phủ định 没 trong câu chữ 把 là:',
                  options: [
                    '我把作业没做完。',
                    '我把没作业做完。',
                    '我没把作业做完。',
                    '我把作业做没完。'
                  ],
                  correctAnswer: '我没把作业做完。',
                  explanationVi: 'Phó từ phủ định 没/不 luôn đứng trước chữ 把.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện viết chữ Hán',
            description: 'Tập viết bộ thủ và nét chữ của 整理, 打扫, 收拾 để nhớ chắc mặt chữ.',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk3-d2',
          dayNumber: 2,
          title: 'Diễn đạt bị động tự nhiên với câu chữ 被',
          theme: 'Sự cố & phản hồi',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d2-w1',
              hanzi: '撞',
              pinyin: 'zhuàng',
              meaning: 'đụng, va vào',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sự cố',
              exampleSentence: '他的自行车被一辆汽车撞坏了。',
              examplePinyin: 'Tā de zìxíngchē bèi yí liàng qìchē zhuàng huài le.',
              exampleMeaning: 'Xe đạp của anh ấy bị một chiếc ô tô đâm hỏng rồi.',
              contextNotes: 'Thường dùng trong tình huống va chạm giao thông hoặc đụng phải ai đó.'
            },
            {
              id: 'rm-hsk3-d2-w2',
              hanzi: '偷',
              pinyin: 'tōu',
              meaning: 'trộm, lấy cắp',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Sự cố',
              exampleSentence: '小王的钱包在地铁上被小偷偷走了。',
              examplePinyin: 'Xiǎo Wáng de qiánbāo zài dìtiě shàng bèi xiǎotōu tōu zǒu le.',
              exampleMeaning: 'Ví của Tiểu Vương bị kẻ trộm lấy mất trên tàu điện ngầm.',
              contextNotes: 'Danh từ 小偷 nghĩa là kẻ trộm.'
            },
            {
              id: 'rm-hsk3-d2-w3',
              hanzi: '误会',
              pinyin: 'wùhuì',
              meaning: 'hiểu lầm',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '你别难过，这件事你只是被人误会了。',
              examplePinyin: 'Nǐ bié nánguò, zhè jiàn shì nǐ zhǐshì bèi rén wùhuì le.',
              exampleMeaning: 'Bạn đừng buồn, chuyện này bạn chỉ bị người khác hiểu lầm thôi.',
              contextNotes: 'Có thể làm danh từ: 消除误会 (giải tỏa hiểu lầm).'
            },
            {
              id: 'rm-hsk3-d2-w4',
              hanzi: '表扬',
              pinyin: 'biǎoyáng',
              meaning: 'khen ngợi, biểu dương',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập & Công việc',
              exampleSentence: '他因为表现优秀被老师表扬了。',
              examplePinyin: 'Tā yīnwèi biǎoxiàn yōuxiù bèi lǎoshī biǎoyáng le.',
              exampleMeaning: 'Cậu ấy được thầy cô khen ngợi vì thể hiện xuất sắc.',
              contextNotes: 'Trái nghĩa trực tiếp với 批评 (phê bình).'
            },
            {
              id: 'rm-hsk3-d2-w5',
              hanzi: '批评',
              pinyin: 'pīpíng',
              meaning: 'phê bình, khiển trách',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập & Công việc',
              exampleSentence: '因为经常迟到，他被经理批评了几句。',
              examplePinyin: 'Yīnwèi jīngcháng chídào, tā bèi jīnglǐ pīpíng le jǐ jù.',
              exampleMeaning: 'Vì thường xuyên đi muộn, anh ấy bị giám đốc phê bình mấy câu.',
              contextNotes: 'Thường dùng trong bối cảnh công sở hoặc trường học.'
            },
            {
              id: 'rm-hsk3-d2-w6',
              hanzi: '发现',
              pinyin: 'fāxiàn',
              meaning: 'phát hiện, nhận ra',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Nhận thức',
              exampleSentence: '这个问题很快就被大家发现了。',
              examplePinyin: 'Zhège wèntí hěn kuài jiù bèi dàjiā fāxiàn le.',
              exampleMeaning: 'Vấn đề này nhanh chóng bị mọi người phát hiện ra.',
              contextNotes: 'Chỉ việc nhìn ra sự vật hoặc lỗi sai vốn đã tồn tại.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d2-g1',
              pattern: 'Đối tượng chịu tác động + 被 + (Tác nhân) + V + Thành phần khác',
              title: 'Câu bị động với 被',
              explanationVi: 'Dùng khi chủ ngữ là người hoặc vật chịu tác động từ hành động. Tác nhân sau 被 có thể lược bỏ nếu không cần nêu rõ hoặc không biết ai làm. Tương tự 把, phía sau động từ thường phải có kết quả hoặc 了.',
              examples: [
                {
                  hanzi: '我的蛋糕被弟弟吃光了。',
                  pinyin: 'Wǒ de dàngāo bèi dìdi chī guāng le.',
                  meaning: 'Bánh ngọt của tôi bị em trai ăn hết sạch rồi.'
                },
                {
                  hanzi: '窗户被风吹开了。',
                  pinyin: 'Chuānghu bèi fēng chuī kāi le.',
                  meaning: 'Cửa sổ bị gió thổi mở ra rồi.'
                }
              ],
              examTrapVi: 'Khi muốn phủ định hoặc thêm phó từ chỉ thời gian, đặt 不/没/已经 trước 被, tuyệt đối không đặt sau 被 (đúng: 没被发现; sai: 被没发现).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d2-g1-q1',
                  prompt: 'Điền từ đúng để hoàn thành câu: "他的手机___小偷偷走了。"',
                  options: ['把', '被', '让给', '对'],
                  correctAnswer: '被',
                  explanationVi: '手机 (điện thoại) là đối tượng chịu tác động từ 小偷 (kẻ trộm), nên dùng câu bị động 被.'
                },
                {
                  id: 'rm-hsk3-d2-g1-q2',
                  prompt: 'Câu nào sau đây đúng ngữ pháp?',
                  options: [
                    '那个秘密被他没发现。',
                    '那个秘密没被他发现。',
                    '那个秘密被没他发现。',
                    '那个秘密被他发现没。'
                  ],
                  correctAnswer: '那个秘密没被他发现。',
                  explanationVi: 'Phó từ phủ định 没 phải đứng ngay trước 被.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện đề nhanh',
            description: 'Làm bài tập trắc nghiệm ngắn để phân biệt chắc chắn câu chữ 把 và 被.',
            targetTab: 'exam'
          }
        },
        {
          id: 'rm-hsk3-d3',
          dayNumber: 3,
          title: 'Sắp xếp lịch trình bằng 先...再...然后...',
          theme: 'Kế hoạch & giao dịch',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d3-w1',
              hanzi: '安排',
              pinyin: 'ānpái',
              meaning: 'sắp xếp, bố trí (lịch trình, công việc)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Công việc',
              exampleSentence: '我们可以先安排会议时间，再通知大家。',
              examplePinyin: 'Wǒmen kěyǐ xiān ānpái huìyì shíjiān, zài tōngzhī dàjiā.',
              exampleMeaning: 'Chúng ta có thể sắp xếp giờ họp trước, rồi mới thông báo cho mọi người.',
              contextNotes: 'Cũng là danh từ: 工作安排 (sắp xếp công việc).'
            },
            {
              id: 'rm-hsk3-d3-w2',
              hanzi: '订',
              pinyin: 'dìng',
              meaning: 'đặt trước (vé, phòng, món)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Dịch vụ',
              exampleSentence: '我们先在网上订机票，然后订酒店。',
              examplePinyin: 'Wǒmen xiān zài wǎngshàng dìng jīpiào, ránhòu dìng jiǔdiàn.',
              exampleMeaning: 'Chúng ta đặt vé máy bay trên mạng trước, sau đó đặt khách sạn.',
              contextNotes: 'Dùng với 机票 (vé máy bay), 房间 (phòng), 外卖 (đồ ăn giao tận nơi).'
            },
            {
              id: 'rm-hsk3-d3-w3',
              hanzi: '寄',
              pinyin: 'jì',
              meaning: 'gửi (bưu phẩm, thư, đồ)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Dịch vụ',
              exampleSentence: '下午我要去邮局把包裹寄出去。',
              examplePinyin: 'Xiàwǔ wǒ yào qù yóujú bǎ bāoguǒ jì chūqù.',
              exampleMeaning: 'Chiều nay tôi phải ra bưu điện gửi kiện hàng đi.',
              contextNotes: 'Khác với 发 (gửi tin nhắn, email), 寄 dùng cho đồ vật thực tế.'
            },
            {
              id: 'rm-hsk3-d3-w4',
              hanzi: '取',
              pinyin: 'qǔ',
              meaning: 'lấy, rút (tiền, hàng, vé)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Dịch vụ',
              exampleSentence: '你先去银行取钱，再过来找我。',
              examplePinyin: 'Nǐ xiān qù yínháng qǔ qián, zài guòlái zhǎo wǒ.',
              exampleMeaning: 'Bạn ra ngân hàng rút tiền trước, rồi qua đây tìm tôi nhé.',
              contextNotes: 'Cụm hay gặp: 取钱 (rút tiền), 取快递 (lấy hàng chuyển phát).'
            },
            {
              id: 'rm-hsk3-d3-w5',
              hanzi: '检查',
              pinyin: 'jiǎnchá',
              meaning: 'kiểm tra',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Công việc',
              exampleSentence: '出发前先检查一下护照，然后再锁门。',
              examplePinyin: 'Chūfā qián xiān jiǎnchá yíxià hùzhào, ránhòu zài suǒ mén.',
              exampleMeaning: 'Trước khi đi hãy kiểm tra hộ chiếu trước, sau đó khóa cửa.',
              contextNotes: 'Cũng dùng trong khám sức khỏe: 检查身体.'
            },
            {
              id: 'rm-hsk3-d3-w6',
              hanzi: '联系',
              pinyin: 'liánxì',
              meaning: 'liên hệ, liên lạc',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '到了北京以后，记得先联系我。',
              examplePinyin: 'Dào le Běijīng yǐhòu, jìde xiān liánxì wǒ.',
              exampleMeaning: 'Sau khi đến Bắc Kinh, nhớ liên lạc với tôi trước nhé.',
              contextNotes: 'Thường đi với 保持联系 (giữ liên lạc).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d3-g1',
              pattern: '先 + Hành động 1，再 + Hành động 2，然后 + Hành động 3',
              title: 'Liên kết trình tự hành động mạch lạc',
              explanationVi: 'Cấu trúc giúp diễn tả rõ thứ tự trước sau của chuỗi hành động. 先...再... nhấn mạnh trình tự dự định chưa xảy ra; 然后 có thể đứng trước hành động cuối hoặc nối với vế sau.',
              examples: [
                {
                  hanzi: '我们先吃饭，再去看电影，然后散步回家。',
                  pinyin: 'Wǒmen xiān chīfàn, zài qù kàn diànyǐng, ránhòu sànbù huíjiā.',
                  meaning: 'Chúng ta ăn cơm trước, rồi đi xem phim, sau đó đi dạo về nhà.'
                },
                {
                  hanzi: '请先填表，然后再排队检查。',
                  pinyin: 'Qǐng xiān tiánbiǎo, ránhòu zài páiduì jiǎnchá.',
                  meaning: 'Vui lòng điền biểu mẫu trước, sau đó xếp hàng kiểm tra.'
                }
              ],
              examTrapVi: '再 dùng cho hành động chưa xảy ra (tương lai, kế hoạch hoặc lời khuyên), còn 又 dùng cho hành động đã xảy ra lặp lại. Đừng nhầm lẫn hai từ này khi đi với 先.',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d3-g1-q1',
                  prompt: 'Chọn câu diễn tả kế hoạch làm việc hợp lý:',
                  options: [
                    '我们先检查文件，又发给经理。',
                    '我们先检查文件，再发给经理。',
                    '我们检查先文件，再发给经理。',
                    '我们再检查文件，先发给经理。'
                  ],
                  correctAnswer: '我们先检查文件，再发给经理。',
                  explanationVi: 'Với kế hoạch chưa diễn ra, dùng 先...再... và phó từ 先/再 đứng trước động từ.'
                },
                {
                  id: 'rm-hsk3-d3-g1-q2',
                  prompt: 'Sắp xếp thứ tự đúng: ① 然后去取钱 ② 先联系快递员 ③ 再下楼寄包裹',
                  options: ['①②③', '②③①', '③②①', '②①③'],
                  correctAnswer: '②③①',
                  explanationVi: 'Trình tự chuẩn của tiếng Trung là 先...再...然后...'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nhập vai',
            description: 'Thực hành gọi điện đặt phòng, hỏi lịch trình và hướng dẫn từng bước bằng 先...再...然后....',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        },
        {
          id: 'rm-hsk3-d4',
          dayNumber: 4,
          title: 'Nói rõ kết quả hành động với V + 完/好/到/懂',
          theme: 'Học tập & hoàn thành công việc',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d4-w1',
              hanzi: '复习',
              pinyin: 'fùxí',
              meaning: 'ôn tập',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập',
              exampleSentence: '我已经把前三课复习完了。',
              examplePinyin: 'Wǒ yǐjīng bǎ qián sān kè fùxí wán le.',
              exampleMeaning: 'Tôi đã ôn tập xong ba bài đầu rồi.',
              contextNotes: 'Ôn lại bài đã học trước kỳ thi.'
            },
            {
              id: 'rm-hsk3-d4-w2',
              hanzi: '预习',
              pinyin: 'yùxí',
              meaning: 'xem trước bài mới',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập',
              exampleSentence: '上课前请把生词预习好。',
              examplePinyin: 'Shàngkè qián qǐng bǎ shēngcí yùxí hǎo.',
              exampleMeaning: 'Trước giờ học hãy xem trước từ mới cho kỹ nhé.',
              contextNotes: 'Cặp đối xứng quen thuộc với 复习.'
            },
            {
              id: 'rm-hsk3-d4-w3',
              hanzi: '解释',
              pinyin: 'jiěshì',
              meaning: 'giải thích',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '老师解释得很清楚，我听懂了。',
              examplePinyin: 'Lǎoshī jiěshì de hěn qīngchu, wǒ tīng dǒng le.',
              exampleMeaning: 'Cô giáo giải thích rất rõ ràng, tôi nghe hiểu rồi.',
              contextNotes: 'Có thể dùng làm danh từ: 听我的解释 (nghe tôi giải thích).'
            },
            {
              id: 'rm-hsk3-d4-w4',
              hanzi: '清楚',
              pinyin: 'qīngchu',
              meaning: 'rõ ràng',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Nhận thức',
              exampleSentence: '黑板上的字你看清楚了吗？',
              examplePinyin: 'Hēibǎn shàng de zì nǐ kàn qīngchu le ma?',
              exampleMeaning: 'Chữ trên bảng bạn nhìn rõ chưa?',
              contextNotes: 'Rất hay làm bổ ngữ kết quả sau 看 (nhìn), 听 (nghe), 说 (nói).'
            },
            {
              id: 'rm-hsk3-d4-w5',
              hanzi: '认真',
              pinyin: 'rènzhēn',
              meaning: 'chăm chỉ, nghiêm túc, cẩn thận',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Thái độ',
              exampleSentence: '她做每一件事都非常认真。',
              examplePinyin: 'Tā zuò měi yí jiàn shì dōu fēicháng rènzhēn.',
              exampleMeaning: 'Cô ấy làm việc gì cũng rất nghiêm túc.',
              contextNotes: 'Thường đứng trước động từ làm trạng ngữ: 认真听讲.'
            },
            {
              id: 'rm-hsk3-d4-w6',
              hanzi: '回答',
              pinyin: 'huídá',
              meaning: 'trả lời',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '这个问题太难了，我回答不上来。',
              examplePinyin: 'Zhège wèntí tài nán le, wǒ huídá bú shànglái.',
              exampleMeaning: 'Câu hỏi này khó quá, tôi không trả lời được.',
              contextNotes: 'Dùng với 问题 (câu hỏi), 提问 (đặt câu hỏi).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d4-g1',
              pattern: 'Động từ + 完 / 好 / 到 / 懂',
              title: 'Bổ ngữ kết quả thiết yếu',
              explanationVi: 'Đặt trực tiếp sau động từ để nói rõ kết quả: 完 (xong, hết), 好 (xong xuôi, đạt yêu cầu), 到 (đạt được, tìm thấy, nhận được), 懂 (hiểu được). Khi phủ định trong quá khứ dùng 没(有) + V + bổ ngữ.',
              examples: [
                {
                  hanzi: '作业做完了，我就可以休息了。',
                  pinyin: 'Zuòyè zuò wán le, wǒ jiù kěyǐ xiūxi le.',
                  meaning: 'Bài tập làm xong rồi thì tôi có thể nghỉ ngơi.'
                },
                {
                  hanzi: '刚才你说得太快，我没听懂。',
                  pinyin: 'Gāngcái nǐ shuō de tài kuài, wǒ méi tīng dǒng.',
                  meaning: 'Vừa nãy bạn nói nhanh quá, tôi nghe không hiểu.'
                }
              ],
              examTrapVi: 'Không chen 了 hoặc tân ngữ vào giữa động từ và bổ ngữ kết quả (sai: 听了吗懂 / 吃面包完; đúng: 听懂了吗 / 吃完面包).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d4-g1-q1',
                  prompt: 'Chọn bổ ngữ phù hợp: "那本书我在书店终于买___了。"',
                  options: ['懂', '完', '到', '好'],
                  correctAnswer: '到',
                  explanationVi: '买到 nhấn mạnh kết quả đã tìm và mua được thứ mình cần.'
                },
                {
                  id: 'rm-hsk3-d4-g1-q2',
                  prompt: 'Dịch đúng câu "Tôi vẫn chưa xem xong bộ phim này":',
                  options: [
                    '我还没看这部电影完。',
                    '我还没看完这部电影。',
                    '我不看完这部电影了。',
                    '我没看了完这部电影。'
                  ],
                  correctAnswer: '我还没看完这部电影。',
                  explanationVi: '看完 gắn liền nhau trước tân ngữ 这部电影, và dùng 没 cho phủ định kết quả.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn thẻ từ Flashcards',
            description: 'Lật nhanh thẻ từ kèm ví dụ V + 完/好/到/懂 để ghi nhớ phản xạ.',
            targetTab: 'flashcards'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk3-m1-cp',
        title: 'Kiểm tra cột mốc 1 — HSK 3',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk3-m1-cp-q1',
            prompt: 'Chọn câu đúng khi muốn nói "Hãy đặt hành lý vào trong phòng":',
            options: [
              '请把行李放进房间里。',
              '请放把行李进房间里。',
              '请把房间放进行李里。',
              '请把行李放。'
            ],
            correctAnswer: '请把行李放进房间里。',
            explanationVi: 'Cấu trúc chuẩn: 把 + đối tượng (行李) + động từ + kết quả/phương hướng (放进房间里).'
          },
          {
            id: 'rm-hsk3-m1-cp-q2',
            prompt: 'Điền từ đúng: "因为作业写得特别认真，他___老师表扬了。"',
            options: ['把', '被', '先', '再'],
            correctAnswer: '被',
            explanationVi: 'Chủ ngữ 他 chịu tác động (được khen) từ 老师 nên dùng 被.'
          },
          {
            id: 'rm-hsk3-m1-cp-q3',
            prompt: 'Từ nào mang nghĩa "xem trước bài mới"?',
            options: ['复习', '预习', '检查', '回答'],
            correctAnswer: '预习',
            explanationVi: '预习 nghĩa là chuẩn bị, xem trước bài mới; 复习 là ôn lại bài cũ.'
          },
          {
            id: 'rm-hsk3-m1-cp-q4',
            prompt: 'Chọn câu diễn đạt đúng thứ tự hành động chưa xảy ra:',
            options: [
              '我先去取钱，又去寄包裹。',
              '我先去取钱，再去寄包裹。',
              '我再去取钱，先去寄包裹。',
              '我取钱先，然后寄包裹。'
            ],
            correctAnswer: '我先去取钱，再去寄包裹。',
            explanationVi: '先...再... là cặp từ nối trình tự chuẩn cho hành động sắp thực hiện.'
          },
          {
            id: 'rm-hsk3-m1-cp-q5',
            prompt: 'Chọn bổ ngữ đúng: "你的解释很清楚，我终于听___了。"',
            options: ['完', '到', '懂', '走'],
            correctAnswer: '懂',
            explanationVi: '听懂 nghĩa là nghe hiểu.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk3-m2',
      order: 2,
      title: 'Cột mốc 2: Diễn đạt thay đổi, cảm xúc & sở thích',
      summary: 'Nắm vững cấu trúc tăng tiến 越来越, 越...越..., bổ ngữ xu hướng mở rộng và cách nói về sở thích.',
      days: [
        {
          id: 'rm-hsk3-d5',
          dayNumber: 5,
          title: 'Mô tả sự thay đổi dần với 越来越',
          theme: 'Sức khỏe & tiến bộ cá nhân',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d5-w1',
              hanzi: '提高',
              pinyin: 'tígāo',
              meaning: 'nâng cao, tiến bộ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập',
              exampleSentence: '他的汉语水平提高得很快。',
              examplePinyin: 'Tā de Hànyǔ shuǐpíng tígāo de hěn kuài.',
              exampleMeaning: 'Trình độ tiếng Trung của anh ấy tiến bộ rất nhanh.',
              contextNotes: 'Thường đi với 水平 (trình độ), 效率 (hiệu suất), 成绩 (thành tích).'
            },
            {
              id: 'rm-hsk3-d5-w2',
              hanzi: '流利',
              pinyin: 'liúlì',
              meaning: 'trôi chảy, lưu loát',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '每天练习口语，她说得越来越流利了。',
              examplePinyin: 'Měitiān liànxí kǒuyǔ, tā shuō de yuèláiyuè liúlì le.',
              exampleMeaning: 'Mỗi ngày luyện nói, cô ấy nói càng ngày càng lưu loát rồi.',
              contextNotes: 'Chuyên dùng mô tả khả năng nói ngoại ngữ.'
            },
            {
              id: 'rm-hsk3-d5-w3',
              hanzi: '健康',
              pinyin: 'jiànkāng',
              meaning: 'khỏe mạnh, sức khỏe',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Sức khỏe',
              exampleSentence: '早睡早起会让身体越来越健康。',
              examplePinyin: 'Zǎo shuì zǎo qǐ huì ràng shēntǐ yuèláiyuè jiànkāng.',
              exampleMeaning: 'Ngủ sớm dậy sớm giúp cơ thể càng ngày càng khỏe mạnh.',
              contextNotes: 'Vừa là tính từ vừa là danh từ: 保持健康 (giữ gìn sức khỏe).'
            },
            {
              id: 'rm-hsk3-d5-w4',
              hanzi: '胖',
              pinyin: 'pàng',
              meaning: 'béo, mập',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Sức khỏe',
              exampleSentence: '最近运动少了，我好像越来越胖了。',
              examplePinyin: 'Zuìjìn yùndòng shǎo le, wǒ hǎoxiàng yuèláiyuè pàng le.',
              exampleMeaning: 'Dạo này ít vận động, tôi hình như càng ngày càng béo lên rồi.',
              contextNotes: 'Trái nghĩa với 瘦 (gầy).'
            },
            {
              id: 'rm-hsk3-d5-w5',
              hanzi: '瘦',
              pinyin: 'shòu',
              meaning: 'gầy, ốm',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Sức khỏe',
              exampleSentence: '他坚持跑步半年，现在瘦了很多。',
              examplePinyin: 'Tā jiānchí pǎobù bànnián, xiànzài shòu le hěn duō.',
              exampleMeaning: 'Anh ấy kiên trì chạy bộ nửa năm, giờ gầy đi nhiều rồi.',
              contextNotes: 'Thường đi với 变瘦 hoặc 瘦了.'
            },
            {
              id: 'rm-hsk3-d5-w6',
              hanzi: '习惯',
              pinyin: 'xíguàn',
              meaning: 'quen với, thói quen',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK3',
              category: 'Sinh hoạt',
              exampleSentence: '我越来越习惯这里的生活节奏了。',
              examplePinyin: 'Wǒ yuèláiyuè xíguàn zhèlǐ de shēnghuó jiézòu le.',
              exampleMeaning: 'Tôi càng ngày càng quen với nhịp sống ở đây rồi.',
              contextNotes: 'Làm động từ tâm lý nên có thể đứng sau 越来越.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d5-g1',
              pattern: 'S + 越来越 + Tính từ / Động từ tâm lý (+ 了)',
              title: 'Diễn tả sự biến đổi tăng dần với 越来越',
              explanationVi: 'Dùng khi muốn nói một trạng thái thay đổi rõ rệt theo thời gian ("càng ngày càng..."). Thường đi với tính từ hoặc động từ chỉ tâm lý/trạng thái như 喜欢, 习惯, 想.',
              examples: [
                {
                  hanzi: '天气越来越冷，出门记得多穿衣服。',
                  pinyin: 'Tiānqì yuèláiyuè lěng, chūmén jìde duō chuān yīfu.',
                  meaning: 'Thời tiết càng ngày càng lạnh, ra ngoài nhớ mặc thêm áo.'
                },
                {
                  hanzi: '他越来越喜欢喝中国茶了。',
                  pinyin: 'Tā yuèláiyuè xǐhuan hē Zhōngguó chá le.',
                  meaning: 'Anh ấy càng ngày càng thích uống trà Trung Quốc rồi.'
                }
              ],
              examTrapVi: 'Bản thân 越来越 đã mang nghĩa mức độ tăng tiến rồi, nên không được thêm 很, 非常, 太 vào phía sau (sai: 越来越很忙; đúng: 越来越忙).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d5-g1-q1',
                  prompt: 'Chọn câu đúng ngữ pháp:',
                  options: [
                    '她的汉语越来越非常好。',
                    '她的汉语越来越好。',
                    '她的汉语好越来越。',
                    '她的汉语很越来越好。'
                  ],
                  correctAnswer: '她的汉语越来越好。',
                  explanationVi: 'Không đặt phó từ mức độ (很, 非常) đi kèm với 越来越.'
                },
                {
                  id: 'rm-hsk3-d5-g1-q2',
                  prompt: '越来越 có thể kết hợp với động từ nào sau đây?',
                  options: ['吃', '去', '习惯', '搬'],
                  correctAnswer: '习惯',
                  explanationVi: '越来越 chỉ đi với tính từ hoặc động từ chỉ tâm lý, cảm nhận, trạng thái như 喜欢, 习惯, 担心.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nghe phản xạ',
            description: 'Nghe các đoạn nói ngắn mô tả thay đổi thời tiết, sức khỏe và học tập.',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk3-d6',
          dayNumber: 6,
          title: 'So sánh song song với 越...越...',
          theme: 'Cảm xúc & hiệu quả công việc',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d6-w1',
              hanzi: '紧张',
              pinyin: 'jǐnzhāng',
              meaning: 'căng thẳng, hồi hộp',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Cảm xúc',
              exampleSentence: '越快到考试时间，我心里越紧张。',
              examplePinyin: 'Yuè kuài dào kǎoshì shíjiān, wǒ xīnlǐ yuè jǐnzhāng.',
              exampleMeaning: 'Càng gần giờ thi, trong lòng tôi càng hồi hộp.',
              contextNotes: 'Cũng chỉ lịch trình hoặc nguồn cung eo hẹp: 时间紧张.'
            },
            {
              id: 'rm-hsk3-d6-w2',
              hanzi: '兴奋',
              pinyin: 'xīngfèn',
              meaning: 'hào hứng, phấn khích',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Cảm xúc',
              exampleSentence: '孩子们越玩越兴奋，都不想回家了。',
              examplePinyin: 'Háizimen yuè wán yuè xīngfèn, dōu bù xiǎng huíjiā le.',
              exampleMeaning: 'Bọn trẻ càng chơi càng phấn khích, chẳng muốn về nhà nữa.',
              contextNotes: 'Cảm xúc vui vẻ, hăng hái cao độ.'
            },
            {
              id: 'rm-hsk3-d6-w3',
              hanzi: '熟悉',
              pinyin: 'shúxī',
              meaning: 'quen thuộc, nắm rõ',
              partOfSpeech: 'Tính từ / Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '住得越久，我对这个城市越熟悉。',
              examplePinyin: 'Zhù de yuè jiǔ, wǒ duì zhège chéngshì yuè shúxī.',
              exampleMeaning: 'Ở càng lâu, tôi càng quen thuộc với thành phố này.',
              contextNotes: 'Dùng với người, đường phố, quy trình công việc.'
            },
            {
              id: 'rm-hsk3-d6-w4',
              hanzi: '方便',
              pinyin: 'fāngbiàn',
              meaning: 'tiện lợi, thuận tiện',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Đời sống',
              exampleSentence: '地铁线路越多，大家出行越方便。',
              examplePinyin: 'Dìtiě xiànlù yuè duō, dàjiā chūxíng yuè fāngbiàn.',
              exampleMeaning: 'Tuyến tàu điện ngầm càng nhiều, mọi người đi lại càng thuận tiện.',
              contextNotes: 'Thường hỏi lịch sự: 你现在方便接电话吗？'
            },
            {
              id: 'rm-hsk3-d6-w5',
              hanzi: '努力',
              pinyin: 'nǔlì',
              meaning: 'chăm chỉ, nỗ lực',
              partOfSpeech: 'Tính từ / Động từ',
              hskLevel: 'HSK3',
              category: 'Học tập & Công việc',
              exampleSentence: '你越努力，离自己的目标就越近。',
              examplePinyin: 'Nǐ yuè nǔlì, lí zìjǐ de mùbiāo jiù yuè jìn.',
              exampleMeaning: 'Bạn càng nỗ lực thì càng gần mục tiêu của mình.',
              contextNotes: 'Hay kết hợp với 努力学习, 努力工作.'
            },
            {
              id: 'rm-hsk3-d6-w6',
              hanzi: '成绩',
              pinyin: 'chéngjì',
              meaning: 'thành tích, điểm số',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Học tập',
              exampleSentence: '只要方法正确，考试成绩会越来越好。',
              examplePinyin: 'Zhǐyào fāngfǎ zhèngquè, kǎoshì chéngjì huì yuèláiyuè hǎo.',
              exampleMeaning: 'Chỉ cần phương pháp đúng, điểm thi sẽ càng ngày càng tốt.',
              contextNotes: 'Dùng cho kết quả học tập hoặc thành tựu thi đấu.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d6-g1',
              pattern: '越 + A，越 + B',
              title: 'Diễn tả quan hệ tỉ lệ thuận với 越...越...',
              explanationVi: 'Dùng khi mức độ của vế B thay đổi theo mức độ của vế A ("càng A thì càng B"). Nếu chủ ngữ hai vế giống nhau, đặt chủ ngữ ở đầu câu (S + 越 + A + 越 + B); nếu khác nhau, mỗi vế tự có chủ ngữ riêng.',
              examples: [
                {
                  hanzi: '雨越下越大，我们先在这里等一会儿。',
                  pinyin: 'Yǔ yuè xià yuè dà, wǒmen xiān zài zhèlǐ děng yíhuìr.',
                  meaning: 'Mưa càng rơi càng to, chúng ta đợi ở đây một lát đã.'
                },
                {
                  hanzi: '你解释得越简单，大家越容易理解。',
                  pinyin: 'Nǐ jiěshì de yuè jiǎndān, dàjiā yuè róngyì lǐjiě.',
                  meaning: 'Bạn giải thích càng đơn giản, mọi người càng dễ hiểu.'
                }
              ],
              examTrapVi: 'Không thêm phó từ mức độ như 很/太 sau mỗi chữ 越, và phân biệt với 越来越 (chỉ có 1 yếu tố tăng dần theo thời gian).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d6-g1-q1',
                  prompt: 'Điền cặp từ phù hợp: "这首歌我___听___喜欢。"',
                  options: ['越来越...越', '越...越...', '先...再...', '如果...就...'],
                  correctAnswer: '越...越...',
                  explanationVi: 'Mức độ thích tăng theo số lần nghe nên dùng 越听越喜欢.'
                },
                {
                  id: 'rm-hsk3-d6-g1-q2',
                  prompt: 'Câu nào dịch đúng "Càng bận anh ấy càng dễ quên"?',
                  options: [
                    '他越忙，就越容易忘记。',
                    '他越来越忙，容易忘记。',
                    '越他忙，越他容易忘记。',
                    '他忙越，容易越忘记。'
                  ],
                  correctAnswer: '他越忙，就越容易忘记。',
                  explanationVi: 'Chủ ngữ đứng trước 越, và có thể thêm 就 trước 越 thứ hai cho tự nhiên.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Nghe hội thoại mẫu',
            description: 'Lắng nghe đoạn hội thoại tự nhiên về thói quen sống và cảm xúc nơi công sở.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk3-d7',
          dayNumber: 7,
          title: 'Bắt đầu & duy trì hành động với V + 起来/下去',
          theme: 'Kiên trì & thảo luận nhóm',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d7-w1',
              hanzi: '坚持',
              pinyin: 'jiānchí',
              meaning: 'kiên trì',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Thái độ',
              exampleSentence: '学语言最重要的是坚持下去。',
              examplePinyin: 'Xué yǔyán zuì zhòngyào de shì jiānchí xiàqù.',
              exampleMeaning: 'Học ngoại ngữ quan trọng nhất là kiên trì tiếp tục.',
              contextNotes: 'Rất hay đi với bổ ngữ 下去 (坚持下去).'
            },
            {
              id: 'rm-hsk3-d7-w2',
              hanzi: '放弃',
              pinyin: 'fàngqì',
              meaning: 'từ bỏ, bỏ cuộc',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Thái độ',
              exampleSentence: '遇到困难的时候，别轻易放弃。',
              examplePinyin: 'Yùdào kùnnan de shíhou, bié qīngyì fàngqì.',
              exampleMeaning: 'Khi gặp khó khăn, đừng dễ dàng bỏ cuộc.',
              contextNotes: 'Trái nghĩa với 坚持.'
            },
            {
              id: 'rm-hsk3-d7-w3',
              hanzi: '冷静',
              pinyin: 'lěngjìng',
              meaning: 'bình tĩnh',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Cảm xúc',
              exampleSentence: '你先冷静下来，再告诉我发生了什么。',
              examplePinyin: 'Nǐ xiān lěngjìng xiàlái, zài gàosu wǒ fāshēng le shénme.',
              exampleMeaning: 'Bạn bình tĩnh lại trước đi, rồi kể tôi nghe đã xảy ra chuyện gì.',
              contextNotes: 'Rất hay dùng cụm 冷静下来.'
            },
            {
              id: 'rm-hsk3-d7-w4',
              hanzi: '讨论',
              pinyin: 'tǎolùn',
              meaning: 'thảo luận, bàn bạc',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Công việc',
              exampleSentence: '大家一看到这个方案，立刻讨论起来了。',
              examplePinyin: 'Dàjiā yí kàn dào zhège fāng’àn, lìkè tǎolùn qǐlái le.',
              exampleMeaning: 'Mọi người vừa thấy phương án này liền bắt đầu thảo luận sôi nổi.',
              contextNotes: 'Dùng cho trao đổi nghiêm túc trong lớp hoặc cuộc họp.'
            },
            {
              id: 'rm-hsk3-d7-w5',
              hanzi: '热闹',
              pinyin: 'rènao',
              meaning: 'nhộn nhịp, náo nhiệt',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Đời sống',
              exampleSentence: '音乐一响，晚会一下子热闹起来了。',
              examplePinyin: 'Yīnyuè yì xiǎng, wǎnhuì yíxiàzi rènao qǐlái le.',
              exampleMeaning: 'Nhạc vừa nổi lên, buổi tiệc bỗng trở nên náo nhiệt hẳn.',
              contextNotes: 'Chỉ không khí đông vui, nhiều hoạt động.'
            },
            {
              id: 'rm-hsk3-d7-w6',
              hanzi: '难过',
              pinyin: 'nánguò',
              meaning: 'buồn bã, khó chịu',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Cảm xúc',
              exampleSentence: '听到这个消息，她忍不住哭了起来。',
              examplePinyin: 'Tīng dào zhège xiāoxi, tā rěnbuzhù kū le qǐlái.',
              exampleMeaning: 'Nghe tin này, cô ấy không kìm được liền bật khóc.',
              contextNotes: 'Thường đi với 觉得难过 hoặc 感到难过.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d7-g1',
              pattern: 'V / Adj + 起来  |  V + 下去',
              title: 'Bổ ngữ xu hướng mở rộng: 起来 & 下去',
              explanationVi: '起来 chỉ hành động hoặc trạng thái mới bắt đầu và tiếp diễn (cười lên, nóng lên, thảo luận lên). 下去 chỉ hành động đang diễn ra sẽ tiếp tục duy trì về sau (nói tiếp, sống tiếp, kiên trì tiếp).',
              examples: [
                {
                  hanzi: '听了这个笑话，大家都笑了起来。',
                  pinyin: 'Tīng le zhège xiàohuà, dàjiā dōu xiào le qǐlái.',
                  meaning: 'Nghe xong câu chuyện cười này, ai nấy đều bật cười.'
                },
                {
                  hanzi: '别停，请你继续说下去吧。',
                  pinyin: 'Bié tíng, qǐng nǐ jìxù shuō xiàqù ba.',
                  meaning: 'Đừng dừng lại, bạn cứ nói tiếp đi.'
                }
              ],
              examTrapVi: 'Khi động từ có tân ngữ đi kèm với 起来, tân ngữ thường chen giữa 起 và 来 (ví dụ: 唱起歌来, 打起电话来), không đặt sau 起来.',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d7-g1-q1',
                  prompt: 'Điền bổ ngữ phù hợp: "这份工作虽然累，但我会坚持___。"',
                  options: ['起来', '下去', '出来', '进去'],
                  correctAnswer: '下去',
                  explanationVi: 'Nhấn mạnh tiếp tục duy trì hành động trong tương lai nên dùng 下去.'
                },
                {
                  id: 'rm-hsk3-d7-g1-q2',
                  prompt: 'Chọn cách nói đúng vị trí tân ngữ với 起来:',
                  options: [
                    '他高兴地唱起来歌了。',
                    '他高兴地唱起歌来了。',
                    '他高兴地歌唱起来了。',
                    '他高兴地起歌来唱了。'
                  ],
                  correctAnswer: '他高兴地唱起歌来了。',
                  explanationVi: 'Tân ngữ 歌 phải đứng giữa 起 và 来: 唱起歌来.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nhập vai',
            description: 'Đóng vai động viên bạn bè tiếp tục học và bắt đầu một thói quen mới.',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        },
        {
          id: 'rm-hsk3-d8',
          dayNumber: 8,
          title: 'Chia sẻ đam mê bằng 对...感兴趣',
          theme: 'Văn hóa, du lịch & sở thích',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d8-w1',
              hanzi: '历史',
              pinyin: 'lìshǐ',
              meaning: 'lịch sử',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Văn hóa',
              exampleSentence: '我对中国的古代历史很感兴趣。',
              examplePinyin: 'Wǒ duì Zhōngguó de gǔdài lìshǐ hěn gǎn xìngqù.',
              exampleMeaning: 'Tôi rất có hứng thú với lịch sử cổ đại Trung Quốc.',
              contextNotes: 'Thường đi kèm 了解历史, 历史博物馆.'
            },
            {
              id: 'rm-hsk3-d8-w2',
              hanzi: '文化',
              pinyin: 'wénhuà',
              meaning: 'văn hóa',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Văn hóa',
              exampleSentence: '学习语言也能帮助我们了解当地文化。',
              examplePinyin: 'Xuéxí yǔyán yě néng bāngzhù wǒmen liǎojiě dāngdì wénhuà.',
              exampleMeaning: 'Học ngoại ngữ cũng giúp chúng ta hiểu văn hóa địa phương.',
              contextNotes: 'Cụm hay dùng: 文化交流 (giao lưu văn hóa).'
            },
            {
              id: 'rm-hsk3-d8-w3',
              hanzi: '科学',
              pinyin: 'kēxué',
              meaning: 'khoa học',
              partOfSpeech: 'Danh từ / Tính từ',
              hskLevel: 'HSK3',
              category: 'Tri thức',
              exampleSentence: '弟弟从小就对科学实验非常感兴趣。',
              examplePinyin: 'Dìdi cóngxiǎo jiù duì kēxué shíyàn fēicháng gǎn xìngqù.',
              exampleMeaning: 'Em trai từ nhỏ đã rất thích thí nghiệm khoa học.',
              contextNotes: 'Cũng có nghĩa "hợp lý, khoa học": 这个方法很科学.'
            },
            {
              id: 'rm-hsk3-d8-w4',
              hanzi: '旅游',
              pinyin: 'lǚyóu',
              meaning: 'du lịch',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Đời sống',
              exampleSentence: '假期我打算和家人一起去海边旅游。',
              examplePinyin: 'Jiàqī wǒ dǎsuàn hé jiārén yìqǐ qù hǎibiān lǚyóu.',
              exampleMeaning: 'Kỳ nghỉ tôi dự định cùng gia đình đi biển du lịch.',
              contextNotes: 'Danh từ chỉ người đi du lịch: 游客.'
            },
            {
              id: 'rm-hsk3-d8-w5',
              hanzi: '比赛',
              pinyin: 'bǐsài',
              meaning: 'cuộc thi, thi đấu',
              partOfSpeech: 'Danh từ / Động từ',
              hskLevel: 'HSK3',
              category: 'Hoạt động',
              exampleSentence: '下个月学校有一场汉语演讲比赛。',
              examplePinyin: 'Xià gè yuè xuéxiào yǒu yì chǎng Hànyǔ yǎnjiǎng bǐsài.',
              exampleMeaning: 'Tháng sau trường có một cuộc thi hùng biện tiếng Trung.',
              contextNotes: 'Lượng từ thường dùng cho trận đấu/cuộc thi: 场.'
            },
            {
              id: 'rm-hsk3-d8-w6',
              hanzi: '参加',
              pinyin: 'cānjiā',
              meaning: 'tham gia',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Hoạt động',
              exampleSentence: '你对这个活动感兴趣的话，可以报名参加。',
              examplePinyin: 'Nǐ duì zhège huódòng gǎn xìngqù dehuà, kěyǐ bàomíng cānjiā.',
              exampleMeaning: 'Nếu bạn có hứng thú với hoạt động này thì có thể đăng ký tham gia.',
              contextNotes: 'Thường đi với 比赛, 聚会 (buổi tiệc), 会议 (cuộc họp).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d8-g1',
              pattern: 'S + 对 + Đối tượng + (很/非常/不)感兴趣',
              title: 'Nói về sự yêu thích, quan tâm với 对...感兴趣',
              explanationVi: 'Là cách nói tự nhiên và lịch sự hơn 喜欢 khi nhắc đến lĩnh vực, chủ đề hoặc hoạt động mình quan tâm. Có thể thay 感兴趣 bằng 有兴趣.',
              examples: [
                {
                  hanzi: '我对中国茶文化非常感兴趣。',
                  pinyin: 'Wǒ duì Zhōngguó chá wénhuà fēicháng gǎn xìngqù.',
                  meaning: 'Tôi rất hứng thú với văn hóa trà Trung Quốc.'
                },
                {
                  hanzi: '他好像对足球比赛不太感兴趣。',
                  pinyin: 'Tā hǎoxiàng duì zúqiú bǐsài bú tài gǎn xìngqù.',
                  meaning: 'Hình như anh ấy không hứng thú lắm với trận bóng đá.'
                }
              ],
              examTrapVi: 'Không đặt phó từ mức độ ngay trước 兴趣 (sai: 感很兴趣). Phải đặt 很/非常/不/不太 trước 感 (đúng: 很感兴趣, 不感兴趣).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d8-g1-q1',
                  prompt: 'Chọn câu đúng ngữ pháp:',
                  options: [
                    '我对摄影感很兴趣。',
                    '我对摄影很感兴趣。',
                    '我很对摄影感兴趣。',
                    '我感兴趣对摄影。'
                  ],
                  correctAnswer: '我对摄影很感兴趣。',
                  explanationVi: 'Phó từ 很/非常/不 luôn đứng trước cụm 感兴趣.'
                },
                {
                  id: 'rm-hsk3-d8-g1-q2',
                  prompt: 'Câu nào có nghĩa "Anh ấy không hứng thú với lịch sử"?',
                  options: [
                    '他对历史感兴趣不。',
                    '他对历史不感兴趣。',
                    '他不对历史感兴趣。',
                    '他对历史感不兴趣。'
                  ],
                  correctAnswer: '他对历史不感兴趣。',
                  explanationVi: 'Phủ định chuẩn của cụm này là 对...不感兴趣.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn thẻ từ Flashcards',
            description: 'Ghi nhớ bộ từ vựng về văn hóa, lịch sử, du lịch và sở thích cá nhân.',
            targetTab: 'flashcards'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk3-m2-cp',
        title: 'Kiểm tra cột mốc 2 — HSK 3',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk3-m2-cp-q1',
            prompt: 'Chọn câu đúng với 越来越:',
            options: [
              '这里的交通越来越方便了。',
              '这里的交通越来越很方便了。',
              '这里的交通很越来越方便了。',
              '这里的交通方便越来越了。'
            ],
            correctAnswer: '这里的交通越来越方便了。',
            explanationVi: 'Không ghép thêm 很/非常 cùng 越来越.'
          },
          {
            id: 'rm-hsk3-m2-cp-q2',
            prompt: 'Hoàn thành câu: "你练习得___多，说得___流利。"',
            options: ['越来越...越', '越...越', '对...越', '越...对'],
            correctAnswer: '越...越',
            explanationVi: 'Quan hệ tỉ lệ thuận giữa hai vế dùng 越...越....'
          },
          {
            id: 'rm-hsk3-m2-cp-q3',
            prompt: 'Từ nào đi sau 坚持 để có nghĩa "kiên trì tiếp tục"?',
            options: ['起来', '下来', '下去', '出来'],
            correctAnswer: '下去',
            explanationVi: '坚持下去 biểu thị việc tiếp tục duy trì về sau.'
          },
          {
            id: 'rm-hsk3-m2-cp-q4',
            prompt: 'Cách phủ định đúng của "她对科学感兴趣" là:',
            options: [
              '她对科学感不兴趣。',
              '她对科学没感兴趣。',
              '她对科学不感兴趣。',
              '她不对科学感兴趣。'
            ],
            correctAnswer: '她对科学不感兴趣。',
            explanationVi: 'Đặt 不 ngay trước 感兴趣.'
          },
          {
            id: 'rm-hsk3-m2-cp-q5',
            prompt: 'Từ nào có nghĩa "nhộn nhịp, náo nhiệt"?',
            options: ['冷静', '紧张', '热闹', '熟悉'],
            correctAnswer: '热闹',
            explanationVi: '热闹 dùng mô tả khung cảnh hoặc buổi tiệc đông vui.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk3-m3',
      order: 3,
      title: 'Cột mốc 3: Liên kết logic & nhấn mạnh nâng cao',
      summary: 'Kết nối ý tưởng linh hoạt bằng 不但...而且..., 如果...就..., 只要...就... và câu nhấn mạnh 连...都/也....',
      days: [
        {
          id: 'rm-hsk3-d9',
          dayNumber: 9,
          title: 'Bổ sung ý mạnh mẽ với 不但...而且...',
          theme: 'Nhận xét người & địa điểm',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d9-w1',
              hanzi: '聪明',
              pinyin: 'cōngming',
              meaning: 'thông minh, lanh lợi',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Tính cách',
              exampleSentence: '这个小女孩不但聪明，而且非常懂事。',
              examplePinyin: 'Zhège xiǎo nǚhái búdàn cōngming, érqiě fēicháng dǒngshì.',
              exampleMeaning: 'Cô bé này không những thông minh mà còn rất hiểu chuyện.',
              contextNotes: 'Thường dùng khen ngợi khả năng tiếp thu nhanh.'
            },
            {
              id: 'rm-hsk3-d9-w2',
              hanzi: '热情',
              pinyin: 'rèqíng',
              meaning: 'nhiệt tình, hiếu khách',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Tính cách',
              exampleSentence: '当地人不但热情，而且乐于助人。',
              examplePinyin: 'Dāngdìrén búdàn rèqíng, érqiě lèyú zhùrén.',
              exampleMeaning: 'Người dân địa phương không những nhiệt tình mà còn sẵn lòng giúp đỡ người khác.',
              contextNotes: 'Dùng miêu tả thái độ đón tiếp, phục vụ.'
            },
            {
              id: 'rm-hsk3-d9-w3',
              hanzi: '礼貌',
              pinyin: 'lǐmào',
              meaning: 'lịch sự, lễ phép',
              partOfSpeech: 'Tính từ / Danh từ',
              hskLevel: 'HSK3',
              category: 'Tính cách',
              exampleSentence: '他对每个人说话都很有礼貌。',
              examplePinyin: 'Tā duì měi gè rén shuōhuà dōu hěn yǒu lǐmào.',
              exampleMeaning: 'Anh ấy nói chuyện với ai cũng rất lịch sự.',
              contextNotes: 'Thường dùng dạng 有礼貌 hoặc 没礼貌.'
            },
            {
              id: 'rm-hsk3-d9-w4',
              hanzi: '风景',
              pinyin: 'fēngjǐng',
              meaning: 'phong cảnh, cảnh đẹp',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Du lịch',
              exampleSentence: '桂林不但风景很美，而且空气也很清新。',
              examplePinyin: 'Guìlín búdàn fēngjǐng hěn měi, érqiě kōngqì yě hěn qīngxīn.',
              exampleMeaning: 'Quế Lâm không những phong cảnh đẹp mà không khí cũng rất trong lành.',
              contextNotes: 'Dùng cho cảnh quan thiên nhiên.'
            },
            {
              id: 'rm-hsk3-d9-w5',
              hanzi: '味道',
              pinyin: 'wèidào',
              meaning: 'mùi vị, hương vị',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Ẩm thực',
              exampleSentence: '这家餐厅的菜味道好，而且价格合理。',
              examplePinyin: 'Zhè jiā cāntīng de cài wèidào hǎo, érqiě jiàgé hélǐ.',
              exampleMeaning: 'Món ăn quán này ngon mà giá lại hợp lý.',
              contextNotes: 'Dùng khen món ăn: 味道不错.'
            },
            {
              id: 'rm-hsk3-d9-w6',
              hanzi: '丰富',
              pinyin: 'fēngfù',
              meaning: 'phong phú, dồi dào',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Đánh giá',
              exampleSentence: '他不但语言能力强，而且工作经验丰富。',
              examplePinyin: 'Tā búdàn yǔyán nénglì qiáng, érqiě gōngzuò jīngyàn fēngfù.',
              exampleMeaning: 'Anh ấy không những có năng lực ngôn ngữ tốt mà kinh nghiệm làm việc còn phong phú.',
              contextNotes: 'Hay ghép với 经验丰富 (giàu kinh nghiệm), 内容丰富 (nội dung phong phú).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d9-g1',
              pattern: 'S + 不但 + A，而且 + B  |  不但 + S1 + A，而且 + S2 + B',
              title: 'Liên từ tăng tiến 不但...而且...',
              explanationVi: 'Dùng để nhấn mạnh hai đặc điểm hoặc hành động cùng chiều (vế B thường có mức độ cao hơn hoặc đáng chú ý hơn vế A). Vế sau thường có thể kết hợp thêm 也 hoặc 还.',
              examples: [
                {
                  hanzi: '他不但会说中文，而且还会写汉字。',
                  pinyin: 'Tā búdàn huì shuō Zhōngwén, érqiě hái huì xiě Hànzì.',
                  meaning: 'Anh ấy không những biết nói tiếng Trung mà còn biết viết chữ Hán.'
                },
                {
                  hanzi: '不但我喜欢这本书，而且我的朋友也都喜欢。',
                  pinyin: 'Búdàn wǒ xǐhuan zhè běn shū, érqiě wǒ de péngyou yě dōu xǐhuan.',
                  meaning: 'Không chỉ tôi thích cuốn sách này mà bạn bè tôi cũng đều thích.'
                }
              ],
              examTrapVi: 'Chú ý vị trí chủ ngữ! Hai vế cùng chủ ngữ thì S đứng trước 不但; hai vế khác chủ ngữ thì S1 đứng sau 不但 và S2 đứng sau 而且.',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d9-g1-q1',
                  prompt: 'Chọn câu đúng vị trí chủ ngữ khi cùng 1 người:',
                  options: [
                    '不但她聪明，而且她很热情。',
                    '她不但聪明，而且很热情。',
                    '她聪明不但，而且很热情。',
                    '不但聪明她，而且很热情。'
                  ],
                  correctAnswer: '她不但聪明，而且很热情。',
                  explanationVi: 'Cùng một chủ ngữ 她 thì đặt 她 ở trước 不但.'
                },
                {
                  id: 'rm-hsk3-d9-g1-q2',
                  prompt: 'Từ nào thường kết hợp tự nhiên sau 而且?',
                  options: ['还 / 也', '就', '才', '先'],
                  correctAnswer: '还 / 也',
                  explanationVi: '而且还... hoặc 而且也... giúp câu văn nhấn mạnh ý tăng tiến mượt mà.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện viết câu ghép',
            description: 'Tập viết câu giới thiệu bạn bè hoặc quê hương sử dụng 不但...而且....',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk3-d10',
          dayNumber: 10,
          title: 'Giả thiết tình huống với 如果...就...',
          theme: 'Quyết định & lựa chọn',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d10-w1',
              hanzi: '决定',
              pinyin: 'juédìng',
              meaning: 'quyết định',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK3',
              category: 'Hành động',
              exampleSentence: '如果你决定了，就勇敢去做吧。',
              examplePinyin: 'Rúguǒ nǐ juédìng le, jiù yǒnggǎn qù zuò ba.',
              exampleMeaning: 'Nếu bạn đã quyết định rồi thì cứ mạnh dạn làm đi.',
              contextNotes: 'Cụm hay dùng: 做决定 (đưa ra quyết định).'
            },
            {
              id: 'rm-hsk3-d10-w2',
              hanzi: '选择',
              pinyin: 'xuǎnzé',
              meaning: 'lựa chọn',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK3',
              category: 'Hành động',
              exampleSentence: '如果换作是我，我会选择先学好基础。',
              examplePinyin: 'Rúguǒ huànzuò shì wǒ, wǒ huì xuǎnzé xiān xué hǎo jīchǔ.',
              exampleMeaning: 'Nếu đổi lại là tôi, tôi sẽ chọn học chắc nền tảng trước.',
              contextNotes: 'Thường đi với 做出选择 hoặc 选择题 (câu trắc nghiệm).'
            },
            {
              id: 'rm-hsk3-d10-w3',
              hanzi: '机会',
              pinyin: 'jīhuì',
              meaning: 'cơ hội',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Công việc & Học tập',
              exampleSentence: '如果有机会，我很想去上海工作一年。',
              examplePinyin: 'Rúguǒ yǒu jīhuì, wǒ hěn xiǎng qù Shànghǎi gōngzuò yì nián.',
              exampleMeaning: 'Nếu có cơ hội, tôi rất muốn đến Thượng Hải làm việc một năm.',
              contextNotes: 'Cụm quen thuộc: 抓住机会 (nắm bắt cơ hội), 错过机会 (bỏ lỡ cơ hội).'
            },
            {
              id: 'rm-hsk3-d10-w4',
              hanzi: '后悔',
              pinyin: 'hòuhuǐ',
              meaning: 'hối hận',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Cảm xúc',
              exampleSentence: '如果不认真准备，到时候你一定会后悔。',
              examplePinyin: 'Rúguǒ bú rènzhēn zhǔnbèi, dào shíhou nǐ yídìng huì hòuhuǐ.',
              exampleMeaning: 'Nếu không chuẩn bị nghiêm túc, đến lúc đó bạn nhất định sẽ hối hận.',
              contextNotes: 'Có thể ghép phó từ mức độ: 非常后悔.'
            },
            {
              id: 'rm-hsk3-d10-w5',
              hanzi: '提前',
              pinyin: 'tíqián',
              meaning: 'làm trước thời hạn, đến sớm',
              partOfSpeech: 'Động từ / Phó từ',
              hskLevel: 'HSK3',
              category: 'Thời gian',
              exampleSentence: '如果想买便宜机票，最好提前预订。',
              examplePinyin: 'Rúguǒ xiǎng mǎi piányi jīpiào, zuìhǎo tíqián yùdìng.',
              exampleMeaning: 'Nếu muốn mua vé máy bay rẻ, tốt nhất nên đặt trước.',
              contextNotes: 'Dùng nhiều trong công việc và đi lại: 提前出发, 提前通知.'
            },
            {
              id: 'rm-hsk3-d10-w6',
              hanzi: '迟到',
              pinyin: 'chídào',
              meaning: 'đến muộn, trễ giờ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Thời gian',
              exampleSentence: '再不快点走，我们开会就要迟到了。',
              examplePinyin: 'Zài bú kuài diǎn zǒu, wǒmen kāihuì jiù yào chídào le.',
              exampleMeaning: 'Không đi nhanh lên là chúng ta họp muộn mất.',
              contextNotes: 'Từ đối nghĩa hay gặp: 准时 (đúng giờ).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d10-g1',
              pattern: '如果 + Giả thiết (的话)，就 + Kết quả',
              title: 'Câu điều kiện giả thiết 如果...就...',
              explanationVi: 'Nêu một giả định chưa chắc đã xảy ra và kết quả tương ứng. Trong khẩu ngữ có thể thêm 的话 ở cuối vế 1 cho tự nhiên hơn.',
              examples: [
                {
                  hanzi: '如果明天下雨，我们就不去爬山了。',
                  pinyin: 'Rúguǒ míngtiān xiàyǔ, wǒmen jiù bú qù páshān le.',
                  meaning: 'Nếu ngày mai trời mưa thì chúng ta không đi leo núi nữa.'
                },
                {
                  hanzi: '如果你有不明白的地方，随时可以问我。',
                  pinyin: 'Rúguǒ nǐ yǒu bù míngbai de dìfang, suíshí kěyǐ wèn wǒ.',
                  meaning: 'Nếu bạn có chỗ nào chưa hiểu thì cứ hỏi tôi bất cứ lúc nào.'
                }
              ],
              examTrapVi: 'Chữ 就 ở vế sau luôn đứng sau chủ ngữ (đúng: 我们就不去; sai: 就我们不去).',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d10-g1-q1',
                  prompt: 'Chọn câu đúng vị trí chữ 就:',
                  options: [
                    '如果时间不够，就我们打车去。',
                    '如果时间不够，我们就打车去。',
                    '时间如果不够，打车就我们去。',
                    '就如果时间不够，我们打车去。'
                  ],
                  correctAnswer: '如果时间不够，我们就打车去。',
                  explanationVi: 'Phó từ 就 luôn đặt sau chủ ngữ 我们 và trước động từ.'
                },
                {
                  id: 'rm-hsk3-d10-g1-q2',
                  prompt: 'Trong khẩu ngữ, cụm nào có thể đặt cuối vế 如果 để câu mềm mại hơn?',
                  options: ['的时候', '的话', '以后', '以前'],
                  correctAnswer: '的话',
                  explanationVi: '如果...的话 là cấu trúc giả thiết rất phổ biến trong giao tiếp hằng ngày.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nghe tình huống',
            description: 'Nghe các câu đưa ra lời khuyên và phương án dự phòng với 如果...就....',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk3-d11',
          dayNumber: 11,
          title: 'Nêu điều kiện đủ với 只要...就...',
          theme: 'Mục tiêu & giải pháp',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d11-w1',
              hanzi: '成功',
              pinyin: 'chénggōng',
              meaning: 'thành công',
              partOfSpeech: 'Động từ / Tính từ',
              hskLevel: 'HSK3',
              category: 'Thành tựu',
              exampleSentence: '只要不放弃，总有一天会成功。',
              examplePinyin: 'Zhǐyào bú fàngqì, zǒng yǒu yì tiān huì chénggōng.',
              exampleMeaning: 'Chỉ cần không bỏ cuộc, nhất định sẽ có ngày thành công.',
              contextNotes: 'Trái nghĩa với 失败 (thất bại).'
            },
            {
              id: 'rm-hsk3-d11-w2',
              hanzi: '信心',
              pinyin: 'xìnxīn',
              meaning: 'sự tự tin, niềm tin',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Tâm lý',
              exampleSentence: '只要你对自己有信心，就能发挥好。',
              examplePinyin: 'Zhǐyào nǐ duì zìjǐ yǒu xìnxīn, jiù néng fāhuī hǎo.',
              exampleMeaning: 'Chỉ cần bạn tin vào bản thân thì sẽ thể hiện tốt thôi.',
              contextNotes: 'Thường đi với 有信心 hoặc 充满信心.'
            },
            {
              id: 'rm-hsk3-d11-w3',
              hanzi: '愿意',
              pinyin: 'yuànyì',
              meaning: 'sẵn lòng, đồng ý, bằng lòng',
              partOfSpeech: 'Động từ năng nguyện',
              hskLevel: 'HSK3',
              category: 'Thái độ',
              exampleSentence: '只要你愿意学，我可以教你。',
              examplePinyin: 'Zhǐyào nǐ yuànyì xué, wǒ kěyǐ jiāo nǐ.',
              exampleMeaning: 'Chỉ cần bạn chịu học, tôi có thể dạy bạn.',
              contextNotes: 'Nhấn mạnh sự tự nguyện từ trong lòng.'
            },
            {
              id: 'rm-hsk3-d11-w4',
              hanzi: '解决',
              pinyin: 'jiějué',
              meaning: 'giải quyết',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Công việc',
              exampleSentence: '只要大家一起努力，这个问题一定能解决。',
              examplePinyin: 'Zhǐyào dàjiā yìqǐ nǔlì, zhège wèntí yídìng néng jiějué.',
              exampleMeaning: 'Chỉ cần mọi người cùng nỗ lực, vấn đề này chắc chắn giải quyết được.',
              contextNotes: 'Đi với 问题 (vấn đề), 困难 (khó khăn), 矛盾 (mâu thuẫn).'
            },
            {
              id: 'rm-hsk3-d11-w5',
              hanzi: '办法',
              pinyin: 'bànfǎ',
              meaning: 'biện pháp, cách giải quyết',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK3',
              category: 'Công việc',
              exampleSentence: '别着急，我们肯定能想出办法。',
              examplePinyin: 'Bié zháojí, wǒmen kěndìng néng xiǎng chū bànfǎ.',
              exampleMeaning: 'Đừng vội, chúng ta chắc chắn nghĩ ra cách thôi.',
              contextNotes: 'Cụm hay dùng: 想办法 (nghĩ cách), 没办法 (hết cách).'
            },
            {
              id: 'rm-hsk3-d11-w6',
              hanzi: '容易',
              pinyin: 'róngyì',
              meaning: 'dễ dàng',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Đánh giá',
              exampleSentence: '只要多听多说，汉字其实也没那么难。',
              examplePinyin: 'Zhǐyào duō tīng duō shuō, Hànzì qíshí yě méi nàme nán.',
              exampleMeaning: 'Chỉ cần nghe nói nhiều, chữ Hán thực ra cũng không khó đến thế.',
              contextNotes: 'Thường đối lập với 困难 hoặc 难.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d11-g1',
              pattern: '只要 + Điều kiện đủ，(S) + 就 + Kết quả',
              title: 'Điều kiện đủ với 只要...就...',
              explanationVi: 'Chỉ cần đạt được điều kiện sau 只要 là kết quả ở vế sau sẽ xảy ra. Khác với 如果 (chỉ giả định), 只要 nhấn mạnh rằng điều kiện đó là đủ để tạo ra kết quả.',
              examples: [
                {
                  hanzi: '只要坚持每天背十个词，一年就能掌握很多词汇。',
                  pinyin: 'Zhǐyào jiānchí měitiān bèi shí gè cí, yì nián jiù néng zhǎngwò hěn duō cíhuì.',
                  meaning: 'Chỉ cần kiên trì mỗi ngày học mười từ, một năm là nắm được rất nhiều từ vựng.'
                },
                {
                  hanzi: '只要你提前通知我，我就去机场接你。',
                  pinyin: 'Zhǐyào nǐ tíqián tōngzhī wǒ, wǒ jiù qù jīchǎng jiē nǐ.',
                  meaning: 'Chỉ cần bạn báo trước, tôi sẽ ra sân bay đón bạn.'
                }
              ],
              examTrapVi: 'Đừng nhầm 只要...就... (chỉ cần... là...) với 只有...才... (chỉ có... mới...). Trong đề thi HSK 3, luôn nhớ cặp cố định 只要 đi với 就.',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d11-g1-q1',
                  prompt: 'Điền từ nối đúng cặp: "___你愿意帮我，问题___能很快解决。"',
                  options: ['只有...就', '只要...才', '只要...就', '如果...才'],
                  correctAnswer: '只要...就',
                  explanationVi: '只要 luôn kết hợp cố định với 就.'
                },
                {
                  id: 'rm-hsk3-d11-g1-q2',
                  prompt: 'Câu nào thể hiện đúng sắc thái của 只要...就...?',
                  options: [
                    '只要下雨，我们就不能去野餐。',
                    '只要认真准备，考试就一定能通过。',
                    '只要昨天没来，我就很担心。',
                    '只要他很忙，我们就吃饭。'
                  ],
                  correctAnswer: '只要认真准备，考试就一定能通过。',
                  explanationVi: '只要 nêu điều kiện cần thiết/đủ để đạt kết quả mong muốn ở vế 就.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Nghe hội thoại mẫu',
            description: 'Luyện nghe cách trao đổi giải pháp công việc và động viên đồng đội.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk3-d12',
          dayNumber: 12,
          title: 'Nhấn mạnh bất ngờ với 连...都/也...',
          theme: 'Ngạc nhiên & phản xạ tự nhiên',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk3-d12-w1',
              hanzi: '几乎',
              pinyin: 'jīhū',
              meaning: 'hầu như, gần như',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK3',
              category: 'Mức độ',
              exampleSentence: '他忙得几乎连吃饭的时间都没有。',
              examplePinyin: 'Tā máng de jīhū lián chīfàn de shíjiān dōu méiyǒu.',
              exampleMeaning: 'Anh ấy bận đến mức hầu như ngay cả thời gian ăn cơm cũng không có.',
              contextNotes: 'Thường đi kèm 都, 没, 不 để chỉ mức độ gần 100%.'
            },
            {
              id: 'rm-hsk3-d12-w2',
              hanzi: '突然',
              pinyin: 'tūrán',
              meaning: 'đột nhiên, bỗng nhiên',
              partOfSpeech: 'Tính từ / Phó từ',
              hskLevel: 'HSK3',
              category: 'Thời gian',
              exampleSentence: '昨天停电了，连电梯都突然停了下来。',
              examplePinyin: 'Zuótiān tíngdiàn le, lián diàntī dōu tūrán tíng le xiàlái.',
              exampleMeaning: 'Hôm qua mất điện, ngay cả thang máy cũng đột nhiên dừng lại.',
              contextNotes: 'Có thể làm định ngữ: 突然的变化 (sự thay đổi bất ngờ).'
            },
            {
              id: 'rm-hsk3-d12-w3',
              hanzi: '提醒',
              pinyin: 'tíxǐng',
              meaning: 'nhắc nhở',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Giao tiếp',
              exampleSentence: '幸亏你提醒我，我连钥匙都差点忘了拿。',
              examplePinyin: 'Xìngkuī nǐ tíxǐng wǒ, wǒ lián yàoshi dōu chàdiǎn wàng le ná.',
              exampleMeaning: 'May mà bạn nhắc, ngay cả chìa khóa tôi cũng suýt quên cầm.',
              contextNotes: 'Mẫu câu quen thuộc: 提醒某人做某事.'
            },
            {
              id: 'rm-hsk3-d12-w4',
              hanzi: '简单',
              pinyin: 'jiǎndān',
              meaning: 'đơn giản',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK3',
              category: 'Đánh giá',
              exampleSentence: '这道题连小孩子都会做，非常简单。',
              examplePinyin: 'Zhè dào tí lián xiǎo háizi dōu huì zuò, fēicháng jiǎndān.',
              exampleMeaning: 'Câu này ngay cả trẻ con cũng làm được, rất đơn giản.',
              contextNotes: 'Đối lập với 复杂 (phức tạp).'
            },
            {
              id: 'rm-hsk3-d12-w5',
              hanzi: '相信',
              pinyin: 'xiāngxìn',
              meaning: 'tin tưởng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Tâm lý',
              exampleSentence: '连他自己都不相信能跑完马拉松。',
              examplePinyin: 'Lián tā zìjǐ dōu bù xiāngxìn néng pǎo wán mǎlāsōng.',
              exampleMeaning: 'Ngay cả chính anh ấy cũng không tin mình chạy hết được marathon.',
              contextNotes: 'Dùng được cho cả người và sự việc.'
            },
            {
              id: 'rm-hsk3-d12-w6',
              hanzi: '理解',
              pinyin: 'lǐjiě',
              meaning: 'hiểu, thông cảm',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK3',
              category: 'Nhận thức',
              exampleSentence: '你说得太专业了，我连一半也没理解。',
              examplePinyin: 'Nǐ shuō de tài zhuānyè le, wǒ lián yíbàn yě méi lǐjiě.',
              exampleMeaning: 'Bạn nói chuyên môn quá, tôi ngay cả một nửa cũng chưa hiểu.',
              contextNotes: 'Sắc thái sâu hơn 懂, chỉ sự thấu hiểu hoặc cảm thông.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk3-d12-g1',
              pattern: '连 + Đối tượng cực đoan + 都 / 也 + Vị ngữ',
              title: 'Câu nhấn mạnh 连...都/也...',
              explanationVi: 'Dùng để nhấn mạnh một trường hợp bất ngờ hoặc cực đoan nhất ("ngay cả... cũng..."). Thường nêu ví dụ dễ nhất/cơ bản nhất mà cũng không làm được, hoặc người ít khả năng nhất mà cũng làm được.',
              examples: [
                {
                  hanzi: '他今天太忙了，连午饭都没吃。',
                  pinyin: 'Tā jīntiān tài máng le, lián wǔfàn dōu méi chī.',
                  meaning: 'Hôm nay anh ấy bận quá, ngay cả bữa trưa cũng chưa ăn.'
                },
                {
                  hanzi: '这件事连我奶奶都知道了。',
                  pinyin: 'Zhè jiàn shì lián wǒ nǎinai dōu zhīdào le.',
                  meaning: 'Chuyện này ngay cả bà nội tôi cũng biết rồi.'
                }
              ],
              examTrapVi: 'Bắt buộc phải có 都 hoặc 也 đi kèm sau thành phần được nhấn mạnh. Không nói "连他知道" mà phải nói "连他都知道".',
              quickQuiz: [
                {
                  id: 'rm-hsk3-d12-g1-q1',
                  prompt: 'Điền từ đúng để hoàn thành câu nhấn mạnh: "我太累了，___说话___不想说。"',
                  options: ['连...都', '越...越', '只要...就', '不但...而且'],
                  correctAnswer: '连...都',
                  explanationVi: 'Nhấn mạnh mức độ mệt đến cực điểm ("ngay cả nói cũng không muốn") nên dùng 连...都.'
                },
                {
                  id: 'rm-hsk3-d12-g1-q2',
                  prompt: 'Chọn câu đúng ngữ pháp:',
                  options: [
                    '他连自己的名字忘了。',
                    '他连自己的名字都忘了。',
                    '他都连自己的名字忘了。',
                    '他自己的名字连都忘了。'
                  ],
                  correctAnswer: '他连自己的名字都忘了。',
                  explanationVi: 'Phải có 都/也 đứng sau đối tượng đặt giữa 连...都.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Thi thử tổng hợp',
            description: 'Kiểm tra phản xạ đọc hiểu và ngữ pháp toàn diện cuối chặng HSK 3.',
            targetTab: 'exam'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk3-m3-cp',
        title: 'Kiểm tra cột mốc 3 — HSK 3',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk3-m3-cp-q1',
            prompt: 'Chọn câu đúng khi chủ ngữ hai vế giống nhau:',
            options: [
              '不但这里风景美，而且空气好。',
              '这里不但风景美，而且空气好。',
              '这里风景不但美，而且空气好。',
              '不但空气好，这里风景而且美。'
            ],
            correctAnswer: '这里不但风景美，而且空气好。',
            explanationVi: 'Chủ đề chung 这里 đứng ở đầu trước 不但.'
          },
          {
            id: 'rm-hsk3-m3-cp-q2',
            prompt: 'Điền cặp liên từ phù hợp: "___明天天气好，我们___去公园散步。"',
            options: ['如果...就', '不但...而且', '连...都', '越来越...'],
            correctAnswer: '如果...就',
            explanationVi: 'Nêu giả thiết tương lai và kết quả dự kiến dùng 如果...就.'
          },
          {
            id: 'rm-hsk3-m3-cp-q3',
            prompt: 'Chọn cặp từ chuẩn nghĩa "chỉ cần... là...":',
            options: ['只要...才', '只有...就', '只要...就', '因为...就'],
            correctAnswer: '只要...就',
            explanationVi: '只要 đi cố định với 就 để diễn đạt điều kiện đủ.'
          },
          {
            id: 'rm-hsk3-m3-cp-q4',
            prompt: 'Hoàn thành câu nhấn mạnh: "这道题太简单了，___一年级学生___会做。"',
            options: ['连...也', '越...越', '如果...就', '对...很'],
            correctAnswer: '连...也',
            explanationVi: '连...也/都 dùng nhấn mạnh trường hợp bất ngờ hoặc điển hình nhất.'
          },
          {
            id: 'rm-hsk3-m3-cp-q5',
            prompt: 'Từ nào có nghĩa "nhắc nhở"?',
            options: ['决定', '选择', '提醒', '相信'],
            correctAnswer: '提醒',
            explanationVi: '提醒 nghĩa là nhắc nhở để ai đó không quên hoặc lưu ý.'
          }
        ]
      }
    }
  ]
};

export const HSK4_ROADMAP_TRACK: RoadmapTrack = {
  level: 'HSK4',
  title: 'Lộ trình HSK 4 (HSK 3.0)',
  subtitle: 'Làm chủ câu phức, lập luận sắc bén và đọc hiểu trôi chảy các chủ đề xã hội, công sở và học thuật',
  hsk30TargetVocab: '~1.000 từ mới (HSK 3.0)',
  accentColor: '#8B5CF6',
  milestones: [
    {
      id: 'rm-hsk4-m1',
      order: 1,
      title: 'Cột mốc 1: Lập luận điều kiện, nhân quả & đối chiếu',
      summary: 'Chinh phục 既然...就..., 不管...都..., 无论...都... và 尽管...还是... để bảo vệ quan điểm rõ ràng.',
      days: [
        {
          id: 'rm-hsk4-d1',
          dayNumber: 1,
          title: 'Suy luận từ thực tế đã có với 既然...就...',
          theme: 'Trách nhiệm & cam kết công việc',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d1-w1',
              hanzi: '既然',
              pinyin: 'jìrán',
              meaning: 'đã... (vì sự thật là...)',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '既然你已经答应了，就应该按时完成。',
              examplePinyin: 'Jìrán nǐ yǐjīng dāying le, jiù yīnggāi ànshí wánchéng.',
              exampleMeaning: 'Đã đồng ý rồi thì bạn nên hoàn thành đúng hạn.',
              contextNotes: 'Nêu sự thật đã biết làm căn cứ đưa ra kết luận.'
            },
            {
              id: 'rm-hsk4-d1-w2',
              hanzi: '承诺',
              pinyin: 'chéngnuò',
              meaning: 'cam kết, hứa hẹn',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Công việc',
              exampleSentence: '他向客户做出了非常明确的承诺。',
              examplePinyin: 'Tā xiàng kèhù zuòchū le fēicháng míngquè de chéngnuò.',
              exampleMeaning: 'Anh ấy đã đưa ra cam kết rất rõ ràng với khách hàng.',
              contextNotes: 'Trang trọng hơn 答应, hay dùng trong công việc và hợp đồng.'
            },
            {
              id: 'rm-hsk4-d1-w3',
              hanzi: '负责',
              pinyin: 'fùzé',
              meaning: 'chịu trách nhiệm, phụ trách',
              partOfSpeech: 'Động từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Công việc',
              exampleSentence: '既然由你负责这个项目，团队都会配合你。',
              examplePinyin: 'Jìrán yóu nǐ fùzé zhège xiàngmù, tuánduì dōu huì pèihé nǐ.',
              exampleMeaning: 'Đã do bạn phụ trách dự án này thì cả nhóm đều sẽ phối hợp với bạn.',
              contextNotes: 'Cụm hay gặp: 负责人 (người phụ trách), 认真负责.'
            },
            {
              id: 'rm-hsk4-d1-w4',
              hanzi: '推迟',
              pinyin: 'tuīchí',
              meaning: 'hoãn lại, dời lịch',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Thời gian',
              exampleSentence: '由于时间冲突，会议不得不推迟到下周。',
              examplePinyin: 'Yóuyú shíjiān chōngtū, huìyì bùdébù tuīchí dào xià zhōu.',
              exampleMeaning: 'Do trùng lịch, cuộc họp đành phải hoãn sang tuần sau.',
              contextNotes: 'Trái nghĩa với 提前.'
            },
            {
              id: 'rm-hsk4-d1-w5',
              hanzi: '承担',
              pinyin: 'chéngdān',
              meaning: 'gánh vác, đảm nhận',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Công việc',
              exampleSentence: '成年人要学会承担自己的责任。',
              examplePinyin: 'Chéngniánrén yào xuéhuì chéngdān zìjǐ de zérèn.',
              exampleMeaning: 'Người trưởng thành phải học cách gánh vác trách nhiệm của mình.',
              contextNotes: 'Thường đi với 责任 (trách nhiệm), 费用 (chi phí), 风险 (rủi ro).'
            },
            {
              id: 'rm-hsk4-d1-w6',
              hanzi: '态度',
              pinyin: 'tàidu',
              meaning: 'thái độ',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '面对批评时，保持冷静的态度非常重要。',
              examplePinyin: 'Miànduì pīpíng shí, bǎochí lěngjìng de tàidu fēicháng zhòngyào.',
              exampleMeaning: 'Khi đối diện với lời phê bình, giữ thái độ bình tĩnh rất quan trọng.',
              contextNotes: 'Hay ghép với 工作态度, 服务态度.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d1-g1',
              pattern: '既然 + Sự thật đã biết，(S) + 就 / 也 / 还 + Kết luận',
              title: 'Suy luận hợp lý với 既然...就...',
              explanationVi: 'Khác với 因为 (giải thích nguyên nhân thuần túy), 既然 nhắc lại một sự việc đã rõ hoặc vừa được đối phương thừa nhận, từ đó rút ra lời khuyên, yêu cầu hoặc kết luận logic.',
              examples: [
                {
                  hanzi: '既然大家都同意了，我们就立刻开始执行吧。',
                  pinyin: 'Jìrán dàjiā dōu tóngyì le, wǒmen jiù lìkè kāishǐ zhíxíng ba.',
                  meaning: 'Đã mọi người đều đồng ý rồi thì chúng ta bắt đầu triển khai ngay đi.'
                },
                {
                  hanzi: '既然你不喜欢这条路线，我们也可以换一条。',
                  pinyin: 'Jìrán nǐ bù xǐhuan zhè tiáo lùxiàn, wǒmen yě kěyǐ huàn yì tiáo.',
                  meaning: 'Đã không thích lộ trình này thì chúng ta cũng có thể đổi sang đường khác.'
                }
              ],
              examTrapVi: 'Không dùng 既然 cho điều chưa xảy ra hoặc giả thiết mơ hồ (đó là chức năng của 如果).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d1-g1-q1',
                  prompt: 'Điền liên từ hợp lý nhất: "___下周就要考试了，这几天你就别熬夜了。"',
                  options: ['既然', '即使', '不管', '与其'],
                  correctAnswer: '既然',
                  explanationVi: 'Sự thật tuần sau thi đã rõ nên dùng 既然 để suy ra lời khuyên 就别熬夜了.'
                },
                {
                  id: 'rm-hsk4-d1-g1-q2',
                  prompt: 'Từ nào thường đi với 既然 ở vế sau?',
                  options: ['但是', '就', '还是', '而且'],
                  correctAnswer: '就',
                  explanationVi: 'Cặp cấu trúc cố định là 既然...就....'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nhập vai công sở',
            description: 'Thực hành trao đổi phân công dự án và nhắc nhở cam kết bằng 既然...就....',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        },
        {
          id: 'rm-hsk4-d2',
          dayNumber: 2,
          title: 'Khẳng định không đổi với 不管...都...',
          theme: 'Vượt qua áp lực & nguyên tắc',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d2-w1',
              hanzi: '克服',
              pinyin: 'kèfú',
              meaning: 'khắc phục, vượt qua',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Phát triển bản thân',
              exampleSentence: '不管遇到什么难题，他都能想办法克服。',
              examplePinyin: 'Bùguǎn yùdào shénme nántí, tā dōu néng xiǎng bànfǎ kèfú.',
              exampleMeaning: 'Bất kể gặp câu hỏi khó nào, anh ấy đều nghĩ cách vượt qua được.',
              contextNotes: 'Thường đi với 困难, 缺点, 恐惧 (nỗi sợ).'
            },
            {
              id: 'rm-hsk4-d2-w2',
              hanzi: '面对',
              pinyin: 'miànduì',
              meaning: 'đối mặt với',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Thái độ',
              exampleSentence: '我们要学会勇敢地面对生活中的挑战。',
              examplePinyin: 'Wǒmen yào xuéhuì yǒnggǎn de miànduì shēnghuó zhōng de tiǎozhàn.',
              exampleMeaning: 'Chúng ta cần học cách dũng cảm đối mặt với thử thách trong cuộc sống.',
              contextNotes: 'Cụm hay gặp: 面对现实 (đối mặt thực tế), 面对压力.'
            },
            {
              id: 'rm-hsk4-d2-w3',
              hanzi: '压力',
              pinyin: 'yālì',
              meaning: 'áp lực',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Tâm lý',
              exampleSentence: '不管工作压力有多大，也要注意休息。',
              examplePinyin: 'Bùguǎn gōngzuò yālì yǒu duō dà, yě yào zhùyì xiūxi.',
              exampleMeaning: 'Bất kể áp lực công việc lớn đến đâu cũng phải chú ý nghỉ ngơi.',
              contextNotes: 'Hay dùng với 缓解压力 (giảm áp lực), 心理压力.'
            },
            {
              id: 'rm-hsk4-d2-w4',
              hanzi: '困难',
              pinyin: 'kùnnan',
              meaning: 'khó khăn',
              partOfSpeech: 'Danh từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Đời sống',
              exampleSentence: '再大的困难只要坚持下去，总能看到希望。',
              examplePinyin: 'Zài dà de kùnnan zhǐyào jiānchí xiàqù, zǒng néng kàn dào xīwàng.',
              exampleMeaning: 'Khó khăn lớn đến mấy chỉ cần kiên trì thì rồi cũng thấy hy vọng.',
              contextNotes: 'Thường đi với 克服困难, 遇到困难.'
            },
            {
              id: 'rm-hsk4-d2-w5',
              hanzi: '坚决',
              pinyin: 'jiānjué',
              meaning: 'kiên quyết, dứt khoát',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'Thái độ',
              exampleSentence: '不管别人怎么说，她的决定都非常坚决。',
              examplePinyin: 'Bùguǎn biérén zěnme shuō, tā de juédìng dōu fēicháng jiānjué.',
              exampleMeaning: 'Bất kể người khác nói gì, quyết định của cô ấy đều rất dứt khoát.',
              contextNotes: 'Nhấn mạnh thái độ không dao động.'
            },
            {
              id: 'rm-hsk4-d2-w6',
              hanzi: '规则',
              pinyin: 'guīzé',
              meaning: 'quy tắc, luật lệ',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Xã hội',
              exampleSentence: '不管是谁，都必须遵守公司的规则。',
              examplePinyin: 'Bùguǎn shì shéi, dōu bìxū zūnshǒu gōngsī de guīzé.',
              exampleMeaning: 'Bất kể là ai cũng đều phải tuân thủ quy tắc công ty.',
              contextNotes: 'Cụm đi kèm quen thuộc: 遵守规则 (tuân thủ quy tắc).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d2-g1',
              pattern: '不管 + Đại từ nghi vấn / Lựa chọn (A还是B)，S + 都 / 也 + Kết quả',
              title: 'Bất kể hoàn cảnh nào với 不管...都...',
              explanationVi: 'Dùng trong cả khẩu ngữ lẫn văn viết thông dụng để nói kết quả phía sau không thay đổi dù điều kiện phía trước ra sao. Phía sau 不管 bắt buộc phải có từ nghi vấn (谁, 什么, 怎么, 多...) hoặc lựa chọn (A还是B, 正反).',
              examples: [
                {
                  hanzi: '不管刮风还是下雨，他每天早上都去跑步。',
                  pinyin: 'Bùguǎn guāfēng háishi xiàyǔ, tā měitiān zǎoshang dōu qù pǎobù.',
                  meaning: 'Bất kể gió hay mưa, sáng nào anh ấy cũng đi chạy bộ.'
                },
                {
                  hanzi: '不管你同不同意，我都会把话说清楚。',
                  pinyin: 'Bùguǎn nǐ tóng bù tóngyì, wǒ dōu huì bǎ huà shuō qīngchu.',
                  meaning: 'Bất kể bạn có đồng ý hay không, tôi đều sẽ nói rõ mọi chuyện.'
                }
              ],
              examTrapVi: 'Không được đặt một khẳng định đơn lẻ sau 不管 (sai: 不管下雨，我都去; đúng: 不管下不下雨，我都去).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d2-g1-q1',
                  prompt: 'Chọn câu đúng ngữ pháp với 不管:',
                  options: [
                    '不管困难，我们都会完成。',
                    '不管遇到什么困难，我们都会完成。',
                    '不管遇到困难，我们就完成。',
                    '如果不管遇到困难，我都完成。'
                  ],
                  correctAnswer: '不管遇到什么困难，我们都会完成。',
                  explanationVi: 'Sau 不管 phải có yếu tố nghi vấn (什么) hoặc lựa chọn, vế sau dùng 都/也.'
                },
                {
                  id: 'rm-hsk4-d2-g1-q2',
                  prompt: 'Điền từ phù hợp: "不管去不去，你___要提前告诉我。"',
                  options: ['就', '都', '还', '才'],
                  correctAnswer: '都',
                  explanationVi: 'Cặp cấu trúc chuẩn là 不管...都....'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nghe HSK 4',
            description: 'Lắng nghe bài nói ngắn về cách cân bằng áp lực công việc và cuộc sống.',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk4-d3',
          dayNumber: 3,
          title: 'Khẳng định trang trọng bằng 无论...都...',
          theme: 'Sự nghiệp & giá trị bản thân',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d3-w1',
              hanzi: '无论',
              pinyin: 'wúlùn',
              meaning: 'bất luận, dù cho',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '无论在哪个行业，诚信都是最宝贵的。',
              examplePinyin: 'Wúlùn zài nǎge hángyè, chéngxìn dōu shì zuì bǎoguì de.',
              exampleMeaning: 'Bất luận ở ngành nghề nào, chữ tín đều là điều quý giá nhất.',
              contextNotes: 'Cùng nghĩa với 不管 nhưng sắc thái văn viết, trang trọng hơn.'
            },
            {
              id: 'rm-hsk4-d3-w2',
              hanzi: '职业',
              pinyin: 'zhíyè',
              meaning: 'nghề nghiệp',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Sự nghiệp',
              exampleSentence: '无论选择什么职业，都需要不断学习。',
              examplePinyin: 'Wúlùn xuǎnzé shénme zhíyè, dōu xūyào búduàn xuéxí.',
              exampleMeaning: 'Dù chọn nghề nghiệp nào cũng đều cần không ngừng học hỏi.',
              contextNotes: 'Thường đi với 职业规划 (định hướng nghề nghiệp).'
            },
            {
              id: 'rm-hsk4-d3-w3',
              hanzi: '追求',
              pinyin: 'zhuīqiú',
              meaning: 'theo đuổi (lý tưởng, mục tiêu)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Sự nghiệp',
              exampleSentence: '年轻人应该勇敢追求自己的梦想。',
              examplePinyin: 'Niánqīngrén yīnggāi yǒnggǎn zhuīqiú zìjǐ de mèngxiǎng.',
              exampleMeaning: 'Người trẻ nên dũng cảm theo đuổi ước mơ của mình.',
              contextNotes: 'Dùng với 梦想, 目标, 完美 (sự hoàn hảo).'
            },
            {
              id: 'rm-hsk4-d3-w4',
              hanzi: '理想',
              pinyin: 'lǐxiǎng',
              meaning: 'lý tưởng',
              partOfSpeech: 'Danh từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Sự nghiệp',
              exampleSentence: '这份工作离我家很近，非常理想。',
              examplePinyin: 'Zhè fèn gōngzuò lí wǒ jiā hěn jìn, fēicháng lǐxiǎng.',
              exampleMeaning: 'Công việc này rất gần nhà tôi, vô cùng lý tưởng.',
              contextNotes: 'Danh từ là ước mơ/lý tưởng; tính từ là hoàn hảo, vừa ý.'
            },
            {
              id: 'rm-hsk4-d3-w5',
              hanzi: '目标',
              pinyin: 'mùbiāo',
              meaning: 'mục tiêu',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Sự nghiệp',
              exampleSentence: '只有定下清晰的目标，才能走得更远。',
              examplePinyin: 'Zhǐyǒu dìng xià qīngxī de mùbiāo, cái néng zǒu de gèng yuǎn.',
              exampleMeaning: 'Chỉ khi đặt ra mục tiêu rõ ràng mới có thể đi xa hơn.',
              contextNotes: 'Cụm đi kèm: 实现目标 (đạt được mục tiêu).'
            },
            {
              id: 'rm-hsk4-d3-w6',
              hanzi: '价值',
              pinyin: 'jiàzhí',
              meaning: 'giá trị',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Xã hội',
              exampleSentence: '无论收入高低，每份诚实的工作都有价值。',
              examplePinyin: 'Wúlùn shōurù gāodī, měi fèn chéngshí de gōngzuò dōu yǒu jiàzhí.',
              exampleMeaning: 'Bất luận thu nhập cao hay thấp, công việc chân chính nào cũng đều có giá trị.',
              contextNotes: 'Cụm hay gặp: 有价值 (có giá trị), 创造价值.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d3-g1',
              pattern: '无论 + (Đại từ nghi vấn / A还是B)，都 / 也 / 总 + Kết quả',
              title: 'Cấu trúc văn viết trang trọng 无论...都...',
              explanationVi: 'Tương đương với 不管...都... nhưng mang sắc thái nghiêm túc, thích hợp cho bài viết, thuyết trình hoặc phát biểu. Sau 无论 thường dùng 还是, 是否, 多么, 什么, 哪里...',
              examples: [
                {
                  hanzi: '无论结果是否令人满意，我们都要感谢团队的付出。',
                  pinyin: 'Wúlùn jiéguǒ shìfǒu lìng rén mǎnyì, wǒmen dōu yào gǎnxiè tuánduì de fùchū.',
                  meaning: 'Dù kết quả có làm hài lòng hay không, chúng ta đều cần cảm ơn đóng góp của cả nhóm.'
                },
                {
                  hanzi: '无论何时何地，安全始终是第一位的。',
                  pinyin: 'Wúlùn héshí hédì, ānquán shǐzhōng shì dì-yī wèi de.',
                  meaning: 'Bất luận lúc nào ở đâu, an toàn luôn được đặt lên hàng đầu.'
                }
              ],
              examTrapVi: 'Trong bài điền từ HSK 4, 无论 thường ưu tiên kết hợp với các cụm trang trọng như 是否, 如何, 何时 thay vì cụm khẩu ngữ quá suồng sã.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d3-g1-q1',
                  prompt: 'Hoàn thành câu văn viết: "___环境如何变化，公司___坚持创新。"',
                  options: ['无论...都', '既然...就', '虽然...就', '与其...不如'],
                  correctAnswer: '无论...都',
                  explanationVi: 'Với 如何 (như thế nào), dùng cặp 无论...都 để nhấn mạnh tính nhất quán.'
                },
                {
                  id: 'rm-hsk4-d3-g1-q2',
                  prompt: 'Từ nào phù hợp nhất đi với 无论 ở vế điều kiện?',
                  options: ['是否', '因为', '所以', '而且'],
                  correctAnswer: '是否',
                  explanationVi: '是否 là cụm lựa chọn có/không rất chuẩn mực sau 无论.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện viết đoạn luận ngắn',
            description: 'Viết đoạn văn 5 câu nêu quan điểm nghề nghiệp sử dụng 无论...都....',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk4-d4',
          dayNumber: 4,
          title: 'Diễn đạt nhượng bộ thực tế với 尽管...还是...',
          theme: 'Ưu nhược điểm & động viên',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d4-w1',
              hanzi: '尽管',
              pinyin: 'jǐnguǎn',
              meaning: 'mặc dù, tuy rằng',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '尽管天气不太好，大家还是按时出发了。',
              examplePinyin: 'Jǐnguǎn tiānqì bú tài hǎo, dàjiā háishi ànshí chūfā le.',
              exampleMeaning: 'Mặc dù thời tiết không đẹp lắm, mọi người vẫn xuất phát đúng giờ.',
              contextNotes: 'Mang nghĩa nhượng bộ mạnh hơn 虽然, thường đi kèm 还是/但是/却.'
            },
            {
              id: 'rm-hsk4-d4-w2',
              hanzi: '失望',
              pinyin: 'shīwàng',
              meaning: 'thất vọng',
              partOfSpeech: 'Tính từ / Động từ',
              hskLevel: 'HSK4',
              category: 'Cảm xúc',
              exampleSentence: '尽管这次结果让人失望，我们也不能灰心。',
              examplePinyin: 'Jǐnguǎn zhè cì jiéguǒ ràng rén shīwàng, wǒmen yě bù néng huīxīn.',
              exampleMeaning: 'Mặc dù kết quả lần này khiến người ta thất vọng, chúng ta cũng không được nản lòng.',
              contextNotes: 'Hay dùng mẫu câu: 对...感到失望.'
            },
            {
              id: 'rm-hsk4-d4-w3',
              hanzi: '缺点',
              pinyin: 'quēdiǎn',
              meaning: 'khuyết điểm, nhược điểm',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Đánh giá',
              exampleSentence: '每个人都有缺点，关键是要愿意改进。',
              examplePinyin: 'Měi gè rén dōu yǒu quēdiǎn, guānjiàn shì yào yuànyì gǎijìn.',
              exampleMeaning: 'Ai cũng có khuyết điểm, quan trọng là sẵn lòng sửa đổi.',
              contextNotes: 'Đối lập với 优点 (ưu điểm).'
            },
            {
              id: 'rm-hsk4-d4-w4',
              hanzi: '优点',
              pinyin: 'yōudiǎn',
              meaning: 'ưu điểm, điểm mạnh',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Đánh giá',
              exampleSentence: '尽管这款手机有点贵，但它的优点非常明显。',
              examplePinyin: 'Jǐnguǎn zhè kuǎn shǒujī yǒudiǎn guì, dàn tā de yōudiǎn fēicháng míngxiǎn.',
              exampleMeaning: 'Mặc dù mẫu điện thoại này hơi đắt, nhưng ưu điểm của nó rất rõ ràng.',
              contextNotes: 'Rất hữu ích khi phỏng vấn hoặc đánh giá sản phẩm.'
            },
            {
              id: 'rm-hsk4-d4-w5',
              hanzi: '鼓励',
              pinyin: 'gǔlì',
              meaning: 'khích lệ, động viên',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '父母的鼓励给了我很大的勇气。',
              examplePinyin: 'Fùmǔ de gǔlì gěi le wǒ hěn dà de yǒngqì.',
              exampleMeaning: 'Lời động viên của bố mẹ đã tiếp cho tôi rất nhiều dũng khí.',
              contextNotes: 'Dùng trong học tập, nuôi dạy con và quản lý đội nhóm.'
            },
            {
              id: 'rm-hsk4-d4-w6',
              hanzi: '自信',
              pinyin: 'zìxìn',
              meaning: 'tự tin',
              partOfSpeech: 'Tính từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Tâm lý',
              exampleSentence: '尽管第一次上台演讲，她还是表现得很自信。',
              examplePinyin: 'Jǐnguǎn dì-yī cì shàngtái yǎnjiǎng, tā háishi biǎoxiàn de hěn zìxìn.',
              exampleMeaning: 'Mặc dù lần đầu lên sân khấu thuyết trình, cô ấy vẫn thể hiện rất tự tin.',
              contextNotes: 'Thường đi với 充满自信 (tràn đầy tự tin).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d4-g1',
              pattern: '尽管 + Sự thật trái chiều，S + 还是 / 但是 / 却 + Kết quả',
              title: 'Nhượng bộ mạnh với 尽管...还是...',
              explanationVi: 'Dùng để thừa nhận một sự thật có thể gây cản trở (vế 1), nhưng nhấn mạnh hành động hoặc kết quả ở vế 2 vẫn diễn ra trái ngược với dự đoán thông thường.',
              examples: [
                {
                  hanzi: '尽管已经很晚了，他还是在办公室加班。',
                  pinyin: 'Jǐnguǎn yǐjīng hěn wǎn le, tā háishi zài bàngōngshì jiābān.',
                  meaning: 'Mặc dù đã rất muộn rồi, anh ấy vẫn đang tăng ca ở văn phòng.'
                },
                {
                  hanzi: '尽管经验不足，但她的学习能力非常强。',
                  pinyin: 'Jǐnguǎn jīngyàn bùzú, dàn tā de xuéxí nénglì fēicháng qiáng.',
                  meaning: 'Mặc dù kinh nghiệm còn thiếu, nhưng khả năng học hỏi của cô ấy rất mạnh.'
                }
              ],
              examTrapVi: 'Đừng nhầm 尽管 (mặc dù — sự thật đã có) với 即使 (cho dù — giả thiết chưa chắc xảy ra). Cả hai nhìn khá giống cấu trúc nhưng khác hẳn bản chất thực tế vs giả định.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d4-g1-q1',
                  prompt: 'Điền từ đúng cho sự việc đã xảy ra: "___路很滑，他___骑车准时到了公司。"',
                  options: ['即使...也', '尽管...还是', '不管...都', '既然...就'],
                  correctAnswer: '尽管...还是',
                  explanationVi: 'Sự việc đường trơn và đến đúng giờ đều là thực tế đã xảy ra nên dùng 尽管...还是.'
                },
                {
                  id: 'rm-hsk4-d4-g1-q2',
                  prompt: 'Chọn từ trái nghĩa với 优点:',
                  options: ['失望', '鼓励', '缺点', '自信'],
                  correctAnswer: '缺点',
                  explanationVi: '优点 là ưu điểm, trái nghĩa trực tiếp là 缺点 (khuyết điểm).'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn thẻ từ Flashcards',
            description: 'Ghi nhớ nhóm từ chỉ phẩm chất, ưu nhược điểm và động viên tinh thần.',
            targetTab: 'flashcards'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m1-cp',
        title: 'Kiểm tra cột mốc 1 — HSK 4',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m1-cp-q1',
            prompt: 'Chọn liên từ hợp lý: "___你已经决定了，我就尊重你的选择。"',
            options: ['既然', '即使', '尽管', '与其'],
            correctAnswer: '既然',
            explanationVi: 'Sự việc đã quyết định xong làm căn cứ suy luận vế sau nên dùng 既然.'
          },
          {
            id: 'rm-hsk4-m1-cp-q2',
            prompt: 'Điền cặp từ đúng: "___结果如何，我们___要认真完成这一步。"',
            options: ['既然...就', '无论...都', '尽管...也', '如果...就'],
            correctAnswer: '无论...都',
            explanationVi: '如何 là đại từ nghi vấn nên đi chuẩn với 无论...都.'
          },
          {
            id: 'rm-hsk4-m1-cp-q3',
            prompt: 'Câu nào dùng đúng cấu trúc 不管...都...?',
            options: [
              '不管刮风，我都去锻炼。',
              '不管刮风还是下雨，我都去锻炼。',
              '不管下雨，我就留在家。',
              '不管很冷，他也跑步。'
            ],
            correctAnswer: '不管刮风还是下雨，我都去锻炼。',
            explanationVi: 'Sau 不管 cần có lựa chọn (A还是B) hoặc từ nghi vấn.'
          },
          {
            id: 'rm-hsk4-m1-cp-q4',
            prompt: 'Hoàn thành câu thực tế: "___会议推迟了，大家___提前做好了准备。"',
            options: ['尽管...还是', '只要...就', '既然...也', '无论...都'],
            correctAnswer: '尽管...还是',
            explanationVi: 'Hai vế đều là thực tế trái chiều nên dùng 尽管...还是.'
          },
          {
            id: 'rm-hsk4-m1-cp-q5',
            prompt: 'Từ nào có nghĩa "hoãn lại, dời lịch"?',
            options: ['克服', '承担', '推迟', '追求'],
            correctAnswer: '推迟',
            explanationVi: '推迟 nghĩa là dời thời gian sang muộn hơn.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk4-m2',
      order: 2,
      title: 'Cột mốc 2: Nhượng bộ giả thiết, tăng tiến & lựa chọn',
      summary: 'Vận dụng sắc sảo 即使...也..., 不仅...而且..., 与其...不如... và 一方面...另一方面... trong tranh luận.',
      days: [
        {
          id: 'rm-hsk4-d5',
          dayNumber: 5,
          title: 'Giả thiết nhượng bộ với 即使...也...',
          theme: 'Bản lĩnh & dự phòng rủi ro',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d5-w1',
              hanzi: '即使',
              pinyin: 'jíshǐ',
              meaning: 'cho dù, ngay cả khi',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '即使明天天气不好，我们也要按计划举行。',
              examplePinyin: 'Jíshǐ míngtiān tiānqì bù hǎo, wǒmen yě yào àn jìhuà jǔxíng.',
              exampleMeaning: 'Cho dù ngày mai thời tiết không tốt, chúng ta cũng sẽ tổ chức đúng kế hoạch.',
              contextNotes: 'Nêu giả thiết chưa xảy ra hoặc tình huống cực đoan.'
            },
            {
              id: 'rm-hsk4-d5-w2',
              hanzi: '失败',
              pinyin: 'shībài',
              meaning: 'thất bại',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Phát triển bản thân',
              exampleSentence: '即使暂时失败了，也能从中积累经验。',
              examplePinyin: 'Jíshǐ zànshí shībài le, yě néng cóngzhōng jīlěi jīngyàn.',
              exampleMeaning: 'Cho dù tạm thời thất bại, cũng có thể tích lũy kinh nghiệm từ đó.',
              contextNotes: 'Đối nghĩa với 成功.'
            },
            {
              id: 'rm-hsk4-d5-w3',
              hanzi: '理性',
              pinyin: 'lǐxìng',
              meaning: 'lý trí, tỉnh táo',
              partOfSpeech: 'Tính từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Tư duy',
              exampleSentence: '遇到争执时，保持理性更容易解决问题。',
              examplePinyin: 'Yùdào zhēngzhí shí, bǎochí lǐxìng gèng róngyì jiějué wèntí.',
              exampleMeaning: 'Khi gặp tranh cãi, giữ sự lý trí sẽ dễ giải quyết vấn đề hơn.',
              contextNotes: 'Thường đi cùng 理性思考 (tư duy lý trí), 理性消费.'
            },
            {
              id: 'rm-hsk4-d5-w4',
              hanzi: '珍惜',
              pinyin: 'zhēnxī',
              meaning: 'trân trọng, quý trọng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Tình cảm',
              exampleSentence: '我们要学会珍惜时间以及身边的朋友。',
              examplePinyin: 'Wǒmen yào xuéhuì zhēnxī shíjiān yǐjí shēnbiān de péngyou.',
              exampleMeaning: 'Chúng ta cần học cách trân trọng thời gian và bạn bè xung quanh.',
              contextNotes: 'Hay ghép với 珍惜机会 (trân trọng cơ hội).'
            },
            {
              id: 'rm-hsk4-d5-w5',
              hanzi: '后果',
              pinyin: 'hòuguǒ',
              meaning: 'hậu quả',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Đánh giá',
              exampleSentence: '做决定之前，必须先考虑清楚可能的后果。',
              examplePinyin: 'Zuò juédìng zhīqián, bìxū xiān kǎolǜ qīngchu kěnéng de hòuguǒ.',
              exampleMeaning: 'Trước khi quyết định, bắt buộc phải cân nhắc kỹ hậu quả có thể xảy ra.',
              contextNotes: 'Thường mang sắc thái tiêu cực: 承担后果.'
            },
            {
              id: 'rm-hsk4-d5-w6',
              hanzi: '勇敢',
              pinyin: 'yǒnggǎn',
              meaning: 'dũng cảm, mạnh dạn',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'Tính cách',
              exampleSentence: '即使心里有点害怕，他依然勇敢地站了出来。',
              examplePinyin: 'Jíshǐ xīnlǐ yǒudiǎn hàipà, tā yīrán yǒnggǎn de zhàn le chūlái.',
              exampleMeaning: 'Cho dù trong lòng hơi sợ, anh ấy vẫn dũng cảm đứng ra.',
              contextNotes: 'Hay dùng làm trạng ngữ trước động từ: 勇敢面对.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d5-g1',
              pattern: '即使 + Tình huống giả định，S + 也 + Kết quả không đổi',
              title: 'Nhượng bộ giả thiết với 即使...也...',
              explanationVi: 'Tương đương "cho dù... cũng...". Dùng để đưa ra một giả thiết bất lợi hoặc cực đoan nhất nhằm nhấn mạnh rằng kết quả hay quyết tâm ở vế sau vẫn không thay đổi.',
              examples: [
                {
                  hanzi: '即使只有百分之一的希望，我们也要试一试。',
                  pinyin: 'Jíshǐ zhǐyǒu bǎi fēn zhī yī de xīwàng, wǒmen yě yào shì yí shì.',
                  meaning: 'Cho dù chỉ có một phần trăm hy vọng, chúng ta cũng phải thử một lần.'
                },
                {
                  hanzi: '即使再忙，每天也应该抽时间陪家人聊聊天。',
                  pinyin: 'Jíshǐ zài máng, měitiān yě yīnggāi chōu shíjiān péi jiārén liáo liáotiān.',
                  meaning: 'Cho dù bận đến mấy, mỗi ngày cũng nên dành thời gian trò chuyện với gia đình.'
                }
              ],
              examTrapVi: 'Trong HSK 4, cặp chuẩn của 即使 là 也 (không dùng 但是 hay 可是). Khi câu nêu sự việc đã thực sự xảy ra rồi, phải ưu tiên 尽管 thay vì 即使.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d5-g1-q1',
                  prompt: 'Điền từ nối đúng cặp: "___工资不高，我___愿意在这里积累经验。"',
                  options: ['即使...也', '尽管...就', '既然...也', '无论...就'],
                  correctAnswer: '即使...也',
                  explanationVi: 'Cặp liên từ chuẩn luôn là 即使...也....'
                },
                {
                  id: 'rm-hsk4-d5-g1-q2',
                  prompt: 'Từ nào chỉ sự tỉnh táo, sáng suốt khi suy xét?',
                  options: ['后果', '失败', '理性', '珍惜'],
                  correctAnswer: '理性',
                  explanationVi: '理性 mang nghĩa lý trí, tỉnh táo.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Nghe hội thoại mẫu',
            description: 'Luyện nghe cách trao đổi dự phòng kế hoạch và giữ bình tĩnh trước rủi ro.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk4-d6',
          dayNumber: 6,
          title: 'Tăng tiến chuyên nghiệp bằng 不仅...而且...',
          theme: 'Hiệu quả công việc & môi trường',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d6-w1',
              hanzi: '不仅',
              pinyin: 'bùjǐn',
              meaning: 'không chỉ, không những',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '这种新方法不仅省时间，而且能减少错误。',
              examplePinyin: 'Zhè zhǒng xīn fāngfǎ bùjǐn shěng shíjiān, érqiě néng jiǎnshǎo cuòwù.',
              exampleMeaning: 'Phương pháp mới này không chỉ tiết kiệm thời gian mà còn giảm sai sót.',
              contextNotes: 'Phiên bản trang trọng hơn của 不但, rất hay gặp trong bài đọc HSK 4.'
            },
            {
              id: 'rm-hsk4-d6-w2',
              hanzi: '效率',
              pinyin: 'xiàolǜ',
              meaning: 'hiệu suất, năng suất',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Công việc',
              exampleSentence: '合理安排任务能大幅提高工作效率。',
              examplePinyin: 'Hélǐ ānpái rènwu néng dàfú tígāo gōngzuò xiàolǜ.',
              exampleMeaning: 'Sắp xếp công việc hợp lý có thể nâng cao đáng kể hiệu suất làm việc.',
              contextNotes: 'Thường đi kèm 提高效率, 效率高/低.'
            },
            {
              id: 'rm-hsk4-d6-w3',
              hanzi: '质量',
              pinyin: 'zhìliàng',
              meaning: 'chất lượng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Kinh doanh',
              exampleSentence: '这家工厂不仅产量大，而且产品质量很稳定。',
              examplePinyin: 'Zhè jiā gōngchǎng bùjǐn chǎnliàng dà, érqiě chǎnpǐn zhìliàng hěn wěndìng.',
              exampleMeaning: 'Nhà máy này không chỉ sản lượng lớn mà chất lượng sản phẩm còn rất ổn định.',
              contextNotes: 'Cụm hay dùng: 保证质量 (đảm bảo chất lượng), 生活质量.'
            },
            {
              id: 'rm-hsk4-d6-w4',
              hanzi: '经验',
              pinyin: 'jīngyàn',
              meaning: 'kinh nghiệm',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Công việc',
              exampleSentence: '实习不仅能学到知识，还能积累实战经验。',
              examplePinyin: 'Shíxí bùjǐn néng xué dào zhīshi, hái néng jīlěi shízhàn jīngyàn.',
              exampleMeaning: 'Thực tập không chỉ học được kiến thức mà còn tích lũy được kinh nghiệm thực tế.',
              contextNotes: 'Động từ thường đi kèm: 积累经验, 分享经验.'
            },
            {
              id: 'rm-hsk4-d6-w5',
              hanzi: '节约',
              pinyin: 'jiéyuē',
              meaning: 'tiết kiệm (tài nguyên, điện nước, chi phí)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Môi trường',
              exampleSentence: '骑车上班不仅环保，而且节约交通费用。',
              examplePinyin: 'Qíchē shàngbān bùjǐn huánbǎo, érqiě jiéyuē jiāotōng fèiyòng.',
              exampleMeaning: 'Đạp xe đi làm không chỉ bảo vệ môi trường mà còn tiết kiệm chi phí đi lại.',
              contextNotes: 'Hay ghép: 节约用水, 节约能源.'
            },
            {
              id: 'rm-hsk4-d6-w6',
              hanzi: '环保',
              pinyin: 'huánbǎo',
              meaning: 'bảo vệ môi trường, thân thiện môi trường',
              partOfSpeech: 'Tính từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Môi trường',
              exampleSentence: '越来越多人开始选择环保的包装材料。',
              examplePinyin: 'Yuèláiyuè duō rén kāishǐ xuǎnzé huánbǎo de bāozhuāng cáiliào.',
              exampleMeaning: 'Càng ngày càng nhiều người bắt đầu chọn vật liệu đóng gói thân thiện môi trường.',
              contextNotes: 'Viết tắt của 环境保护.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d6-g1',
              pattern: 'S + 不仅 + A，而且 / 还 / 也 + B',
              title: 'Liên từ tăng tiến 不仅...而且...',
              explanationVi: 'Diễn đạt hai ý bổ trợ cùng chiều với sắc thái trang trọng hơn 不但...而且.... Thường dùng trong báo cáo, bài đọc hiểu, bình luận và trình bày ưu điểm sản phẩm.',
              examples: [
                {
                  hanzi: '绿色出行不仅能节约开支，而且有益于健康。',
                  pinyin: 'Lǜsè chūxíng bùjǐn néng jiéyuē kāizhī, érqiě yǒuyì yú jiànkāng.',
                  meaning: 'Di chuyển xanh không chỉ tiết kiệm chi tiêu mà còn có lợi cho sức khỏe.'
                },
                {
                  hanzi: '不仅年轻人喜欢网购，而且不少老年人也学会了。',
                  pinyin: 'Bùjǐn niánqīngrén xǐhuan wǎnggòu, érqiě bùshǎo lǎoniánrén yě xuéhuì le.',
                  meaning: 'Không chỉ người trẻ thích mua sắm online mà không ít người lớn tuổi cũng đã học được.'
                }
              ],
              examTrapVi: 'Kiểm tra kỹ chủ ngữ: khi cả hai vế đều nói về một đối tượng duy nhất, 不仅 bắt buộc đứng sau chủ ngữ.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d6-g1-q1',
                  prompt: 'Chọn câu đúng vị trí từ 不仅:',
                  options: [
                    '不仅这款软件好用，而且免费。',
                    '这款软件不仅好用，而且免费。',
                    '这款软件好用不仅，而且免费。',
                    '而且这款软件好用，不仅免费。'
                  ],
                  correctAnswer: '这款软件不仅好用，而且免费。',
                  explanationVi: 'Chủ ngữ chung 这款软件 phải đặt trước 不仅.'
                },
                {
                  id: 'rm-hsk4-d6-g1-q2',
                  prompt: 'Từ nào mang nghĩa "năng suất, hiệu suất"?',
                  options: ['质量', '效率', '经验', '环保'],
                  correctAnswer: '效率',
                  explanationVi: '效率 là hiệu suất; 质量 là chất lượng.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện đề đọc hiểu',
            description: 'Thực hành chọn câu nối tăng tiến và phân biệt ngữ cảnh 不仅 với 不但.',
            targetTab: 'exam'
          }
        },
        {
          id: 'rm-hsk4-d7',
          dayNumber: 7,
          title: 'Cân nhắc hơn thua với 与其...不如...',
          theme: 'Chủ động hành động & thay đổi',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d7-w1',
              hanzi: '与其',
              pinyin: 'yǔqí',
              meaning: 'thay vì, thà rằng',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '与其在这里等待，不如主动联系对方。',
              examplePinyin: 'Yǔqí zài zhèlǐ děngdài, bùrú zhǔdòng liánxì duìfāng.',
              exampleMeaning: 'Thay vì chờ đợi ở đây, chi bằng chủ động liên hệ đối phương.',
              contextNotes: 'Luôn đi cặp với 不如 để nhấn mạnh phương án sau tối ưu hơn.'
            },
            {
              id: 'rm-hsk4-d7-w2',
              hanzi: '抱怨',
              pinyin: 'bàoyuàn',
              meaning: 'phàn nàn, than phiền',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Cảm xúc',
              exampleSentence: '与其抱怨环境不好，不如先提升自己。',
              examplePinyin: 'Yǔqí bàoyuàn huánjìng bù hǎo, bùrú xiān tíshēng zìjǐ.',
              exampleMeaning: 'Thay vì phàn nàn hoàn cảnh không tốt, thà nâng cao bản thân trước.',
              contextNotes: 'Dùng cho thái độ kêu ca, bất mãn kéo dài.'
            },
            {
              id: 'rm-hsk4-d7-w3',
              hanzi: '主动',
              pinyin: 'zhǔdòng',
              meaning: 'chủ động',
              partOfSpeech: 'Tính từ / Phó từ',
              hskLevel: 'HSK4',
              category: 'Thái độ',
              exampleSentence: '他在团队里总是主动帮忙解决难题。',
              examplePinyin: 'Tā zài tuánduì lǐ zǒngshì zhǔdòng bāngmáng jiějué nántí.',
              exampleMeaning: 'Trong nhóm, anh ấy luôn chủ động giúp giải quyết vấn đề khó.',
              contextNotes: 'Trái nghĩa với 被动 (bị động).'
            },
            {
              id: 'rm-hsk4-d7-w4',
              hanzi: '浪费',
              pinyin: 'làngfèi',
              meaning: 'lãng phí',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Đời sống',
              exampleSentence: '不要在无意义的争吵上浪费时间。',
              examplePinyin: 'Bú yào zài wú yìyì de zhēngchǎo shàng làngfèi shíjiān.',
              exampleMeaning: 'Đừng lãng phí thời gian vào những cuộc cãi vã vô nghĩa.',
              contextNotes: 'Hay đi với 浪费时间, 浪费钱, 浪费粮食.'
            },
            {
              id: 'rm-hsk4-d7-w5',
              hanzi: '改变',
              pinyin: 'gǎibiàn',
              meaning: 'thay đổi',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Phát triển bản thân',
              exampleSentence: '只要开始改变，永远都不算太晚。',
              examplePinyin: 'Zhǐyào kāishǐ gǎibiàn, yǒngyuǎn dōu bú suàn tài wǎn.',
              exampleMeaning: 'Chỉ cần bắt đầu thay đổi thì không bao giờ là quá muộn.',
              contextNotes: 'Dùng với 改变计划, 改变习惯, 做出改变.'
            },
            {
              id: 'rm-hsk4-d7-w6',
              hanzi: '行动',
              pinyin: 'xíngdòng',
              meaning: 'hành động',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Hành động',
              exampleSentence: '光有想法不够，必须立刻付出行动。',
              examplePinyin: 'Guāng yǒu xiǎngfǎ búgòu, bìxū lìkè fùchū xíngdòng.',
              exampleMeaning: 'Chỉ có ý tưởng là chưa đủ, phải lập tức hành động.',
              contextNotes: 'Cụm hay gặp: 采取行动 (triển khai hành động).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d7-g1',
              pattern: '与其 + Phương án không chọn，不如 + Phương án khuyên chọn',
              title: 'So sánh và khuyên chọn với 与其...不如...',
              explanationVi: 'Dùng khi cân nhắc hai lựa chọn, trong đó người nói bác bỏ phương án sau 与其 và nghiêng hẳn về phương án tốt hơn sau 不如.',
              examples: [
                {
                  hanzi: '与其打车堵在路上，不如坐地铁更快。',
                  pinyin: 'Yǔqí dǎchē dǔ zài lùshàng, bùrú zuò dìtiě gèng kuài.',
                  meaning: 'Thay vì bắt taxi kẹt xe trên đường, đi tàu điện ngầm còn nhanh hơn.'
                },
                {
                  hanzi: '与其担心未来的结果，不如专注眼前的每一步。',
                  pinyin: 'Yǔqí dānxīn wèilái de jiéguǒ, bùrú zhuānzhù yǎnqián de měi yí bù.',
                  meaning: 'Thay vì lo lắng kết quả tương lai, chi bằng tập trung vào từng bước trước mắt.'
                }
              ],
              examTrapVi: 'Không đảo ngược hai vế! Vế sau 与其 luôn là lựa chọn người nói KHÔNG muốn chọn; vế sau 不如 mới là lựa chọn được đề xuất.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d7-g1-q1',
                  prompt: 'Chọn câu khuyên hợp lý:',
                  options: [
                    '与其在家浪费时间，不如出去锻炼身体。',
                    '与其出去锻炼身体，不如在家浪费时间。',
                    '不如在家浪费时间，与其出去锻炼身体。',
                    '与其在家浪费时间，而且出去锻炼。'
                  ],
                  correctAnswer: '与其在家浪费时间，不如出去锻炼身体。',
                  explanationVi: 'Phương án nên làm (ra ngoài tập thể dục) phải đặt sau 不如.'
                },
                {
                  id: 'rm-hsk4-d7-g1-q2',
                  prompt: 'Từ trái nghĩa của 主动 là:',
                  options: ['抱怨', '浪费', '被动', '行动'],
                  correctAnswer: '被动',
                  explanationVi: '主动 là chủ động, đối lập với 被动 (bị động).'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện viết lời khuyên',
            description: 'Tập viết 3 lời khuyên so sánh lựa chọn bằng cấu trúc 与其...不如....',
            targetTab: 'writing'
          }
        },
        {
          id: 'rm-hsk4-d8',
          dayNumber: 8,
          title: 'Phân tích hai mặt vấn đề bằng 一方面...另一方面...',
          theme: 'Kinh doanh, hợp tác & cân bằng',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d8-w1',
              hanzi: '竞争',
              pinyin: 'jìngzhēng',
              meaning: 'cạnh tranh',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Kinh doanh',
              exampleSentence: '一方面市场竞争很激烈，另一方面客户需求也在变化。',
              examplePinyin: 'Yìfāngmiàn shìchǎng jìngzhēng hěn jīliè, lìng yìfāngmiàn kèhù xūqiú yě zài biànhuà.',
              exampleMeaning: 'Một mặt cạnh tranh thị trường rất gay gắt, mặt khác nhu cầu khách hàng cũng đang thay đổi.',
              contextNotes: 'Thường đi với 激烈 (khốc liệt), 竞争对手 (đối thủ cạnh tranh).'
            },
            {
              id: 'rm-hsk4-d8-w2',
              hanzi: '合作',
              pinyin: 'hézuò',
              meaning: 'hợp tác',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Kinh doanh',
              exampleSentence: '长期合作能给双方带来稳定收益。',
              examplePinyin: 'Chángqī hézuò néng gěi shuāngfāng dàilái wěndìng shōuyì.',
              exampleMeaning: 'Hợp tác lâu dài có thể mang lại lợi ích ổn định cho hai bên.',
              contextNotes: 'Cụm quen thuộc: 合作伙伴 (đối tác hợp tác).'
            },
            {
              id: 'rm-hsk4-d8-w3',
              hanzi: '收益',
              pinyin: 'shōuyì',
              meaning: 'lợi nhuận, thu lợi',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Kinh doanh',
              exampleSentence: '投资项目一方面收益高，另一方面风险也不小。',
              examplePinyin: 'Tóuzī xiàngmù yìfāngmiàn shōuyì gāo, lìng yìfāngmiàn fēngxiǎn yě bù xiǎo.',
              exampleMeaning: 'Dự án đầu tư một mặt sinh lời cao, mặt khác rủi ro cũng không nhỏ.',
              contextNotes: 'Dùng trong tài chính và đánh giá hiệu quả dự án.'
            },
            {
              id: 'rm-hsk4-d8-w4',
              hanzi: '风险',
              pinyin: 'fēngxiǎn',
              meaning: 'rủi ro',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Kinh doanh',
              exampleSentence: '签合同前要先评估潜在风险。',
              examplePinyin: 'Qiān hétong qián yào xiān pínggū qiánzài fēngxiǎn.',
              exampleMeaning: 'Trước khi ký hợp đồng cần đánh giá trước các rủi ro tiềm ẩn.',
              contextNotes: 'Thường đi với 降低风险 (giảm rủi ro), 承担风险.'
            },
            {
              id: 'rm-hsk4-d8-w5',
              hanzi: '平衡',
              pinyin: 'pínghéng',
              meaning: 'cân bằng',
              partOfSpeech: 'Động từ / Danh từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Đời sống',
              exampleSentence: '我们需要学会平衡工作和个人生活。',
              examplePinyin: 'Wǒmen xūyào xuéhuì pínghéng gōngzuò hé gèrén shēnghuó.',
              exampleMeaning: 'Chúng ta cần học cách cân bằng công việc và cuộc sống cá nhân.',
              contextNotes: 'Rất phổ biến trong đề viết và nói HSK 4.'
            },
            {
              id: 'rm-hsk4-d8-w6',
              hanzi: '发展',
              pinyin: 'fāzhǎn',
              meaning: 'phát triển',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Xã hội',
              exampleSentence: '城市快速发展带来了机遇，也带来了新挑战。',
              examplePinyin: 'Chéngshì kuàisù fāzhǎn dàilái le jīyù, yě dàilái le xīn tiǎozhàn.',
              exampleMeaning: 'Thành phố phát triển nhanh mang lại cơ hội, đồng thời cũng mang lại thách thức mới.',
              contextNotes: 'Hay ghép: 经济发展, 个人发展.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d8-g1',
              pattern: '一方面 + Mặt 1，另一方面 + Mặt 2',
              title: 'Trình bày đa chiều với 一方面...另一方面...',
              explanationVi: 'Dùng khi phân tích song song hai khía cạnh (hai lợi ích, hai lý do, hoặc một ưu điểm và một hạn chế) của cùng một vấn đề. Cực kỳ ghi điểm trong bài thi nói và viết.',
              examples: [
                {
                  hanzi: '远程办公一方面节省通勤时间，另一方面也考验自律能力。',
                  pinyin: 'Yuǎnchéng bàngōng yìfāngmiàn jiéshěng tōngqín shíjiān, lìng yìfāngmiàn yě kǎoyàn zìlǜ nénglì.',
                  meaning: 'Làm việc từ xa một mặt tiết kiệm thời gian đi lại, mặt khác cũng thử thách tính tự giác.'
                },
                {
                  hanzi: '他一方面想创业，另一方面又担心风险太大。',
                  pinyin: 'Tā yìfāngmiàn xiǎng chuàngyè, lìng yìfāngmiàn yòu dānxīn fēngxiǎn tài dà.',
                  meaning: 'Anh ấy một mặt muốn khởi nghiệp, mặt khác lại lo rủi ro quá lớn.'
                }
              ],
              examTrapVi: 'Phía sau 另一方面 có thể thêm 也 hoặc 又 cho mạch lạc; không dùng 两方面 ở đầu câu thay cho 一方面.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d8-g1-q1',
                  prompt: 'Điền cụm nối đúng: "___他想换工作，___又担心新环境不适应。"',
                  options: ['一方面...另一方面', '与其...不如', '即使...也', '既然...就'],
                  correctAnswer: '一方面...另一方面',
                  explanationVi: 'Nêu hai khía cạnh suy nghĩ song song của cùng một người dùng 一方面...另一方面.'
                },
                {
                  id: 'rm-hsk4-d8-g1-q2',
                  prompt: 'Từ nào có nghĩa "rủi ro"?',
                  options: ['收益', '合作', '风险', '平衡'],
                  correctAnswer: '风险',
                  explanationVi: '风险 là rủi ro, thường đi song song với 收益 (lợi nhuận).'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nhập vai đàm phán',
            description: 'Thực hành trình bày lợi ích và rủi ro dự án trước đối tác bằng 一方面...另一方面....',
            targetTab: 'conversation',
            conversationMode: 'roleplay'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m2-cp',
        title: 'Kiểm tra cột mốc 2 — HSK 4',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m2-cp-q1',
            prompt: 'Chọn cặp từ phù hợp cho giả thiết cực đoan: "___明天大雨，我们___照常出发。"',
            options: ['即使...也', '不仅...而且', '与其...不如', '既然...就'],
            correctAnswer: '即使...也',
            explanationVi: '即使...也... diễn tả giả thiết bất lợi nhưng kết quả không đổi.'
          },
          {
            id: 'rm-hsk4-m2-cp-q2',
            prompt: 'Câu nào sắp xếp đúng thứ tự với 与其...不如...?',
            options: [
              '与其抱怨，不如立刻行动。',
              '与其立刻行动，不如抱怨。',
              '不如抱怨，与其立刻行动。',
              '与其抱怨，而且立刻行动。'
            ],
            correctAnswer: '与其抱怨，不如立刻行动。',
            explanationVi: 'Lựa chọn khuyên làm đặt sau 不如.'
          },
          {
            id: 'rm-hsk4-m2-cp-q3',
            prompt: 'Chọn câu đúng vị trí chủ ngữ với 不仅:',
            options: [
              '不仅这个方法省钱，而且省力。',
              '这个方法不仅省钱，而且省力。',
              '这个方法省钱不仅，而且省力。',
              '这个方法省钱，不仅而且省力。'
            ],
            correctAnswer: '这个方法不仅省钱，而且省力。',
            explanationVi: 'Hai vế cùng chủ ngữ 这个方法 nên đặt trước 不仅.'
          },
          {
            id: 'rm-hsk4-m2-cp-q4',
            prompt: 'Điền cụm từ chuẩn: "___要保证质量，___也要提高效率。"',
            options: ['一方面...另一方面', '不管...都', '尽管...还是', '与其...不如'],
            correctAnswer: '一方面...另一方面',
            explanationVi: 'Nêu hai mục tiêu song song dùng 一方面...另一方面.'
          },
          {
            id: 'rm-hsk4-m2-cp-q5',
            prompt: 'Từ nào mang nghĩa "trân trọng, quý trọng"?',
            options: ['抱怨', '浪费', '珍惜', '风险'],
            correctAnswer: '珍惜',
            explanationVi: '珍惜 nghĩa là quý trọng thời gian, cơ hội, tình cảm.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk4-m3',
      order: 3,
      title: 'Cột mốc 3: Diễn đạt học thuật, xu hướng & tu từ',
      summary: 'Hoàn thiện bộ kỹ năng đọc hiểu báo chí và giao tiếp sâu bằng 通过, 由于, 随着 và câu hỏi tu từ 难道...吗.',
      days: [
        {
          id: 'rm-hsk4-d9',
          dayNumber: 9,
          title: 'Nêu phương thức & con đường với 通过...',
          theme: 'Giao tiếp & nghiên cứu',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d9-w1',
              hanzi: '通过',
              pinyin: 'tōngguò',
              meaning: 'thông qua, nhờ vào; vượt qua (kỳ thi)',
              partOfSpeech: 'Giới từ / Động từ',
              hskLevel: 'HSK4',
              category: 'Phương thức',
              exampleSentence: '通过这次交流，大家彼此更了解了。',
              examplePinyin: 'Tōngguò zhè cì jiāoliú, dàjiā bǐcǐ gèng liǎojiě le.',
              exampleMeaning: 'Thông qua lần giao lưu này, mọi người hiểu nhau hơn.',
              contextNotes: 'Vừa là giới từ chỉ phương thức vừa là động từ: 通过考试.'
            },
            {
              id: 'rm-hsk4-d9-w2',
              hanzi: '沟通',
              pinyin: 'gōutōng',
              meaning: 'giao tiếp, trao đổi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '很多误会都可以通过耐心沟通来解决。',
              examplePinyin: 'Hěn duō wùhuì dōu kěyǐ tōngguò nàixīn gōutōng lái jiějué.',
              exampleMeaning: 'Nhiều hiểu lầm đều có thể giải quyết thông qua trao đổi kiên nhẫn.',
              contextNotes: 'Chỉ sự trao đổi thông tin và thấu hiểu hai chiều.'
            },
            {
              id: 'rm-hsk4-d9-w3',
              hanzi: '调查',
              pinyin: 'diàochá',
              meaning: 'điều tra, khảo sát',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Nghiên cứu',
              exampleSentence: '通过市场调查，我们掌握了用户的真实需求。',
              examplePinyin: 'Tōngguò shìchǎng diàochá, wǒmen zhǎngwò le yònghù de zhēnshí xūqiú.',
              exampleMeaning: 'Thông qua khảo sát thị trường, chúng tôi nắm bắt được nhu cầu thật của người dùng.',
              contextNotes: 'Hay ghép: 调查报告, 问卷调查.'
            },
            {
              id: 'rm-hsk4-d9-w4',
              hanzi: '证明',
              pinyin: 'zhèngmíng',
              meaning: 'chứng minh, giấy chứng nhận',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Học thuật',
              exampleSentence: '他用实际成绩证明了自己的能力。',
              examplePinyin: 'Tā yòng shíjì chéngjì zhèngmíng le zìjǐ de nénglì.',
              exampleMeaning: 'Anh ấy dùng thành tích thực tế để chứng minh năng lực của mình.',
              contextNotes: 'Danh từ: 收入证明, 健康证明.'
            },
            {
              id: 'rm-hsk4-d9-w5',
              hanzi: '交流',
              pinyin: 'jiāoliú',
              meaning: 'giao lưu, trao đổi (văn hóa, ý kiến)',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '多和母语者交流能加快口语进步。',
              examplePinyin: 'Duō hé mǔyǔzhě jiāoliú néng jiākuài kǒuyǔ jìnbù.',
              exampleMeaning: 'Giao lưu nhiều với người bản xứ giúp nâng cao phản xạ nói nhanh hơn.',
              contextNotes: 'Dùng nhiều trong học tập, văn hóa và hội thảo.'
            },
            {
              id: 'rm-hsk4-d9-w6',
              hanzi: '掌握',
              pinyin: 'zhǎngwò',
              meaning: 'nắm vững, làm chủ (kiến thức, kỹ năng)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Học tập',
              exampleSentence: '通过每天复述，我渐渐掌握了这个句型。',
              examplePinyin: 'Tōngguò měitiān fùshù, wǒ jiànjiàn zhǎngwò le zhège jùxíng.',
              exampleMeaning: 'Nhờ lặp lại mỗi ngày, tôi dần nắm vững mẫu câu này.',
              contextNotes: 'Hay đi với 掌握方法, 掌握技术, 掌握信息.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d9-g1',
              pattern: '通过 + Phương thức / Quá trình + (来) + Động từ / Kết quả',
              title: 'Chỉ con đường đạt kết quả với 通过...',
              explanationVi: 'Là giới từ cực kỳ thông dụng trong HSK 4 để nói nhờ vào hành động, công cụ hoặc quá trình nào đó mà đạt được kết quả ở vế sau.',
              examples: [
                {
                  hanzi: '通过半年的努力，他顺利通过了考试。',
                  pinyin: 'Tōngguò bànnián de nǔlì, tā shùnlì tōngguò le kǎoshì.',
                  meaning: 'Thông qua nửa năm nỗ lực, anh ấy đã thuận lợi vượt qua kỳ thi.'
                },
                {
                  hanzi: '我们可以通过数据分析来优化方案。',
                  pinyin: 'Wǒmen kěyǐ tōngguò shùjù fēnxī lái yōuhuà fāng’àn.',
                  meaning: 'Chúng ta có thể thông qua phân tích dữ liệu để tối ưu phương án.'
                }
              ],
              examTrapVi: 'Không nhầm 通过 với 经过: 经过 thiên về trải qua thời gian/quá trình và có thể đi kèm 以后; còn 通过 nhấn mạnh phương tiện, cách thức để đạt mục đích.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d9-g1-q1',
                  prompt: 'Điền giới từ phù hợp: "___网络学习，大家随时都能复习新词。"',
                  options: ['通过', '由于', '随着', '难道'],
                  correctAnswer: '通过',
                  explanationVi: '网络学习 là phương thức/công cụ để đạt kết quả 复习新词 nên dùng 通过.'
                },
                {
                  id: 'rm-hsk4-d9-g1-q2',
                  prompt: 'Từ nào mang nghĩa "nắm vững, làm chủ"?',
                  options: ['调查', '掌握', '证明', '沟通'],
                  correctAnswer: '掌握',
                  explanationVi: '掌握 chỉ mức độ thành thạo kiến thức hoặc kỹ năng.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện nghe phỏng vấn',
            description: 'Nghe chia sẻ phương pháp học tập và kỹ năng giao tiếp dùng 通过....',
            targetTab: 'listening'
          }
        },
        {
          id: 'rm-hsk4-d10',
          dayNumber: 10,
          title: 'Giải thích nguyên nhân trang trọng với 由于...',
          theme: 'Giao thông, tin tức & báo cáo',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d10-w1',
              hanzi: '由于',
              pinyin: 'yóuyú',
              meaning: 'do, bởi vì (trang trọng)',
              partOfSpeech: 'Giới từ / Liên từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '由于航班延误，我们不得不改变行程。',
              examplePinyin: 'Yóuyú hángbān yánwù, wǒmen bùdébù gǎibiàn xíngchéng.',
              exampleMeaning: 'Do chuyến bay bị trễ, chúng tôi đành phải thay đổi lịch trình.',
              contextNotes: 'Trang trọng hơn 因为, thường đứng đầu câu thông báo.'
            },
            {
              id: 'rm-hsk4-d10-w2',
              hanzi: '导致',
              pinyin: 'dǎozhì',
              meaning: 'dẫn đến, gây ra (thường tiêu cực)',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Nhân quả',
              exampleSentence: '缺乏睡眠很容易导致注意力下降。',
              examplePinyin: 'Quēfá shuìmián hěn róngyì dǎozhì zhùyìlì xiàjiàng.',
              exampleMeaning: 'Thiếu ngủ rất dễ dẫn đến giảm khả năng tập trung.',
              contextNotes: 'Rất hay đi với 由于 ở đầu câu.'
            },
            {
              id: 'rm-hsk4-d10-w3',
              hanzi: '交通',
              pinyin: 'jiāotōng',
              meaning: 'giao thông',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Đô thị',
              exampleSentence: '由于市中心正在修路，交通有点拥堵。',
              examplePinyin: 'Yóuyú shìzhōngxīn zhèngzài xiūlù, jiāotōng yǒudiǎn yōngdǔ.',
              exampleMeaning: 'Do trung tâm thành phố đang sửa đường, giao thông hơi ùn tắc.',
              contextNotes: 'Hay ghép: 公共交通, 交通安全.'
            },
            {
              id: 'rm-hsk4-d10-w4',
              hanzi: '拥堵',
              pinyin: 'yōngdǔ',
              meaning: 'tắc nghẽn, ùn tắc',
              partOfSpeech: 'Tính từ / Động từ',
              hskLevel: 'HSK4',
              category: 'Đô thị',
              exampleSentence: '早晚高峰期，主干道经常严重拥堵。',
              examplePinyin: 'Zǎowǎn gāofēngqī, zhǔgàndào jīngcháng yánzhòng yōngdǔ.',
              exampleMeaning: 'Giờ cao điểm sáng tối, tuyến đường chính thường ùn tắc nghiêm trọng.',
              contextNotes: 'Trang trọng hơn 堵车, xuất hiện nhiều trên bản tin.'
            },
            {
              id: 'rm-hsk4-d10-w5',
              hanzi: '取消',
              pinyin: 'qǔxiāo',
              meaning: 'hủy bỏ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Dịch vụ',
              exampleSentence: '由于天气原因，今晚的户外演出取消了。',
              examplePinyin: 'Yóuyú tiānqì yuányīn, jīnwǎn de hùwài yǎnchū qǔxiāo le.',
              exampleMeaning: 'Do nguyên nhân thời tiết, buổi biểu diễn ngoài trời tối nay bị hủy bỏ.',
              contextNotes: 'Hay đi với 取消订单 (hủy đơn), 取消航班.'
            },
            {
              id: 'rm-hsk4-d10-w6',
              hanzi: '原因',
              pinyin: 'yuányīn',
              meaning: 'nguyên nhân, lý do',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Lập luận',
              exampleSentence: '我们必须先找出故障产生的真正原因。',
              examplePinyin: 'Wǒmen bìxū xiān zhǎo chū gùzhàng chǎnshēng de zhēnzhèng yuányīn.',
              exampleMeaning: 'Chúng ta phải tìm ra nguyên nhân thực sự gây ra sự cố trước.',
              contextNotes: 'Cụm cực hay gặp: 由于...原因.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d10-g1',
              pattern: '由于 + Nguyên nhân，(S) + 因此 / 所以 + Kết quả',
              title: 'Báo cáo nguyên nhân trang trọng với 由于...',
              explanationVi: 'Tương đương 因为 nhưng mang tính văn viết, chuyên nghiệp hơn. Có thể theo sau bởi cụm danh từ (由于个人原因) hoặc một mệnh đề đầy đủ.',
              examples: [
                {
                  hanzi: '由于设备故障，系统暂时无法登录。',
                  pinyin: 'Yóuyú shèbèi gùzhàng, xìtǒng zànshí wúfǎ dēnglù.',
                  meaning: 'Do lỗi thiết bị, hệ thống tạm thời không thể đăng nhập.'
                },
                {
                  hanzi: '由于下雨路滑，因此开车时要减速慢行。',
                  pinyin: 'Yóuyú xiàyǔ lùhuá, yīncǐ kāichē shí yào jiǎnsù mànxíng.',
                  meaning: 'Do trời mưa đường trơn nên khi lái xe cần giảm tốc độ đi chậm.'
                }
              ],
              examTrapVi: 'Vế sau của 由于 thường đi với 因此 hoặc 所以 (ít dùng nhưng hợp lệ), và không đặt 由于 ở vế sau khi đã giải thích kết quả trước (nói "取消了，由于..." là không chuẩn bằng "取消了，因为...").',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d10-g1-q1',
                  prompt: 'Điền từ phù hợp vào câu thông báo: "___台风影响，部分列车已取消。"',
                  options: ['由于', '随着', '即使', '难道'],
                  correctAnswer: '由于',
                  explanationVi: 'Nêu nguyên nhân trực tiếp gây ra việc hủy chuyến dùng 由于.'
                },
                {
                  id: 'rm-hsk4-d10-g1-q2',
                  prompt: 'Từ nào thường dẫn tới hậu quả tiêu cực?',
                  options: ['证明', '掌握', '导致', '交流'],
                  correctAnswer: '导致',
                  explanationVi: '导致 nghĩa là dẫn đến, gây ra (kết quả bất lợi).'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Ôn thẻ từ Flashcards',
            description: 'Ghi nhớ nhóm từ vựng nhân quả và giao thông thường gặp trong bài đọc tin tức.',
            targetTab: 'flashcards'
          }
        },
        {
          id: 'rm-hsk4-d11',
          dayNumber: 11,
          title: 'Mô tả xu hướng song hành với 随着...',
          theme: 'Công nghệ & biến đổi xã hội',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d11-w1',
              hanzi: '随着',
              pinyin: 'suízhe',
              meaning: 'cùng với (sự thay đổi của...)',
              partOfSpeech: 'Giới từ',
              hskLevel: 'HSK4',
              category: 'Xu hướng',
              exampleSentence: '随着年龄的增长，看问题会越来越全面。',
              examplePinyin: 'Suízhe niánlíng de zēngzhǎng, kàn wèntí huì yuèláiyuè quánmiàn.',
              exampleMeaning: 'Cùng với sự lớn lên của tuổi tác, cách nhìn vấn đề sẽ càng toàn diện.',
              contextNotes: 'Mở đầu bài nghị luận HSK 4 rất tự nhiên.'
            },
            {
              id: 'rm-hsk4-d11-w2',
              hanzi: '科技',
              pinyin: 'kējì',
              meaning: 'khoa học công nghệ',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Công nghệ',
              exampleSentence: '随着科技的发展，智能设备走进了千家万户。',
              examplePinyin: 'Suízhe kējì de fāzhǎn, zhìnéng shèbèi zǒujìn le qiānjiā wànhù.',
              exampleMeaning: 'Cùng với sự phát triển của khoa học công nghệ, thiết bị thông minh đã vào mọi nhà.',
              contextNotes: 'Cụm cực kỳ hay dùng: 随着科技的进步.'
            },
            {
              id: 'rm-hsk4-d11-w3',
              hanzi: '经济',
              pinyin: 'jīngjì',
              meaning: 'kinh tế',
              partOfSpeech: 'Danh từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Xã hội',
              exampleSentence: '随着经济不断增长，人们的消费观念也在改变。',
              examplePinyin: 'Suízhe jīngjì búduàn zēngzhǎng, rénmen de xiāofèi guānniàn yě zài gǎibiàn.',
              exampleMeaning: 'Cùng với kinh tế không ngừng tăng trưởng, quan niệm tiêu dùng của mọi người cũng thay đổi.',
              contextNotes: 'Làm tính từ còn nghĩa "tiết kiệm, kinh tế": 很经济.'
            },
            {
              id: 'rm-hsk4-d11-w4',
              hanzi: '变化',
              pinyin: 'biànhuà',
              meaning: 'thay đổi, biến đổi',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Xu hướng',
              exampleSentence: '最近十年，这座城市发生了很大的变化。',
              examplePinyin: 'Zuìjìn shí nián, zhè zuò chéngshì fāshēng le hěn dà de biànhuà.',
              exampleMeaning: 'Mười năm gần đây, thành phố này đã có những thay đổi rất lớn.',
              contextNotes: 'Động từ đi kèm quen thuộc: 发生变化.'
            },
            {
              id: 'rm-hsk4-d11-w5',
              hanzi: '普及',
              pinyin: 'pǔjí',
              meaning: 'phổ biến rộng rãi, phổ cập',
              partOfSpeech: 'Động từ / Tính từ',
              hskLevel: 'HSK4',
              category: 'Công nghệ',
              exampleSentence: '随着智能手机的普及，移动支付变得非常方便。',
              examplePinyin: 'Suízhe zhìnéng shǒujī de pǔjí, yídòng zhīfù biànde fēicháng fāngbiàn.',
              exampleMeaning: 'Cùng với sự phổ cập của điện thoại thông minh, thanh toán di động trở nên rất tiện lợi.',
              contextNotes: 'Thường đi với 互联网普及, 教育普及.'
            },
            {
              id: 'rm-hsk4-d11-w6',
              hanzi: '趋势',
              pinyin: 'qūshì',
              meaning: 'xu hướng, khuynh hướng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Xu hướng',
              exampleSentence: '绿色消费正成为未来的主要趋势。',
              examplePinyin: 'Lǜsè xiāofèi zhèng chéngwéi wèilái de zhǔyào qūshì.',
              exampleMeaning: 'Tiêu dùng xanh đang trở thành xu hướng chính trong tương lai.',
              contextNotes: 'Hay ghép: 发展趋势 (xu hướng phát triển).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d11-g1',
              pattern: '随着 + Danh từ/Cụm chỉ sự biến đổi，Vế sau (thay đổi tương ứng)',
              title: 'Nêu sự biến đổi đồng thời với 随着...',
              explanationVi: 'Chỉ khi yếu tố A biến đổi dần dần thì yếu tố B ở vế sau cũng thay đổi theo. Rất lý tưởng để mở đầu bài văn xã hội, kinh tế, công nghệ.',
              examples: [
                {
                  hanzi: '随着时间的推移，他慢慢适应了新生活。',
                  pinyin: 'Suízhe shíjiān de tuīyí, tā mànmàn shìyìng le xīn shēnghuó.',
                  meaning: 'Theo dòng thời gian, anh ấy dần thích nghi với cuộc sống mới.'
                },
                {
                  hanzi: '随着网络教育的普及，在家自学变得越来越常见。',
                  pinyin: 'Suízhe wǎngluò jiàoyù de pǔjí, zài jiā zìxué biànde yuèláiyuè chángjiàn.',
                  meaning: 'Cùng với sự phổ cập của giáo dục trực tuyến, tự học ở nhà trở nên càng ngày càng phổ biến.'
                }
              ],
              examTrapVi: 'Không đặt chủ ngữ đứng trước 随着 khi cả vế đầu chỉ nêu bối cảnh biến đổi chung, và vế sau phải mang tính thay đổi (có 越来越, 正在, 逐渐, 变得...).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d11-g1-q1',
                  prompt: 'Điền giới từ chuẩn xác: "___互联网的发展，人们获取信息的方式变了。"',
                  options: ['随着', '由于', '即使', '与其'],
                  correctAnswer: '随着',
                  explanationVi: 'Sự phát triển của internet kéo theo thay đổi cách tiếp nhận thông tin nên dùng 随着.'
                },
                {
                  id: 'rm-hsk4-d11-g1-q2',
                  prompt: 'Từ nào có nghĩa "phổ biến rộng rãi, phổ cập"?',
                  options: ['趋势', '变化', '普及', '经济'],
                  correctAnswer: '普及',
                  explanationVi: '普及 nghĩa là phổ cập đến đông đảo người dùng.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Nghe hội thoại mẫu',
            description: 'Lắng nghe thảo luận về xu hướng công nghệ và thanh toán số hiện nay.',
            targetTab: 'conversation',
            conversationMode: 'dialogues'
          }
        },
        {
          id: 'rm-hsk4-d12',
          dayNumber: 12,
          title: 'Nhấn mạnh giọng điệu với câu hỏi tu từ 难道...吗',
          theme: 'Phản biện, nghi vấn & sự thật',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d12-w1',
              hanzi: '难道',
              pinyin: 'nándào',
              meaning: 'chẳng lẽ',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK4',
              category: 'Tu từ',
              exampleSentence: '难道你连这一点小事都不愿意帮忙吗？',
              examplePinyin: 'Nándào nǐ lián zhè yìdiǎn xiǎoshì dōu bú yuànyì bāngmáng ma?',
              exampleMeaning: 'Chẳng lẽ ngay cả chuyện nhỏ này bạn cũng không chịu giúp sao?',
              contextNotes: 'Dùng để hỏi ngược lại nhằm nhấn mạnh khẳng định hoặc phủ định mạnh mẽ.'
            },
            {
              id: 'rm-hsk4-d12-w2',
              hanzi: '怀疑',
              pinyin: 'huáiyí',
              meaning: 'nghi ngờ, hoài nghi',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Tâm lý',
              exampleSentence: '他一向很诚实，难道你怀疑他说谎吗？',
              examplePinyin: 'Tā yíxiàng hěn chéngshí, nándào nǐ huáiyí tā shuōhuǎng ma?',
              exampleMeaning: 'Anh ấy vốn rất trung thực, chẳng lẽ bạn nghi ngờ anh ấy nói dối sao?',
              contextNotes: 'Có thể ghép: 产生怀疑, 怀疑态度.'
            },
            {
              id: 'rm-hsk4-d12-w3',
              hanzi: '值得',
              pinyin: 'zhídé',
              meaning: 'đáng, xứng đáng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'Đánh giá',
              exampleSentence: '这样用心的作品难道不值得我们推荐吗？',
              examplePinyin: 'Zhèyàng yòngxīn de zuòpǐn nándào bù zhídé wǒmen tuījiàn ma?',
              exampleMeaning: 'Tác phẩm tâm huyết như thế chẳng lẽ không đáng để chúng ta giới thiệu sao?',
              contextNotes: 'Rất hay đi với 值得学习, 值得信任, 值得一看.'
            },
            {
              id: 'rm-hsk4-d12-w4',
              hanzi: '误解',
              pinyin: 'wùjiě',
              meaning: 'hiểu sai, hiểu lầm',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '有时候一句没说清的话，就可能造成误解。',
              examplePinyin: 'Yǒushíhou yí jù méi shuō qīng de huà, jiù kěnéng zàochéng wùjiě.',
              exampleMeaning: 'Có lúc một câu nói chưa rõ ý thôi cũng có thể gây ra hiểu lầm.',
              contextNotes: 'Trang trọng hơn 误会 một chút trong văn viết.'
            },
            {
              id: 'rm-hsk4-d12-w5',
              hanzi: '真相',
              pinyin: 'zhēnxiàng',
              meaning: 'sự thật (ẩn phía sau)',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'Tư duy',
              exampleSentence: '调查清楚之前，先别急着判断真相。',
              examplePinyin: 'Diàochá qīngchu zhīqián, xiān bié jí zhe pànduàn zhēnxiàng.',
              exampleMeaning: 'Trước khi điều tra rõ ràng, đừng vội phán đoán sự thật.',
              contextNotes: 'Cụm hay dùng: 了解真相, 揭开真相.'
            },
            {
              id: 'rm-hsk4-d12-w6',
              hanzi: '尊重',
              pinyin: 'zūnzhòng',
              meaning: 'tôn trọng',
              partOfSpeech: 'Động từ / Danh từ',
              hskLevel: 'HSK4',
              category: 'Giao tiếp',
              exampleSentence: '互相尊重是建立信任的基础。',
              examplePinyin: 'Hùxiāng zūnzhòng shì jiànlì xìnrèn de jīchǔ.',
              exampleMeaning: 'Tôn trọng lẫn nhau là nền tảng để xây dựng niềm tin.',
              contextNotes: 'Cụm quen thuộc: 尊重意见, 赢得尊重.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d12-g1',
              pattern: '难道 + Mệnh đề khẳng định / phủ định + 吗？',
              title: 'Câu hỏi tu từ 难道...吗',
              explanationVi: 'Dùng để nhấn mạnh một điều hiển nhiên: câu hỏi dạng khẳng định ("难道他不知道吗？") ngụ ý phủ định ("anh ấy hẳn phải biết chứ"); câu hỏi dạng phủ định ("难道不值得吗？") ngụ ý khẳng định mạnh ("rõ ràng rất đáng").',
              examples: [
                {
                  hanzi: '今天这么重要的会议，难道你忘了吗？',
                  pinyin: 'Jīntiān zhème zhòngyào de huìyì, nándào nǐ wàng le ma?',
                  meaning: 'Cuộc họp quan trọng thế này hôm nay, chẳng lẽ bạn quên rồi sao?'
                },
                {
                  hanzi: '朋友之间难道不应该互相尊重吗？',
                  pinyin: 'Péngyou zhījiān nándào bù yīnggāi hùxiāng zūnzhòng ma?',
                  meaning: 'Giữa bạn bè chẳng lẽ không nên tôn trọng lẫn nhau sao?'
                }
              ],
              examTrapVi: 'Trong bài đọc hiểu HSK 4, luôn đảo ngược cực khẳng định/phủ định của câu 难道...吗 để nắm đúng ý thật của tác giả (ví dụ: "难道不好吗？" = "非常好！").',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d12-g1-q1',
                  prompt: 'Ý thật của câu "这样做难道不对吗？" là:',
                  options: [
                    '这样做不对。',
                    '这样做很对。',
                    '不知道对不对。',
                    '不能这样做。'
                  ],
                  correctAnswer: '这样做很对。',
                  explanationVi: 'Câu hỏi tu từ dạng phủ định (不对吗) nhằm khẳng định mạnh mẽ là "rất đúng".'
                },
                {
                  id: 'rm-hsk4-d12-g1-q2',
                  prompt: 'Trợ từ cuối câu phổ biến nhất đi với 难道 là:',
                  options: ['呢', '吧', '吗', '啊'],
                  correctAnswer: '吗',
                  explanationVi: 'Cấu trúc kinh điển của câu tu từ là 难道...吗？'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Thi thử HSK 4',
            description: 'Tổng duyệt đọc hiểu và ngữ pháp qua bài thi mô phỏng cuối lộ trình HSK 4.',
            targetTab: 'exam'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m3-cp',
        title: 'Kiểm tra cột mốc 3 — HSK 4',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m3-cp-q1',
            prompt: 'Điền giới từ chỉ phương thức: "___这次调查，团队找到了真正的原因。"',
            options: ['通过', '由于', '随着', '难道'],
            correctAnswer: '通过',
            explanationVi: '通过 nhấn mạnh phương thức/công cụ để đạt kết quả.'
          },
          {
            id: 'rm-hsk4-m3-cp-q2',
            prompt: 'Điền giới từ chỉ nguyên nhân trang trọng: "___交通拥堵，他迟到了十分钟。"',
            options: ['随着', '由于', '通过', '即使'],
            correctAnswer: '由于',
            explanationVi: '由于 dùng báo nguyên nhân trực tiếp gây ra kết quả.'
          },
          {
            id: 'rm-hsk4-m3-cp-q3',
            prompt: 'Chọn từ nối xu hướng song hành: "___科技进步，人们的工作方式越来越灵活。"',
            options: ['随着', '因为', '难道', '与其'],
            correctAnswer: '随着',
            explanationVi: '随着 diễn tả sự biến đổi song hành theo thời gian.'
          },
          {
            id: 'rm-hsk4-m3-cp-q4',
            prompt: 'Câu "这个方案难道不值得尝试吗？" ngụ ý điều gì?',
            options: [
              '这个方案不值得尝试。',
              '这个方案非常值得尝试。',
              '这个方案还没准备好。',
              '这个方案风险太高。'
            ],
            correctAnswer: '这个方案非常值得尝试。',
            explanationVi: 'Câu tu từ phủ định với 难道...吗 mang nghĩa khẳng định mạnh.'
          },
          {
            id: 'rm-hsk4-m3-cp-q5',
            prompt: 'Từ nào có nghĩa "sự thật ẩn phía sau"?',
            options: ['趋势', '误解', '真相', '拥堵'],
            correctAnswer: '真相',
            explanationVi: '真相 là sự thật cốt lõi của sự việc.'
          }
        ]
      }
    }
  ]
};
