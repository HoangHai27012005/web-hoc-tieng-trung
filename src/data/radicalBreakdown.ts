import { COMMON_RADICALS, type CommonRadicalItem } from './chineseFoundations';
import type { VocabWord } from '../types';

export interface RadicalBreakdownEntry {
  parts: string[];
  radicalSymbol: string;
  mnemonicVi: string;
}

export interface CharacterRadicalInsight {
  char: string;
  parts: string[];
  radicalSymbol: string;
  radicalInfo: CommonRadicalItem | null;
  mnemonicVi: string;
}

export const RADICAL_BREAKDOWN_MAP: Record<string, RadicalBreakdownEntry> = {
  好: { parts: ['女', '子'], radicalSymbol: '女', mnemonicVi: 'Người mẹ (女) ôm đứa con (子) tượng trưng cho điều tốt đẹp.' },
  休: { parts: ['亻', '木'], radicalSymbol: '亻', mnemonicVi: 'Người (亻) tựa lưng vào gốc cây (木) để nghỉ ngơi.' },
  明: { parts: ['日', '月'], radicalSymbol: '日', mnemonicVi: 'Mặt trời (日) và mặt trăng (月) cùng chiếu nên rất sáng.' },
  想: { parts: ['相', '心'], radicalSymbol: '心', mnemonicVi: 'Trong lòng (心) hiện lên hình ảnh tương tác (相) là nhớ, nghĩ, muốn.' },
  家: { parts: ['宀', '豕'], radicalSymbol: '宀', mnemonicVi: 'Dưới mái nhà (宀) có nuôi con heo (豕) là có một gia đình ấm no.' },
  安: { parts: ['宀', '女'], radicalSymbol: '宀', mnemonicVi: 'Có người phụ nữ (女) dưới mái nhà (宀) là bình an.' },
  问: { parts: ['门', '口'], radicalSymbol: '门', mnemonicVi: 'Đưa miệng (口) vào khung cửa (门) để hỏi thăm.' },
  忙: { parts: ['忄', '亡'], radicalSymbol: '忄', mnemonicVi: 'Trái tim (忄) như muốn lạc mất (亡) vì quá bận rộn.' },
  海: { parts: ['氵', '每'], radicalSymbol: '氵', mnemonicVi: 'Nước (氵) tụ về từ khắp mọi nơi (每) tạo thành biển lớn.' },
  茶: { parts: ['艹', '人', '木'], radicalSymbol: '艹', mnemonicVi: 'Người (人) đứng giữa lá cỏ (艹) và cây (木) để hái trà.' },
  学: { parts: ['⺍', '冖', '子'], radicalSymbol: '子', mnemonicVi: 'Đứa trẻ (子) dưới mái hiên (冖) chăm chỉ tiếp thu tri thức.' },
  汉: { parts: ['氵', '又'], radicalSymbol: '氵', mnemonicVi: 'Bắt nguồn từ dòng sông (氵) Hán Thủy gắn với văn hóa Hán.' },
  语: { parts: ['讠', '吾'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) thể hiện suy nghĩ của bản thân (吾) là ngôn ngữ.' },
  听: { parts: ['口', '斤'], radicalSymbol: '口', mnemonicVi: 'Lời phát ra từ miệng (口) cân nhắc kỹ (斤) để lắng nghe.' },
  说: { parts: ['讠', '兑'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) vui vẻ, trao đổi rõ ràng (兑) nghĩa là nói.' },
  读: { parts: ['讠', '卖'], radicalSymbol: '讠', mnemonicVi: 'Dùng lời nói (讠) phát ra mặt chữ (卖) để đọc thành tiếng.' },
  写: { parts: ['冖', '与'], radicalSymbol: '冖', mnemonicVi: 'Đặt nét bút dưới mái nhà (冖) để ghi chép và viết lách.' },
  吃: { parts: ['口', '乞'], radicalSymbol: '口', mnemonicVi: 'Đưa thức ăn vào miệng (口) khi bụng xin ăn (乞).' },
  喝: { parts: ['口', '曷'], radicalSymbol: '口', mnemonicVi: 'Dùng miệng (口) làm dịu cơn khát nước là uống.' },
  爱: { parts: ['爫', '冖', '友'], radicalSymbol: '友', mnemonicVi: 'Bàn tay che chở (爫) dưới mái nhà (冖) dành cho người thân (友) là yêu thương.' },
  妈: { parts: ['女', '马'], radicalSymbol: '女', mnemonicVi: 'Bộ Nữ (女) chỉ nghĩa người mẹ, chữ 马 gợi âm đọc mā.' },
  姐: { parts: ['女', '且'], radicalSymbol: '女', mnemonicVi: 'Người phụ nữ (女) lớn tuổi hơn trong nhà (且) là chị gái.' },
  妹: { parts: ['女', '未'], radicalSymbol: '女', mnemonicVi: 'Cô gái (女) còn nhỏ tuổi, chưa trưởng thành (未) là em gái.' },
  他: { parts: ['亻', '也'], radicalSymbol: '亻', mnemonicVi: 'Bộ Nhân đứng (亻) chỉ người (anh ấy) khác với bản thân.' },
  她: { parts: ['女', '也'], radicalSymbol: '女', mnemonicVi: 'Bộ Nữ (女) phân biệt ngôi thứ ba là phụ nữ (cô ấy).' },
  们: { parts: ['亻', '门'], radicalSymbol: '亻', mnemonicVi: 'Nhiều người (亻) tụ họp bên cánh cửa (门) tạo thành số nhiều.' },
  朋: { parts: ['月', '月'], radicalSymbol: '月', mnemonicVi: 'Hai vầng trăng (月) sóng đôi bên nhau như đôi bạn thân.' },
  友: { parts: ['𠂇', '又'], radicalSymbol: '又', mnemonicVi: 'Hai bàn tay cùng hướng về nhau nắm chặt là bạn bè.' },
  早: { parts: ['日', '十'], radicalSymbol: '日', mnemonicVi: 'Mặt trời (日) mới nhô lên trên đường chân trời (十) là buổi sáng sớm.' },
  晚: { parts: ['日', '免'], radicalSymbol: '日', mnemonicVi: 'Mặt trời (日) khuất dần (免) khỏi bầu trời là buổi tối, muộn.' },
  时: { parts: ['日', '寸'], radicalSymbol: '日', mnemonicVi: 'Đo bước đi của mặt trời (日) bằng đơn vị (寸) là thời gian.' },
  间: { parts: ['门', '日'], radicalSymbol: '门', mnemonicVi: 'Ánh nắng mặt trời (日) lọt qua khe cửa (门) tạo nên khoảng không gian.' },
  电: { parts: ['日', '乚'], radicalSymbol: '日', mnemonicVi: 'Tia chớp sáng rực (日) kéo dài xuống đất biểu thị dòng điện.' },
  话: { parts: ['讠', '舌'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) phát ra từ đầu lưỡi (舌) thành câu chuyện, lời thoại.' },
  车: { parts: ['一', 'ㄥ', '十'], radicalSymbol: '车', mnemonicVi: 'Chữ tượng hình bánh xe và trục xe nhìn từ trên xuống.' },
  钱: { parts: ['钅', '戋'], radicalSymbol: '钅', mnemonicVi: 'Tiền xu thời xưa đúc bằng kim loại (钅).' },
  买: { parts: ['乛', '头'], radicalSymbol: '乛', mnemonicVi: 'Giản thể của lưới bao vật phẩm, nghĩa là bỏ tiền mua đồ.' },
  卖: { parts: ['十', '买'], radicalSymbol: '十', mnemonicVi: 'Thêm dấu cộng (十) trên chữ mua (买) để xuất hàng bán ra.' },
  看: { parts: ['手', '目'], radicalSymbol: '目', mnemonicVi: 'Đưa bàn tay (手) che trên mắt (目) để nhìn ra xa cho rõ.' },
  见: { parts: ['冂', '儿'], radicalSymbol: '见', mnemonicVi: 'Đôi mắt lớn đặt trên đôi chân (儿) bước tới để nhìn thấy.' },
  热: { parts: ['执', '灬'], radicalSymbol: '灬', mnemonicVi: 'Bốn chấm lửa (灬) đun ở phía dưới tỏa hơi nóng rực.' },
  冷: { parts: ['冫', '令'], radicalSymbol: '冫', mnemonicVi: 'Hai chấm băng (冫) báo hiệu thời tiết giá lạnh.' },
  快: { parts: ['忄', '夬'], radicalSymbol: '忄', mnemonicVi: 'Tâm trạng (忄) dứt khoát, hăng hái (夬) tạo nên sự nhanh nhẹn, vui vẻ.' },
  慢: { parts: ['忄', '曼'], radicalSymbol: '忄', mnemonicVi: 'Tâm trạng (忄) thong thả, kéo dài (曼) nên chậm rãi.' },
  花: { parts: ['艹', '化'], radicalSymbol: '艹', mnemonicVi: 'Cỏ cây (艹) chuyển hóa (化) khoe sắc tạo thành bông hoa.' },
  草: { parts: ['艹', '早'], radicalSymbol: '艹', mnemonicVi: 'Loài thực vật (艹) mọc sớm nhất (早) sau mùa đông là cỏ.' },
  树: { parts: ['木', '对'], radicalSymbol: '木', mnemonicVi: 'Cây gỗ (木) mọc thẳng vươn cành đối xứng (对).' },
  林: { parts: ['木', '木'], radicalSymbol: '木', mnemonicVi: 'Hai cái cây (木) đứng cạnh nhau thành khu rừng nhỏ.' },
  森: { parts: ['木', '木', '木'], radicalSymbol: '木', mnemonicVi: 'Ba cái cây (木) xếp chồng lên nhau thành rừng rậm rạp.' },
  湖: { parts: ['氵', '胡'], radicalSymbol: '氵', mnemonicVi: 'Vùng nước (氵) rộng lớn và sâu (胡) gọi là cái hồ.' },
  河: { parts: ['氵', '可'], radicalSymbol: '氵', mnemonicVi: 'Dòng nước (氵) chảy hiền hòa, chữ 可 gợi âm đọc.' },
  江: { parts: ['氵', '工'], radicalSymbol: '氵', mnemonicVi: 'Dòng nước (氵) lớn chảy thẳng như nét công trình (工) là sông lớn.' },
  洗: { parts: ['氵', '先'], radicalSymbol: '氵', mnemonicVi: 'Dùng nước (氵) gột sạch bụi bẩn từ trước (先) là rửa, giặt.' },
  做: { parts: ['亻', '故'], radicalSymbol: '亻', mnemonicVi: 'Con người (亻) xử lý công việc (故) là làm.' },
  打: { parts: ['扌', '丁'], radicalSymbol: '扌', mnemonicVi: 'Dùng tay (扌) đóng đinh (丁) biểu thị hành động đánh, gõ.' },
  找: { parts: ['扌', '戈'], radicalSymbol: '扌', mnemonicVi: 'Dùng tay (扌) rà soát mọi nơi để tìm kiếm.' },
  拿: { parts: ['合', '手'], radicalSymbol: '手', mnemonicVi: 'Gom lại (合) bằng bàn tay (手) nghĩa là cầm, nắm lấy.' },
  给: { parts: ['纟', '合'], radicalSymbol: '纟', mnemonicVi: 'Sợi tơ (纟) kết nối (合) đồ vật trao tay người khác là cho, đưa.' },
  开: { parts: ['一', '廾'], radicalSymbol: '一', mnemonicVi: 'Hai tay đẩy thanh chốt ngang (一) để mở cửa.' },
  关: { parts: ['丷', '天'], radicalSymbol: '丷', mnemonicVi: 'Cài chốt giữ cánh cửa khép kín lại nghĩa là đóng, tắt.' },
  进: { parts: ['辶', '井'], radicalSymbol: '辶', mnemonicVi: 'Bước chân (辶) đi thẳng vào khuôn viên (井) là đi vào, tiến lên.' },
  出: { parts: ['山', '山'], radicalSymbol: '山', mnemonicVi: 'Hai ngọn mầm vươn ra khỏi mặt đất nghĩa là đi ra ngoài.' },
  回: { parts: ['囗', '口'], radicalSymbol: '囗', mnemonicVi: 'Vòng lặp bên trong khung bao (囗) gợi hình ảnh quay trở về.' },
  来: { parts: ['一', '米'], radicalSymbol: '木', mnemonicVi: 'Cây lúa mạch mang lại mùa màng về nhà, nghĩa là đến, lại.' },
  去: { parts: ['土', '厶'], radicalSymbol: '土', mnemonicVi: 'Rời khỏi mảnh đất (土) đi về phía trước là đi.' },
  坐: { parts: ['从', '土'], radicalSymbol: '土', mnemonicVi: 'Hai người (从) cùng ngồi xuống mặt đất (土).' },
  站: { parts: ['立', '占'], radicalSymbol: '立', mnemonicVi: 'Đứng thẳng (立) chiếm giữ (占) một vị trí là đứng, trạm xe.' },
  跑: { parts: ['⻊', '包'], radicalSymbol: '⻊', mnemonicVi: 'Dùng đôi chân (⻊) lao nhanh về phía trước là chạy.' },
  走: { parts: ['土', '止'], radicalSymbol: '走', mnemonicVi: 'Đôi chân bước nhanh trên mặt đất (土) là đi bộ.' },
  笑: { parts: ['⺮', '夭'], radicalSymbol: '⺮', mnemonicVi: 'Nhành trúc (⺮) nghiêng mình trước gió như người cong mắt cười.' },
  哭: { parts: ['口', '口', '犬'], radicalSymbol: '口', mnemonicVi: 'Hai cái miệng (口) kêu vang hòa cùng tiếng sủa than khóc.' },
  谢: { parts: ['讠', '射'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) gửi thẳng tới người giúp đỡ (射) là cảm ơn.' },
  请: { parts: ['讠', '青'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) nhã nhặn, trong sáng (青) là mời, xin vui lòng.' },
  认: { parts: ['讠', '人'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) giúp nhận diện từng người (人).' },
  识: { parts: ['讠', '只'], radicalSymbol: '讠', mnemonicVi: 'Nghe lời nói (讠) chỉ ra (只) liền hiểu và quen biết.' },
  让: { parts: ['讠', '上'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) nhún nhường, đẩy người khác lên trước (上) là nhường.' },
  记: { parts: ['讠', '己'], radicalSymbol: '讠', mnemonicVi: 'Lời nói (讠) khắc vào bản thân (己) để ghi nhớ.' },
  忘: { parts: ['亡', '心'], radicalSymbol: '心', mnemonicVi: 'Trái tim (心) để thất lạc (亡) điều gì là quên.' },
  怕: { parts: ['忄', '白'], radicalSymbol: '忄', mnemonicVi: 'Tâm (忄) trắng bệch (白) mặt mày vì sợ hãi.' },
  情: { parts: ['忄', '青'], radicalSymbol: '忄', mnemonicVi: 'Tình cảm trong sáng (青) nảy sinh từ trái tim (忄).' },
  意: { parts: ['音', '心'], radicalSymbol: '心', mnemonicVi: 'Âm thanh (音) chạm tới trái tim (心) tạo nên ý nghĩa.' },
  思: { parts: ['田', '心'], radicalSymbol: '心', mnemonicVi: 'Tâm trí (心) như thửa ruộng (田) cày sâu để suy tư.' },
  饿: { parts: ['饣', '我'], radicalSymbol: '饣', mnemonicVi: 'Bộ Thực (饣) nhắc tới thức ăn khi bản thân (我) thấy đói.' },
  饭: { parts: ['饣', '反'], radicalSymbol: '饣', mnemonicVi: 'Bộ Thực (饣) chỉ đồ ăn, chữ 反 gợi âm đọc fàn.' },
  菜: { parts: ['艹', '采'], radicalSymbol: '艹', mnemonicVi: 'Cỏ cây (艹) được hái về (采) chế biến thành rau, món ăn.' },
  杯: { parts: ['木', '不'], radicalSymbol: '木', mnemonicVi: 'Chiếc cốc thời xưa được tiện từ gỗ (木).' },
  桌: { parts: ['卜', '日', '木'], radicalSymbol: '木', mnemonicVi: 'Mặt phẳng cao được đóng bằng gỗ (木) là cái bàn.' },
  椅: { parts: ['木', '奇'], radicalSymbol: '木', mnemonicVi: 'Ghế tựa để ngồi nghỉ thường làm bằng gỗ (木).' },
  门: { parts: ['丶', '丨', '𠃌'], radicalSymbol: '门', mnemonicVi: 'Chữ tượng hình hai cánh cổng mở đóng của ngôi nhà.' },
  房: { parts: ['户', '方'], radicalSymbol: '户', mnemonicVi: 'Sau cánh cửa nhà (户) là căn phòng vuông vắn (方).' },
  客: { parts: ['宀', '各'], radicalSymbol: '宀', mnemonicVi: 'Mỗi người (各) ghé thăm dưới mái nhà (宀) đều là khách.' },
  店: { parts: ['广', '占'], radicalSymbol: '广', mnemonicVi: 'Mái hiên rộng (广) đặt quầy bán (占) là cửa hàng.' },
  医: { parts: ['匚', '矢'], radicalSymbol: '匚', mnemonicVi: 'Hộp dụng cụ (匚) chứa kim châm, mũi tên (矢) chữa bệnh của thầy thuốc.' },
  院: { parts: ['阝', '完'], radicalSymbol: '阝', mnemonicVi: 'Khu đất xây tường hoàn chỉnh (完) là bệnh viện, học viện.' },
  病: { parts: ['疒', '丙'], radicalSymbol: '疒', mnemonicVi: 'Hình người nằm trên giường (疒) biểu thị bị ốm, bệnh.' },
  药: { parts: ['艹', '约'], radicalSymbol: '艹', mnemonicVi: 'Thảo mộc (艹) cô lại thành liều lượng (约) để làm thuốc.' },
  飞: { parts: ['乙', '丶'], radicalSymbol: '乙', mnemonicVi: 'Đôi cánh chim sải rộng lao vút lên không trung.' },
  机: { parts: ['木', '几'], radicalSymbol: '木', mnemonicVi: 'Cơ cấu gỗ (木) thời xưa phát triển thành máy móc hiện đại.' },
  船: { parts: ['舟', '几', '口'], radicalSymbol: '舟', mnemonicVi: 'Bộ Chu (舟) mang hình dáng con thuyền lướt trên nước.' },
  雨: { parts: ['一', '冂', '丨', '灬'], radicalSymbol: '雨', mnemonicVi: 'Bầu trời mây phủ thả rơi bốn giọt mưa xuống đất.' },
  雪: { parts: ['雨', '彐'], radicalSymbol: '雨', mnemonicVi: 'Hạt mưa (雨) rơi dày quét được bằng chổi (彐) là tuyết.' },
  云: { parts: ['二', '厶'], radicalSymbol: '二', mnemonicVi: 'Làn hơi nước cuộn tròn bồng bềnh trên bầu trời (二).' },
  风: { parts: ['几', '乂'], radicalSymbol: '风', mnemonicVi: 'Làn gió luồn lách tạo chuyển động xoáy trong không khí.' },
  星: { parts: ['日', '生'], radicalSymbol: '日', mnemonicVi: 'Ánh sáng (日) sinh sôi (生) lấp lánh trên bầu trời đêm là ngôi sao.' },
  阳: { parts: ['阝', '日'], radicalSymbol: '阝', mnemonicVi: 'Ánh mặt trời (日) rọi lên sườn đồi (阝) biểu thị dương quang, ánh nắng.' },
  春: { parts: ['𡗗', '日'], radicalSymbol: '日', mnemonicVi: 'Mặt trời (日) sưởi ấm giúp mầm cây nảy nở vào mùa xuân.' },
  秋: { parts: ['禾', '火'], radicalSymbol: '禾', mnemonicVi: 'Cây lúa (禾) chín vàng rực rỡ như lửa (火) là mùa thu.' },
  冬: { parts: ['夂', '⺀'], radicalSymbol: '夂', mnemonicVi: 'Cuối năm mang theo hai giọt băng giá báo hiệu mùa đông.' },
  猫: { parts: ['犭', '苗'], radicalSymbol: '犭', mnemonicVi: 'Loài thú (犭) mềm mại kêu meow (苗) là con mèo.' },
  狗: { parts: ['犭', '句'], radicalSymbol: '犭', mnemonicVi: 'Loài thú (犭) giữ nhà trung thành là con chó.' },
  鱼: { parts: ['𠂊', '田', '一'], radicalSymbol: '鱼', mnemonicVi: 'Tượng hình đầu, vảy thân và đuôi con cá.' },
  鸟: { parts: ['丿', '𠃌', '丶', '一'], radicalSymbol: '鸟', mnemonicVi: 'Tượng hình chú chim có mỏ, mắt và đôi cánh xếp gọn.' },
  马: { parts: ['𠃌', 'ㄣ', '一'], radicalSymbol: '马', mnemonicVi: 'Tượng hình bờm ngựa, thân dài và bốn chân phi nước đại.' },
  牛: { parts: ['丿', '一', '十'], radicalSymbol: '丿', mnemonicVi: 'Tượng hình chiếc đầu con bò với cặp sừng vươn lên.' },
  猪: { parts: ['犭', '者'], radicalSymbol: '犭', mnemonicVi: 'Bộ Khuyển (犭) chỉ loài động vật nuôi là con heo.' },
  鸡: { parts: ['又', '鸟'], radicalSymbol: '鸟', mnemonicVi: 'Loài chim (鸟) gắn bó với bàn tay người nuôi (又) là con gà.' },
  男: { parts: ['田', '力'], radicalSymbol: '田', mnemonicVi: 'Người dùng sức lực (力) làm việc trên đồng ruộng (田) là nam giới.' },
  女: { parts: ['𡿨', '丿', '一'], radicalSymbol: '女', mnemonicVi: 'Tượng hình người phụ nữ duyên dáng dịu dàng.' },
  爸: { parts: ['父', '巴'], radicalSymbol: '父', mnemonicVi: 'Bộ Phụ (父) chỉ người cha, chữ 巴 gợi âm đọc bà.' },
  弟: { parts: ['丷', '弓', '丿'], radicalSymbol: '弓', mnemonicVi: 'Hình dáng sợi dây cuốn theo thứ tự từ anh đến em trai.' },
  哥: { parts: ['可', '可'], radicalSymbol: '口', mnemonicVi: 'Hai chữ 可 chồng lên nhau gợi hình ảnh anh trai cao lớn hát vang.' },
  老: { parts: ['耂', '匕'], radicalSymbol: '耂', mnemonicVi: 'Người lớn tuổi chống gậy đi lại vững vàng.' },
  师: { parts: ['刂', '巾'], radicalSymbol: '巾', mnemonicVi: 'Người dẫn dắt, dạy dỗ học trò là thầy cô giáo.' },
  生: { parts: ['丿', '一', '土'], radicalSymbol: '丿', mnemonicVi: 'Mầm cây non đội đất (土) nhú lên biểu thị sinh sôi, học sinh.' },
  校: { parts: ['木', '交'], radicalSymbol: '木', mnemonicVi: 'Nơi giao lưu (交) học tập giữa khuôn viên gỗ cây (木) là trường học.' },
  课: { parts: ['讠', '果'], radicalSymbol: '讠', mnemonicVi: 'Lời giảng (讠) mang lại kết quả (果) tri thức là bài học.' },
  题: { parts: ['是', '页'], radicalSymbol: '页', mnemonicVi: 'Trọng tâm đặt ở phần đầu trang (页) là đề bài, chủ đề.' },
  纸: { parts: ['纟', '氏'], radicalSymbol: '纟', mnemonicVi: 'Giấy xưa làm từ sợi tơ, vỏ cây (纟).' },
  笔: { parts: ['⺮', '毛'], radicalSymbol: '⺮', mnemonicVi: 'Thân bằng tre trúc (⺮), đầu gắn lông thú (毛) thành cây bút.' },
  书: { parts: ['𠃌', '丨', '丶'], radicalSymbol: '乙', mnemonicVi: 'Tượng hình bàn tay cầm bút ghi lại quyển sách.' },
  画: { parts: ['一', '田', '凵'], radicalSymbol: '田', mnemonicVi: 'Chia khung viền rõ nét như thửa ruộng (田) để vẽ tranh.' },
  歌: { parts: ['哥', '欠'], radicalSymbol: '欠', mnemonicVi: 'Mở miệng lấy hơi (欠) ngân cao giai điệu là bài hát.' },
  影: { parts: ['景', '彡'], radicalSymbol: '彡', mnemonicVi: 'Cảnh vật (景) hắt tia sáng (彡) tạo nên hình bóng, phim ảnh.' },
  路: { parts: ['⻊', '各'], radicalSymbol: '⻊', mnemonicVi: 'Mỗi người (各) đều đặt bước chân (⻊) đi trên con đường.' },
  街: { parts: ['彳', '圭', '亍'], radicalSymbol: '彳', mnemonicVi: 'Bộ Xích (彳) gợi bước chân người đi lại trên đường phố.' },
  城: { parts: ['土', '成'], radicalSymbol: '土', mnemonicVi: 'Đắp đất (土) xây thành (成) kiên cố là thành phố.' },
  市: { parts: ['亠', '巾'], radicalSymbol: '巾', mnemonicVi: 'Nơi treo cờ vải (巾) tụ họp mua bán là chợ, đô thị.' },
  国: { parts: ['囗', '玉'], radicalSymbol: '囗', mnemonicVi: 'Khung biên giới (囗) bảo vệ viên ngọc quý (玉) là đất nước.' },
  京: { parts: ['亠', '口', '小'], radicalSymbol: '亠', mnemonicVi: 'Hình dáng tòa lầu cao uy nghi nơi kinh đô.' },
  北: { parts: ['丨', '匕'], radicalSymbol: '匕', mnemonicVi: 'Hai người quay lưng vào nhau tránh gió lạnh phương Bắc.' },
  南: { parts: ['十', '冂', '羊'], radicalSymbol: '十', mnemonicVi: 'Mái lều mở rộng đón ánh nắng ấm áp phương Nam.' },
  东: { parts: ['一', '七', '小'], radicalSymbol: '一', mnemonicVi: 'Mặt trời mọc xuyên qua tán cây ở hướng Đông.' },
  西: { parts: ['一', '覀'], radicalSymbol: '一', mnemonicVi: 'Hình tổ chim khi mặt trời lặn về hướng Tây.' },
  高: { parts: ['亠', '口', '冂', '口'], radicalSymbol: '亠', mnemonicVi: 'Tượng hình tòa tháp nhiều tầng vươn cao.' },
  矮: { parts: ['矢', '委'], radicalSymbol: '矢', mnemonicVi: 'Cây tên (矢) đặt ngang người cúi (委) gợi nghĩa thấp, lùn.' },
  长: { parts: ['丿', '一', '丨', '㇏'], radicalSymbol: '丿', mnemonicVi: 'Hình mái tóc dài bay theo gió.' },
  短: { parts: ['矢', '豆'], radicalSymbol: '矢', mnemonicVi: 'Lấy mũi tên (矢) ngắn so với hạt đậu (豆) để chỉ độ ngắn.' },
  新: { parts: ['亲', '斤'], radicalSymbol: '斤', mnemonicVi: 'Dùng rìu (斤) đẽo thân cây mới (亲) mang lại sự tươi mới.' },
  旧: { parts: ['丨', '日'], radicalSymbol: '日', mnemonicVi: 'Ngày tháng (日) trôi qua dài lâu trở thành cũ kỹ.' },
  多: { parts: ['夕', '夕'], radicalSymbol: '夕', mnemonicVi: 'Hai buổi chiều tối (夕) nối tiếp nhau nghĩa là rất nhiều.' },
  少: { parts: ['小', '丿'], radicalSymbol: '小', mnemonicVi: 'Từ chữ nhỏ (小) bớt đi một nét gợi nghĩa ít ỏi.' },
  难: { parts: ['又', '隹'], radicalSymbol: '又', mnemonicVi: 'Bàn tay (又) bắt chú chim nhỏ (隹) thật sự không dễ, khó khăn.' },
  易: { parts: ['日', '勿'], radicalSymbol: '日', mnemonicVi: 'Ánh nắng (日) đổi chiều nhanh chóng biểu thị sự dễ dàng, biến đổi.' },
  准: { parts: ['冫', '隹'], radicalSymbol: '冫', mnemonicVi: 'Bề mặt phẳng lặng như băng (冫) dùng làm chuẩn xác.' },
  备: { parts: ['夂', '田'], radicalSymbol: '夂', mnemonicVi: 'Sắp xếp sẵn mọi thứ trong ruộng (田) trước khi bước đi là chuẩn bị.' },
  你: { parts: ['亻', '尔'], radicalSymbol: '亻', mnemonicVi: 'Bộ Nhân đứng (亻) chỉ người đối diện (bạn).' },
  字: { parts: ['宀', '子'], radicalSymbol: '宀', mnemonicVi: 'Đứa trẻ (子) ngồi dưới mái nhà (宀) tập viết chữ.' },
  很: { parts: ['彳', '艮'], radicalSymbol: '彳', mnemonicVi: 'Bộ Xích (彳) kết hợp âm 艮 tạo nghĩa rất, lắm.' },
  玩: { parts: ['王', '元'], radicalSymbol: '王', mnemonicVi: 'Ngọc quý (王) mang lại niềm vui thích khi chơi đùa.' },
  水: { parts: ['亅', '𠃌', '丿', '㇏'], radicalSymbol: '氵', mnemonicVi: 'Tượng hình dòng nước uốn lượn với giọt bắn hai bên.' },
  火: { parts: ['丶', '丿', '人'], radicalSymbol: '火', mnemonicVi: 'Tượng hình ngọn lửa bập bùng với tia sáng tỏa ra.' },
};

const RADICAL_INFO_INDEX = new Map<string, CommonRadicalItem>();
const RADICAL_GROUP_TOKENS = new Map<string, string[]>();

for (const item of COMMON_RADICALS) {
  const tokens = item.symbol
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  RADICAL_INFO_INDEX.set(item.symbol, item);
  RADICAL_GROUP_TOKENS.set(item.symbol, tokens);
  for (const token of tokens) {
    RADICAL_INFO_INDEX.set(token, item);
    RADICAL_GROUP_TOKENS.set(token, tokens);
  }
}

function resolveRadicalInfo(symbol: string): CommonRadicalItem | null {
  return RADICAL_INFO_INDEX.get(symbol) ?? null;
}

function resolveRadicalTokens(symbol: string): string[] {
  const indexed = RADICAL_GROUP_TOKENS.get(symbol);
  if (indexed && indexed.length > 0) {
    return indexed;
  }
  return symbol
    .split('/')
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

export function getCharacterRadicalInsights(hanzi: string): CharacterRadicalInsight[] {
  const results: CharacterRadicalInsight[] = [];
  const seen = new Set<string>();

  for (const char of hanzi) {
    if (seen.has(char)) {
      continue;
    }
    const entry = RADICAL_BREAKDOWN_MAP[char];
    if (!entry) {
      continue;
    }
    seen.add(char);
    results.push({
      char,
      parts: entry.parts,
      radicalSymbol: entry.radicalSymbol,
      radicalInfo: resolveRadicalInfo(entry.radicalSymbol),
      mnemonicVi: entry.mnemonicVi,
    });
  }

  return results;
}

export function findWordsSharingRadical(
  radicalSymbol: string,
  vocabularies: VocabWord[],
  excludeHanzi: string,
  limit = 6,
): VocabWord[] {
  const targetTokens = new Set(resolveRadicalTokens(radicalSymbol));
  if (targetTokens.size === 0 || limit <= 0) {
    return [];
  }

  const normalizedExclude = excludeHanzi.trim();
  const seenHanzi = new Set<string>();
  const matched: VocabWord[] = [];

  for (let i = 0; i < vocabularies.length; i += 1) {
    const word = vocabularies[i];
    const wordHanzi = word.hanzi.trim();
    if (!wordHanzi || wordHanzi === normalizedExclude || seenHanzi.has(wordHanzi)) {
      continue;
    }

    let isMatch = false;
    for (let j = 0; j < wordHanzi.length; j += 1) {
      const ch = wordHanzi[j];
      if (targetTokens.has(ch)) {
        isMatch = true;
        break;
      }
      const entry = RADICAL_BREAKDOWN_MAP[ch];
      if (entry && targetTokens.has(entry.radicalSymbol)) {
        isMatch = true;
        break;
      }
    }

    if (isMatch) {
      seenHanzi.add(wordHanzi);
      matched.push(word);
      if (matched.length >= limit) {
        break;
      }
    }
  }

  return matched;
}
