import { QuestionTranslation } from '../../types';

export const EXAMS_EN_TO_VI: Record<string, QuestionTranslation> = {
  // === EXAM_HK232_2231 (40 questions) ===
  'hk232-2231-1': {
    lang: 'vi',
    text: 'Trong một quá trình đoạn nhiệt:',
    options: [
      'nhiệt lượng tỏa ra bằng công do hệ thực hiện lên môi trường.',
      'nhiệt lượng hấp thụ vào bằng công do môi trường thực hiện lên hệ.',
      'nhiệt lượng hấp thụ vào bằng độ biến thiên nội năng.',
      'công do môi trường thực hiện lên hệ bằng độ biến thiên nội năng.',
    ],
  },
  'hk232-2231-2': {
    lang: 'vi',
    text: 'Nhiệt lượng là:',
    options: [
      'năng lượng được truyền do có sự chênh lệch nhiệt độ.',
      'năng lượng được truyền thông qua công vĩ mô.',
      'nội dung năng lượng chứa bên trong một vật.',
      'sự chênh lệch nhiệt độ.',
    ],
  },
  'hk232-2231-3': {
    lang: 'vi',
    text: 'Một khí lý tưởng lưỡng nguyên tử thực hiện chu trình như hình vẽ ($1 \\to 2$ đẳng nhiệt, $2 \\to 3$ đẳng tích, $3 \\to 1$ đoạn nhiệt). Tỉ số $P_3 / P_1$ bằng bao nhiêu?',
    options: ['$0.33$', '$0.48$', '$0.16$', '$0.21$'],
  },
  'hk232-2231-4': {
    lang: 'vi',
    text: 'Một mẫu khí lý tưởng gồm $2.5\\text{ mol}$ giãn nở đẳng nhiệt thuận nghịch ở $360\\text{ K}$ cho đến khi thể tích tăng gấp đôi. Độ tăng entropy của khối khí là bao nhiêu?',
    options: [
      '$\\Delta S = 0\\text{ J/K}$',
      '$\\Delta S = 14.4\\text{ J/K}$',
      '$\\Delta S = -14.4\\text{ J/K}$',
      'Không có đáp án đúng.',
    ],
  },
  'hk232-2231-5': {
    lang: 'vi',
    text: 'Vào một ngày ấm áp, một hồ nước truyền năng lượng dưới dạng nhiệt ra không khí và đóng băng. Hiện tượng này vi phạm trực tiếp:',
    options: [
      'nguyên lý thứ không của nhiệt động lực học.',
      'nguyên lý thứ nhất của nhiệt động lực học.',
      'nguyên lý thứ hai của nhiệt động lực học.',
      'nguyên lý thứ ba của nhiệt động lực học.',
    ],
  },
  'hk232-2231-6': {
    lang: 'vi',
    text: 'Liệu có thể chế tạo một động cơ nhiệt như hình vẽ hay không?',
    options: [
      'Có.',
      'Không.',
      'Không thể kết luận nếu không biết động cơ dùng chu trình nào.',
      'Không thể kết luận nếu không biết chất công tác là gì.',
    ],
  },
  'hk232-2231-7': {
    lang: 'vi',
    text: 'Một khí lý tưởng đơn nguyên tử có nhiệt độ $350\\text{ K}$ ở áp suất $2.5\\text{ atm}$. Mật độ mol (số mol trên một đơn vị thể tích) của khí là bao nhiêu?',
    options: ['$0.07\\text{ mol/l}$', '$1\\text{ mol/l}$', '$0.09\\text{ mol/l}$', 'Không đủ thông tin.'],
  },
  'hk232-2231-8': {
    lang: 'vi',
    text: 'Một mol khí oxy ban đầu ở nhiệt độ $T_0 = 290\\text{ K}$ bị nén đoạn nhiệt làm áp suất tăng lên $10.0$ lần. Tìm công đã thực hiện lên khối khí.',
    options: ['$5600\\text{ J}$', '$6500\\text{ J}$', '$4600\\text{ J}$', '$6000\\text{ J}$'],
  },
  'hk232-2231-9': {
    lang: 'vi',
    text: 'Nội năng của một khí lý tưởng phụ thuộc vào:',
    options: [
      'chỉ nhiệt độ.',
      'chỉ áp suất.',
      'chỉ thể tích.',
      'nhiệt độ, áp suất và thể tích.',
    ],
  },
  'hk232-2231-10': {
    lang: 'vi',
    text: 'Một mol khí lý tưởng đơn nguyên tử thực hiện quá trình nén đẳng áp từ $400\\text{ K}$ xuống $300\\text{ K}$. Tính nhiệt lượng cung cấp cho quá trình này.',
    options: ['$-1246.5\\text{ J}$', '$1246.5\\text{ J}$', '$-2077.5\\text{ J}$', '$2077.5\\text{ J}$'],
  },
  'hk232-2231-11': {
    lang: 'vi',
    text: 'Xác định nội năng của một bình chứa khí oxy nếu động năng chuyển động tịnh tiến của nó là $228.3\\text{ J}$.',
    options: ['$378.9\\text{ J}$', '$228.3\\text{ J}$', '$380.5\\text{ J}$', '$424.1\\text{ J}$'],
  },
  'hk232-2231-12': {
    lang: 'vi',
    text: 'Giả sử nhiệt lượng thất thoát ra khỏi ngôi nhà ở $20^\\circ\\text{C}$ của bạn vào mùa đông là $7\\text{ kW}$. Nếu nhiệt độ bên ngoài là $-15^\\circ\\text{C}$, một máy bơm nhiệt lý tưởng cần công suất $P$ bằng bao nhiêu để giữ nhiệt độ bên trong nhà ở $20^\\circ\\text{C}$?',
    options: ['$8400\\text{ J/s}$', '$8.5\\text{ J/s}$', '$836\\text{ J/s}$', 'Không có đáp án đúng.'],
  },
  'hk232-2231-13': {
    lang: 'vi',
    text: 'Dạng tổng quát của nguyên lý thứ nhất nhiệt động lực học thực chất chính là định luật bảo toàn:',
    options: ['động lượng.', 'mômen động lượng.', 'entropy.', 'năng lượng.'],
  },
  'hk232-2231-14': {
    lang: 'vi',
    text: 'Hai dòng điện thẳng dài vô hạn, song song và ngược chiều nhau sẽ:',
    options: [
      'hút nhau.',
      'không tương tác với nhau.',
      'đẩy nhau.',
      'có lực đẩy lớn hơn lực hút.',
    ],
  },
  'hk232-2231-15': {
    lang: 'vi',
    text: 'Một proton (điện tích $e$) chuyển động vuông góc với một từ trường chịu cùng độ lớn lực từ như một hạt alpha (điện tích $2e$) cũng đang chuyển động vuông góc với cùng từ trường đó. Tỉ số tốc độ của chúng, $v_{\\text{proton}}/v_{\\text{alpha}}$, bằng:',
    options: ['$0.5$', '$1$', '$2$', '$4$'],
  },
  'hk232-2231-16': {
    lang: 'vi',
    text: 'Một điện tích dương được đặt lên một quả cầu dẫn điện. Phát biểu nào sau đây là đúng?',
    options: [
      'Cường độ điện trường bên trong quả cầu bằng không.',
      'Điện thế của quả cầu là hằng số.',
      'Điện tích phân bố đều trên bề mặt quả cầu.',
      'Tất cả các phát biểu trên đều đúng.',
    ],
  },
  'hk232-2231-17': {
    lang: 'vi',
    text: 'Một electron bay vào vùng có điện trường đều với vận tốc ban đầu $36 \\times 10^4\\text{ km/h}$ cùng hướng với điện trường có độ lớn $E = 100\\text{ N/C}$. Tốc độ của electron sau khi vào vùng này $2.0\\text{ ns}$ là bao nhiêu?',
    options: [
      '$1.35 \\times 10^5\\text{ m/s}$',
      '$0.65 \\times 10^5\\text{ m/s}$',
      '$3.25 \\times 10^5\\text{ km/h}$',
      '$3.95 \\times 10^5\\text{ km/h}$',
    ],
  },
  'hk232-2231-18': {
    lang: 'vi',
    text: 'Mật độ điện tích của một quả cầu dẫn điện bán kính $0.10\\text{ m}$ có điện thế $100.0\\text{ V}$ (chọn $V = 0$ ở vô cực) là bao nhiêu?',
    options: [
      '$8.84 \\times 10^{-9}\\text{ C/m}^2$',
      '$8.84 \\times 10^{-9}\\text{ C/m}^3$',
      '$10 \\times 10^{-9}\\text{ C/m}^2$',
      '$10 \\times 10^{-9}\\text{ C/m}^3$',
    ],
  },
  'hk232-2231-19': {
    lang: 'vi',
    text: 'Hai bản kim loại phẳng lớn, mỏng đặt song song và gần nhau mang mật độ điện mặt trái dấu có cùng độ lớn $7.0 \\times 10^{-22}\\text{ C/m}^2$. Cường độ điện trường giữa hai bản bằng bao nhiêu?',
    options: [
      '$7.91 \\times 10^{-11}\\text{ N/C}$',
      '$3.95 \\times 10^{-11}\\text{ N/C}$',
      '$7.00 \\times 10^{-11}\\text{ N/C}$',
      '$0\\text{ N/C}$',
    ],
  },
  'hk232-2231-20': {
    lang: 'vi',
    text: 'Phát biểu nào sau đây về đường sức điện trường gắn với các điện tích là **sai**?',
    options: [
      'Đường sức điện trường có thể thẳng hoặc cong.',
      'Đường sức điện trường có thể tạo thành các vòng khép kín.',
      'Đường sức điện trường bắt đầu từ điện tích dương và kết thúc ở điện tích âm.',
      'Các đường sức điện trường không bao giờ cắt nhau.',
    ],
  },
  'hk232-2231-21': {
    lang: 'vi',
    text: 'Điện thông của điện trường $\\vec{E} = 24\\hat{i} + 30\\hat{j} + 16\\hat{k}\\text{ (N/C)}$ gửi qua một phần mặt phẳng $xz$ có diện tích $1\\text{ m}^2$ là:',
    options: [
      '$24\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$42\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$16\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$30\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
    ],
  },
  'hk232-2231-22': {
    lang: 'vi',
    text: 'Đơn vị của cường độ điện trường là:',
    options: ['$\\text{J/(C}\\cdot\\text{m)}$', '$\\text{J/C}$', '$\\text{J}\\cdot\\text{C}$', '$\\text{J}\\cdot\\text{m}\\cdot\\text{C}$'],
  },
  'hk232-2231-23': {
    lang: 'vi',
    text: 'Độ lớn cường độ điện trường tại điểm cách một dây thẳng dài vô hạn tích điện dương với mật độ điện dài không đổi $5\\text{ C/m}$ một khoảng $20\\text{ cm}$ là bao nhiêu?',
    options: ['$1.5 \\times 10^{10}\\text{ N/C}$', '$4.5 \\times 10^{11}\\text{ N/C}$', '$-4\\text{ N/C}$', '$0$'],
  },
  'hk232-2231-24': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 20\\text{ cm}$. Tính cường độ điện trường tại $M$.',
    options: ['$0\\text{ MN/C}$', '$5.85\\text{ MN/C}$', '$11.9\\text{ MN/C}$', 'Không có đáp án đúng.'],
  },
  'hk232-2231-25': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 20\\text{ cm}$. Tính điện thế tại $M$.',
    options: ['$0\\text{ V}$', '$1.17\\text{ MV}$', '$1.67\\text{ MV}$', 'Không có đáp án đúng.'],
  },
  'hk232-2231-26': {
    lang: 'vi',
    text: 'Hai dây dẫn thẳng dài song song cách nhau $5\\text{ cm}$, mang dòng điện $I_1 = 2\\text{ A}$ và $I_2 = 4\\text{ A}$ như hình vẽ. Tính lực từ trên một đơn vị chiều dài do $I_1$ tác dụng lên $I_2$.',
    options: [
      '$3.2 \\times 10^{-5}\\text{ N/m}$',
      '$8 \\times 10^{-5}\\text{ N/m}$',
      '$2.3 \\times 10^{-6}\\text{ N/m}$',
      '$4 \\times 10^{-7}\\text{ N/m}$',
    ],
  },
  'hk232-2231-27': {
    lang: 'vi',
    text: 'Một ống dây solenoid dài $2\\text{ m}$ và đường kính $4\\text{ cm}$ mang dòng điện $10\\text{ A}$. Cảm ứng từ bên trong ống dây là $20\\text{ mT}$. Tìm chiều dài sợi dây dùng để quấn ống dây này.',
    options: ['$100\\text{ m}$', '$200\\text{ m}$', '$300\\text{ m}$', '$400\\text{ m}$'],
  },
  'hk232-2231-28': {
    lang: 'vi',
    text: 'Một hạt mang điện chuyển động theo đường tròn như hình vẽ. Cảm ứng từ do hạt gây ra tại tâm đường tròn hướng vào trong trang giấy. Phát biểu nào sau đây là đúng?',
    options: [
      'Điện tích của hạt là dương.',
      'Điện tích của hạt là âm.',
      'Điện tích của hạt có thể dương hoặc âm.',
      'Điện tích của hạt bằng không.',
    ],
  },
  'hk232-2231-29': {
    lang: 'vi',
    text: 'Một điện tích dương nằm bên trong các mặt kín $S_1$, $S_2$ và $S_3$ như hình vẽ. Điện thông $\\Phi_1$, $\\Phi_2$ và $\\Phi_3$ qua các mặt $S_1$, $S_2$ và $S_3$ lần lượt thỏa mãn:',
    options: [
      '$\\Phi_1 = \\Phi_2 = \\Phi_3$',
      '$\\Phi_1 > \\Phi_2 > \\Phi_3$',
      '$\\Phi_1 < \\Phi_2 < \\Phi_3$',
      '$\\Phi_1 < \\Phi_2 = \\Phi_3$',
    ],
  },
  'hk232-2231-30': {
    lang: 'vi',
    text: 'Tính độ lớn cảm ứng từ do hai nhánh dây $AA’$ và $CC’$ gây ra tại tâm $O$ như hình bên.',
    options: ['$1\\text{ T}$', '$2\\text{ T}$', '$-2\\text{ T}$', '$0$'],
  },
  'hk232-2231-31': {
    lang: 'vi',
    text: 'Một hạt mang điện tích dương chuyển động theo chiều dương trục $x$ đi vào vùng có từ trường đều hướng dọc theo chiều dương trục $z$ và một điện trường đều chưa biết hướng. Hợp lực tác dụng lên hạt do từ trường và điện trường gây ra bằng không. Điện trường phải hướng dọc theo:',
    options: [
      'chiều âm trục $y$.',
      'chiều dương trục $y$.',
      'chiều dương trục $x$.',
      'chiều âm trục $z$.',
    ],
  },
  'hk232-2231-32': {
    lang: 'vi',
    text: 'Một từ trường **KHÔNG THỂ**:',
    options: [
      'làm thay đổi quỹ đạo của một hạt mang điện.',
      'tác dụng lực khi hạt mang điện chuyển động cắt ngang các đường sức từ.',
      'làm thay đổi động lượng của một hạt mang điện.',
      'làm thay đổi động năng của một hạt mang điện.',
    ],
  },
  'hk232-2231-33': {
    lang: 'vi',
    text: 'Tính độ lớn của $\\oint \\vec{B}\\cdot d\\vec{l}$ đối với đường cong kín như hình bên.',
    options: ['$\\mu_0$', '$2\\mu_0$', '$-2\\mu_0$', '$0$'],
  },
  'hk232-2231-34': {
    lang: 'vi',
    text: 'Từ trường tác dụng lực lên một hạt mang điện:',
    options: [
      'luôn luôn.',
      'khi hạt chuyển động cắt các đường sức từ.',
      'khi hạt chuyển động dọc theo các đường sức từ.',
      'khi hạt đứng yên.',
    ],
  },
  'hk232-2231-35': {
    lang: 'vi',
    text: 'Tính từ thông qua mặt bên kín của chiếc chai ($0.02\\text{ m}^2$) đặt cạnh nam châm ($50\\text{ T}$) như hình vẽ.',
    options: ['$1\\text{ Wb}$', '$2\\text{ Wb}$', '$-2\\text{ Wb}$', '$0$'],
  },
  'hk232-2231-36': {
    lang: 'vi',
    text: 'Một vật dẫn cô lập có hình dạng bất kỳ mang điện tích tổng cộng $+10 \\times 10^{-6}\\text{ C}$. Bên trong vật dẫn có một hốc rỗng chứa một điện tích điểm $q = +3 \\times 10^{-6}\\text{ C}$. Điện tích trên bề mặt ngoài của vật dẫn là bao nhiêu?',
    options: [
      '$-3 \\times 10^{-6}\\text{ C}$',
      '$+3 \\times 10^{-6}\\text{ C}$',
      '$+10 \\times 10^{-6}\\text{ C}$',
      '$+13 \\times 10^{-6}\\text{ C}$',
    ],
  },
  'hk232-2231-37': {
    lang: 'vi',
    text: 'Một electron chuyển động về hướng Bắc đi vào vùng có điện trường đều hướng về phía Bắc. Electron sẽ:',
    options: ['tăng tốc', 'chậm lại', 'lệch sang hướng Đông', 'lệch sang hướng Tây'],
  },
  'hk232-2231-38': {
    lang: 'vi',
    text: 'Một máy gia tốc cyclotron được thiết kế để gia tốc các proton có khối lượng $m_p = 1.67 \\times 10^{-27}\\text{ kg}$ đạt động năng $35\\text{ MeV}$, có bán kính $1.6\\text{ m}$. Điện tích của proton là $1.602 \\times 10^{-19}\\text{ C}$. Độ lớn từ trường đều $B$ cần thiết là:',
    options: ['$0.32\\text{ T}$', '$0.53\\text{ T}$', '$0.27\\text{ T}$', '$0.78\\text{ T}$'],
  },
  'hk232-2231-39': {
    lang: 'vi',
    text: 'Trong công thức $\\vec{F}_n = q\\vec{v} \\times \\vec{B}$:',
    options: [
      '$\\vec{F}_n$ phải vuông góc với $\\vec{v}$ nhưng không nhất thiết vuông góc với $\\vec{B}$.',
      '$\\vec{F}_n$ phải vuông góc với $\\vec{B}$ nhưng không nhất thiết vuông góc với $\\vec{v}$.',
      'cả ba vectơ không nhất thiết phải đôi một vuông góc với nhau.',
      '$\\vec{F}_n$ phải vuông góc với cả $\\vec{v}$ và $\\vec{B}$.',
    ],
  },
  'hk232-2231-40': {
    lang: 'vi',
    text: 'Bốn dây dẫn thẳng dài song song mang các dòng điện bằng nhau $I = 5\\text{ A}$. Chiều dòng điện đi vào trang giấy tại các điểm $A$, $B$ và đi ra khỏi trang giấy tại $C$, $D$. Tính độ lớn và hướng của cảm ứng từ tại điểm $P$ nằm ở tâm hình vuông cạnh $0.200\\text{ m}$.',
    options: [
      '$2 \\times 10^{-5}\\text{ T}$, hướng lên trên.',
      '$2 \\times 10^{-5}\\text{ T}$, hướng xuống dưới.',
      '$4 \\times 10^{-5}\\text{ T}$, hướng lên trên.',
      '$4 \\times 10^{-5}\\text{ T}$, hướng xuống dưới.',
    ],
  },

  // === EXAM_HK212_1001 (40 questions) ===
  'hk212-1001-1': {
    lang: 'vi',
    text: 'Một khí lý tưởng đơn nguyên tử thực hiện chu trình như hình vẽ ($1 \\to 2$ đẳng nhiệt, $2 \\to 3$ đẳng tích, $3 \\to 1$ đoạn nhiệt). Tỉ số $T_3 / T_1$ bằng bao nhiêu?',
    options: ['$0.33$', '$0.48$', '$0.16$', '$0$'],
  },
  'hk212-1001-2': {
    lang: 'vi',
    text: 'Nội năng của một khí lý tưởng phụ thuộc vào:',
    options: [
      'chỉ nhiệt độ.',
      'chỉ áp suất.',
      'chỉ thể tích.',
      'nhiệt độ, áp suất và thể tích.',
    ],
  },
  'hk212-1001-3': {
    lang: 'vi',
    text: 'Khí oxy có thể tích $1000\\text{ cm}^3$ ở $40.0^\\circ\\text{C}$ và áp suất $1.01 \\times 10^5\\text{ Pa}$ giãn nở cho đến khi thể tích là $1500\\text{ cm}^3$ và áp suất là $1.06 \\times 10^5\\text{ Pa}$. Tìm nhiệt độ cuối của mẫu khí.',
    options: ['$63\\text{ K}$', '$493\\text{ K}$', '$113\\text{ K}$', '$273\\text{ K}$'],
  },
  'hk212-1001-4': {
    lang: 'vi',
    text: 'Một khay đá chứa $800\\text{ g}$ nước lỏng ở $0^\\circ\\text{C}$. Tính độ biến thiên entropy của nước khi nó đóng băng chậm và hoàn toàn ở $0^\\circ\\text{C}$. Nhiệt nóng chảy riêng là $L = 333\\text{ kJ/kg}$.',
    options: ['$-975.8\\text{ J/K}$', '$-623.2\\text{ J/K}$', '$975.8\\text{ J/K}$', '$623.2\\text{ J/K}$'],
  },
  'hk212-1001-5': {
    lang: 'vi',
    text: 'Vào một ngày ấm áp, một hồ nước truyền năng lượng dưới dạng nhiệt ra không khí và đóng băng. Hiện tượng này vi phạm trực tiếp:',
    options: [
      'nguyên lý thứ không của nhiệt động lực học.',
      'nguyên lý thứ nhất của nhiệt động lực học.',
      'nguyên lý thứ hai của nhiệt động lực học.',
      'nguyên lý thứ ba của nhiệt động lực học.',
    ],
  },
  'hk212-1001-6': {
    lang: 'vi',
    text: 'Xác định nội năng của một bình chứa khí oxy nếu động năng chuyển động tịnh tiến của nó là $228.3\\text{ J}$.',
    options: ['$378.9\\text{ J}$', '$228.3\\text{ J}$', '$380.5\\text{ J}$', '$424.1\\text{ J}$'],
  },
  'hk212-1001-7': {
    lang: 'vi',
    text: 'Một khí lý tưởng đơn nguyên tử có nhiệt độ $350\\text{ K}$ ở áp suất $2.5\\text{ atm}$. Mật độ (số mol trên một đơn vị thể tích) của khí là bao nhiêu?',
    options: ['$0.07\\text{ mol/l}$', '$1\\text{ mol/l}$', '$0.09\\text{ mol/l}$', 'Không đủ thông tin.'],
  },
  'hk212-1001-8': {
    lang: 'vi',
    text: 'Một động cơ có công suất $50\\text{ kW}$, cần $10\\text{ kg}$ than trong một giờ để cung cấp năng lượng. Nhiệt lượng tỏa ra của than là $7800\\text{ cal/g}$ ($4.16\\text{ J} = 1\\text{ cal}$). Xác định hiệu suất của động cơ.',
    options: ['$28.7\\%$', '$55.5\\%$', '$12.4\\%$', '$32.3\\%$'],
  },
  'hk212-1001-9': {
    lang: 'vi',
    text: 'Ở nhiệt độ phòng ($26^\\circ\\text{C}$), tốc độ căn quân phương (rms) của các phân tử một chất khí lưỡng nguyên tử đo được là $1930\\text{ m/s}$. Chất khí đó là:',
    options: ['$\\text{H}_2$', '$\\text{O}_2$', '$\\text{N}_2$', '$\\text{F}_2$'],
  },
  'hk212-1001-10': {
    lang: 'vi',
    text: 'Giả sử nhiệt lượng thất thoát ra khỏi ngôi nhà ở $20^\\circ\\text{C}$ của bạn vào mùa đông là $7\\text{ kW}$. Nếu nhiệt độ bên ngoài là $-15^\\circ\\text{C}$, một máy bơm nhiệt lý tưởng cần công suất $P$ bằng bao nhiêu để giữ nhiệt độ bên trong nhà ở $20^\\circ\\text{C}$?',
    options: ['$8400\\text{ J/s}$', '$8.5\\text{ J/s}$', '$836\\text{ J/s}$', 'Không có đáp án đúng.'],
  },
  'hk212-1001-11': {
    lang: 'vi',
    text: 'Một động cơ nhiệt sử dụng chu trình nhiệt như hình vẽ. Chất công tác là $3\\text{ gam}$ khí nitơ, một khí lý tưởng lưỡng nguyên tử ($M = 28\\text{ g/mol}$). Chu trình gồm hai quá trình đẳng áp và hai quá trình đẳng tích, với $P_1 = 2 \\times 10^6\\text{ Pa}$, $P_2 = 9 \\times 10^6\\text{ Pa}$, $V_1 = 500\\text{ cm}^3$, $V_2 = 1800\\text{ cm}^3$, $R = 8.31\\text{ J/mol}\\cdot\\text{K}$. Nhiệt độ $T$ của khối khí tại điểm 4 ($P_1, V_1$) là bao nhiêu?',
    options: ['$T = 512.27\\text{ K}$', '$T = 402.26\\text{ K}$', '$T = 842.53\\text{ K}$', '$T = 1123.14\\text{ K}$'],
  },
  'hk212-1001-12': {
    lang: 'vi',
    text: 'Với cùng chu trình nhiệt trên ($P_1 = 2 \\times 10^6\\text{ Pa}$, $P_2 = 9 \\times 10^6\\text{ Pa}$, $V_1 = 500\\text{ cm}^3$, $V_2 = 1800\\text{ cm}^3$), công $W_{\\text{by}}$ mà khối khí thực hiện trong quá trình $1 \\to 2$ là bao nhiêu?',
    options: ['$11700\\text{ J}$', '$-11700\\text{ J}$', '$1200\\text{ J}$', '$-1200\\text{ J}$'],
  },
  'hk212-1001-13': {
    lang: 'vi',
    text: 'Dạng tổng quát của nguyên lý thứ nhất nhiệt động lực học thực chất chính là định luật bảo toàn:',
    options: ['động lượng', 'mômen động lượng', 'entropy', 'năng lượng'],
  },
  'hk212-1001-14': {
    lang: 'vi',
    text: 'Hai dòng điện thẳng dài vô hạn, song song và ngược chiều nhau sẽ:',
    options: [
      'hút nhau.',
      'không tương tác với nhau.',
      'đẩy nhau.',
      'có lực đẩy lớn hơn lực hút.',
    ],
  },
  'hk212-1001-15': {
    lang: 'vi',
    text: 'Một máy gia tốc cyclotron được thiết kế để gia tốc các proton có khối lượng $m_p = 1.67 \\times 10^{-27}\\text{ kg}$ đạt động năng $35\\text{ MeV}$, có bán kính $1.6\\text{ m}$. Điện tích của proton là $1.602 \\times 10^{-19}\\text{ C}$. Độ lớn từ trường đều $B$ cần thiết là:',
    options: ['$0.32\\text{ T}$', '$0.53\\text{ T}$', '$0.27\\text{ T}$', '$0.78\\text{ T}$'],
  },
  'hk212-1001-16': {
    lang: 'vi',
    text: 'Một mặt cầu bán kính $R = 1\\text{ m}$ được đặt trong một điện trường đều có độ lớn $E = 4\\text{ mN/C}$. Bên trong mặt cầu không có điện tích tổng cộng. Tìm điện thông qua mặt cầu này.',
    options: [
      '$0\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$0.05\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$0.017\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$0.025\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
    ],
  },
  'hk212-1001-17': {
    lang: 'vi',
    text: 'Tính độ lớn cảm ứng từ tại điểm $M$ như hình vẽ.',
    options: [
      '$4 \\times 10^{-6}\\text{ T}$',
      '$2 \\times 10^{-5}\\text{ T}$',
      '$2 \\times 10^{-6}\\text{ T}$',
      '$4 \\times 10^{-7}\\text{ T}$',
    ],
  },
  'hk212-1001-18': {
    lang: 'vi',
    text: 'Một mol khí lý tưởng đơn nguyên tử thực hiện quá trình nén đẳng áp từ $400\\text{ K}$ xuống $300\\text{ K}$. Tính nhiệt lượng cung cấp cho quá trình này.',
    options: ['$-1246.5\\text{ J}$', '$1246.5\\text{ J}$', '$-2077.5\\text{ J}$', '$2077.5\\text{ J}$'],
  },
  'hk212-1001-19': {
    lang: 'vi',
    text: 'Điện tích dương $+Q$ được phân bố đều trên nửa trên của một thanh hình bán nguyệt và điện tích âm $-Q$ được phân bố đều trên nửa dưới. Hướng của điện trường tại điểm $P$, tâm của nửa đường tròn, là:',
    options: ['$\\uparrow$', '$\\downarrow$', '$\\leftarrow$', '$\\rightarrow$'],
  },
  'hk212-1001-20': {
    lang: 'vi',
    text: 'Phát biểu nào sau đây về đường sức điện trường gắn với các điện tích là **sai**?',
    options: [
      'Đường sức điện trường có thể thẳng hoặc cong.',
      'Đường sức điện trường có thể tạo thành các vòng khép kín.',
      'Đường sức điện trường bắt đầu từ điện tích dương và kết thúc ở điện tích âm.',
      'Các đường sức điện trường không bao giờ cắt nhau.',
    ],
  },
  'hk212-1001-21': {
    lang: 'vi',
    text: 'Điện thông của điện trường $\\vec{E} = 24\\hat{i} + 30\\hat{j} + 16\\hat{k}\\text{ (N/C)}$ gửi qua một phần mặt phẳng $xz$ có diện tích $2.0\\text{ m}^2$ là:',
    options: [
      '$32\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$42\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$48\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$60\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
    ],
  },
  'hk212-1001-22': {
    lang: 'vi',
    text: 'Một vật nhỏ mang điện tích $Q$. Người ta lấy đi một lượng điện tích $q$ từ vật đó và đặt lên một vật nhỏ thứ hai. Hai vật được đặt cách nhau $1\\text{ m}$. Để lực tương tác giữa hai vật đạt giá trị cực đại thì $q$ phải bằng:',
    options: ['$2Q$', '$Q$', '$Q/2$', '$Q/4$'],
  },
  'hk212-1001-23': {
    lang: 'vi',
    text: 'Trong quá trình giãn nở đoạn nhiệt thuận nghịch của một khí lý tưởng, hệ thức nào sau đây là **KHÔNG** đúng?',
    options: ['$pV^\\gamma = \\text{hằng số}$', '$pV = nRT$', '$TV^{\\gamma - 1} = \\text{hằng số}$', '$pV = \\text{hằng số}$'],
  },
  'hk212-1001-24': {
    lang: 'vi',
    text: 'Một điện tích dương nằm bên trong các mặt kín $S_1$, $S_2$ và $S_3$ như hình vẽ. Điện thông $\\Phi_1$, $\\Phi_2$ và $\\Phi_3$ qua các mặt $S_1$, $S_2$ và $S_3$ lần lượt thỏa mãn:',
    options: [
      '$\\Phi_1 = \\Phi_2 = \\Phi_3$',
      '$\\Phi_1 > \\Phi_2 > \\Phi_3$',
      '$\\Phi_1 < \\Phi_2 < \\Phi_3$',
      '$\\Phi_1 < \\Phi_2 = \\Phi_3$',
    ],
  },
  'hk212-1001-25': {
    lang: 'vi',
    text: 'Một hạt mang điện tích $q = +7.5\\text{ }\\mu\\text{C}$ được thả không vận tốc ban đầu tại điểm $x = 60\\text{ cm}$ trên trục $x$. Hạt bắt đầu chuyển động do sự có mặt của điện tích $Q = +20\\text{ }\\mu\\text{C}$ đặt cố định tại gốc tọa độ. Động năng của hạt $q$ tại thời điểm nó đã dịch chuyển được $40\\text{ cm}$ là bao nhiêu?',
    options: ['$0.9\\text{ J}$', '$4.5\\text{ J}$', '$0\\text{ J}$', '$9\\text{ J}$'],
  },
  'hk212-1001-26': {
    lang: 'vi',
    text: 'Hai dây dẫn thẳng dài song song cách nhau $5\\text{ cm}$, mang dòng điện $I_1 = 2\\text{ A}$ và $I_2 = 4\\text{ A}$ như hình vẽ. Tính lực từ trên một đơn vị chiều dài do $I_1$ tác dụng lên $I_2$.',
    options: [
      '$3.2 \\times 10^{-5}\\text{ N/m}$',
      '$8 \\times 10^{-5}\\text{ N/m}$',
      '$2.3 \\times 10^{-6}\\text{ N/m}$',
      '$4 \\times 10^{-7}\\text{ N/m}$',
    ],
  },
  'hk212-1001-27': {
    lang: 'vi',
    text: 'Một tia sét có thể mang dòng điện $10^5\\text{ A}$ trong một khoảng thời gian ngắn. Cảm ứng từ sinh ra tại điểm cách tia sét $200\\text{ m}$ là bao nhiêu? Giả sử tia sét kéo dài rất xa phía trên và phía dưới điểm quan sát nên có thể coi như một dòng điện thẳng dài vô hạn.',
    options: ['$5 \\times 10^{-4}\\text{ T}$', '$10^{-4}\\text{ T}$', '$5 \\times 10^{-2}\\text{ T}$', '$10^{-2}\\text{ T}$'],
  },
  'hk212-1001-28': {
    lang: 'vi',
    text: 'Cần cường độ dòng điện bằng bao nhiêu chạy qua các vòng dây của một ống dây solenoid dài có $2000$ vòng quấn đều trên chiều dài $4\\text{ dm}$ để tạo ra cảm ứng từ có độ lớn $10^{-4}\\text{ T}$ tại tâm ống dây?',
    options: ['$23\\text{ mA}$', '$40\\text{ mA}$', '$31\\text{ mA}$', '$16\\text{ mA}$'],
  },
  'hk212-1001-29': {
    lang: 'vi',
    text: 'Độ lớn cường độ điện trường tại điểm cách một dây thẳng dài vô hạn tích điện dương với mật độ điện dài không đổi $5\\text{ C/m}$ một khoảng $20\\text{ cm}$ là bao nhiêu?',
    options: ['$1.5 \\times 10^{10}\\text{ N/C}$', '$4.5 \\times 10^{11}\\text{ N/C}$', '$-4\\text{ N/C}$', '$0$'],
  },
  'hk212-1001-30': {
    lang: 'vi',
    text: 'Tính độ lớn cảm ứng từ do hai nhánh dây $AA’$ và $CC’$ gây ra tại tâm $O$ như hình bên.',
    options: ['$1\\text{ T}$', '$2\\text{ T}$', '$-2\\text{ T}$', '$0$'],
  },
  'hk212-1001-31': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 20\\text{ cm}$. Tính độ lớn cường độ điện trường tại $M$.',
    options: ['$0\\text{ MN/C}$', '$5.84\\text{ MN/C}$', '$11.9\\text{ MN/C}$', 'Không có đáp án đúng.'],
  },
  'hk212-1001-32': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 20\\text{ cm}$. Tính điện thế tại $M$.',
    options: ['$0\\text{ V}$', '$1.17\\text{ MV}$', '$1.67\\text{ MV}$', 'Không có đáp án đúng.'],
  },
  'hk212-1001-33': {
    lang: 'vi',
    text: 'Tính độ lớn của $\\oint \\vec{B}\\cdot d\\vec{l}$ đối với đường cong kín như hình bên.',
    options: ['$\\mu_0$', '$2\\mu_0$', '$-2\\mu_0$', '$0$'],
  },
  'hk212-1001-34': {
    lang: 'vi',
    text: 'Từ trường tác dụng lực lên một hạt mang điện:',
    options: [
      'luôn luôn.',
      'khi hạt chuyển động cắt các đường sức từ.',
      'khi hạt chuyển động dọc theo các đường sức từ.',
      'khi hạt đứng yên.',
    ],
  },
  'hk212-1001-35': {
    lang: 'vi',
    text: 'Tính từ thông qua mặt bên kín của chiếc chai ($0.02\\text{ m}^2$) đặt cạnh nam châm ($50\\text{ T}$) như hình vẽ.',
    options: ['$1\\text{ Wb}$', '$2\\text{ Wb}$', '$-2\\text{ Wb}$', '$0$'],
  },
  'hk212-1001-36': {
    lang: 'vi',
    text: 'Một electron bay vào vùng từ trường đều $\\vec{B}$. Vectơ vận tốc của electron vuông góc với vectơ $\\vec{B}$ (xem hình vẽ). Nếu vận tốc của electron là $v_1$, electron sẽ bay ra khỏi từ trường sau khoảng thời gian $t_1$ (giây). Nếu vận tốc của electron là $v_2 = 2 \\times v_1$, electron sẽ bay ra khỏi từ trường sau khoảng thời gian:',
    options: ['$t_2 = 2 \\times t_1$', '$t_2 = 0.5 \\times t_1$', '$t_2 = t_1$', '$t_2 = 4 \\times t_1$'],
  },
  'hk212-1001-37': {
    lang: 'vi',
    text: 'Một electron chuyển động về hướng Bắc đi vào vùng có điện trường đều hướng về phía Bắc. Electron sẽ:',
    options: ['tăng tốc', 'chậm lại', 'lệch sang hướng Đông', 'lệch sang hướng Tây'],
  },
  'hk212-1001-38': {
    lang: 'vi',
    text: 'Một ống dây solenoid dài $1.3\\text{ m}$ và đường kính $2.6\\text{ cm}$ mang dòng điện $20\\text{ A}$. Cảm ứng từ bên trong ống dây là $23\\text{ mT}$. Tìm chiều dài sợi dây dùng để quấn ống dây này.',
    options: ['$17.2\\text{ m}$', '$108\\text{ m}$', '$97.2\\text{ m}$', '$595\\text{ m}$'],
  },
  'hk212-1001-39': {
    lang: 'vi',
    text: 'Hình vẽ sau là mặt cắt ngang của một cáp đồng trục. Lõi dẫn điện ở tâm được bao quanh bởi một lớp cao su, một lớp vỏ dẫn điện bên ngoài và một lớp cao su khác. Trong một ứng dụng cụ thể, dòng điện trong lõi trong là $I_1 = 15\\text{ A}$ hướng ra khỏi trang giấy và dòng điện trong lớp vỏ ngoài là $I_2 = 27\\text{ A}$ hướng vào trong trang giấy. Cho khoảng cách $d = 2\\text{ mm}$, xác định độ lớn cảm ứng từ tại điểm $b$.',
    options: [
      '$4 \\times 10^{-4}\\text{ T}$',
      '$9 \\times 10^{-4}\\text{ T}$',
      '$2.3 \\times 10^{-5}\\text{ T}$',
      '$0.7 \\times 10^{-3}\\text{ T}$',
    ],
  },
  'hk212-1001-40': {
    lang: 'vi',
    text: 'Một dây dẫn thẳng mang dòng điện $i = 5.0\\text{ A}$ tách thành hai cung bán nguyệt giống hệt nhau có bán kính $R = 5\\text{ cm}$ như hình vẽ. Cảm ứng từ tại tâm $C$ của vòng tròn tạo thành bằng bao nhiêu?',
    options: [
      '$0\\text{ T}$',
      '$1.67 \\times 10^{-6}\\text{ T}$',
      '$351 \\times 10^{-7}\\text{ T}$',
      '$5.33 \\times 10^{-4}\\text{ T}$',
    ],
  },

  // === EXAM_OISP_EXTRA (29 questions) ===
  'oisp-extra-1': {
    lang: 'vi',
    text: 'Hai xi lanh $A$ và $B$ ở cùng áp suất chứa cùng một lượng khí thuộc cùng một loại khí. Nhiệt độ trong xi lanh $A$ gấp ba lần nhiệt độ trong xi lanh $B$. Có thể kết luận gì về thể tích của hai khối khí?',
    options: [
      'Không thể kết luận gì về thể tích.',
      'Thể tích trong $A$ gấp ba lần thể tích trong $B$.',
      'Thể tích của hai bình phải bằng nhau.',
      'Thể tích trong $A$ phải bằng một phần ba thể tích trong $B$.',
    ],
  },
  'oisp-extra-2': {
    lang: 'vi',
    text: 'Một khí lý tưởng đơn nguyên tử thực hiện chu trình như hình vẽ ($1 \\to 2$ đẳng nhiệt, $2 \\to 3$ đẳng tích, $3 \\to 1$ đoạn nhiệt). Tỉ số $p_3 / p_1$ bằng bao nhiêu?',
    options: ['$0.33$', '$0.48$', '$0.16$', '$0$'],
  },
  'oisp-extra-3': {
    lang: 'vi',
    text: 'Một hệ thực hiện một quá trình đoạn nhiệt làm nội năng của hệ tăng thêm $20\\text{ J}$. Phát biểu nào sau đây là đúng?',
    options: [
      'Công $20\\text{ J}$ đã được thực hiện lên hệ.',
      'Hệ đã thực hiện công $20\\text{ J}$.',
      'Hệ đã nhận $20\\text{ J}$ năng lượng dưới dạng nhiệt.',
      'Hệ đã mất $20\\text{ J}$ năng lượng dưới dạng nhiệt.',
    ],
  },
  'oisp-extra-4': {
    lang: 'vi',
    text: 'Một mol khí oxy ở nhiệt độ $30^\\circ\\text{C}$. Nếu khối khí được đun nóng đẳng tích cho đến khi áp suất tăng gấp ba lần, nhiệt độ cuối cùng là bao nhiêu?',
    options: ['$60^\\circ\\text{C}$', '$50^\\circ\\text{C}$', '$909\\text{ K}$', '$423\\text{ K}$'],
  },
  'oisp-extra-5': {
    lang: 'vi',
    text: 'Nhiệt hóa hơi riêng của quá trình chuyển pha nước–hơi nước ở $p = 17\\text{ atm}$, $V = 4\\text{ m}^3$ và $T = 100^\\circ\\text{C}$ là $2356\\text{ kJ/kg}$ ($1\\text{ atm} = 1.013 \\times 10^5\\text{ Pa}$, $R = 8.31\\text{ J/mol}\\cdot\\text{K}$). Độ biến thiên entropy $\\Delta S$ khi chất lỏng hóa hơi hoàn toàn là bao nhiêu?',
    options: ['$-123.7\\text{ kJ/K}$', '$-252.7\\text{ kJ/K}$', '$123.7\\text{ kJ/K}$', '$252.7\\text{ kJ/K}$'],
  },
  'oisp-extra-6': {
    lang: 'vi',
    text: 'Một chu trình Carnot:',
    options: [
      'được giới hạn bởi hai đường đẳng nhiệt và hai đường đoạn nhiệt trên giản đồ $p\\text{–}V$.',
      'gồm hai quá trình đẳng nhiệt và hai quá trình đẳng tích.',
      'là bất kỳ quá trình bốn cạnh nào trên giản đồ $p\\text{–}V$.',
      'có hiệu suất bằng diện tích bao quanh trên giản đồ $p\\text{–}V$.',
    ],
  },
  'oisp-extra-7': {
    lang: 'vi',
    text: 'Nhiệt độ của $4\\text{ mol}$ khí lý tưởng đơn nguyên tử được nâng thêm $20^\\circ\\text{C}$ trong quá trình đẳng tích. Năng lượng truyền cho khối khí dưới dạng nhiệt là bao nhiêu?',
    options: ['$997.20\\text{ J}$', '$374.095\\text{ J}$', '$3452.53\\text{ J}$', '$14608.98\\text{ J}$'],
  },
  'oisp-extra-8': {
    lang: 'vi',
    text: 'Một khí lý tưởng đơn nguyên tử có nhiệt độ $350\\text{ K}$. Động năng trung bình của mỗi phân tử khí là bao nhiêu?',
    options: [
      '$5.21 \\times 10^{-30}\\text{ J}$',
      '$17.10 \\times 10^{-27}\\text{ J}$',
      '$2.01 \\times 10^{-25}\\text{ J}$',
      '$7.25 \\times 10^{-21}\\text{ J}$',
    ],
  },
  'oisp-extra-9': {
    lang: 'vi',
    text: 'Một động cơ Carnot có công suất đầu ra $150\\text{ kW}$. Động cơ hoạt động giữa hai nguồn nhiệt ở $20.0^\\circ\\text{C}$ và $500^\\circ\\text{C}$. Mỗi giờ động cơ nhận vào bao nhiêu năng lượng?',
    options: ['$869\\text{ MJ}$', '$869\\text{ J}$', '$330\\text{ J}$', '$330\\text{ MJ}$'],
  },
  'oisp-extra-10': {
    lang: 'vi',
    text: 'Khí nitơ được bơm đầy vào một quả bóng có đường kính $10\\text{ cm}$ ở $7^\\circ\\text{C}$ ($R = 8.31\\text{ J/mol}\\cdot\\text{K}$). Khối lượng mol của khí nitơ là $28\\text{ g/mol}$. Tốc độ căn quân phương của các phân tử khí nitơ là bao nhiêu?',
    options: ['$499.3\\text{ m/s}$', '$1232.3\\text{ m/s}$', '$43.5\\text{ m/s}$', '$205.6\\text{ m/s}$'],
  },
  'oisp-extra-11': {
    lang: 'vi',
    text: 'Có một dòng nhiệt rò rỉ $120\\text{ W}$ từ căn phòng ở nhiệt độ $22^\\circ\\text{C}$ vào một tủ lạnh lý tưởng. Cần công suất điện bằng bao nhiêu để giữ tủ lạnh ở nhiệt độ $-10^\\circ\\text{C}$?',
    options: ['$8.5\\text{ W}$', '$840\\text{ W}$', '$14.6\\text{ W}$', 'Không có đáp án đúng.'],
  },
  'oisp-extra-12': {
    lang: 'vi',
    text: 'Hình vẽ biểu diễn một chu trình thuận nghịch qua đó một mol khí lý tưởng đơn nguyên tử thực hiện. Các nhiệt độ là $T_A = 300\\text{ K}$, $T_B = 500\\text{ K}$ và $T_C = 400\\text{ K}$, với $Q_{BC} = 0$. Xác định công thực hiện trong quá trình $BC$.',
    options: ['$-1246.5\\text{ J}$', '$124.5\\text{ J}$', '$63.6\\text{ J}$', '$-6.7\\text{ J}$'],
  },
  'oisp-extra-13': {
    lang: 'vi',
    text: 'Với cùng chu trình thuận nghịch trên ($1\\text{ mol}$ khí lý tưởng đơn nguyên tử, $T_A = 300\\text{ K}$, $T_B = 500\\text{ K}$, $T_C = 400\\text{ K}$), hãy xác định độ biến thiên nội năng của quá trình $CA$.',
    options: ['$-1246.5\\text{ J}$', '$1246.5\\text{ J}$', '$63.67\\text{ J}$', '$-63.67\\text{ J}$'],
  },
  'oisp-extra-14': {
    lang: 'vi',
    text: 'Một khí lý tưởng giãn nở sao cho áp suất và thể tích liên hệ với nhau theo phương trình $PV^2 = \\text{hằng số}$. Trong quá trình này, khối khí:',
    options: ['được đốt nóng', 'bị làm lạnh', 'không nóng lên cũng không lạnh đi', 'ban đầu nóng lên rồi sau đó lạnh đi'],
  },
  'oisp-extra-15': {
    lang: 'vi',
    text: 'Hai dòng điện thẳng dài vô hạn, song song và **cùng** chiều nhau sẽ:',
    options: [
      'hút nhau.',
      'không tương tác với nhau.',
      'đẩy nhau.',
      'có lực đẩy lớn hơn lực hút.',
    ],
  },
  'oisp-extra-16': {
    lang: 'vi',
    text: 'Tính điện thông qua mặt xung quanh ($5\\text{ m}^2$) của một hình trụ như hình vẽ ($E = 5\\text{ N/C}$ song song với trục hình trụ).',
    options: ['$4\\text{ V}\\cdot\\text{m}$', '$25\\text{ V}\\cdot\\text{m}$', '$2\\text{ V}\\cdot\\text{m}$', '$0$'],
  },
  'oisp-extra-17': {
    lang: 'vi',
    text: 'Một điện tích dương được đặt lên một quả cầu dẫn điện. Điện tích sẽ phân bố:',
    options: [
      'không đều trên bề mặt quả cầu.',
      'không đều trong toàn bộ thể tích quả cầu.',
      'đều trong toàn bộ thể tích quả cầu.',
      'đều trên bề mặt quả cầu.',
    ],
  },
  'oisp-extra-18': {
    lang: 'vi',
    text: 'Điện tích dương $Q$ được phân bố đều trên một thanh hình bán nguyệt. Hướng của điện trường tại điểm $P$, tâm của nửa đường tròn, là:',
    options: ['$\\uparrow$', '$\\downarrow$', '$\\leftarrow$', '$\\rightarrow$'],
  },
  'oisp-extra-19': {
    lang: 'vi',
    text: 'Trong một vùng không gian nhất định, điện thế được cho bởi biểu thức $V = +Ax^2y - Bxy$, với $A = 2\\text{ V/m}^3$ và $B = 3\\text{ V/m}^2$. Tính độ lớn cường độ điện trường tại điểm có tọa độ $x = 2\\text{ m}$, $y = 1\\text{ m}$ và $z = 0$.',
    options: ['$2.83\\text{ V/m}$', '$-7.2\\text{ V/m}$', '$5.4\\text{ V/m}$', '$7\\text{ V/m}$'],
  },
  'oisp-extra-20': {
    lang: 'vi',
    text: 'Hai bản kim loại phẳng lớn, mỏng đặt song song và gần nhau như hình vẽ. Trên hai mặt đối diện bên trong, hai bản mang mật độ điện mặt dư trái dấu có độ lớn $7.00 \\times 10^{-22}\\text{ C/m}^2$. Cường độ điện trường tại các điểm ở bên trái hai bản (vùng bên ngoài) là bao nhiêu?',
    options: [
      '$0\\text{ N/C}$',
      '$-7.91 \\times 10^{-11}\\text{ N/C}$',
      '$7.00 \\times 10^{-22}\\text{ N/C}$',
      '$+7.91 \\times 10^{-11}\\text{ N/C}$',
    ],
  },
  'oisp-extra-21': {
    lang: 'vi',
    text: 'Một thanh dài $50\\text{ cm}$ mang điện tích dương phân bố đều theo chiều dài với mật độ $5\\text{ C/m}$. Tính độ lớn cường độ điện trường tại điểm $M$ nằm dọc theo trục của thanh và cách một đầu thanh một khoảng $d = 1\\text{ m}$ như hình bên.',
    options: ['$1.5 \\times 10^{10}\\text{ N/C}$', '$4.5 \\times 10^{11}\\text{ N/C}$', '$-4\\text{ N/C}$', '$0$'],
  },
  'oisp-extra-22': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 14\\text{ cm}$. Tính cường độ điện trường tại $M$.',
    options: ['$0\\text{ MN/C}$', '$5.84\\text{ MN/C}$', '$11.9\\text{ MN/C}$', 'Không có đáp án đúng.'],
  },
  'oisp-extra-23': {
    lang: 'vi',
    text: 'Một quả cầu dẫn điện có bán kính $14\\text{ cm}$ và mang điện tích $26\\text{ }\\mu\\text{C}$. Xét điểm $M$ cách tâm quả cầu một khoảng $r = 14\\text{ cm}$. Tính độ lớn điện thế tại $M$.',
    options: ['$0\\text{ V}$', '$1.17\\text{ MV}$', '$1.67\\text{ MV}$', 'Không có đáp án đúng.'],
  },
  'oisp-extra-24': {
    lang: 'vi',
    text: 'Tính giá trị cảm ứng từ trong khoảng $0 < r < a$ (bên trong lỗ rỗng phía trong cuộn dây hình xuyến toroid) như hình bên.',
    options: ['$1\\text{ T}$', '$2\\text{ T}$', '$-2\\text{ T}$', '$0$'],
  },
  'oisp-extra-25': {
    lang: 'vi',
    text: 'Xét mặt bán cầu kín như hình vẽ. Bán cầu được đặt trong một từ trường đều hợp với phương thẳng đứng một góc $\\theta$. Tính từ thông qua mặt bán cầu này.',
    options: ['$-S_1 B \\cos\\theta$', '$+S_1 B \\cos\\theta$', '$+(S_1 + S_2) B \\cos\\theta$', '$0$'],
  },
  'oisp-extra-26': {
    lang: 'vi',
    text: 'Chọn phát biểu đúng.',
    options: [
      'Các dây dẫn song song mang dòng điện cùng chiều thì HÚT nhau.',
      'Các dây dẫn song song mang dòng điện ngược chiều thì ĐẨY nhau.',
      'Định luật Gauss cho từ trường phát biểu rằng từ thông tổng cộng qua bất kỳ mặt kín nào đều bằng không.',
      'Tất cả các đáp án trên.',
    ],
  },
  'oisp-extra-27': {
    lang: 'vi',
    text: 'Một máy gia tốc cyclotron được thiết kế để gia tốc các proton có khối lượng $m_p = 1.67 \\times 10^{-27}\\text{ kg}$ đạt động năng $10\\text{ MeV}$, có bán kính $1.20\\text{ m}$. Điện tích của proton là $1.602 \\times 10^{-19}\\text{ C}$. Độ lớn từ trường đều $B$ cần thiết là:',
    options: ['$B = 3.33 \\times 10^{+1}\\text{ T}$', '$B = 1.09 \\times 10^{+1}\\text{ T}$', '$B = 3.0 \\times 10^{-1}\\text{ T}$', '$B = 3.8 \\times 10^{-1}\\text{ T}$'],
  },
  'oisp-extra-28': {
    lang: 'vi',
    text: 'Hình vẽ sau là mặt cắt ngang của một cáp đồng trục. Lõi dẫn điện ở tâm được bao quanh bởi một lớp cao su, một lớp vỏ dẫn điện bên ngoài và một lớp cao su khác. Trong một ứng dụng cụ thể, dòng điện trong lõi trong là $I_1 = 15\\text{ A}$ hướng ra khỏi trang giấy và dòng điện trong lớp vỏ ngoài là $I_2 = 27\\text{ A}$ hướng vào trong trang giấy. Cho khoảng cách $d = 2\\text{ mm}$, xác định độ lớn cảm ứng từ tại điểm $a$.',
    options: [
      '$3.2 \\times 10^{-4}\\text{ T}$',
      '$1.5 \\times 10^{-4}\\text{ T}$',
      '$3.2 \\times 10^{-3}\\text{ T}$',
      '$1.5 \\times 10^{-3}\\text{ T}$',
    ],
  },
  'oisp-extra-29': {
    lang: 'vi',
    text: 'Một khung dây một vòng mang dòng điện $2\\text{ A}$ có dạng tam giác vuông với các cạnh dài $50$, $120$ và $130\\text{ cm}$. Khung dây đặt trong từ trường đều có độ lớn $5\\text{ mT}$ có hướng song song với dòng điện trên cạnh $130\\text{ cm}$ của khung. Độ lớn hợp lực từ tác dụng lên khung dây bằng bao nhiêu?',
    options: ['$0\\text{ N}$', '$0.138\\text{ N}$', '$0.4\\text{ N}$', '$0.23\\text{ N}$'],
  },

  // === EXAM_PHYSICS_A1_EN (15 questions) ===
  'en-1': {
    lang: 'vi',
    text: '(2019) $15\\text{ mol}$ khí oxy ($\\gamma = 1.4$) ở trạng thái ban đầu có áp suất $p = 10^5\\text{ Pa}$ và thể tích $V = 0.35\\text{ m}^3$. Khí giãn nở chuẩn tĩnh đến thể tích $V = 0.70\\text{ m}^3$. Nhiệt độ cân bằng cuối cùng là bao nhiêu nếu quá trình này là đoạn nhiệt?',
    options: ['$T = 102.4\\text{ K}$', '$175.2\\text{ K}$', '$212.8\\text{ K}$', '$305.7\\text{ K}$'],
  },
  'en-2': {
    lang: 'vi',
    text: '(2019) Tính nhiệt lượng $Q$ tỏa ra trong quá trình làm lạnh đẳng áp của một mẫu khí lý tưởng có hệ số đoạn nhiệt $\\gamma = 1.4$, biết công $W$ thực hiện do quá trình nén là $16\\text{ J}$.',
    options: ['$Q = 56\\text{ J}$', '$Q = 72\\text{ J}$', '$Q = 12\\text{ J}$', '$Q = 25\\text{ J}$'],
  },
  'en-3': {
    lang: 'vi',
    text: '(2019) Một động cơ nhiệt Carnot đạt hiệu suất $33.3\\%$ khi hoạt động với nguồn nóng ở nhiệt độ $T_1$ và nguồn lạnh ở $T_2 = 47^\\circ\\text{C}$. Xác định $T_1$.',
    options: ['$147^\\circ\\text{C}$', '$97^\\circ\\text{C}$', '$206^\\circ\\text{C}$', 'Chưa đủ dữ kiện để xác định.'],
  },
  'en-4': {
    lang: 'vi',
    text: '(2019) Trong quá trình giãn nở đoạn nhiệt thuận nghịch của một khí lý tưởng, hệ thức nào sau đây **KHÔNG** đúng?',
    options: ['$pV^\\gamma = \\text{hằng số}$', '$pV = nRT$', '$TV^{\\gamma - 1} = \\text{hằng số}$', '$pV = \\text{hằng số}$'],
  },
  'en-5': {
    lang: 'vi',
    text: '(2018) Một động cơ Carnot có công suất đầu ra $150\\text{ kW}$. Động cơ hoạt động giữa hai nguồn nhiệt ở $20.0^\\circ\\text{C}$ và $500^\\circ\\text{C}$. Mỗi giờ động cơ nhận vào bao nhiêu năng lượng?',
    options: ['$869\\text{ MJ}$', '$869\\text{ J}$', '$330\\text{ J}$', '$330\\text{ MJ}$'],
  },
  'en-6': {
    lang: 'vi',
    text: '(2018) Một khay đá chứa $800\\text{ g}$ nước lỏng ở $0^\\circ\\text{C}$. Tính độ biến thiên entropy của nước khi nó đóng băng chậm và hoàn toàn ở $0^\\circ\\text{C}$. Nhiệt nóng chảy riêng là $L = 333\\text{ kJ/kg}$.',
    options: ['$-975.8\\text{ J/K}$', '$-623.2\\text{ J/K}$', '$975.8\\text{ J/K}$', '$623.2\\text{ J/K}$'],
  },
  'en-7': {
    lang: 'vi',
    text: '(2019) Hai tấm phẳng vô hạn không dẫn điện tích điện đặt song song với nhau. Tấm bên trái có mật độ điện mặt $+\\sigma$ và tấm bên phải có mật độ điện mặt $-\\sigma$. Cường độ điện trường tại các điểm nằm giữa hai tấm là:',
    options: ['$0\\text{ N/C}$', '$2\\sigma/\\varepsilon_0$', '$\\sigma/\\varepsilon_0$', 'không có đáp án nào ở trên'],
  },
  'en-8': {
    lang: 'vi',
    text: '(2019) Điện thế tại điểm $A$ được cho bởi $V = 5x^2 + y + z\\text{ (V)}$ (khoảng cách tính bằng mét). Tính độ lớn cường độ điện trường $\\vec{E}$ tại $A(1; 1; 3)$.',
    options: ['$\\sqrt{110}\\text{ V/m}$', '$\\sqrt{14}\\text{ V/m}$', '$110\\text{ V/m}$', '$14\\text{ V/m}$'],
  },
  'en-9': {
    lang: 'vi',
    text: '(2019) Điện thông của điện trường $(24\\vec{i} + 30\\vec{j} + 16\\vec{k})\\text{ N/C}$ qua một phần mặt phẳng $yz$ có diện tích $2.0\\text{ m}^2$ là:',
    options: ['$48\\text{ N}\\cdot\\text{m}^2/\\text{C}$', '$60\\text{ N}\\cdot\\text{m}^2/\\text{C}$', '$32\\text{ N}\\cdot\\text{m}^2/\\text{C}$', '$42\\text{ N}\\cdot\\text{m}^2/\\text{C}$'],
  },
  'en-10': {
    lang: 'vi',
    text: '(2018) Mật độ năng lượng điện trường trong chân không được tính theo công thức:',
    options: ['$B^2 / (2\\mu_0)$', '$\\varepsilon_0 E^2 / 2$', '$LI^2 / 2$', '$CU^2 / 2$'],
  },
  'en-11': {
    lang: 'vi',
    text: '(2018) Một electron chuyển động về hướng Bắc đi vào vùng có điện trường đều hướng về phía Bắc. Electron:',
    options: ['tăng tốc', 'chậm lại', 'lệch sang hướng Đông', 'lệch sang hướng Tây'],
  },
  'en-12': {
    lang: 'vi',
    text: '(2019) Hai dòng điện thẳng dài vô hạn, song song và ngược chiều nhau sẽ:',
    options: [
      'hút nhau.',
      'không tương tác với nhau.',
      'đẩy nhau.',
      'có lực đẩy lớn hơn lực hút.',
    ],
  },
  'en-13': {
    lang: 'vi',
    text: '(2019) Định luật Faraday phát biểu rằng suất điện động cảm ứng tỉ lệ thuận với:',
    options: [
      'tốc độ biến thiên của từ trường',
      'tốc độ biến thiên của điện trường',
      'tốc độ biến thiên của từ thông',
      'tốc độ biến thiên của điện thông',
    ],
  },
  'en-14': {
    lang: 'vi',
    text: '(2018) Một proton (điện tích $e$) chuyển động vuông góc với một từ trường chịu cùng độ lớn lực từ như một hạt alpha (điện tích $2e$) chuyển động vuông góc với cùng từ trường đó. Tỉ số tốc độ của chúng, $v_{\\text{proton}} / v_{\\text{alpha}}$, là:',
    options: ['$0.5$', '$1$', '$2$', '$4$'],
  },
  'en-15': {
    lang: 'vi',
    text: '(2018) Một ống dây solenoid dài có $2000$ vòng dây quấn đều trên chiều dài $0.5\\text{ m}$ tạo ra cảm ứng từ $8 \\times 10^{-3}\\text{ T}$ tại tâm. Cần cường độ dòng điện bằng bao nhiêu?',
    options: ['$12.5\\text{ A}$', '$8.2\\text{ A}$', '$2.3\\text{ A}$', '$1.59\\text{ A}$'],
  },

  // === EXAM_BKEL_QUIZ (25 questions) ===
  'bkel-1': {
    lang: 'vi',
    text: 'Một mol khí lý tưởng lưỡng nguyên tử thực hiện công $3000\\text{ J}$ lên môi trường khi giãn nở đoạn nhiệt. Nhiệt dung mol đẳng tích $C_V$ (tính bằng $\\text{J/mol}\\cdot\\text{K}$) là:',
    options: ['$25$', '$29.1$', '$305$', '$20.8$'],
  },
  'bkel-2': {
    lang: 'vi',
    text: 'Độ biến thiên nhiệt độ của một mol khí lý tưởng là $30\\text{ K}$ qua một quá trình đẳng tích. Nhiệt lượng truyền vào khối khí là $374.13\\text{ J}$. Bậc tự do $i$ của chất khí này là:',
    options: ['$7$', '$8.6$', '$3$', '$5$'],
  },
  'bkel-3': {
    lang: 'vi',
    text: 'Độ biến thiên entropy $\\Delta S$ của $10\\text{ mol}$ khí lý tưởng đơn nguyên tử khi giãn nở chậm và đẳng nhiệt ở $293\\text{ K}$ từ áp suất $2\\text{ atm}$ xuống $1\\text{ atm}$ là bao nhiêu?',
    options: ['$\\Delta S = 57.6\\text{ J/K}$', '$\\Delta S = 203.4\\text{ J/K}$', '$\\Delta S = -57.6\\text{ J/K}$', '$\\Delta S = 21.7\\text{ J/K}$'],
  },
  'bkel-4': {
    lang: 'vi',
    text: 'Một mol khí lý tưởng lưỡng nguyên tử ($\\gamma = 1.4$) ở $300\\text{ K}$ và $1\\text{ atm}$ giãn nở đoạn nhiệt đến áp suất cuối cùng là $0.8\\text{ atm}$. Nhiệt độ cuối cùng của khối khí là:',
    options: ['$196.9\\text{ K}$', '$281.5\\text{ K}$', '$269.5\\text{ K}$', '$240.0\\text{ K}$'],
  },
  'bkel-5': {
    lang: 'vi',
    text: 'Một động cơ nhiệt sử dụng $3\\text{ g}$ khí nitơ ($\\text{N}_2$, $M = 28\\text{ g/mol}$) trong một chu trình chữ nhật với $p_1 = 1\\times 10^6\\text{ Pa}, V_1 = 500\\text{ cm}^3$. Nhiệt độ $T$ tại điểm $(p_1, V_1)$ là bao nhiêu?',
    options: ['$120\\text{ K}$', '$842\\text{ K}$', '$1404\\text{ K}$', '$561\\text{ K}$'],
  },
  'bkel-6': {
    lang: 'vi',
    text: 'Một máy lạnh Carnot hoạt động giữa nguồn nóng $T_1 = 206^\\circ\\text{C}$ và nguồn lạnh $T_2 = 47^\\circ\\text{C}$. Phải thực hiện công $W$ bằng bao nhiêu lên máy để lấy đi $1\\text{ kJ}$ nhiệt từ nguồn lạnh?',
    options: ['$0.183\\text{ kJ}$', '$0.173\\text{ kJ}$', '$0.496\\text{ kJ}$', '$0.793\\text{ kJ}$'],
  },
  'bkel-7': {
    lang: 'vi',
    text: 'Đặt đúng $9.00\\text{ g}$ nước ($M = 18\\text{ g/mol}$) vào trong một nồi áp suất $2.00\\text{ L}$ và đun nóng đến $500^\\circ\\text{C}$ (toàn bộ hóa hơi thành khí lý tưởng). Áp suất bên trong bình là bao nhiêu?',
    options: ['$16\\text{ atm}$', '$25\\text{ atm}$', '$29\\text{ atm}$', '$30\\text{ atm}$'],
  },
  'bkel-8': {
    lang: 'vi',
    text: '(Bài tập Cô Miền 1.4) Bình A chứa một khí lý tưởng ở $p_A = 5.0\\times 10^5\\text{ Pa}, T_A = 300\\text{ K}$. Bình B có thể tích $V_B = 4V_A$ chứa cùng loại khí đó ở $p_B = 1.0\\times 10^5\\text{ Pa}, T_B = 400\\text{ K}$. Van nối giữa hai bình được mở ra trong khi **mỗi bình vẫn duy trì nhiệt độ riêng của nó**. Áp suất cân bằng cuối cùng là bao nhiêu?',
    options: ['$1.5\\times 10^5\\text{ Pa}$', '$2.0\\times 10^5\\text{ Pa}$', '$2.5\\times 10^5\\text{ Pa}$', '$3.0\\times 10^5\\text{ Pa}$'],
  },
  'bkel-9': {
    lang: 'vi',
    text: 'Hai hạt mang điện 1 ($q_1$) và 2 ($q_2$) nằm trên trục $x$ tại $x = a$ và $x = -2a$. Để hợp lực tác dụng lên hạt mang điện thứ ba đặt tại gốc tọa độ bằng không thì $q_2$ phải bằng:',
    options: ['$2q_1$', '$4q_1$', '$-2q_1$', '$-4q_1$'],
  },
  'bkel-10': {
    lang: 'vi',
    text: 'Một electron dịch chuyển từ điểm $i$ đến điểm $f$ theo **chiều của một điện trường đều** $\\vec{E}$. Trong quá trình dịch chuyển này:',
    options: [
      'công do điện trường thực hiện là dương và thế năng tăng',
      'công do điện trường thực hiện là âm và thế năng tăng',
      'công do điện trường thực hiện là dương và thế năng giảm',
      'công do điện trường thực hiện là âm và thế năng giảm',
    ],
  },
  'bkel-11': {
    lang: 'vi',
    text: 'Điện trường trong một vùng xung quanh gốc tọa độ được cho bởi $\\vec{E} = C(x\\vec{i} + y\\vec{j})$, trong đó $C$ là hằng số. Các mặt đẳng thế trong vùng đó là:',
    options: [
      'các mặt trụ đồng tâm có trục dọc theo trục $z$',
      'các mặt trụ đồng tâm có trục dọc theo trục $x$',
      'các mặt cầu đồng tâm có tâm tại gốc tọa độ',
      'các mặt phẳng song song với mặt phẳng $xy$',
    ],
  },
  'bkel-12': {
    lang: 'vi',
    text: 'Nếu điện trường hướng theo chiều dương trục $x$ và có độ lớn $E = Cx^2$, thì điện thế $V$ (với $V(0)=0$) là:',
    options: ['$2Cx$', '$-2Cx$', '$Cx^3/3$', '$-Cx^3/3$'],
  },
  'bkel-13': {
    lang: 'vi',
    text: 'Một thanh cao su mảnh mang mật độ điện dài đều $\\lambda$ được uốn thành một nửa vòng tròn tâm $O$, bán kính $R$. Một điện tích điểm $q_0$ được đặt tại $O$. Thế năng điện của $q_0$ là:',
    options: [
      '$U = \\dfrac{q_0\\lambda}{2\\varepsilon_0}$',
      '$U = \\dfrac{q_0\\lambda}{4\\varepsilon_0 R}$',
      '$U = \\dfrac{q_0\\lambda}{4\\varepsilon_0}$',
      '$U = \\dfrac{q_0\\lambda}{2\\varepsilon_0 R}$',
    ],
  },
  'bkel-14': {
    lang: 'vi',
    text: 'Ba điện tích điểm giống hệt nhau $q$ được đặt tại ba đỉnh của một hình vuông cạnh $a$. Thế năng điện $U_e$ của hệ là:',
    options: [
      '$k\\dfrac{q}{a}(4 + \\sqrt{2})$',
      '$k\\dfrac{q^2}{2a}(4 + \\sqrt{2})$',
      '$k\\dfrac{q}{2a}(4 + \\sqrt{2})$',
      '$k\\dfrac{q^2}{a}(4 + \\sqrt{2})$',
    ],
  },
  'bkel-15': {
    lang: 'vi',
    text: 'Một điện tích điểm $q = 4\\times 10^{-9}\\text{ C}$ chuyển động trong một điện trường. Động năng của nó tại $A$ và $B$ lần lượt là $6\\times 10^{-7}\\text{ J}$ và $10.8\\times 10^{-7}\\text{ J}$. Biết $V_A = 200\\text{ V}$, tìm $V_B$:',
    options: ['$18\\text{ V}$', '$70\\text{ V}$', '$80\\text{ V}$', '$800\\text{ V}$'],
  },
  'bkel-16': {
    lang: 'vi',
    text: '(Bài tập Cô Miền 3.3) Một proton ($+e$) được đặt ở khoảng cách $d/2$ ngay phía trên tâm của một hình vuông cạnh $d$. Điện thông qua hình vuông này bằng bao nhiêu?',
    options: [
      '$\\dfrac{e}{\\varepsilon_0}$',
      '$\\dfrac{e}{2\\varepsilon_0}$',
      '$\\dfrac{e}{4\\varepsilon_0}$',
      '$\\dfrac{e}{6\\varepsilon_0}$',
    ],
  },
  'bkel-17': {
    lang: 'vi',
    text: 'Một hạt mang điện tích $Q = 5.00\\text{ }\\mu\\text{C}$ nằm ngay phía trên tâm của mặt phẳng đáy của một bán cầu bán kính $R$ một khoảng rất nhỏ $\\delta$. Điện thông qua **mặt phẳng đáy** khi $\\delta \\to 0$ (pháp tuyến hướng ra ngoài chĩa xuống dưới vào trong bán cầu) bằng bao nhiêu?',
    options: [
      '$+2.82\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$-2.82\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      '$0$',
      '$+5.65\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
    ],
  },
  'bkel-18': {
    lang: 'vi',
    text: 'Một thanh dẫn điện đặc dài vô hạn bán kính $a = 15\\text{ cm}$ nằm dọc theo trục $z$ và mang dòng điện $I = 30\\text{ A}$ phân bố đều theo chiều $+z$, được bao quanh bởi một vỏ đồng trục tại $b = 30\\text{ cm}$ mang dòng $-I$. Tìm cảm ứng từ $B$ tại khoảng cách $r = 10\\text{ cm}$ tính từ trục:',
    options: [
      '$2.67\\times 10^{-5}\\text{ T}$',
      '$3.52\\times 10^{-5}\\text{ T}$',
      '$4.80\\times 10^{-5}\\text{ T}$',
      '$6.15\\times 10^{-5}\\text{ T}$',
    ],
  },
  'bkel-19': {
    lang: 'vi',
    text: 'Với thanh đồng trục ở Câu 18 ($I$ theo chiều $+z$), **hướng** của cảm ứng từ $\\vec{B}$ tại điểm $(x = 0, y = 10\\text{ cm})$ là gì?',
    options: ['chiều âm trục $x$ ($-\\vec{i}$)', 'chiều âm trục $y$ ($-\\vec{j}$)', 'chiều dương trục $y$ ($+\\vec{j}$)', 'chiều dương trục $x$ ($+\\vec{i}$)'],
  },
  'bkel-20': {
    lang: 'vi',
    text: 'Một máy gia tốc cyclotron được thiết kế để gia tốc các proton ($m_p = 1.67\\times 10^{-27}\\text{ kg}$) đạt động năng $10\\text{ MeV}$, với bán kính $R = 1.20\\text{ m}$. Từ trường đều $B$ cần thiết là:',
    options: ['$3.33\\text{ T}$', '$1.09\\text{ T}$', '$0.38\\text{ T}$', '$0.17\\text{ T}$'],
  },
  'bkel-21': {
    lang: 'vi',
    text: 'Một ống dây solenoid dài $3\\text{ cm}$ và có bán kính $0.5\\text{ cm}$. Ống được quấn $500$ vòng dây mang dòng điện $2\\text{ A}$. Cảm ứng từ tại tâm của ống dây là:',
    options: ['$9.9\\times 10^{-8}\\text{ T}$', '$1.3\\times 10^{-3}\\text{ T}$', '$4.2\\times 10^{-2}\\text{ T}$', '$16\\text{ T}$'],
  },
  'bkel-22': {
    lang: 'vi',
    text: 'Ba dây dẫn thẳng dài đặt thẳng đứng song song với nhau. Dây 1 (bên trái) mang dòng $1.50\\text{ A}$ hướng lên; Dây 2 (cách $10.0\\text{ cm}$ về bên phải) mang dòng $4.00\\text{ A}$ hướng xuống. Phải đặt Dây 3 ở đâu so với Dây 1 để mỗi dây đều chịu hợp lực từ bằng không?',
    options: ['cách Dây 1 một đoạn $6\\text{ cm}$ về bên trái', 'cách Dây 1 một đoạn $12\\text{ cm}$ về bên trái', 'cách $6\\text{ cm}$ nằm giữa Dây 1 & Dây 2', 'cách Dây 2 một đoạn $24\\text{ cm}$ về bên phải'],
  },
  'bkel-23': {
    lang: 'vi',
    text: 'Tính suất điện động tự cảm trong một ống dây solenoid lõi không khí ($N = 300$ vòng, $\\ell = 25\\text{ cm}$, tiết diện $S = 4\\text{ cm}^2$) nếu dòng điện đang giảm với tốc độ $50\\text{ A/s}$:',
    options: ['$-8.05\\text{ mV}$', '$5.30\\text{ mV}$', '$13.05\\text{ mV}$', '$9.05\\text{ mV}$'],
  },
  'bkel-24': {
    lang: 'vi',
    text: '(Bài tập Cô Miền 1.8) Một ống dây solenoid dài $1.30\\text{ m}$ và đường kính $2.60\\text{ cm}$ mang dòng điện $18.0\\text{ A}$. Cảm ứng từ bên trong là $23.0\\text{ mT}$. Tìm **tổng chiều dài dây** dùng để quấn ống dây:',
    options: ['$54\\text{ m}$', '$108\\text{ m}$', '$216\\text{ m}$', '$320\\text{ m}$'],
  },
  'bkel-25': {
    lang: 'vi',
    text: '(Bài tập Cô Miền 4.4) Một ống dây solenoid đường kính $2.50\\text{ cm}$, dài $30.0\\text{ cm}$, gồm $300$ vòng dây mang dòng điện $12.0\\text{ A}$. Tính từ thông qua một đĩa tròn bán kính $5.00\\text{ cm}$ đặt đồng tâm và vuông góc với trục ống dây:',
    options: ['$7.5\\times 10^{-6}\\text{ Wb}$', '$1.2\\times 10^{-4}\\text{ Wb}$', '$3.0\\times 10^{-5}\\text{ Wb}$', '$0$'],
  },
};
