import { TopicId } from '../types';

export interface EssayProblem {
  id: string;
  topic: TopicId;
  source: string;
  title: string;
  statement: string;
  steps: { label: string; content: string }[];
  finalAnswer: string;
}

export const ESSAY_PROBLEMS: EssayProblem[] = [
  // === THERMO ===
  {
    id: 'prob-th-1',
    topic: 'thermo',
    source: 'Final Exam Physics A1 – 2018 (Problem 1, 2 điểm)',
    title: 'Chu trình Carnot đầy đủ: Vẽ đồ thị, Nhiệt lượng, Chứng minh hiệu suất & Entropy',
    statement:
      'Xét $n\\text{ mol}$ khí lý tưởng đơn nguyên tử thực hiện chu trình Carnot thuận nghịch gồm 2 quá trình đẳng nhiệt $(1\\to 2)$ ở $T_1 = 400\\text{ K}$, $(3\\to 4)$ ở $T_2 = 300\\text{ K}$ và 2 quá trình đoạn nhiệt $(2\\to 3)$, $(4\\to 1)$.\n\n**Yêu cầu:** (a) Tính nhiệt lượng $Q_{12}, Q_{34}$; (b) Chứng minh hiệu suất chỉ phụ thuộc $T_1, T_2$ và tính $\\eta$; (c) Tính $\\Delta S$ của cả 4 quá trình.',
    steps: [
      {
        label: 'Bước 1 — Nhiệt lượng 2 quá trình đẳng nhiệt',
        content:
          'Vì $\\Delta U = 0$ trong quá trình đẳng nhiệt nên $Q = A$:\n$$Q_{12} = nRT_1\\ln\\frac{V_2}{V_1} > 0 \\text{ (nhận nhiệt)}, \\qquad Q_{34} = nRT_2\\ln\\frac{V_4}{V_3} < 0 \\text{ (tỏa nhiệt)}$$',
      },
      {
        label: 'Bước 2 — Liên hệ thể tích qua 2 quá trình đoạn nhiệt',
        content:
          'Áp dụng $TV^{\\gamma - 1} = \\text{const}$ cho $(2\\to 3)$ và $(4\\to 1)$:\n$$T_1 V_2^{\\gamma - 1} = T_2 V_3^{\\gamma - 1}, \\qquad T_1 V_1^{\\gamma - 1} = T_2 V_4^{\\gamma - 1}$$\nChia vế theo vế suy ra: $\\dfrac{V_2}{V_1} = \\dfrac{V_3}{V_4} \\Rightarrow \\ln\\dfrac{V_4}{V_3} = -\\ln\\dfrac{V_2}{V_1}$.',
      },
      {
        label: 'Bước 3 — Chứng minh và tính hiệu suất',
        content:
          '$$\\eta = 1 + \\frac{Q_{34}}{Q_{12}} = 1 + \\frac{nRT_2(-\\ln(V_2/V_1))}{nRT_1\\ln(V_2/V_1)} = 1 - \\frac{T_2}{T_1} = 1 - \\frac{300}{400} = 25\\%$$',
      },
      {
        label: 'Bước 4 — Độ biến thiên Entropy',
        content:
          'Đoạn nhiệt thuận nghịch: $\\Delta S_{23} = \\Delta S_{41} = 0$.\nĐẳng nhiệt: $\\Delta S_{12} = nR\\ln\\dfrac{V_2}{V_1}$ và $\\Delta S_{34} = nR\\ln\\dfrac{V_4}{V_3} = -\\Delta S_{12}$. Tổng cả chu trình $\\Delta S_{\\text{ct}} = 0$.',
      },
    ],
    finalAnswer: '$\\eta = 25\\%$; $\\Delta S_{12} = -\\Delta S_{34} = nR\\ln(V_2/V_1)$; $\\Delta S_{23} = \\Delta S_{41} = 0$.',
  },
  {
    id: 'prob-th-2',
    topic: 'thermo',
    source: 'Final Exam HK192 (Problem 1) & Đề K23 (Bài 2)',
    title: 'Chu trình hỗn hợp (Đẳng tích – Đoạn nhiệt – Đẳng áp) & Trộn nhiệt Entropy',
    statement:
      '$1\\text{ mol}$ khí lý tưởng đơn nguyên tử ($C_V = \\frac{3}{2}R, C_p = \\frac{5}{2}R$) thực hiện chu trình thuận nghịch $A \\to B \\to C \\to A$: $A\\to B$ đun nóng đẳng tích từ $T_A = 300\\text{ K}$ lên $T_B = 600\\text{ K}$; $B\\to C$ giãn đoạn nhiệt về $T_C = 455\\text{ K}$; $C\\to A$ nén đẳng áp về $T_A$.\n\n**Yêu cầu:** (a) Tính $Q_{AB}$; (b) Tính công $W_{BC}$; (c) Tính $\\Delta S_{CA}$.',
    steps: [
      {
        label: 'Bước 1 — Nhiệt lượng quá trình đẳng tích A → B',
        content:
          '$$Q_{AB} = n C_V (T_B - T_A) = 1 \\cdot \\frac{3}{2}(8{,}31)(600 - 300) = 3739{,}5\\text{ J}$$',
      },
      {
        label: 'Bước 2 — Công quá trình đoạn nhiệt B → C',
        content:
          'Vì $Q_{BC} = 0$ nên công khí sinh ra bằng độ giảm nội năng:\n$$W_{BC} = -\\Delta U_{BC} = -n C_V (T_C - T_B) = -1 \\cdot \\frac{3}{2}(8{,}31)(455 - 600) \\approx 1807{,}4\\text{ J}$$',
      },
      {
        label: 'Bước 3 — Biến thiên Entropy quá trình đẳng áp C → A',
        content:
          '$$\\Delta S_{CA} = n C_p \\ln\\frac{T_A}{T_C} = 1 \\cdot \\frac{5}{2}(8{,}31)\\ln\\frac{300}{455} \\approx -8{,}65\\text{ J/K}$$',
      },
    ],
    finalAnswer: '$Q_{AB} = 3739{,}5\\text{ J}$; $W_{BC} = 1807{,}4\\text{ J}$; $\\Delta S_{CA} = -8{,}65\\text{ J/K}$.',
  },

  // === ELECTROSTATICS ===
  {
    id: 'prob-el-1',
    topic: 'electrostatics',
    source: 'Final Exam HK161 (Problem 2) & Exercise Cô Miền Ch.5 (1.12)',
    title: 'Định lý Gauss cho hệ Quả cầu cách điện đặc + Vỏ cầu dẫn điện đồng tâm',
    statement:
      'Một quả cầu cách điện đặc bán kính $a = 1\\text{ cm}$ tích điện đều toàn thể tích với tổng điện tích $+3Q$. Bao quanh đồng tâm là vỏ cầu kim loại bán kính trong $b = 1{,}9\\text{ cm}$, bán kính ngoài $c = 2{,}2\\text{ cm}$, mang tổng điện tích $-Q$ (cho $Q = 3\\text{ C}$).\n\n**Yêu cầu:** Tính cường độ điện trường tại (a) $r_1 = 0{,}7\\text{ cm}$; (b) $r_2 = 2{,}0\\text{ cm}$; (c) Xác định điện tích trên mặt trong và mặt ngoài của vỏ cầu.',
    steps: [
      {
        label: 'Bước 1 — Xét điểm bên trong quả cầu cách điện (r₁ = 0,7 cm < a)',
        content:
          'Chọn mặt Gauss hình cầu bán kính $r_1$. Điện tích nằm trong mặt Gauss:\n$$q_{\\text{in}} = 3Q\\frac{r_1^3}{a^3} \\Rightarrow E_1 = \\frac{k(3Q)r_1}{a^3} = \\frac{9\\cdot 10^9 \\cdot 9 \\cdot 0{,}007}{0{,}01^3} = 5{,}67 \\times 10^{14}\\text{ V/m}$$',
      },
      {
        label: 'Bước 2 — Xét điểm nằm trong phần thịt kim loại vỏ cầu (b < r₂ = 2 cm < c)',
        content:
          'Tại trạng thái cân bằng tĩnh điện, cường độ điện trường bên trong vật dẫn kim loại luôn triệt tiêu:\n$$E_2 = 0$$',
      },
      {
        label: 'Bước 3 — Điện tích cảm ứng trên hai mặt vỏ cầu',
        content:
          'Để $E = 0$ trong lòng vỏ cầu ($b < r < c$), tổng điện tích trong mặt Gauss phải bằng $0$:\n$$q_{\\text{mặt trong}} = -3Q = -9\\text{ C}$$\nBảo toàn điện tích trên vỏ cầu ($q_{\\text{trong}} + q_{\\text{ngoài}} = -Q$):\n$$q_{\\text{mặt ngoài}} = -Q - (-3Q) = +2Q = +6\\text{ C}$$',
      },
    ],
    finalAnswer: '$E(0{,}7\\text{ cm}) = 5{,}67\\times 10^{14}\\text{ V/m}$; $E(2\\text{ cm}) = 0$; $q_{\\text{in}} = -3Q, q_{\\text{out}} = +2Q$.',
  },
  {
    id: 'prob-el-2',
    topic: 'electrostatics',
    source: 'Final Exam Physics A1 – 2018 (Problem 2, 1 điểm)',
    title: 'Chồng chất Điện trường & Điện thế tại đỉnh thứ 4 của hình vuông',
    statement:
      'Ba điện tích điểm dương giống nhau $q = 10^{-8}\\text{ C}$ đặt tại ba đỉnh của một hình vuông cạnh $a = 10\\text{ cm}$.\n\n**Yêu cầu:** Xác định vector cường độ điện trường $\\vec{E}$ và điện thế $V$ (chọn $V_\\infty = 0$) tại đỉnh trống thứ tư.',
    steps: [
      {
        label: 'Bước 1 — Tổng hợp điện trường của 2 điện tích kề nhau',
        content:
          'Hai điện tích ở hai đỉnh kề cách đỉnh trống khoảng $a$, gây hai điện trường vuông góc nhau có độ lớn $E_1 = E_2 = \\dfrac{kq}{a^2}$. Tổng hợp của chúng hướng dọc đường chéo ra ngoài:\n$$E_{12} = E_1\\sqrt{2} = \\sqrt{2}\\frac{kq}{a^2}$$',
      },
      {
        label: 'Bước 2 — Cộng thêm điện trường của điện tích đối diện',
        content:
          'Điện tích ở đỉnh đối diện cách khoảng $a\\sqrt{2}$, gây điện trường $E_3 = \\dfrac{kq}{(a\\sqrt{2})^2} = \\dfrac{kq}{2a^2}$ cùng hướng đường chéo ra ngoài:\n$$E = E_{12} + E_3 = \\frac{kq}{a^2}\\left(\\frac{1}{2} + \\sqrt{2}\\right) = \\frac{9\\cdot 10^9 \\cdot 10^{-8}}{0{,}1^2}(1{,}914) \\approx 17{,}2\\times 10^3\\text{ V/m}$$',
      },
      {
        label: 'Bước 3 — Tính điện thế tổng hợp (đại lượng vô hướng)',
        content:
          '$$V = \\frac{kq}{a} + \\frac{kq}{a} + \\frac{kq}{a\\sqrt{2}} = \\frac{kq}{a}\\left(2 + \\frac{1}{\\sqrt{2}}\\right) = 900 \\cdot 2{,}707 \\approx 2{,}44\\times 10^3\\text{ V}$$',
      },
    ],
    finalAnswer: '$E = 17{,}2\\times 10^3\\text{ V/m}$ (dọc đường chéo ra ngoài); $V = 2{,}44\\times 10^3\\text{ V}$.',
  },

  // === MAGNETISM ===
  {
    id: 'prob-mg-1',
    topic: 'magnetism',
    source: 'Final Exam Physics A1 – 2018 (Problem 3, 2 điểm)',
    title: 'Khung dây chữ nhật chuyển động lại gần dòng điện thẳng dài (Định luật Faraday–Lenz)',
    statement:
      'Một dây dẫn thẳng dài mang dòng điện không đổi $I$ hướng xuống dưới nằm cùng mặt phẳng với một khung dây dẫn hình chữ nhật kích thước $a \\times b$, điện trở toàn phần $R$. Ban đầu cạnh gần của khung cách dây một khoảng $r_0$. Khung chuyển động tiến lại gần dây với vận tốc không đổi $v$.\n\n**Yêu cầu:** (a) Xác định chiều dòng điện cảm ứng; (b) Thiết lập biểu thức cường độ dòng điện cảm ứng $I_c$ tại thời điểm ban đầu.',
    steps: [
      {
        label: 'Bước 1 — Xác định chiều dòng điện cảm ứng theo Định luật Lenz',
        content:
          'Dùng quy tắc nắm tay phải với dòng $I$ hướng xuống: từ trường $\\vec{B}$ tại vùng khung dây (bên trái dây) hướng **vào trong** mặt phẳng trang giấy. Khi khung tiến lại gần dây, từ thông $\\Phi_B$ đi vào tăng lên $\\Rightarrow$ từ trường cảm ứng $\\vec{B}_c$ phải hướng **ra ngoài** để chống lại sự tăng $\\Rightarrow$ dòng cảm ứng chạy **ngược chiều kim đồng hồ (CCW)**.',
      },
      {
        label: 'Bước 2 — Tính từ thông gửi qua khung ở khoảng cách tức thời r',
        content:
          'Tại vị trí cách dây khoảng $x$: $B(x) = \\dfrac{\\mu_0 I}{2\\pi x}$. Lấy tích phân từ $r$ đến $r + a$:\n$$\\Phi_B(r) = \\int_r^{r+a} \\frac{\\mu_0 I}{2\\pi x} b\\,dx = \\frac{\\mu_0 I b}{2\\pi}\\ln\\left(\\frac{r + a}{r}\\right)$$',
      },
      {
        label: 'Bước 3 — Đạo hàm theo thời gian tìm suất điện động & dòng cảm ứng',
        content:
          'Vì khung tiến lại gần dây nên $\\dfrac{dr}{dt} = -v$. Áp dụng định luật Faraday:\n$$|\\mathcal{E}_c| = \\left|\\frac{d\\Phi_B}{dt}\\right| = \\frac{\\mu_0 I b}{2\\pi}\\left|\\frac{1}{r+a} - \\frac{1}{r}\\right|v = \\frac{\\mu_0 I b v}{2\\pi}\\left(\\frac{1}{r_0} - \\frac{1}{r_0 + a}\\right)$$\nSuy ra cường độ dòng điện cảm ứng:\n$$I_c = \\frac{|\\mathcal{E}_c|}{R} = \\frac{\\mu_0 I b v}{2\\pi R}\\left(\\frac{1}{r_0} - \\frac{1}{r_0 + a}\\right)$$',
      },
    ],
    finalAnswer: '(a) Ngược chiều kim đồng hồ (CCW); (b) $I_c = \\dfrac{\\mu_0 I b v}{2\\pi R}\\left(\\dfrac{1}{r_0} - \\dfrac{1}{r_0 + a}\\right)$.',
  },
  {
    id: 'prob-mg-2',
    topic: 'magnetism',
    source: 'Exercise Cô Miền Ch.6 (4.2) & Final Exam Đề 23 (Problem 3)',
    title: 'Định lý Ampère cho Cáp đồng trục & Dây trụ có mật độ dòng không đều J(r)',
    statement:
      'Một dây dẫn hình trụ đặc dài bán kính $a = 3{,}1\\text{ mm}$ có mật độ dòng điện tăng tuyến tính theo bán kính: $J(r) = J_0 \\dfrac{r}{a}$ với $J_0 = 310\\text{ A/m}^2$.\n\n**Yêu cầu:** Dùng định lý Ampère xác định độ lớn cảm ứng từ $B$ tại: (a) $r = a/2$; (b) $r = a$; (c) $r = 2a$.',
    steps: [
      {
        label: 'Bước 1 — Tính dòng điện xuyên qua vòng tròn bán kính r ≤ a',
        content:
          'Chia mặt cắt thành các vành khăn mỏng diện tích $dS = 2\\pi r\'\\,dr\'$:\n$$I_{\\text{in}}(r) = \\int_0^r J(r\')\\,2\\pi r\'\\,dr\' = \\int_0^r \\frac{J_0}{a}2\\pi r\'^2\\,dr\' = \\frac{2\\pi J_0 r^3}{3a}$$',
      },
      {
        label: 'Bước 2 — Áp dụng Định lý Ampère cho miền bên trong (r ≤ a)',
        content:
          '$$B(2\\pi r) = \\mu_0 I_{\\text{in}}(r) \\Rightarrow B(r) = \\frac{\\mu_0 J_0 r^2}{3a}$$\nThay số:\n- Tại $r = a/2$: $B = \\dfrac{\\mu_0 J_0 a}{12} \\approx 1{,}0\\times 10^{-7}\\text{ T}$.\n- Tại $r = a$: $B = \\dfrac{\\mu_0 J_0 a}{3} \\approx 4{,}0\\times 10^{-7}\\text{ T}$.',
      },
      {
        label: 'Bước 3 — Áp dụng cho miền bên ngoài (r = 2a > a)',
        content:
          'Tổng dòng toàn dây là $I_{\\text{tổng}} = I_{\\text{in}}(a) = \\dfrac{2\\pi J_0 a^2}{3}$. Suy ra:\n$$B(2a) = \\frac{\\mu_0 I_{\\text{tổng}}}{2\\pi (2a)} = \\frac{\\mu_0 J_0 a}{6} \\approx 2{,}0\\times 10^{-7}\\text{ T}$$',
      },
    ],
    finalAnswer: '$B(a/2) = 1{,}0\\times 10^{-7}\\text{ T}$; $B(a) = 4{,}0\\times 10^{-7}\\text{ T}$; $B(2a) = 2{,}0\\times 10^{-7}\\text{ T}$.',
  },
];

export const YOUTUBE_PLAYLIST = {
  id: 'PLIZQVdVySmmy7PnNDQBsf8Hzqb-Zsg7MU',
  url: 'https://www.youtube.com/playlist?list=PLIZQVdVySmmy7PnNDQBsf8Hzqb-Zsg7MU',
  embedUrl: 'https://www.youtube.com/embed/videoseries?list=PLIZQVdVySmmy7PnNDQBsf8Hzqb-Zsg7MU',
  title: 'Chuỗi Video Bài Giảng Ôn Tập Vật Lý 1 (HCMUT)',
  description:
    'Danh sách bài giảng video bạn cung cấp — xem trực tiếp ngay tại đây, bấm biểu tượng danh sách phát ở góc trên bên phải khung video để chọn bài theo từng chương.',
};
