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
  title: 'Lộ trình HSK 4 (3.0) Tập Thượng',
  subtitle: 'Chinh phục 10 bài học thực tế từ Giáo trình HSK 4 (3.0) 上: du học, thuê nhà, thanh toán số, ẩm thực, sức khỏe, công sở và du lịch hai miền.',
  hsk30TargetVocab: '390 từ (HSK 4 3.0 上)',
  accentColor: '#8B5CF6',
  milestones: [
    {
      id: 'rm-hsk4-m1',
      order: 1,
      title: 'Cột mốc 1: Bài 1 – Bài 4 (Hội nhập đời sống Trung Quốc)',
      summary: 'Làm chủ ngôn ngữ nhập học, thuê nhà, thanh toán di động và giúp đỡ người khác với 任何, 要是…就…, 就是了, 不过, 不仅…还…, V+得/不+了 và 再说.',
      days: [
        {
          id: 'rm-hsk4-d1',
          dayNumber: 1,
          title: 'Bài 1: 我们来中国学习了 — Nhập học & Xin học bổng',
          theme: 'Du học, thủ tục nhập học & học bổng',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d1-w1',
              hanzi: '签证',
              pinyin: 'qiānzhèng',
              meaning: 'thị thực (visa)',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '请把护照和签证交给老师。',
              examplePinyin: 'Qǐng bǎ hùzhào hé qiānzhèng jiāo gěi lǎoshī.',
              exampleMeaning: 'Xin hãy đưa hộ chiếu và thị thực cho giáo viên.',
              contextNotes: 'Cụm hay gặp: 办理签证 (làm thủ tục visa).'
            },
            {
              id: 'rm-hsk4-d1-w2',
              hanzi: '入学',
              pinyin: 'rùxué',
              meaning: 'nhập học',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '明天是新生入学的时间。',
              examplePinyin: 'Míngtiān shì xīnshēng rùxué de shíjiān.',
              exampleMeaning: 'Ngày mai là thời gian nhập học của tân sinh viên.',
              contextNotes: 'Hay ghép: 入学通知书 (giấy báo nhập học).'
            },
            {
              id: 'rm-hsk4-d1-w3',
              hanzi: '材料',
              pinyin: 'cáiliào',
              meaning: 'tài liệu; hồ sơ',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '申请奖学金需要准备很多材料。',
              examplePinyin: 'Shēnqǐng jiǎngxuéjīn xūyào zhǔnbèi hěn duō cáiliào.',
              exampleMeaning: 'Xin học bổng cần chuẩn bị rất nhiều hồ sơ, tài liệu.',
              contextNotes: 'Dùng cho hồ sơ giấy tờ hoặc nguyên liệu.'
            },
            {
              id: 'rm-hsk4-d1-w4',
              hanzi: '任何',
              pinyin: 'rènhé',
              meaning: 'bất kỳ; bất cứ',
              partOfSpeech: 'Đại từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '你有任何问题都可以问我。',
              examplePinyin: 'Nǐ yǒu rènhé wèntí dōu kěyǐ wèn wǒ.',
              exampleMeaning: 'Bạn có bất kỳ vấn đề gì đều có thể hỏi tôi.',
              contextNotes: 'Thường đứng trước danh từ, kết hợp với 都 hoặc 也.'
            },
            {
              id: 'rm-hsk4-d1-w5',
              hanzi: '申请',
              pinyin: 'shēnqǐng',
              meaning: 'nộp đơn xin; đăng ký',
              partOfSpeech: 'Động từ/Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '我想申请下学期的奖学金。',
              examplePinyin: 'Wǒ xiǎng shēnqǐng xià xuéqī de jiǎngxuéjīn.',
              exampleMeaning: 'Tôi muốn nộp đơn xin học bổng học kỳ sau.',
              contextNotes: 'Hay đi với 申请签证, 申请奖学金, 申请工作.'
            },
            {
              id: 'rm-hsk4-d1-w6',
              hanzi: '奖学金',
              pinyin: 'jiǎngxuéjīn',
              meaning: 'học bổng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '表现好的学生有机会获得奖学金。',
              examplePinyin: 'Biǎoxiàn hǎo de xuésheng yǒu jīhuì huòdé jiǎngxuéjīn.',
              exampleMeaning: 'Sinh viên thể hiện tốt có cơ hội nhận học bổng.',
              contextNotes: 'Cụm cố định: 获得奖学金.'
            },
            {
              id: 'rm-hsk4-d1-w7',
              hanzi: '减轻',
              pinyin: 'jiǎnqīng',
              meaning: 'giảm bớt; làm nhẹ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 01',
              exampleSentence: '这份工作减轻了我的经济压力。',
              examplePinyin: 'Zhè fèn gōngzuò jiǎnqīng le wǒ de jīngjì yālì.',
              exampleMeaning: 'Công việc này giúp tôi giảm bớt áp lực kinh tế.',
              contextNotes: 'Thường đi với 压力, 负担 (gánh nặng).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d1-g1',
              pattern: '任何 + Danh từ + 都 / 也 + V',
              title: 'Đại từ chỉ định “任何” (bất kỳ)',
              explanationVi: 'Dùng 任何 trước danh từ để chỉ toàn bộ các đối tượng trong phạm vi nói tới không có ngoại lệ. Trong câu khẳng định thường kết hợp với 都; trong câu phủ định kết hợp với 也/都 + 不/没.',
              examples: [
                {
                  hanzi: '你们以后有任何问题都可以来找我。',
                  pinyin: 'Nǐmen yǐhòu yǒu rènhé wèntí dōu kěyǐ lái zhǎo wǒ.',
                  meaning: 'Sau này các em có bất kỳ vấn đề gì đều có thể đến tìm thầy/cô.'
                },
                {
                  hanzi: '我不想错过任何一次学习机会。',
                  pinyin: 'Wǒ bù xiǎng cuòguò rènhé yí cì xuéxí jīhuì.',
                  meaning: 'Tôi không muốn bỏ lỡ bất kỳ cơ hội học tập nào.'
                }
              ],
              examTrapVi: 'Không dùng 任何 đứng sau danh từ; và tránh bỏ sót phó từ 都/也 ở vế vị ngữ.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d1-g1-q1',
                  prompt: 'Điền từ thích hợp: "你有___困难，都可以告诉我。"',
                  options: ['任何', '否则', '至少', '稍微'],
                  correctAnswer: '任何',
                  explanationVi: '任何 đứng trước danh từ 困难 kết hợp với 都 diễn đạt phạm vi không ngoại lệ.'
                },
                {
                  id: 'rm-hsk4-d1-g1-q2',
                  prompt: 'Chọn câu đúng ngữ pháp với 任何:',
                  options: ['任何人都喜欢他。', '人任何都喜欢他。', '任何喜欢他都人。', '喜欢他任何人都。'],
                  correctAnswer: '任何人都喜欢他。',
                  explanationVi: '任何 luôn đặt ngay trước danh từ mà nó bổ nghĩa.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d1-g2',
              pattern: '要是 + Điều kiện giả định，(S) + 就 + Kết quả',
              title: 'Câu phức giả định “要是……，就……”',
              explanationVi: 'Tương đương 如果……，就…… nhưng sắc thái khẩu ngữ tự nhiên và gần gũi hơn. Có thể thêm 的话 ở cuối vế điều kiện: 要是……的话，就…….',
              examples: [
                {
                  hanzi: '要是申请到奖学金，就能减轻不少经济压力。',
                  pinyin: 'Yàoshi shēnqǐng dào jiǎngxuéjīn, jiù néng jiǎnqīng bùshǎo jīngjì yālì.',
                  meaning: 'Nếu xin được học bổng thì có thể giảm bớt đáng kể áp lực kinh tế.'
                },
                {
                  hanzi: '要是明天不下雨，我们就去校园散步。',
                  pinyin: 'Yàoshi míngtiān bú xiàyǔ, wǒmen jiù qù xiàoyuán sànbù.',
                  meaning: 'Nếu ngày mai trời không mưa thì chúng ta đi dạo trong khuôn viên trường.'
                }
              ],
              examTrapVi: 'Trong câu hai chủ ngữ khác nhau, chủ ngữ vế sau đứng trước 就 (ví dụ: 要是你忙，我就自己去).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d1-g2-q1',
                  prompt: 'Điền cặp liên từ phù hợp: "___准备好材料，明天___能去办学生证。"',
                  options: ['要是…就…', '尽管…还是…', '不仅…而且…', '不管…也…'],
                  correctAnswer: '要是…就…',
                  explanationVi: 'Câu nêu giả thiết điều kiện và kết quả kéo theo nên dùng 要是…就….'
                },
                {
                  id: 'rm-hsk4-d1-g2-q2',
                  prompt: 'Vị trí chủ ngữ vế sau khi dùng 就 là:',
                  options: ['Đứng trước 就', 'Đứng sau 就', 'Bắt buộc lược bỏ', 'Đứng trước 要是'],
                  correctAnswer: 'Đứng trước 就',
                  explanationVi: 'Với cấu trúc giả định, chủ ngữ vế 2 đặt trước 就.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện nghe và nhập vai thủ tục nhập học, xin học bổng cùng Bài 1.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b01'
          }
        },
        {
          id: 'rm-hsk4-d2',
          dayNumber: 2,
          title: 'Bài 2: 租到了合适的房子 — Thuê căn nhà phù hợp',
          theme: 'Thuê nhà, chủ nhà & môi trường sống',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk4-d2-w1',
              hanzi: '房东',
              pinyin: 'fángdōng',
              meaning: 'chủ nhà; người cho thuê nhà',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '这个房东人很热情。',
              examplePinyin: 'Zhège fángdōng rén hěn rèqíng.',
              exampleMeaning: 'Chủ nhà này rất nhiệt tình.',
              contextNotes: 'Đối lập với 房客 (người thuê nhà).'
            },
            {
              id: 'rm-hsk4-d2-w2',
              hanzi: '房租',
              pinyin: 'fángzū',
              meaning: 'tiền thuê nhà',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '这里房租每月五千五百元。',
              examplePinyin: 'Zhèlǐ fángzū měi yuè wǔqiān wǔbǎi yuán.',
              exampleMeaning: 'Tiền thuê nhà ở đây mỗi tháng 5.500 tệ.',
              contextNotes: 'Hay ghép: 交房租 (đóng tiền nhà).'
            },
            {
              id: 'rm-hsk4-d2-w3',
              hanzi: '收拾',
              pinyin: 'shōushi',
              meaning: 'dọn dẹp; thu xếp gọn gàng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '房间已经收拾好了。',
              examplePinyin: 'Fángjiān yǐjīng shōushi hǎo le.',
              exampleMeaning: 'Phòng đã dọn dẹp gọn gàng rồi.',
              contextNotes: 'Thường đi với 房间, 行李 (hành lý).'
            },
            {
              id: 'rm-hsk4-d2-w4',
              hanzi: '周围',
              pinyin: 'zhōuwéi',
              meaning: 'xung quanh; khu vực xung quanh',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '小区周围很安静，也很方便。',
              examplePinyin: 'Xiǎoqū zhōuwéi hěn ānjìng, yě hěn fāngbiàn.',
              exampleMeaning: 'Xung quanh khu dân cư rất yên tĩnh và tiện lợi.',
              contextNotes: 'Chỉ phạm vi không gian liền kề xung quanh.'
            },
            {
              id: 'rm-hsk4-d2-w5',
              hanzi: '不过',
              pinyin: 'búguò',
              meaning: 'nhưng; tuy nhiên',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '房子挺大，不过房租有点儿贵。',
              examplePinyin: 'Fángzi tǐng dà, búguò fángzū yǒudiǎnr guì.',
              exampleMeaning: 'Nhà khá rộng, nhưng tiền thuê hơi đắt chút.',
              contextNotes: 'Chuyển ý nhẹ nhàng hơn 但是.'
            },
            {
              id: 'rm-hsk4-d2-w6',
              hanzi: '恐怕',
              pinyin: 'kǒngpà',
              meaning: 'e rằng; có lẽ là',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '周末他们玩到很晚，恐怕会影响你休息。',
              examplePinyin: 'Zhōumò tāmen wán dào hěn wǎn, kǒngpà huì yǐngxiǎng nǐ xiūxi.',
              exampleMeaning: 'Cuối tuần họ chơi muộn, e rằng sẽ ảnh hưởng bạn nghỉ ngơi.',
              contextNotes: 'Phó từ biểu thị sự dự đoán kèm lo ngại lịch sự.'
            },
            {
              id: 'rm-hsk4-d2-w7',
              hanzi: '入住',
              pinyin: 'rùzhù',
              meaning: 'chuyển vào ở; nhận phòng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 02',
              exampleSentence: '明天我就可以入住新家了。',
              examplePinyin: 'Míngtiān wǒ jiù kěyǐ rùzhù xīnjiā le.',
              exampleMeaning: 'Ngày mai tôi có thể chuyển vào nhà mới rồi.',
              contextNotes: 'Dùng cả cho khách sạn: 入住酒店.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d2-g1',
              pattern: 'Mệnh đề / V + 就是了',
              title: 'Cấu trúc cuối câu “……，就是了”',
              explanationVi: 'Đặt ở cuối câu mang nghĩa “cứ… là được”, “thế là xong”, dùng để đưa ra giải pháp đơn giản, dứt khoát hoặc trấn an người nghe không cần lo lắng phức tạp.',
              examples: [
                {
                  hanzi: '如果决定租了，告诉我就是了。',
                  pinyin: 'Rúguǒ juédìng zū le, gàosu wǒ jiùshì le.',
                  meaning: 'Nếu quyết định thuê rồi thì cứ báo tôi là được.'
                },
                {
                  hanzi: '你不用担心，到时候我帮你就是了。',
                  pinyin: 'Nǐ búyòng dānxīn, dào shíhou wǒ bāng nǐ jiùshì le.',
                  meaning: 'Cậu không cần lo, đến lúc đó mình giúp cậu là xong.'
                }
              ],
              examTrapVi: 'Không nhầm 就是了 (cuối câu: cứ thế là được) với 就是 (phó từ nhấn mạnh giữa câu: chính là).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d2-g1-q1',
                  prompt: 'Chọn câu thể hiện ý “không cần lo, cứ gọi cho tôi là được”:',
                  options: ['有事给我打电话就是了。', '有事就是给我打电话。', '就是有事给我打电话了。', '有事给我打电话不过了。'],
                  correctAnswer: '有事给我打电话就是了。',
                  explanationVi: '就是了 đặt ở cuối câu mang sắc thái trấn an nhẹ nhàng.'
                },
                {
                  id: 'rm-hsk4-d2-g1-q2',
                  prompt: 'Từ 就是了 trong câu thuê nhà diễn đạt sắc thái nào?',
                  options: [
                    'Đề xuất cách xử lý đơn giản',
                    'Phủ định hoàn toàn',
                    'Câu hỏi nghi ngờ',
                    'Diễn tả quá khứ'
                  ],
                  correctAnswer: 'Đề xuất cách xử lý đơn giản',
                  explanationVi: '就是了 thể hiện mọi việc rất đơn giản, chỉ cần làm vậy là xong.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d2-g2',
              pattern: 'Vế 1，不过 + Vế 2 (nhận xét đối lập nhẹ)',
              title: 'Câu phức chuyển ý “……，不过……”',
              explanationVi: 'Dùng 不过 để nối một thông tin bổ sung, ngoại lệ hoặc hạn chế nhỏ so với vế trước. Sắc thái nhẹ nhàng, lịch sự và rất tự nhiên trong khẩu ngữ khi khen – góp ý.',
              examples: [
                {
                  hanzi: '这个小区的环境真不错，不过周末可能有点儿吵。',
                  pinyin: 'Zhège xiǎoqū de huánjìng zhēn búcuò, búguò zhōumò kěnéng yǒudiǎnr chǎo.',
                  meaning: 'Môi trường khu này thật tốt, nhưng cuối tuần có thể hơi ồn chút.'
                },
                {
                  hanzi: '这件衣服很好看，不过价格太贵了。',
                  pinyin: 'Zhè jiàn yīfu hěn hǎokàn, búguò jiàgé tài guì le.',
                  meaning: 'Chiếc áo này rất đẹp, nhưng giá hơi đắt quá.'
                }
              ],
              examTrapVi: 'Trong văn viết trang trọng, người ta thường dùng 然而 hoặc 但是 thay cho 不过.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d2-g2-q1',
                  prompt: 'Điền liên từ phù hợp: "房间又大又亮，___离地铁站有点儿远。"',
                  options: ['不过', '既然', '否则', '至少'],
                  correctAnswer: '不过',
                  explanationVi: 'Hai vế nêu ưu điểm và một hạn chế nhỏ nên dùng 不过.'
                },
                {
                  id: 'rm-hsk4-d2-g2-q2',
                  prompt: 'Chọn sắc thái đúng của 不过:',
                  options: [
                    'Chuyển ý nhẹ nhàng trong khẩu ngữ',
                    'Chỉ nguyên nhân trực tiếp',
                    'Nêu điều kiện tối thiểu',
                    'Liệt kê thứ tự thời gian'
                  ],
                  correctAnswer: 'Chuyển ý nhẹ nhàng trong khẩu ngữ',
                  explanationVi: '不过 là liên từ chuyển ý mềm mại, tự nhiên.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại xem phòng và đánh giá khu dân cư với chủ nhà, Lý Văn.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b02'
          }
        },
        {
          id: 'rm-hsk4-d3',
          dayNumber: 3,
          title: 'Bài 3: 手机扫一扫 — Hỏi đường & Thanh toán điện thoại',
          theme: 'Chỉ đường, ứng dụng di động & mua sắm online',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d3-w1',
              hanzi: '十字路口',
              pinyin: 'shízì lùkǒu',
              meaning: 'ngã tư',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '到十字路口直接右转。',
              examplePinyin: 'Dào shízì lùkǒu zhíjiē yòuzhuǎn.',
              exampleMeaning: 'Đến ngã tư thì rẽ phải ngay.',
              contextNotes: 'Từ ghép thường gặp trong câu hỏi đường.'
            },
            {
              id: 'rm-hsk4-d3-w2',
              hanzi: '熟悉',
              pinyin: 'shúxī',
              meaning: 'quen thuộc; nắm rõ',
              partOfSpeech: 'Động từ/Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '我刚来中国，还不熟悉这里的路。',
              examplePinyin: 'Wǒ gāng lái Zhōngguó, hái bù shúxī zhèlǐ de lù.',
              exampleMeaning: 'Tôi mới tới Trung Quốc, vẫn chưa quen đường ở đây.',
              contextNotes: 'Dùng cho địa điểm, công việc hoặc con người.'
            },
            {
              id: 'rm-hsk4-d3-w3',
              hanzi: '目的地',
              pinyin: 'mùdìdì',
              meaning: 'điểm đến; nơi cần đến',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '用手机地图很容易找到目的地。',
              examplePinyin: 'Yòng shǒujī dìtú hěn róngyì zhǎodào mùdìdì.',
              exampleMeaning: 'Dùng bản đồ điện thoại rất dễ tìm ra điểm đến.',
              contextNotes: 'Thường dùng khi đi lại, du lịch.'
            },
            {
              id: 'rm-hsk4-d3-w4',
              hanzi: '下载',
              pinyin: 'xiàzài',
              meaning: 'tải xuống',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '他帮我下载了微信和支付宝。',
              examplePinyin: 'Tā bāng wǒ xiàzài le Wēixìn hé Zhīfùbǎo.',
              exampleMeaning: 'Cậu ấy giúp tôi tải WeChat và Alipay.',
              contextNotes: 'Trái nghĩa với 上传 (tải lên).'
            },
            {
              id: 'rm-hsk4-d3-w5',
              hanzi: '进行',
              pinyin: 'jìnxíng',
              meaning: 'tiến hành; thực hiện',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '他教我用手机进行支付。',
              examplePinyin: 'Tā jiāo wǒ yòng shǒujī jìnxíng zhīfù.',
              exampleMeaning: 'Cậu ấy dạy tôi thanh toán bằng điện thoại.',
              contextNotes: 'Đi với động từ hai âm tiết để câu trang trọng hơn.'
            },
            {
              id: 'rm-hsk4-d3-w6',
              hanzi: '扫码',
              pinyin: 'sǎomǎ',
              meaning: 'quét mã QR',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '现在大家出门都习惯扫码结账。',
              examplePinyin: 'Xiànzài dàjiā chūmén dōu xíguàn sǎomǎ jiézhàng.',
              exampleMeaning: 'Bây giờ mọi người ra ngoài đều quen quét mã thanh toán.',
              contextNotes: 'Viết tắt của 扫描二维码.'
            },
            {
              id: 'rm-hsk4-d3-w7',
              hanzi: '快递',
              pinyin: 'kuàidì',
              meaning: 'chuyển phát nhanh',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 03',
              exampleSentence: '快递员要到了，我得马上回去。',
              examplePinyin: 'Kuàidìyuán yào dào le, wǒ děi mǎshàng huíqù.',
              exampleMeaning: 'Người giao hàng sắp tới rồi, tôi phải về ngay.',
              contextNotes: 'Cụm hay dùng: 取快递 (lấy hàng chuyển phát).'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d3-g1',
              pattern: 'S + Adj/V + 是 + Adj/V，就是 / 不过……',
              title: 'Câu phức nhượng bộ “……×是×，就是/不过……”',
              explanationVi: 'Lặp lại tính từ hoặc động từ theo mẫu ×是× để thừa nhận một sự thật là đúng, sau đó dùng 就是 hoặc 不过 để nêu ra điểm bất cập, khó khăn hoặc điều khiến người nói vẫn băn khoăn.',
              examples: [
                {
                  hanzi: '北京是大，不过这边的路很好找。',
                  pinyin: 'Běijīng shì dà, búguò zhèbian de lù hěn hǎo zhǎo.',
                  meaning: 'Bắc Kinh rộng thật, nhưng đường bên này rất dễ tìm.'
                },
                {
                  hanzi: '这件衣服好看是好看，就是有点儿贵。',
                  pinyin: 'Zhè jiàn yīfu hǎokàn shì hǎokàn, jiùshì yǒudiǎnr guì.',
                  meaning: 'Cái áo này đẹp thì đẹp thật, chỉ có điều hơi đắt.'
                }
              ],
              examTrapVi: 'Hai chữ × trước và sau 是 phải giống hệt nhau; không đặt 很 trước tính từ đứng đầu mẫu ×是×.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d3-g1-q1',
                  prompt: 'Chọn câu đúng cấu trúc ×是×，就是/不过……:',
                  options: [
                    '这个软件好用是好用，就是需要网络。',
                    '这个软件很好用是好用，就是需要网络。',
                    '这个软件好用是，就是需要网络。',
                    '这个软件好用不错，而且需要网络。'
                  ],
                  correctAnswer: '这个软件好用是好用，就是需要网络。',
                  explanationVi: 'Trước mẫu ×是× không kèm phó từ mức độ 很.'
                },
                {
                  id: 'rm-hsk4-d3-g1-q2',
                  prompt: 'Mẫu ×是× thường được theo sau bởi liên từ nào?',
                  options: ['就是 / 不过', '因为 / 所以', '既然 / 就', '不管 / 都'],
                  correctAnswer: '就是 / 不过',
                  explanationVi: 'Vế sau nêu ngoại lệ/hạn chế nên đi với 就是 hoặc 不过.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d3-g2',
              pattern: 'S + 不仅/不光……，还/而且……',
              title: 'Câu phức tăng tiến “不仅/不光……，还/而且……”',
              explanationVi: 'Diễn đạt quan hệ tăng tiến, bổ sung ý mạnh hơn cho vế trước. Khi cả hai vế cùng một chủ ngữ, chủ ngữ đứng trước 不仅/不光; khi khác chủ ngữ, mỗi chủ ngữ đứng sau 不仅 và 而且.',
              examples: [
                {
                  hanzi: '现在我不仅会扫码结账，还会用手机在网上购物了。',
                  pinyin: 'Xiànzài wǒ bùjǐn huì sǎomǎ jiézhàng, hái huì yòng shǒujī zài wǎngshàng gòuwù le.',
                  meaning: 'Bây giờ mình không chỉ biết quét mã thanh toán mà còn biết mua sắm online bằng điện thoại.'
                },
                {
                  hanzi: '王老师不光教我们说中文，而且带我们了解中国文化。',
                  pinyin: 'Wáng lǎoshī bùguāng jiāo wǒmen shuō Zhōngwén, érqiě dài wǒmen liǎojiě Zhōngguó wénhuà.',
                  meaning: 'Cô Vương không chỉ dạy chúng tôi nói tiếng Trung mà còn giúp chúng tôi hiểu văn hóa Trung Quốc.'
                }
              ],
              examTrapVi: 'Rất dễ sai vị trí chủ ngữ trong bài sắp xếp câu HSK 4: cùng 1 chủ ngữ thì S + 不仅……，还…… (không viết 不仅 + S……).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d3-g2-q1',
                  prompt: 'Chọn câu có vị trí chủ ngữ chuẩn xác:',
                  options: [
                    '这家店不仅菜好吃，而且服务好。',
                    '不仅这家店菜好吃，而且服务好。',
                    '这家店菜好吃不仅，而且服务好。',
                    '这家店不仅菜好吃，服务而且好。'
                  ],
                  correctAnswer: '这家店不仅菜好吃，而且服务好。',
                  explanationVi: 'Cùng chủ ngữ 这家店 phải đặt trước 不仅.'
                },
                {
                  id: 'rm-hsk4-d3-g2-q2',
                  prompt: 'Từ nào có thể thay thế cho 不仅 trong khẩu ngữ?',
                  options: ['不光', '否则', '尽管', '既然'],
                  correctAnswer: '不光',
                  explanationVi: '不光 đồng nghĩa với 不仅, thường gặp trong giao tiếp tự nhiên.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Thực hành hỏi đường, quét mã thanh toán và nhận hàng chuyển phát nhanh.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b03'
          }
        },
        {
          id: 'rm-hsk4-d4',
          dayNumber: 4,
          title: 'Bài 4: 很高兴能帮助你 — Giúp đỡ người lạ & Hàng xóm',
          theme: 'Giao tiếp cộng đồng & sự tương trợ',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d4-w1',
              hanzi: '停',
              pinyin: 'tíng',
              meaning: 'dừng; ngừng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '我忘了交电话费，手机停机了。',
              examplePinyin: 'Wǒ wàng le jiāo diànhuàfèi, shǒujī tíngjī le.',
              exampleMeaning: 'Tôi quên đóng cước nên điện thoại bị ngắt mạng rồi.',
              contextNotes: '停机 dùng riêng cho điện thoại ngừng dịch vụ.'
            },
            {
              id: 'rm-hsk4-d4-w2',
              hanzi: '信号',
              pinyin: 'xìnhào',
              meaning: 'tín hiệu',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '地铁里没有信号，上不了网。',
              examplePinyin: 'Dìtiě lǐ méiyǒu xìnhào, shàngbuliǎo wǎng.',
              exampleMeaning: 'Trong tàu điện ngầm không có sóng nên không lên mạng được.',
              contextNotes: 'Dùng cho sóng điện thoại, wifi, tín hiệu đèn.'
            },
            {
              id: 'rm-hsk4-d4-w3',
              hanzi: '感谢',
              pinyin: 'gǎnxiè',
              meaning: 'cảm ơn; biết ơn',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '太感谢你帮我买了车票！',
              examplePinyin: 'Tài gǎnxiè nǐ bāng wǒ mǎi le chēpiào!',
              exampleMeaning: 'Cảm ơn bạn nhiều lắm vì đã mua vé giúp tôi!',
              contextNotes: 'Trang trọng hơn 谢谢.'
            },
            {
              id: 'rm-hsk4-d4-w4',
              hanzi: '方式',
              pinyin: 'fāngshì',
              meaning: 'phương thức; cách thức',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '能不能告诉我你的联系方式？',
              examplePinyin: 'Néng bu néng gàosu wǒ nǐ de liánxì fāngshì?',
              exampleMeaning: 'Bạn có thể cho tôi phương thức liên lạc được không?',
              contextNotes: 'Cụm cố định: 联系方式, 生活方式.'
            },
            {
              id: 'rm-hsk4-d4-w5',
              hanzi: '提',
              pinyin: 'tí',
              meaning: 'xách; mang; nhắc đến',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '这几个袋子很重，我帮您提上去吧。',
              examplePinyin: 'Zhè jǐ gè dàizi hěn zhòng, wǒ bāng nín tí shàngqù ba.',
              exampleMeaning: 'Mấy cái túi này nặng lắm, để cháu xách lên giúp cô nhé.',
              contextNotes: 'Chỉ động tác xách bằng tay buông xuống.'
            },
            {
              id: 'rm-hsk4-d4-w6',
              hanzi: '再说',
              pinyin: 'zàishuō',
              meaning: 'hơn nữa; chưa kể là',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '我正好顺路，再说邻居就是要互相帮助。',
              examplePinyin: 'Wǒ zhènghǎo shùnlù, zàishuō línjū jiùshì yào hùxiāng bāngzhù.',
              exampleMeaning: 'Cháu tiện đường mà, hơn nữa hàng xóm là phải giúp đỡ lẫn nhau.',
              contextNotes: 'Đưa thêm lý do quan trọng hơn để thuyết phục.'
            },
            {
              id: 'rm-hsk4-d4-w7',
              hanzi: '互相',
              pinyin: 'hùxiāng',
              meaning: 'lẫn nhau',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 04',
              exampleSentence: '朋友之间应该互相理解、互相支持。',
              examplePinyin: 'Péngyou zhījiān yīnggāi hùxiāng lǐjiě, hùxiāng zhīchí.',
              exampleMeaning: 'Giữa bạn bè nên thấu hiểu và ủng hộ lẫn nhau.',
              contextNotes: 'Phó từ đứng trước động từ hai âm tiết.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d4-g1',
              pattern: 'Động từ + 得/不 + 了 (liǎo) + (Tân ngữ)',
              title: 'Bổ ngữ khả năng “V + 得/不 + 了”',
              explanationVi: 'Diễn đạt khả năng thực hiện được (得了) hoặc không thể thực hiện được (不了) do điều kiện khách quan hoặc chủ quan. Với động từ ly hợp như 上网, tách thành 上不了网.',
              examples: [
                {
                  hanzi: '手机没有信号，上不了网，买不了地铁票了。',
                  pinyin: 'Shǒujī méiyǒu xìnhào, shàngbuliǎo wǎng, mǎibuliǎo dìtiěpiào le.',
                  meaning: 'Điện thoại không có sóng, không lên mạng được, không mua được vé tàu điện.'
                },
                {
                  hanzi: '这么多菜，我们两个人吃得了，不会浪费。',
                  pinyin: 'Zhème duō cài, wǒmen liǎng gè rén chīdeliǎo, bú huì làngfèi.',
                  meaning: 'Nhiều món thế này, hai người tụi mình ăn hết được, không lãng phí đâu.'
                }
              ],
              examTrapVi: 'Chữ 了 ở đây đọc là liǎo (không đọc le). Khi có động từ ly hợp, bắt buộc chèn 不了 vào giữa hai âm tiết.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d4-g1-q1',
                  prompt: 'Cách nói đúng cho “không lên mạng được” là:',
                  options: ['上不了网', '上网不了', '不上网了', '不了上网'],
                  correctAnswer: '上不了网',
                  explanationVi: '上网 là động từ ly hợp nên chèn bổ ngữ khả năng 不了 vào giữa.'
                },
                {
                  id: 'rm-hsk4-d4-g1-q2',
                  prompt: 'Bổ ngữ 了 trong 吃不了 đọc phiên âm nào?',
                  options: ['liǎo', 'le', 'liào', 'lǎo'],
                  correctAnswer: 'liǎo',
                  explanationVi: 'Khi chỉ khả năng hoàn thành hay chịu đựng, 了 đọc là liǎo.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d4-g2',
              pattern: 'Lý do 1，再说 + Lý do 2',
              title: 'Liên từ “再说” (hơn nữa, chưa kể là)',
              explanationVi: 'Dùng trong khẩu ngữ để bổ sung thêm một lý do nữa (thường thuyết phục hơn lý do đầu) nhằm củng cố lời khuyên, đề nghị hoặc lời từ chối lịch sự.',
              examples: [
                {
                  hanzi: '我提着这些东西就算锻炼身体了，再说邻居之间就是要互相帮助啊。',
                  pinyin: 'Wǒ tí zhe zhèxiē dōngxi jiù suàn duànliàn shēntǐ le, zàishuō línjū zhījiān jiùshì yào hùxiāng bāngzhù a.',
                  meaning: 'Cháu xách đồ coi như tập thể dục, hơn nữa hàng xóm với nhau phải giúp đỡ nhau chứ.'
                },
                {
                  hanzi: '今天已经很晚了，再说外边下着雨，明天再去吧。',
                  pinyin: 'Jīntiān yǐjīng hěn wǎn le, zàishuō wàibian xià zhe yǔ, míngtiān zài qù ba.',
                  meaning: 'Hôm nay muộn rồi, chưa kể bên ngoài đang mưa, để mai đi nhé.'
                }
              ],
              examTrapVi: 'Không nhầm liên từ 再说 (hơn nữa) với cụm động từ 再说吧 (để sau hãy tính/nói sau nhé).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d4-g2-q1',
                  prompt: 'Điền liên từ hợp lý: "外面太冷了，___你也还没好，别出门了。"',
                  options: ['再说', '否则', '尽管', '不仅'],
                  correctAnswer: '再说',
                  explanationVi: 'Vế sau bổ sung thêm lý do thứ hai thuyết phục hơn nên dùng 再说.'
                },
                {
                  id: 'rm-hsk4-d4-g2-q2',
                  prompt: 'Câu “这件事明天再说吧” có nghĩa là gì?',
                  options: [
                    'Chuyện này để mai hãy bàn tiếp',
                    'Chuyện này hơn nữa vào ngày mai',
                    'Chuyện này đã nói xong hôm qua',
                    'Chuyện này không bao giờ nói lại'
                  ],
                  correctAnswer: 'Chuyện này để mai hãy bàn tiếp',
                  explanationVi: 'Ở đây 再说 là cụm động từ “nói sau”.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại nhờ giúp đỡ ở ga tàu điện và phụ hàng xóm mang đồ.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b04'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m1-cp',
        title: 'Kiểm tra Cột mốc 1 — Bài 1–4',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m1-cp-q1',
            prompt: 'Điền từ đúng: "你以后有___问题，都可以来办公室找老师。"',
            options: ['任何', '不过', '再说', '顺便'],
            correctAnswer: '任何',
            explanationVi: '任何 + danh từ + 都 nhấn mạnh mọi vấn đề không ngoại lệ.'
          },
          {
            id: 'rm-hsk4-m1-cp-q2',
            prompt: 'Chọn câu đúng ngữ pháp với V + 不了:',
            options: ['没有信号，我上不了网。', '没有信号，我上网不了。', '没有信号，我不了上网。', '没有信号，我上不网了。'],
            correctAnswer: '没有信号，我上不了网。',
            explanationVi: '上网 là động từ ly hợp nên chèn 不了 vào giữa.'
          },
          {
            id: 'rm-hsk4-m1-cp-q3',
            prompt: 'Điền liên từ đúng vị trí: "他___会扫码结账，___会用手机网购。"',
            options: ['不仅…还…', '要是…就…', '不管…都…', '尽管…但是…'],
            correctAnswer: '不仅…还…',
            explanationVi: 'Hai ý cùng chiều tăng tiến, cùng chủ ngữ 他 dùng 不仅…还….'
          },
          {
            id: 'rm-hsk4-m1-cp-q4',
            prompt: 'Mẫu câu nào có nghĩa “cứ báo cho tôi là được”?',
            options: ['告诉我就是了。', '告诉我不过了。', '告诉我再说了。', '告诉我甚至了。'],
            correctAnswer: '告诉我就是了。',
            explanationVi: '……，就是了 ở cuối câu mang nghĩa “cứ… là xong”.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk4-m2',
      order: 2,
      title: 'Cột mốc 2: Bài 5 – Bài 7 (Ẩm thực, sức khỏe & công sở)',
      summary: 'Giao tiếp tự tin trên bàn ăn, tại bệnh viện và trong văn phòng bằng 至少, 够, ……得厉害, 有什么好×的, 在……方面 và 既然……，就…….',
      days: [
        {
          id: 'rm-hsk4-d5',
          dayNumber: 5,
          title: 'Bài 5: “不怕辣”和“怕不辣” — Ẩm thực cay & Chữ Hán',
          theme: 'Văn hóa ẩm thực Trung Quốc & vị giác',
          estimatedMinutes: 25,
          words: [
            {
              id: 'rm-hsk4-d5-w1',
              hanzi: '至少',
              pinyin: 'zhìshǎo',
              meaning: 'ít nhất; tối thiểu',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '你来中国至少两个月了。',
              examplePinyin: 'Nǐ lái Zhōngguó zhìshǎo liǎng gè yuè le.',
              exampleMeaning: 'Bạn đến Trung Quốc ít nhất hai tháng rồi.',
              contextNotes: 'Dùng để nêu giới hạn tối thiểu.'
            },
            {
              id: 'rm-hsk4-d5-w2',
              hanzi: '专门',
              pinyin: 'zhuānmén',
              meaning: 'chuyên; chuyên môn',
              partOfSpeech: 'Phó từ/Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '这道菜是我专门为你做的。',
              examplePinyin: 'Zhè dào cài shì wǒ zhuānmén wèi nǐ zuò de.',
              exampleMeaning: 'Món này tôi làm riêng cho bạn đấy.',
              contextNotes: 'Nhấn mạnh mục đích dành riêng.'
            },
            {
              id: 'rm-hsk4-d5-w3',
              hanzi: '道',
              pinyin: 'dào',
              meaning: 'món (lượng từ cho món ăn)',
              partOfSpeech: 'Lượng từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '这道水煮鱼味道非常不错。',
              examplePinyin: 'Zhè dào Shuǐzhǔyú wèidào fēicháng búcuò.',
              exampleMeaning: 'Món cá luộc Tứ Xuyên này vị rất ngon.',
              contextNotes: 'Lượng từ riêng cho món ăn.'
            },
            {
              id: 'rm-hsk4-d5-w4',
              hanzi: '顺序',
              pinyin: 'shùnxù',
              meaning: 'thứ tự; trình tự',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '相同的字，顺序一换，意思就变了。',
              examplePinyin: 'Xiāngtóng de zì, shùnxù yí huàn, yìsi jiù biàn le.',
              exampleMeaning: 'Những chữ giống nhau đổi thứ tự là đổi nghĩa ngay.',
              contextNotes: 'Hay ghép: 按照顺序 (theo thứ tự).'
            },
            {
              id: 'rm-hsk4-d5-w5',
              hanzi: '够',
              pinyin: 'gòu',
              meaning: 'đủ; thật sự đủ',
              partOfSpeech: 'Phó từ/Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '你的中文水平够高的！',
              examplePinyin: 'Nǐ de Zhōngwén shuǐpíng gòu gāo de!',
              exampleMeaning: 'Trình độ tiếng Trung của cậu cao đủ rồi đấy!',
              contextNotes: 'Vừa là động từ vừa là phó từ mức độ.'
            },
            {
              id: 'rm-hsk4-d5-w6',
              hanzi: '达到',
              pinyin: 'dádào',
              meaning: 'đạt tới; đạt được',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 05',
              exampleSentence: '我的水平还达不到“怕不辣”。',
              examplePinyin: 'Wǒ de shuǐpíng hái dábúdào “pà bú là”.',
              exampleMeaning: 'Trình độ tôi vẫn chưa đạt tới mức “sợ không cay”.',
              contextNotes: 'Thường đi với 水平, 标准, 目标.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d5-g1',
              pattern: '至少 + Số lượng / Mệnh đề khẳng định',
              title: 'Phó từ chỉ phạm vi “至少” (ít nhất, tối thiểu)',
              explanationVi: 'Nhấn mạnh con số hoặc mức độ nhỏ nhất có thể đạt tới. Trái nghĩa với 至少 là 至多 (nhiều nhất, tối đa).',
              examples: [
                {
                  hanzi: '家月，你来中国至少两个月了，习惯吃中餐了吗？',
                  pinyin: 'Jiāyuè, nǐ lái Zhōngguó zhìshǎo liǎng gè yuè le, xíguàn chī Zhōngcān le ma?',
                  meaning: 'Gia Nguyệt, em sang Trung Quốc ít nhất hai tháng rồi, quen ăn đồ Trung chưa?'
                },
                {
                  hanzi: '每天至少要锻炼三十分钟，身体才会更健康。',
                  pinyin: 'Měitiān zhìshǎo yào duànliàn sānshí fēnzhōng, shēntǐ cái huì gèng jiànkāng.',
                  meaning: 'Mỗi ngày ít nhất phải tập thể dục 30 phút thì cơ thể mới khỏe hơn.'
                }
              ],
              examTrapVi: 'Không dùng 至少 trước câu phủ định đơn thuần kiểu 至少他没去 (phải dùng 至少 nêu mặt tối thiểu còn giữ lại).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d5-g1-q1',
                  prompt: 'Điền từ đúng: "去机场路上很堵，我们___要提前一个小时出发。"',
                  options: ['至少', '不过', '偶尔', '甚至'],
                  correctAnswer: '至少',
                  explanationVi: 'Cần nhấn mạnh khoảng thời gian tối thiểu trước khi khởi hành.'
                },
                {
                  id: 'rm-hsk4-d5-g1-q2',
                  prompt: 'Từ trái nghĩa với 至少 là:',
                  options: ['至多', '不够', '既然', '及时'],
                  correctAnswer: '至多',
                  explanationVi: '至少 = ít nhất; 至多 = nhiều nhất.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d5-g2',
              pattern: '够 + Adj + (的) / 不够 + Adj',
              title: 'Phó từ và động từ “够” (đủ, thật sự…)',
              explanationVi: 'Làm động từ nghĩa là đạt đủ số lượng (够了/不够). Làm phó từ đứng trước tính từ (够高的、够热的) diễn tả mức độ rất cao, ấn tượng hoặc đạt tiêu chuẩn.',
              examples: [
                {
                  hanzi: '你的中文水平够高的，这都听懂了！',
                  pinyin: 'Nǐ de Zhōngwén shuǐpíng gòu gāo de, zhè dōu tīngdǒng le!',
                  meaning: 'Trình độ tiếng Trung của cậu cao đủ rồi đấy, câu này cũng hiểu!'
                },
                {
                  hanzi: '怕不辣是担心菜还不够辣呢。',
                  pinyin: 'Pà bú là shì dānxīn cài hái búgòu là ne.',
                  meaning: 'Sợ không cay là lo món ăn vẫn chưa đủ cay đấy.'
                }
              ],
              examTrapVi: 'Không thêm 很 giữa 够 và tính từ (sai: 够很高; đúng: 够高).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d5-g2-q1',
                  prompt: 'Chọn câu đúng với phó từ 够:',
                  options: ['今天天气够冷的。', '今天天气够很冷的。', '今天天气很够冷的。', '今天天气不够很冷。'],
                  correctAnswer: '今天天气够冷的。',
                  explanationVi: '够 trực tiếp đứng trước tính từ, không kèm 很.'
                },
                {
                  id: 'rm-hsk4-d5-g2-q2',
                  prompt: 'Câu “这些钱够买两张票” có 够 đóng vai trò là:',
                  options: ['Động từ', 'Liên từ', 'Đại từ', 'Giới từ'],
                  correctAnswer: 'Động từ',
                  explanationVi: '够 + cụm động từ 买两张票 mang nghĩa “đủ để mua”.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại mời khách ăn tối và bàn về độ cay của món ăn Trung Hoa.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b05'
          }
        },
        {
          id: 'rm-hsk4-d6',
          dayNumber: 6,
          title: 'Bài 6: 我陪你去看病 — Đi khám bệnh ở Trung Quốc',
          theme: 'Bệnh viện, triệu chứng & thủ tục đăng ký khám',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d6-w1',
              hanzi: '咳嗽',
              pinyin: 'késou',
              meaning: 'ho',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '她感冒了，还一直咳嗽。',
              examplePinyin: 'Tā gǎnmào le, hái yìzhí késou.',
              exampleMeaning: 'Cô ấy bị cảm rồi, lại còn ho suốt.',
              contextNotes: 'Kèm theo triệu chứng: 发烧, 流鼻涕.'
            },
            {
              id: 'rm-hsk4-d6-w2',
              hanzi: '严重',
              pinyin: 'yánzhòng',
              meaning: 'nghiêm trọng',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '病得挺严重的，最好赶快去医院。',
              examplePinyin: 'Bìng de tǐng yánzhòng de, zuìhǎo gǎnkuài qù yīyuàn.',
              exampleMeaning: 'Ốm khá nặng đấy, tốt nhất mau đi bệnh viện.',
              contextNotes: 'Dùng cho bệnh tật, hậu quả, vấn đề.'
            },
            {
              id: 'rm-hsk4-d6-w3',
              hanzi: '厉害',
              pinyin: 'lìhai',
              meaning: 'nghiêm trọng; dữ dội; lợi hại',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '她一直咳嗽，咳得很厉害。',
              examplePinyin: 'Tā yìzhí késou, ké de hěn lìhai.',
              exampleMeaning: 'Cô ấy ho suốt, ho rất nặng.',
              contextNotes: 'Dùng làm bổ ngữ mức độ sau 得.'
            },
            {
              id: 'rm-hsk4-d6-w4',
              hanzi: '陪',
              pinyin: 'péi',
              meaning: 'đi cùng; đồng hành',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '我陪你一起去医院，还能帮你翻译。',
              examplePinyin: 'Wǒ péi nǐ yìqǐ qù yīyuàn, hái néng bāng nǐ fānyì.',
              exampleMeaning: 'Mình đi cùng cậu tới bệnh viện, còn giúp phiên dịch.',
              contextNotes: 'Cấu trúc: 陪 + người + động từ.'
            },
            {
              id: 'rm-hsk4-d6-w5',
              hanzi: '翻译',
              pinyin: 'fānyì',
              meaning: 'phiên dịch; người phiên dịch',
              partOfSpeech: 'Động từ/Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '他在医院帮朋友做中文翻译。',
              examplePinyin: 'Tā zài yīyuàn bāng péngyou zuò Zhōngwén fānyì.',
              exampleMeaning: 'Anh ấy giúp bạn phiên dịch tiếng Trung ở bệnh viện.',
              contextNotes: 'Vừa là động từ vừa là danh từ.'
            },
            {
              id: 'rm-hsk4-d6-w6',
              hanzi: '挂号',
              pinyin: 'guàhào',
              meaning: 'đăng ký khám bệnh',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '请拿着护照去大厅挂号。',
              examplePinyin: 'Qǐng ná zhe hùzhào qù dàtīng guàhào.',
              exampleMeaning: 'Xin cầm hộ chiếu ra sảnh đăng ký khám.',
              contextNotes: 'Cụm cố định: 排队挂号.'
            },
            {
              id: 'rm-hsk4-d6-w7',
              hanzi: '排队',
              pinyin: 'páiduì',
              meaning: 'xếp hàng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 06',
              exampleSentence: '今天医院人很多，需要排队。',
              examplePinyin: 'Jīntiān yīyuàn rén hěn duō, xūyào páiduì.',
              exampleMeaning: 'Hôm nay bệnh viện đông lắm, cần xếp hàng.',
              contextNotes: 'Động từ ly hợp: 排了半个小时的队.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d6-g1',
              pattern: 'V / Adj + 得 + (很) + 厉害',
              title: 'Bổ ngữ mức độ với tính từ “厉害”',
              explanationVi: 'Ngoài nghĩa khen “giỏi giang”, khi đứng sau 得 trong HSK 4, 厉害 biểu thị mức độ nghiêm trọng, dữ dội hoặc vượt quá bình thường (đau dữ dội, ho nặng, nóng gay gắt).',
              examples: [
                {
                  hanzi: '我一直咳嗽，咳得很厉害。',
                  pinyin: 'Wǒ yìzhí késou, ké de hěn lìhai.',
                  meaning: 'Mình ho liên tục, ho dữ dội lắm.'
                },
                {
                  hanzi: '今天外面风刮得厉害，出门多穿点儿。',
                  pinyin: 'Jīntiān wàimian fēng guā de lìhai, chūmén duō chuān diǎnr.',
                  meaning: 'Hôm nay ngoài trời gió thổi mạnh lắm, ra ngoài nhớ mặc thêm áo.'
                }
              ],
              examTrapVi: 'Chú ý phát âm thanh nhẹ lìhai (không đọc thanh 4 ở hai).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d6-g1-q1',
                  prompt: 'Câu nào dùng 厉害 để tả mức độ bệnh nặng?',
                  options: ['他头疼得厉害。', '他中文说得很厉害。', '这个软件很厉害。', '他是个厉害的医生。'],
                  correctAnswer: '他头疼得厉害。',
                  explanationVi: 'Cấu trúc V/Adj + 得 + 厉害 diễn tả mức độ dữ dội của triệu chứng.'
                },
                {
                  id: 'rm-hsk4-d6-g1-q2',
                  prompt: 'Trong cụm “咳得很厉害”, chữ 得 đóng vai trò gì?',
                  options: [
                    'Trợ từ kết cấu nối bổ ngữ mức độ',
                    'Động từ năng nguyện',
                    'Phó từ thời gian',
                    'Giới từ chỉ phương thức'
                  ],
                  correctAnswer: 'Trợ từ kết cấu nối bổ ngữ mức độ',
                  explanationVi: '得 nối động từ 咳 với bổ ngữ mức độ 很厉害.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d6-g2',
              pattern: '（没）有什么 + (好) + V / Adj + 的',
              title: 'Cấu trúc cố định “（没）有什么（好）×的”',
              explanationVi: 'Dùng câu hỏi tu từ 有什么好×的 hoặc câu trần thuật 没有什么好×的 để diễn tả “chẳng có gì đáng để… đâu” (khuyên người nghe đừng khách sáo, đừng lo lắng hoặc đánh giá bình thường).',
              examples: [
                {
                  hanzi: '你跟我有什么好客气的。',
                  pinyin: 'Nǐ gēn wǒ yǒu shénme hǎo kèqi de.',
                  meaning: 'Cậu với mình thì có gì đâu mà khách sáo.'
                },
                {
                  hanzi: '这件事没有什么好担心的，很快就会解决。',
                  pinyin: 'Zhè jiàn shì méiyǒu shénme hǎo dānxīn de, hěn kuài jiù huì jiějué.',
                  meaning: 'Chuyện này chẳng có gì đáng lo cả, sẽ sớm giải quyết thôi.'
                }
              ],
              examTrapVi: 'Ở cuối cấu trúc thường giữ 的 để nhấn mạnh giọng điệu khẳng định/tu từ tự nhiên.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d6-g2-q1',
                  prompt: 'Ý thật của câu “这么小的问题有什么好紧张的？” là:',
                  options: [
                    'Không cần phải căng thẳng',
                    'Phải rất căng thẳng',
                    'Đang hỏi nguyên nhân căng thẳng',
                    'Vấn đề quá nghiêm trọng'
                  ],
                  correctAnswer: 'Không cần phải căng thẳng',
                  explanationVi: 'Câu hỏi tu từ này mang nghĩa phủ định: không đáng căng thẳng.'
                },
                {
                  id: 'rm-hsk4-d6-g2-q2',
                  prompt: 'Điền từ hoàn chỉnh: "咱们是老朋友了，___客气的。"',
                  options: ['有什么好', '至少', '否则', '不管'],
                  correctAnswer: '有什么好',
                  explanationVi: 'Khớp đúng ngữ cảnh khuyên bạn thân đừng khách sáo.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại gọi điện nhờ giúp đỡ khi bị ốm và đăng ký khám ở bệnh viện.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b06'
          }
        },
        {
          id: 'rm-hsk4-d7',
          dayNumber: 7,
          title: 'Bài 7: 在工作中学习 — Khảo sát thị trường & Công tác',
          theme: 'Báo cáo công việc, khảo sát & giao tiếp khách hàng',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d7-w1',
              hanzi: '调查',
              pinyin: 'diàochá',
              meaning: 'điều tra; khảo sát',
              partOfSpeech: 'Động từ/Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '我们在做新产品的市场调查。',
              examplePinyin: 'Wǒmen zài zuò xīn chǎnpǐn de shìchǎng diàochá.',
              exampleMeaning: 'Chúng tôi đang khảo sát thị trường cho sản phẩm mới.',
              contextNotes: 'Hay ghép: 市场调查, 调查结果.'
            },
            {
              id: 'rm-hsk4-d7-w2',
              hanzi: '计划',
              pinyin: 'jìhuà',
              meaning: 'kế hoạch; lên kế hoạch',
              partOfSpeech: 'Danh từ/Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '请提前把调查计划发到我邮箱。',
              examplePinyin: 'Qǐng tíqián bǎ diàochá jìhuà fā dào wǒ yóuxiāng.',
              exampleMeaning: 'Xin gửi trước kế hoạch khảo sát vào email tôi.',
              contextNotes: 'Vừa là danh từ vừa là động từ.'
            },
            {
              id: 'rm-hsk4-d7-w3',
              hanzi: '细心',
              pinyin: 'xìxīn',
              meaning: 'cẩn thận; tỉ mỉ',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '做调查的时候要细心，别漏掉重要信息。',
              examplePinyin: 'Zuò diàochá de shíhou yào xìxīn, bié lòudiào zhòngyào xìnxī.',
              exampleMeaning: 'Lúc khảo sát phải tỉ mỉ, đừng bỏ sót thông tin quan trọng.',
              contextNotes: 'Trái nghĩa với 粗心 (cẩu thả).'
            },
            {
              id: 'rm-hsk4-d7-w4',
              hanzi: '客户',
              pinyin: 'kèhù',
              meaning: 'khách hàng',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '要多了解客户的真正想法。',
              examplePinyin: 'Yào duō liǎojiě kèhù de zhēnzhèng xiǎngfǎ.',
              exampleMeaning: 'Cần hiểu rõ suy nghĩ thật sự của khách hàng.',
              contextNotes: 'Từ cốt lõi trong kinh doanh và dịch vụ.'
            },
            {
              id: 'rm-hsk4-d7-w5',
              hanzi: '出差',
              pinyin: 'chūchāi',
              meaning: 'đi công tác',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '下周经理让我去上海出差四天。',
              examplePinyin: 'Xià zhōu jīnglǐ ràng wǒ qù Shànghǎi chūchāi sì tiān.',
              exampleMeaning: 'Tuần sau giám đốc cử tôi đi Thượng Hải công tác 4 ngày.',
              contextNotes: 'Động từ ly hợp: 出一次差.'
            },
            {
              id: 'rm-hsk4-d7-w6',
              hanzi: '经验',
              pinyin: 'jīngyàn',
              meaning: 'kinh nghiệm',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '你在这方面有什么经验吗？',
              examplePinyin: 'Nǐ zài zhè fāngmiàn yǒu shénme jīngyàn ma?',
              exampleMeaning: 'Bạn có kinh nghiệm gì về mảng này không?',
              contextNotes: 'Cụm hay dùng: 积累经验.'
            },
            {
              id: 'rm-hsk4-d7-w7',
              hanzi: '便于',
              pinyin: 'biànyú',
              meaning: 'thuận tiện cho; dễ dàng cho',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 07',
              exampleSentence: '提前准备问题，便于和客户交流。',
              examplePinyin: 'Tíqián zhǔnbèi wèntí, biànyú hé kèhù jiāoliú.',
              exampleMeaning: 'Chuẩn bị câu hỏi trước giúp tiện trao đổi với khách.',
              contextNotes: 'Từ văn viết trang trọng, nghĩa là thuận tiện cho.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d7-g1',
              pattern: '在 + Danh từ / Cụm từ + 方面',
              title: 'Cấu trúc cố định “在……方面”',
              explanationVi: 'Giới thiệu lĩnh vực, khía cạnh hoặc phạm vi của một nhận xét, ưu điểm hay vấn đề. Rất thường xuyên xuất hiện trong báo cáo công việc và bài đọc HSK 4.',
              examples: [
                {
                  hanzi: '在内容方面，您觉得有需要改的吗？',
                  pinyin: 'Zài nèiróng fāngmiàn, nín juéde yǒu xūyào gǎi de ma?',
                  meaning: 'Về mặt nội dung, chị thấy có chỗ nào cần sửa không ạ?'
                },
                {
                  hanzi: '他在管理方面很有经验。',
                  pinyin: 'Tā zài guǎnlǐ fāngmiàn hěn yǒu jīngyàn.',
                  meaning: 'Anh ấy rất có kinh nghiệm trong mảng quản lý.'
                }
              ],
              examTrapVi: 'Không lược bỏ 在 khi cụm ở đầu câu làm trạng ngữ chỉ phạm vi, hoặc tránh viết ngược thành 在方面内容.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d7-g1-q1',
                  prompt: 'Chọn cụm đúng ngữ pháp:',
                  options: ['在市场调查方面', '在方面市场调查', '市场调查在方面', '方面在市场调查'],
                  correctAnswer: '在市场调查方面',
                  explanationVi: 'Cấu trúc chuẩn luôn là 在 + lĩnh vực + 方面.'
                },
                {
                  id: 'rm-hsk4-d7-g1-q2',
                  prompt: 'Hoàn thành câu: "她___语言学习方面表现得非常出色。"',
                  options: ['在', '对', '向', '给'],
                  correctAnswer: '在',
                  explanationVi: 'Cụm cố định là 在……方面.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d7-g2',
              pattern: '既然 + Sự thật đã biết，(S) + 就 + Kết luận / Lời khuyên',
              title: 'Câu phức nhân quả “既然……，就……”',
              explanationVi: 'Dựa trên một sự thật đã rõ hoặc cả hai bên đều biết để rút ra kết luận, đề xuất hợp lý ở vế sau (khác với 因为 thuần túy nêu nguyên nhân mới).',
              examples: [
                {
                  hanzi: '既然出差时间不长，就要安排好时间。',
                  pinyin: 'Jìrán chūchāi shíjiān bù cháng, jiù yào ānpái hǎo shíjiān.',
                  meaning: 'Đã là thời gian công tác không dài thì càng phải sắp xếp tốt thời gian.'
                },
                {
                  hanzi: '既然大家都同意这个计划，我们就开始执行吧。',
                  pinyin: 'Jìrán dàjiā dōu tóngyì zhège jìhuà, wǒmen jiù kāishǐ zhíxíng ba.',
                  meaning: 'Đã mọi người đều đồng ý kế hoạch này thì chúng ta bắt đầu làm nhé.'
                }
              ],
              examTrapVi: 'Không dùng 既然 cho điều giả định chưa xảy ra (nếu là giả định phải dùng 要是/如果).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d7-g2-q1',
                  prompt: 'Điền cặp từ chuẩn: "___已经决定了，___要认真去完成任务。"',
                  options: ['既然…就…', '要是…但是…', '尽管…也…', '不仅…否则…'],
                  correctAnswer: '既然…就…',
                  explanationVi: 'Đã quyết định rồi (sự thật đã rõ) nên suy ra lời khuyên 就要认真去完成.'
                },
                {
                  id: 'rm-hsk4-d7-g2-q2',
                  prompt: 'Vế sau của 既然 thường đi với phó từ nào?',
                  options: ['就', '不过', '难道', '至少'],
                  correctAnswer: '就',
                  explanationVi: 'Cặp liên từ cố định là 既然……，就…….'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện báo cáo kế hoạch khảo sát thị trường và hỏi kinh nghiệm đi công tác.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b07'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m2-cp',
        title: 'Kiểm tra Cột mốc 2 — Bài 5–7',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m2-cp-q1',
            prompt: 'Điền từ đúng: "你去上海出差___要带两套换洗衣服。"',
            options: ['至少', '否则', '不过', '再说'],
            correctAnswer: '至少',
            explanationVi: '至少 nêu số lượng tối thiểu cần chuẩn bị.'
          },
          {
            id: 'rm-hsk4-m2-cp-q2',
            prompt: 'Chọn câu dùng đúng bổ ngữ mức độ với 厉害:',
            options: ['昨晚她咳嗽得厉害。', '昨晚她咳嗽很厉害得。', '昨晚她得厉害咳嗽。', '昨晚厉害她咳嗽得。'],
            correctAnswer: '昨晚她咳嗽得厉害。',
            explanationVi: 'Mẫu chuẩn là V + 得 + 厉害.'
          },
          {
            id: 'rm-hsk4-m2-cp-q3',
            prompt: 'Hoàn thành câu: "你在___很有经验，能教教我吗？"',
            options: ['这方面', '方面这', '对方面', '有方面'],
            correctAnswer: '这方面',
            explanationVi: 'Cụm chuẩn là 在 + 这方面.'
          },
          {
            id: 'rm-hsk4-m2-cp-q4',
            prompt: 'Điền liên từ hợp lý: "___客户时间紧张，我们___把重点先说完。"',
            options: ['既然…就…', '不管…否则…', '即使…而且…', '不仅…但是…'],
            correctAnswer: '既然…就…',
            explanationVi: 'Sự thật khách bận đã rõ nên dùng 既然…就… rút ra phương án xử lý.'
          }
        ]
      }
    },
    {
      id: 'rm-hsk4-m3',
      order: 3,
      title: 'Cột mốc 3: Bài 8 – Bài 10 (Cân bằng sống, tình cảm & thời tiết hai miền)',
      summary: 'Hoàn thiện tư duy phản biện, bày tỏ tình cảm và so sánh khí hậu qua 不管…都…, ……否则……, 不……也……, 尽管……但是……, 说什么也得 và 有的是.',
      days: [
        {
          id: 'rm-hsk4-d8',
          dayNumber: 8,
          title: 'Bài 8: 该放松时就放松 — Nghỉ ngơi & Cân bằng cuộc sống',
          theme: 'Thư giãn cuối tuần, tăng ca & sức khỏe',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d8-w1',
              hanzi: '紧张',
              pinyin: 'jǐnzhāng',
              meaning: 'căng thẳng; hồi hộp',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '最近学习太紧张了，咱们出去走走吧。',
              examplePinyin: 'Zuìjìn xuéxí tài jǐnzhāng le, zánmen chūqù zǒuzou ba.',
              exampleMeaning: 'Dạo này học căng thẳng quá, tụi mình ra ngoài đi dạo nhé.',
              contextNotes: 'Dùng cho cả tâm lý hồi hộp lẫn nhịp độ dồn dập.'
            },
            {
              id: 'rm-hsk4-d8-w2',
              hanzi: '放松',
              pinyin: 'fàngsōng',
              meaning: 'thư giãn; thả lỏng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '周末去郊区能让人彻底放松。',
              examplePinyin: 'Zhōumò qù jiāoqū néng ràng rén chèdǐ fàngsōng.',
              exampleMeaning: 'Cuối tuần ra ngoại ô giúp người ta thư giãn hoàn toàn.',
              contextNotes: 'Có thể lặp lại ABAB: 放松放松.'
            },
            {
              id: 'rm-hsk4-d8-w3',
              hanzi: '不管',
              pinyin: 'bùguǎn',
              meaning: 'bất kể; dù thế nào',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '不管去哪儿，能放松的地方都行。',
              examplePinyin: 'Bùguǎn qù nǎr, néng fàngsōng de dìfang dōu xíng.',
              exampleMeaning: 'Bất kể đi đâu, cứ chỗ nào thư giãn được là đều ổn.',
              contextNotes: 'Đi cặp với 都 hoặc 也.'
            },
            {
              id: 'rm-hsk4-d8-w4',
              hanzi: '加班',
              pinyin: 'jiābān',
              meaning: 'làm thêm giờ; tăng ca',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '他以前经常加班熬夜做项目。',
              examplePinyin: 'Tā yǐqián jīngcháng jiābān áoyè zuò xiàngmù.',
              exampleMeaning: 'Trước đây anh ấy hay tăng ca thức khuya làm dự án.',
              contextNotes: 'Từ ghép công sở phổ biến.'
            },
            {
              id: 'rm-hsk4-d8-w5',
              hanzi: '否则',
              pinyin: 'fǒuzé',
              meaning: 'nếu không thì',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '别给自己太大压力，否则会影响健康。',
              examplePinyin: 'Bié gěi zìjǐ tài dà yālì, fǒuzé huì yǐngxiǎng jiànkāng.',
              exampleMeaning: 'Đừng tự tạo áp lực lớn quá, nếu không sẽ ảnh hưởng sức khỏe.',
              contextNotes: 'Cảnh báo hậu quả bất lợi ở vế sau.'
            },
            {
              id: 'rm-hsk4-d8-w6',
              hanzi: '值得',
              pinyin: 'zhídé',
              meaning: 'đáng; xứng đáng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '失去健康去换钱，实在不值得。',
              examplePinyin: 'Shīqù jiànkāng qù huàn qián, shízài bù zhídé.',
              exampleMeaning: 'Đánh đổi sức khỏe lấy tiền thì thật chẳng đáng.',
              contextNotes: 'Thường dùng: 值得一看, 不值得.'
            },
            {
              id: 'rm-hsk4-d8-w7',
              hanzi: '暂停',
              pinyin: 'zàntíng',
              meaning: 'tạm dừng',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 08',
              exampleSentence: '工作太累时，可以暂停下来休息一下。',
              examplePinyin: 'Gōngzuò tài lèi shí, kěyǐ zàntíng xiàlái xiūxi yíxià.',
              exampleMeaning: 'Lúc làm mệt quá có thể tạm dừng nghỉ một chút.',
              contextNotes: 'Tạm ngưng có chủ đích, khác với 停止.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d8-g1',
              pattern: '不管 + Đại từ nghi vấn / A还是B，S + 都 / 也 + V',
              title: 'Câu phức điều kiện “不管……，都(也)……”',
              explanationVi: 'Nhấn mạnh kết quả ở vế sau không hề thay đổi bất kể điều kiện ở vế trước biến đổi ra sao. Phía sau 不管 phải có yếu tố nghi vấn (谁, 什么, 哪儿, 怎么...) hoặc lựa chọn (A还是B).',
              examples: [
                {
                  hanzi: '不管去哪儿，能放松的地方都行。',
                  pinyin: 'Bùguǎn qù nǎr, néng fàngsōng de dìfang dōu xíng.',
                  meaning: 'Bất kể đi đâu, nơi nào thư giãn được là đều ổn.'
                },
                {
                  hanzi: '不管多忙，每天也要留出休息时间。',
                  pinyin: 'Bùguǎn duō máng, měitiān yě yào liúchū xiūxi shíjiān.',
                  meaning: 'Bất kể bận đến đâu, mỗi ngày cũng phải chừa thời gian nghỉ ngơi.'
                }
              ],
              examTrapVi: 'Không đặt một ý khẳng định đơn lẻ sau 不管 (sai: 不管下雨，我都去; đúng: 不管下不下雨，我都去).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d8-g1-q1',
                  prompt: 'Chọn câu đúng ngữ pháp với 不管:',
                  options: ['不管天气怎么样，我们都去郊区。', '不管下雨，我们都去郊区。', '不管天气怎么样，我们就去郊区。', '虽然不管下雨，我也去郊区。'],
                  correctAnswer: '不管天气怎么样，我们都去郊区。',
                  explanationVi: 'Sau 不管 cần đại từ nghi vấn 怎么样 và vế sau dùng 都.'
                },
                {
                  id: 'rm-hsk4-d8-g1-q2',
                  prompt: 'Từ nào luôn đi cùng 不管 ở vế kết quả?',
                  options: ['都 / 也', '否则', '再说', '不过'],
                  correctAnswer: '都 / 也',
                  explanationVi: 'Cặp cố định là 不管……，都/也…….'
                }
              ]
            },
            {
              id: 'rm-hsk4-d8-g2',
              pattern: 'Lời khuyên / Điều kiện，否则 + Hậu quả xấu',
              title: 'Câu phức giả định “……，否则……”',
              explanationVi: 'Tương đương “nếu không thì…”. Vế trước nêu yêu cầu hoặc khuyến cáo nên làm; vế sau sau 否则 nêu hậu quả bất lợi sẽ xảy ra nếu không làm theo vế trước.',
              examples: [
                {
                  hanzi: '还是别给自己太大压力，否则，失去健康就不值得了。',
                  pinyin: 'Háishi bié gěi zìjǐ tài dà yālì, fǒuzé, shīqù jiànkāng jiù bù zhídé le.',
                  meaning: 'Đừng tự tạo áp lực quá lớn, nếu không thì mất sức khỏe sẽ chẳng đáng.'
                },
                {
                  hanzi: '明天外出要早点出发，否则可能会迟到。',
                  pinyin: 'Míngtiān wàichū yào zǎodiǎn chūfā, fǒuzé kěnéng huì chídào.',
                  meaning: 'Ngày mai ra ngoài phải đi sớm chút, nếu không có thể bị trễ.'
                }
              ],
              examTrapVi: '否则 là liên từ nối mệnh đề có thể theo sau bởi dấu phẩy; không cần lặp lại 如果 không.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d8-g2-q1',
                  prompt: 'Điền liên từ đúng: "记得戴帽子，___太阳太大会晒伤。"',
                  options: ['否则', '既然', '尽管', '至少'],
                  correctAnswer: '否则',
                  explanationVi: 'Nêu hậu quả nếu không đội mũ nên dùng 否则.'
                },
                {
                  id: 'rm-hsk4-d8-g2-q2',
                  prompt: 'Vế sau 否则 thường mang sắc thái ý nghĩa nào?',
                  options: [
                    'Hậu quả bất lợi nếu trái vế trước',
                    'Lời chúc mừng',
                    'Mục đích tốt đẹp',
                    'Nguyên nhân quá khứ'
                  ],
                  correctAnswer: 'Hậu quả bất lợi nếu trái vế trước',
                  explanationVi: '否则 luôn dẫn ra điều không mong muốn xảy ra nếu không thực hiện vế đầu.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại rủ nhau đi ngoại ô leo Trường Thành và bàn chuyện giữ gìn sức khỏe.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b08'
          }
        },
        {
          id: 'rm-hsk4-d9',
          dayNumber: 9,
          title: 'Bài 9: 遇见你，刚刚好 — Sinh nhật & Hôn nhân bền lâu',
          theme: 'Tình yêu, tính cách & sự thấu hiểu',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d9-w1',
              hanzi: '感动',
              pinyin: 'gǎndòng',
              meaning: 'cảm động',
              partOfSpeech: 'Động từ/Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '他记得我喜欢的东西，我好感动。',
              examplePinyin: 'Tā jìde wǒ xǐhuan de dōngxi, wǒ hǎo gǎndòng.',
              exampleMeaning: 'Cậu ấy nhớ món mình thích, mình cảm động quá.',
              contextNotes: 'Phân biệt với 感谢 (cảm ơn).'
            },
            {
              id: 'rm-hsk4-d9-w2',
              hanzi: '幽默',
              pinyin: 'yōumò',
              meaning: 'hài hước',
              partOfSpeech: 'Tính từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '他的幽默与耐心很吸引我。',
              examplePinyin: 'Tā de yōumò yǔ nàixīn hěn xīyǐn wǒ.',
              exampleMeaning: 'Sự hài hước và kiên nhẫn của anh ấy rất thu hút tôi.',
              contextNotes: 'Chỉ nét tính cách dí dỏm, dễ mến.'
            },
            {
              id: 'rm-hsk4-d9-w3',
              hanzi: '错过',
              pinyin: 'cuòguò',
              meaning: 'bỏ lỡ',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '遇见了对的人，可不能错过。',
              examplePinyin: 'Yùjiàn le duì de rén, kě bù néng cuòguò.',
              exampleMeaning: 'Gặp đúng người rồi thì không thể bỏ lỡ được.',
              contextNotes: 'Hay đi với 错过机会, 错过车.'
            },
            {
              id: 'rm-hsk4-d9-w4',
              hanzi: '幸运',
              pinyin: 'xìngyùn',
              meaning: 'may mắn',
              partOfSpeech: 'Tính từ/Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '能认识这么多好朋友，我很幸运。',
              examplePinyin: 'Néng rènshi zhème duō hǎo péngyou, wǒ hěn xìngyùn.',
              exampleMeaning: 'Quen được nhiều bạn tốt thế này, tôi rất may mắn.',
              contextNotes: 'Vừa là tính từ vừa là danh từ.'
            },
            {
              id: 'rm-hsk4-d9-w5',
              hanzi: '尽管',
              pinyin: 'jǐnguǎn',
              meaning: 'mặc dù; tuy',
              partOfSpeech: 'Liên từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '尽管他们性格不同，但是有很多共同爱好。',
              examplePinyin: 'Jǐnguǎn tāmen xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.',
              exampleMeaning: 'Mặc dù tính cách khác nhau nhưng họ có nhiều sở thích chung.',
              contextNotes: 'Nhấn mạnh nhượng bộ trên sự thật.'
            },
            {
              id: 'rm-hsk4-d9-w6',
              hanzi: '责任',
              pinyin: 'zérèn',
              meaning: 'trách nhiệm',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '他做事很认真，非常有责任感。',
              examplePinyin: 'Tā zuòshì hěn rènzhēn, fēicháng yǒu zérèngǎn.',
              exampleMeaning: 'Anh ấy làm việc rất nghiêm túc, cực kỳ có trách nhiệm.',
              contextNotes: 'Hay ghép: 承担责任, 责任感.'
            },
            {
              id: 'rm-hsk4-d9-w7',
              hanzi: '相互',
              pinyin: 'xiānghù',
              meaning: 'lẫn nhau; tương hỗ',
              partOfSpeech: 'Phó từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 09',
              exampleSentence: '希望他们一直相互理解、相互支持。',
              examplePinyin: 'Xīwàng tāmen yìzhí xiānghù lǐjiě, xiānghù zhīchí.',
              exampleMeaning: 'Mong hai người luôn thấu hiểu và ủng hộ lẫn nhau.',
              contextNotes: 'Trang trọng hơn 互相 trong văn viết.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d9-g1',
              pattern: '不 + V1 / Adj1 + 也 + V2 / Adj2',
              title: 'Câu phức rút gọn “不……也……”',
              explanationVi: 'Diễn tả dù không thực hiện hành động/điều kiện ở vế trước thì kết quả ở vế sau vẫn đương nhiên xảy ra, nhấn mạnh sự thấu hiểu sâu sắc hoặc tính chất tự nhiên vốn có.',
              examples: [
                {
                  hanzi: '我不说你也懂我在想什么。',
                  pinyin: 'Wǒ bù shuō nǐ yě dǒng wǒ zài xiǎng shénme.',
                  meaning: 'Mình không nói mà cậu cũng hiểu mình đang nghĩ gì.'
                },
                {
                  hanzi: '这种简单的问题不查字典也能看懂。',
                  pinyin: 'Zhè zhǒng jiǎndān de wèntí bù chá zìdiǎn yě néng kàndǒng.',
                  meaning: 'Câu hỏi đơn giản thế này không tra từ điển cũng hiểu được.'
                }
              ],
              examTrapVi: 'Chú ý sự liên kết chặt chẽ giữa hai vế, thường đọc liền một hơi không cần dấu phẩy.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d9-g1-q1',
                  prompt: 'Chọn câu mang nghĩa “không cần nhắc tôi cũng tự nhớ”:',
                  options: ['你不提醒我也记得。', '你不提醒就我记得。', '你不提醒所以记得。', '尽管不提醒可是记得。'],
                  correctAnswer: '你不提醒我也记得。',
                  explanationVi: 'Cấu trúc rút gọn chuẩn là 不……也…….'
                },
                {
                  id: 'rm-hsk4-d9-g1-q2',
                  prompt: 'Mẫu 不……也…… nhấn mạnh ý nghĩa nào?',
                  options: [
                    'Dù thiếu điều kiện đầu kết quả vẫn xảy ra',
                    'Hai việc phải xảy ra tuần tự',
                    'Lý do gây ra thất bại',
                    'Mức độ thấp nhất'
                  ],
                  correctAnswer: 'Dù thiếu điều kiện đầu kết quả vẫn xảy ra',
                  explanationVi: 'Thể hiện sự hiển nhiên hoặc gắn kết bền chặt.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d9-g2',
              pattern: '尽管 + Sự thật trái chiều，但是 / 可是 / 还是 + Kết quả',
              title: 'Câu phức chuyển ý “尽管……，但是/可是……”',
              explanationVi: 'Gần nghĩa với 虽然……，但是…… nhưng sắc thái nhượng bộ mạnh và rõ nét hơn. Phía sau 尽管 nêu một thực tế có thể gây cản trở, còn vế sau khẳng định kết quả vẫn không đổi.',
              examples: [
                {
                  hanzi: '他们尽管性格不同，但是有很多共同爱好。',
                  pinyin: 'Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.',
                  meaning: 'Mặc dù họ có tính cách khác nhau, nhưng lại có rất nhiều sở thích chung.'
                },
                {
                  hanzi: '尽管工作很忙，可是他每天都陪家人吃饭。',
                  pinyin: 'Jǐnguǎn gōngzuò hěn máng, kěshì tā měitiān dōu péi jiārén chīfàn.',
                  meaning: 'Mặc dù công việc rất bận, nhưng ngày nào anh ấy cũng ăn cơm cùng gia đình.'
                }
              ],
              examTrapVi: 'Không dùng 尽管 với tình huống giả định chưa xảy ra (khi đó phải dùng 即使……，也……).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d9-g2-q1',
                  prompt: 'Điền cặp từ đúng cho sự việc đã xảy ra: "___当时很难，___他们一直相互支持。"',
                  options: ['尽管…但是…', '要是…就…', '不管…都…', '既然…甚至…'],
                  correctAnswer: '尽管…但是…',
                  explanationVi: 'Cả hai vế đều nêu sự thật trái chiều trong quá khứ.'
                },
                {
                  id: 'rm-hsk4-d9-g2-q2',
                  prompt: 'Phân biệt 尽管 và 即使:',
                  options: [
                    '尽管 nêu sự thật; 即使 nêu giả thiết',
                    '尽管 dùng cho câu hỏi; 即使 cho câu kể',
                    'Hai từ hoàn toàn giống nhau',
                    '尽管 luôn đứng cuối câu'
                  ],
                  correctAnswer: '尽管 nêu sự thật; 即使 nêu giả thiết',
                  explanationVi: 'Đây là bẫy ngữ pháp kinh điển trong đề HSK 4.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại chúc mừng sinh nhật và chia sẻ bí quyết giữ gìn hạnh phúc.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b09'
          }
        },
        {
          id: 'rm-hsk4-d10',
          dayNumber: 10,
          title: 'Bài 10: 南方不懂北方的冷 — Thời tiết hai miền & Nghỉ đông',
          theme: 'Khí hậu Bắc – Nam & kế hoạch du lịch mùa đông',
          estimatedMinutes: 30,
          words: [
            {
              id: 'rm-hsk4-d10-w1',
              hanzi: '气温',
              pinyin: 'qìwēn',
              meaning: 'nhiệt độ (không khí)',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '哈尔滨的气温降到了零下二十九度。',
              examplePinyin: 'Hā\'ěrbīn de qìwēn jiàng dào le língxià èrshíjiǔ dù.',
              exampleMeaning: 'Nhiệt độ Cáp Nhĩ Tân giảm xuống âm 29 độ.',
              contextNotes: 'Thường dùng trong dự báo thời tiết.'
            },
            {
              id: 'rm-hsk4-d10-w2',
              hanzi: '零下',
              pinyin: 'língxià',
              meaning: 'dưới 0 độ',
              partOfSpeech: 'Phó từ/Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '这里冬天经常低于零下十摄氏度。',
              examplePinyin: 'Zhèlǐ dōngtiān jīngcháng dīyú língxià shí shèshìdù.',
              exampleMeaning: 'Mùa đông ở đây thường dưới âm 10 độ C.',
              contextNotes: 'Chỉ nhiệt độ dưới 0 độ.'
            },
            {
              id: 'rm-hsk4-d10-w3',
              hanzi: '后悔',
              pinyin: 'hòuhuǐ',
              meaning: 'hối hận',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '他穿少了衣服，肯定后悔极了。',
              examplePinyin: 'Tā chuān shǎo le yīfu, kěndìng hòuhuǐ jí le.',
              exampleMeaning: 'Cậu ấy mặc ít đồ, chắc hối hận lắm.',
              contextNotes: 'Hay đi với 后悔没…… (hối hận vì đã không…).'
            },
            {
              id: 'rm-hsk4-d10-w4',
              hanzi: '差别',
              pinyin: 'chābié',
              meaning: 'sự khác biệt',
              partOfSpeech: 'Danh từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '冬天北方和南方的温度差别很大。',
              examplePinyin: 'Dōngtiān běifāng hé nánfāng de wēndù chābié hěn dà.',
              exampleMeaning: 'Mùa đông nhiệt độ hai miền Bắc Nam khác biệt rất lớn.',
              contextNotes: 'Nhấn mạnh mức độ chênh lệch.'
            },
            {
              id: 'rm-hsk4-d10-w5',
              hanzi: '暖和',
              pinyin: 'nuǎnhuo',
              meaning: 'ấm áp; dễ chịu',
              partOfSpeech: 'Tính từ/Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '春节时广州天气比较暖和。',
              examplePinyin: 'Chūnjié shí Guǎngzhōu tiānqì bǐjiào nuǎnhuo.',
              exampleMeaning: 'Dịp Tết thời tiết Quảng Châu khá ấm áp.',
              contextNotes: 'Chữ 和 ở đây đọc thanh nhẹ huo.'
            },
            {
              id: 'rm-hsk4-d10-w6',
              hanzi: '受不了',
              pinyin: 'shòubuliǎo',
              meaning: 'không chịu nổi',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '这么低的温度，我真受不了。',
              examplePinyin: 'Zhème dī de wēndù, wǒ zhēn shòubuliǎo.',
              exampleMeaning: 'Nhiệt độ thấp thế này tôi thật sự chịu không nổi.',
              contextNotes: 'Trái nghĩa với 受得了 (chịu nổi).'
            },
            {
              id: 'rm-hsk4-d10-w7',
              hanzi: '举办',
              pinyin: 'jǔbàn',
              meaning: 'tổ chức; chủ trì',
              partOfSpeech: 'Động từ',
              hskLevel: 'HSK4',
              category: 'HSK 4 (3.0) · Bài 10',
              exampleSentence: '春节期间这里会举办很多活动。',
              examplePinyin: 'Chūnjié qījiān zhèlǐ huì jǔbàn hěn duō huódòng.',
              exampleMeaning: 'Dịp Tết ở đây sẽ tổ chức rất nhiều hoạt động.',
              contextNotes: 'Hay đi với 举办活动, 举办比赛.'
            }
          ],
          grammarPoints: [
            {
              id: 'rm-hsk4-d10-g1',
              pattern: '说什么 / 怎么（着）+ 也得 + V',
              title: 'Cấu trúc cố định “说什么/怎么（着）也得×”',
              explanationVi: 'Dùng trong khẩu ngữ để nhấn mạnh một hành động là bắt buộc, quyết tâm cao độ dù hoàn cảnh có khó khăn hay ai nói gì đi nữa (dù nói gì/thế nào cũng phải…).',
              examples: [
                {
                  hanzi: '更重要的是，说什么也得穿上厚一点儿的衣服。',
                  pinyin: 'Gèng zhòngyào de shì, shuō shénme yě děi chuān shàng hòu yìdiǎnr de yīfu.',
                  meaning: 'Quan trọng hơn là dù thế nào cũng phải mặc áo dày hơn chút.'
                },
                {
                  hanzi: '这次活动太重要了，我怎么着也得按时参加。',
                  pinyin: 'Zhè cì huódòng tài zhòngyào le, wǒ zěnme zhe yě děi ànshí cānjiā.',
                  meaning: 'Sự kiện lần này quan trọng quá, kiểu gì tôi cũng phải tham gia đúng giờ.'
                }
              ],
              examTrapVi: 'Chữ 得 trong 也得 đọc là děi (phải), không đọc de hay dé.',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d10-g1-q1',
                  prompt: 'Điền cụm nhấn mạnh đúng: "天气这么冷，你___多带一件厚外套。"',
                  options: ['说什么也得', '有什么好', '至少不过', '在方面'],
                  correctAnswer: '说什么也得',
                  explanationVi: 'Nhấn mạnh lời khuyên bắt buộc phải làm.'
                },
                {
                  id: 'rm-hsk4-d10-g1-q2',
                  prompt: 'Trong “说什么也得穿上”, chữ 得 đọc là:',
                  options: ['děi', 'dé', 'de', 'dào'],
                  correctAnswer: 'děi',
                  explanationVi: 'Động từ năng nguyện “phải” đọc là děi.'
                }
              ]
            },
            {
              id: 'rm-hsk4-d10-g2',
              pattern: 'S + 有的是 + Danh từ',
              title: 'Cụm từ cố định “有的是” (nhiều vô kể)',
              explanationVi: 'Diễn tả nguồn lực, thời gian, cơ hội hoặc đồ vật dồi dào, thừa mứa không thiếu chút nào, mang sắc thái tự tin và phóng khoáng trong giao tiếp.',
              examples: [
                {
                  hanzi: '没问题，受得了，我有的是厚衣服。',
                  pinyin: 'Méi wèntí, shòudeliǎo, wǒ yǒudeshì hòu yīfu.',
                  meaning: 'Không sao đâu, chịu được mà, mình có khối quần áo dày.'
                },
                {
                  hanzi: '别着急，我们还年轻，有的是机会。',
                  pinyin: 'Bié zháojí, wǒmen hái niánqīng, yǒudeshì jīhuì.',
                  meaning: 'Đừng vội, chúng ta còn trẻ, cơ hội còn nhiều vô kể.'
                }
              ],
              examTrapVi: '有的是 luôn đứng trực tiếp trước danh từ (không chèn thêm 很多 hay 一些 sau 有的是).',
              quickQuiz: [
                {
                  id: 'rm-hsk4-d10-g2-q1',
                  prompt: 'Chọn câu đúng với cụm 有的是:',
                  options: ['我有的是时间帮你。', '我有的是很多时间帮你。', '我是有的时间帮你。', '时间有的是不。'],
                  correctAnswer: '我有的是时间帮你。',
                  explanationVi: '有的是 tự nó đã mang nghĩa “rất nhiều”, không kèm 很多.'
                },
                {
                  id: 'rm-hsk4-d10-g2-q2',
                  prompt: 'Ý nghĩa của câu “广州冬天有的是鲜花” là:',
                  options: [
                    'Mùa đông Quảng Châu có vô số hoa tươi',
                    'Mùa đông Quảng Châu ít hoa tươi',
                    'Mùa đông Quảng Châu không bán hoa',
                    'Mùa đông Quảng Châu hoa đắt lắm'
                  ],
                  correctAnswer: 'Mùa đông Quảng Châu có vô số hoa tươi',
                  explanationVi: '有的是 nhấn mạnh sự phong phú, dồi dào.'
                }
              ]
            }
          ],
          recommendedPractice: {
            label: 'Luyện hội thoại bài này',
            description: 'Luyện đối thoại so sánh cái lạnh hai miền Nam – Bắc và lên kế hoạch du lịch nghỉ đông.',
            targetTab: 'conversation',
            conversationMode: 'dialogues',
            dialogueId: 'dlg-nhsk4-b10'
          }
        }
      ],
      checkpoint: {
        id: 'rm-hsk4-m3-cp',
        title: 'Kiểm tra Cột mốc 3 — Bài 8–10',
        passPercent: 70,
        questions: [
          {
            id: 'rm-hsk4-m3-cp-q1',
            prompt: 'Điền từ đúng: "早点出门，___就会错过这趟列车。"',
            options: ['否则', '尽管', '至少', '而且'],
            correctAnswer: '否则',
            explanationVi: 'Vế sau nêu hậu quả xấu nếu không ra sớm.'
          },
          {
            id: 'rm-hsk4-m3-cp-q2',
            prompt: 'Chọn câu đúng với 不管:',
            options: ['不管气温多低，我都去锻炼。', '不管下雪，我都去锻炼。', '不管太冷了，他也去。', '不管明天去，我们就走。'],
            correctAnswer: '不管气温多低，我都去锻炼。',
            explanationVi: 'Sau 不管 phải có yếu tố nghi vấn (多低) đi cùng 都.'
          },
          {
            id: 'rm-hsk4-m3-cp-q3',
            prompt: 'Câu nào sử dụng đúng cụm 有的是?',
            options: ['别担心，他有的是经验。', '别担心，他有的是很多经验。', '别担心，他非常有的经验。', '别担心，他经验很多有的是。'],
            correctAnswer: '别担心，他有的是经验。',
            explanationVi: 'Không lặp thêm 很多 sau 有的是.'
          },
          {
            id: 'rm-hsk4-m3-cp-q4',
            prompt: 'Điền cặp từ chuẩn: "___南北温差大，___很多南方人冬天喜欢去哈尔滨看雪。"',
            options: ['尽管…但是…', '既然…否则…', '不管…因为…', '要是…而且…'],
            correctAnswer: '尽管…但是…',
            explanationVi: 'Hai vế nêu sự thật trái chiều nên dùng 尽管…但是….'
          }
        ]
      }
    }
  ]
};
