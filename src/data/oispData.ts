import { OispConfusablePair, OispGlossaryEntry, OispTranslationItem } from '../types';

export const OISP_TRANSLATION_ITEMS: OispTranslationItem[] = [
  // ===================== THERMO (5) =====================
  {
    id: 'oisp-tr-1',
    topic: 'thermo',
    source: 'Physics A1 Final 2019',
    enText:
      '$15\\text{ moles}$ of oxygen ($\\gamma = 1.4$) are at the initial state with pressure $p = 10^5\\text{ Pa}$ and volume $V_1 = 0.35\\text{ m}^3$. The gas expands quasistatically to $V_2 = 0.70\\text{ m}^3$. What is its final equilibrium temperature if the process is adiabatic?',
    keywords: [
      {
        term: 'expands',
        vi: 'giãn nở',
        symbol: '$V_2 > V_1$',
        note: 'Khí giãn nở nên công khí sinh ra $W_{\\text{by}} > 0$.',
      },
      {
        term: 'quasistatically',
        vi: 'chuẩn tĩnh (vô cùng chậm)',
        note: 'Quá trình luôn gần trạng thái cân bằng, có thể áp dụng phương trình trạng thái ở mọi thời điểm.',
      },
      {
        term: 'equilibrium temperature',
        vi: 'nhiệt độ cân bằng',
        symbol: '$T_2$',
        note: 'Nhiệt độ sau khi hệ đạt cân bằng nhiệt động (đơn vị Kelvin).',
      },
      {
        term: 'adiabatic',
        vi: 'đoạn nhiệt',
        symbol: '$Q = 0$',
        note: 'Không trao đổi nhiệt với môi trường: $pV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$.',
      },
    ],
    viTranslation:
      '$15\\text{ mol}$ khí oxy ($\\gamma = 1.4$) ở trạng thái đầu có áp suất $p = 10^5\\text{ Pa}$ và thể tích $V_1 = 0.35\\text{ m}^3$. Khí giãn nở chuẩn tĩnh đến $V_2 = 0.70\\text{ m}^3$. Nhiệt độ cân bằng cuối cùng là bao nhiêu nếu quá trình là đoạn nhiệt?',
    given: [
      '$n = 15\\text{ mol}$, khí hai nguyên tử $\\gamma = 1{,}4$',
      'Trạng thái đầu: $p_1 = 10^5\\text{ Pa}$, $V_1 = 0{,}35\\text{ m}^3$',
      'Quá trình đoạn nhiệt ($Q = 0$), giãn nở tới $V_2 = 0{,}70\\text{ m}^3$',
    ],
    find: 'Nhiệt độ cân bằng lúc sau $T_2$ (K)',
    keyFormulaLatex:
      'T_1 = \\frac{p_1 V_1}{nR}, \\qquad T_2 = T_1 \\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}',
  },
  {
    id: 'oisp-tr-2',
    topic: 'thermo',
    source: 'Physics A1 Final 2019',
    enText:
      'Calculate the heat $Q$ released during the isobaric cooling process of an ideal gas sample with adiabatic coefficient $\\gamma = 1.4$, if the work $W$ done during the compression is $16\\text{ J}$.',
    keywords: [
      {
        term: 'isobaric',
        vi: 'đẳng áp',
        symbol: '$p = \\text{const}$',
        note: 'Trong quá trình đẳng áp: $W = p\\Delta V = nR\\Delta T$ và $Q = nC_p\\Delta T$.',
      },
      {
        term: 'cooling process',
        vi: 'quá trình làm lạnh (giảm nhiệt độ)',
        symbol: '$\\Delta T < 0$',
        note: 'Nhiệt độ giảm dẫn đến khí tỏa nhiệt ($Q < 0$) và bị nén ($\\Delta V < 0$).',
      },
      {
        term: 'ideal gas',
        vi: 'khí lý tưởng',
        symbol: '$pV = nRT$',
      },
      {
        term: 'adiabatic coefficient',
        vi: 'hệ số đoạn nhiệt (chỉ số Poisson)',
        symbol: '$\\gamma = C_p / C_V$',
        note: 'Đơn nguyên tử $\\gamma = 5/3$; hai nguyên tử $\\gamma = 7/5 = 1{,}4$.',
      },
      {
        term: 'compression',
        vi: 'sự nén khí',
        symbol: '$V_2 < V_1$',
        note: 'Thể tích giảm nên ngoại lực thực hiện công lên khí.',
      },
    ],
    viTranslation:
      'Tính nhiệt lượng $Q$ tỏa ra trong quá trình làm lạnh đẳng áp của một mẫu khí lý tưởng có hệ số đoạn nhiệt $\\gamma = 1.4$, nếu công $W$ thực hiện trong quá trình nén là $16\\text{ J}$.',
    given: [
      'Quá trình đẳng áp ($p = \\text{const}$), khí lý tưởng có $\\gamma = 1{,}4$',
      'Độ lớn công nén $|W| = 16\\text{ J}$',
    ],
    find: 'Nhiệt lượng $Q$ tỏa ra trong quá trình',
    keyFormulaLatex: '|Q| = \\frac{\\gamma}{\\gamma - 1} |W| = \\frac{1{,}4}{0{,}4} \\cdot 16 = 56\\text{ J}',
  },
  {
    id: 'oisp-tr-3',
    topic: 'thermo',
    source: 'Physics A1 Final 2019',
    enText:
      'A Carnot heat engine achieves an efficiency of $33.3\\%$ when operating between a hot reservoir at $T_1$ and a cold reservoir at $T_2 = 47^\\circ\\text{C}$. Determine the temperature $T_1$ of the hot reservoir.',
    keywords: [
      {
        term: 'Carnot heat engine',
        vi: 'động cơ nhiệt Carnot',
        note: 'Động cơ thuận nghịch lý tưởng gồm 2 đẳng nhiệt và 2 đoạn nhiệt, cho hiệu suất cực đại.',
      },
      {
        term: 'efficiency',
        vi: 'hiệu suất',
        symbol: '$\\eta$ (hoặc $e$)',
        note: 'Luôn dùng nhiệt độ tuyệt đối Kelvin (K) khi tính $\\eta = 1 - T_2/T_1$.',
      },
      {
        term: 'hot reservoir',
        vi: 'nguồn nóng',
        symbol: '$T_1$ (hoặc $T_h$)',
      },
      {
        term: 'cold reservoir',
        vi: 'nguồn lạnh',
        symbol: '$T_2$ (hoặc $T_c$)',
        note: 'Đổi $47^\\circ\\text{C} \\to 47 + 273 = 320\\text{ K}$ trước khi thay vào công thức!',
      },
    ],
    viTranslation:
      'Một động cơ nhiệt Carnot đạt hiệu suất $33.3\\%$ khi hoạt động giữa nguồn nóng ở nhiệt độ $T_1$ và nguồn lạnh ở nhiệt độ $T_2 = 47^\\circ\\text{C}$. Xác định nhiệt độ $T_1$ của nguồn nóng.',
    given: [
      'Động cơ Carnot, hiệu suất $\\eta = 33{,}3\\% \\approx 1/3$',
      'Nhiệt độ nguồn lạnh $T_2 = 47^\\circ\\text{C} = 320\\text{ K}$',
    ],
    find: 'Nhiệt độ nguồn nóng $T_1$',
    keyFormulaLatex:
      '\\eta = 1 - \\frac{T_2}{T_1} \\implies T_1 = \\frac{T_2}{1 - \\eta} = 480\\text{ K} = 207^\\circ\\text{C}',
  },
  {
    id: 'oisp-tr-4',
    topic: 'thermo',
    source: 'OISP PH1003 Final 2022',
    enText:
      'A reversible refrigerator extracts $Q_c = 420\\text{ J}$ per cycle from a cold reservoir at $-13^\\circ\\text{C}$ and exhausts heat to a hot reservoir at $27^\\circ\\text{C}$. What is the minimum work input required per cycle?',
    keywords: [
      {
        term: 'reversible',
        vi: 'thuận nghịch',
        note: 'Chu trình thuận nghịch (Carnot ngược) cho hệ số làm lạnh lớn nhất $\\Rightarrow$ công cần nhỏ nhất.',
      },
      {
        term: 'refrigerator',
        vi: 'máy lạnh',
        symbol: '$K = Q_c / W$',
        note: 'Phân biệt với Heat Pump (bơm nhiệt): $K_{\\text{HP}} = Q_h / W = K + 1$.',
      },
      {
        term: 'extracts',
        vi: 'lấy đi / hấp thụ từ nguồn lạnh',
        symbol: '$Q_c$',
      },
      {
        term: 'per cycle',
        vi: 'trong mỗi chu trình',
      },
      {
        term: 'exhausts',
        vi: 'thải ra (nguồn nóng)',
        symbol: '$Q_h = Q_c + W$',
      },
    ],
    viTranslation:
      'Một máy lạnh thuận nghịch lấy nhiệt lượng $Q_c = 420\\text{ J}$ mỗi chu trình từ nguồn lạnh ở $-13^\\circ\\text{C}$ và thải nhiệt ra nguồn nóng ở $27^\\circ\\text{C}$. Công tối thiểu cần cung cấp trong mỗi chu trình là bao nhiêu?',
    given: [
      'Máy lạnh thuận nghịch: $Q_c = 420\\text{ J}$',
      '$T_c = -13 + 273 = 260\\text{ K}$, $T_h = 27 + 273 = 300\\text{ K}$',
    ],
    find: 'Công tối thiểu cần cung cấp mỗi chu trình $W_{\\min}$',
    keyFormulaLatex:
      'K_{\\max} = \\frac{T_c}{T_h - T_c} = \\frac{Q_c}{W_{\\min}} \\implies W_{\\min} = Q_c \\frac{T_h - T_c}{T_c}',
  },
  {
    id: 'oisp-tr-5',
    topic: 'thermo',
    source: 'Physics A1 Final 2018',
    enText:
      'An ice tray contains $800\\text{ g}$ of liquid water at $0^\\circ\\text{C}$. Calculate the change in entropy of the water as it freezes slowly and completely at $0^\\circ\\text{C}$. The latent heat of fusion is $L = 333\\text{ kJ/kg}$.',
    keywords: [
      {
        term: 'liquid water',
        vi: 'nước lỏng',
      },
      {
        term: 'change in entropy',
        vi: 'độ biến thiên entropy',
        symbol: '$\\Delta S$',
        note: 'Đơn vị là $\\text{J/K}$. Quá trình đẳng nhiệt ở $T$: $\\Delta S = Q / T$.',
      },
      {
        term: 'freezes',
        vi: 'đóng băng (tỏa nhiệt)',
        symbol: '$Q = -mL$',
        note: 'Đông đặc tỏa nhiệt nên $Q < 0 \\Rightarrow \\Delta S < 0$ (trật tự tăng).',
      },
      {
        term: 'latent heat of fusion',
        vi: 'nhiệt nóng chảy riêng',
        symbol: '$L_f$',
        note: 'Đơn vị chuẩn SI là $\\text{J/kg}$; nhớ đổi $800\\text{ g} = 0{,}8\\text{ kg}$.',
      },
    ],
    viTranslation:
      'Một khay đá chứa $800\\text{ g}$ nước lỏng ở $0^\\circ\\text{C}$. Tính độ biến thiên entropy của nước khi nó đóng băng chậm và hoàn toàn ở $0^\\circ\\text{C}$. Biết nhiệt nóng chảy riêng là $L = 333\\text{ kJ/kg}$.',
    given: [
      '$m = 800\\text{ g} = 0{,}8\\text{ kg}$, $T = 0^\\circ\\text{C} = 273\\text{ K}$',
      'Nhiệt nóng chảy riêng $L = 333\\text{ kJ/kg} = 3{,}33 \\times 10^5\\text{ J/kg}$',
    ],
    find: 'Độ biến thiên entropy $\\Delta S$ của nước',
    keyFormulaLatex:
      '\\Delta S = \\frac{Q}{T} = \\frac{-mL}{T} = \\frac{-0{,}8 \\cdot 3{,}33 \\times 10^5}{273} \\approx -975{,}8\\text{ J/K}',
  },

  // ===================== ELECTROSTATICS (5) =====================
  {
    id: 'oisp-tr-6',
    topic: 'electrostatics',
    source: 'Physics A1 Final 2019',
    enText:
      'Two infinite, nonconducting sheets of charge are parallel to each other. The sheet on the left has uniform surface charge density $+\\sigma$ and the one on the right has $-\\sigma$. Find the electric field at points in between the two sheets.',
    keywords: [
      {
        term: 'infinite',
        vi: 'vô hạn (kích thước rất lớn)',
        note: 'Đảm bảo tính đối xứng phẳng để dùng định lý Gauss cho điện trường đều.',
      },
      {
        term: 'nonconducting',
        vi: 'không dẫn điện (cách điện)',
        note: 'Bản phẳng không dẫn tích điện 1 mặt cho $E = \\sigma / (2\\varepsilon_0)$ mỗi phía.',
      },
      {
        term: 'sheets of charge',
        vi: 'các tấm tích điện',
      },
      {
        term: 'surface charge density',
        vi: 'mật độ điện mặt',
        symbol: '$\\sigma$ ($\\text{C/m}^2$)',
      },
      {
        term: 'electric field',
        vi: 'cường độ điện trường',
        symbol: '$\\vec{E}$ ($\\text{V/m}$ hoặc $\\text{N/C}$)',
      },
    ],
    viTranslation:
      'Hai tấm phẳng vô hạn không dẫn điện tích điện đặt song song với nhau. Tấm bên trái có mật độ điện mặt đều $+\\sigma$ và tấm bên phải có mật độ $-\\sigma$. Tìm cường độ điện trường tại các điểm ở khoảng giữa hai tấm.',
    given: [
      'Hai mặt phẳng vô hạn không dẫn điện đặt song song',
      'Mật độ điện mặt lần lượt là $+\\sigma$ và $-\\sigma$',
    ],
    find: 'Cường độ điện trường $\\vec{E}$ ở vùng giữa hai tấm',
    keyFormulaLatex:
      'E = E_+ + E_- = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}',
  },
  {
    id: 'oisp-tr-7',
    topic: 'electrostatics',
    source: 'OISP PH1003 Final 2021',
    enText:
      'A solid nonconducting sphere of radius $R$ carries a total charge $Q$ uniformly distributed throughout its volume. Derive the magnitude of the electric field at a radial distance $r < R$ from the center.',
    keywords: [
      {
        term: 'nonconducting sphere',
        vi: 'quả cầu cách điện (không dẫn)',
        note: 'Khác hoàn toàn với quả cầu dẫn điện (vỏ cầu dẫn có $E = 0$ bên trong)!',
      },
      {
        term: 'uniformly distributed',
        vi: 'phân bố đều',
        symbol: '$\\rho = Q / (\\frac{4}{3}\\pi R^3)$',
      },
      {
        term: 'throughout its volume',
        vi: 'khắp thể tích của nó',
        note: 'Điện tích nằm cả bên trong nên $q_{\\text{enc}} = Q(r/R)^3$ khi $r < R$.',
      },
      {
        term: 'magnitude',
        vi: 'độ lớn',
        symbol: '$|\\vec{E}| = E$',
      },
    ],
    viTranslation:
      'Một quả cầu đặc không dẫn điện bán kính $R$ mang tổng điện tích $Q$ phân bố đều trong toàn thể tích của nó. Thiết lập biểu thức độ lớn cường độ điện trường tại điểm cách tâm khoảng $r < R$.',
    given: [
      'Quả cầu đặc cách điện bán kính $R$, tổng điện tích $Q$ phân bố đều theo thể tích',
      'Xét điểm nằm bên trong quả cầu: $r < R$',
    ],
    find: 'Độ lớn cường độ điện trường $E(r)$ với $r < R$',
    keyFormulaLatex:
      '\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0} \\implies E(r) = \\frac{Qr}{4\\pi\\varepsilon_0 R^3}',
  },
  {
    id: 'oisp-tr-8',
    topic: 'electrostatics',
    source: 'Physics A1 Final 2019',
    enText:
      'Calculate the flux of the uniform electric field $\\vec{E} = (24\\vec{i} + 30\\vec{j} + 16\\vec{k})\\text{ N/C}$ through a $2.0\\text{ m}^2$ portion of the $yz$-plane.',
    keywords: [
      {
        term: 'flux',
        vi: 'thông lượng (điện thông)',
        symbol: '$\\Phi_E = \\vec{E}\\cdot\\vec{A}$',
        note: 'Đơn vị SI: $\\text{N}\\cdot\\text{m}^2/\\text{C}$ (hoặc $\\text{V}\\cdot\\text{m}$).',
      },
      {
        term: 'uniform',
        vi: 'đều (không đổi theo vị trí)',
      },
      {
        term: 'through',
        vi: 'đi xuyên qua',
        note: 'Bẫy OISP: "through the $yz$-plane" thì vector pháp tuyến vuông góc với mặt $yz$, tức $\\vec{A} = A\\vec{i}$!',
      },
      {
        term: 'portion',
        vi: 'phần diện tích',
        symbol: '$A = 2{,}0\\text{ m}^2$',
      },
    ],
    viTranslation:
      'Tính thông lượng của điện trường đều $\\vec{E} = (24\\vec{i} + 30\\vec{j} + 16\\vec{k})\\text{ N/C}$ đi xuyên qua một phần diện tích $2.0\\text{ m}^2$ nằm trong mặt phẳng $yz$.',
    given: [
      '$\\vec{E} = (24\\vec{i} + 30\\vec{j} + 16\\vec{k})\\text{ N/C}$',
      'Mặt phẳng $yz$ có vector pháp tuyến $\\vec{n} = \\vec{i}$, diện tích $A = 2{,}0\\text{ m}^2 \\Rightarrow \\vec{A} = 2{,}0\\vec{i}\\text{ m}^2$',
    ],
    find: 'Điện thông $\\Phi_E$ qua phần diện tích đã cho',
    keyFormulaLatex:
      '\\Phi_E = \\vec{E} \\cdot \\vec{A} = (24\\vec{i} + 30\\vec{j} + 16\\vec{k}) \\cdot (2{,}0\\vec{i}) = 48\\text{ N}\\cdot\\text{m}^2/\\text{C}',
  },
  {
    id: 'oisp-tr-9',
    topic: 'electrostatics',
    source: 'Physics A1 Final 2019',
    enText:
      'The electric potential in a region of space is given by $V = 5x^2 + y + z\\text{ (V)}$, where distances are in meters. Calculate the magnitude of the electric field at point $A(1; 1; 3)$.',
    keywords: [
      {
        term: 'electric potential',
        vi: 'điện thế',
        symbol: '$V$ (Volt)',
        note: 'Là đại lượng vô hướng; phân biệt với Electric Potential Energy ($U$, đơn vị Joule).',
      },
      {
        term: 'given by',
        vi: 'được cho bởi hàm / biểu thức',
      },
      {
        term: 'magnitude',
        vi: 'độ lớn vector',
        symbol: '$E = \\sqrt{E_x^2 + E_y^2 + E_z^2}$',
      },
      {
        term: 'electric field',
        vi: 'cường độ điện trường',
        symbol: '$\\vec{E} = -\\nabla V$',
        note: 'Đạo hàm riêng từng biến và nhớ dấu TRỪ: $E_x = -\\partial V/\\partial x$.',
      },
    ],
    viTranslation:
      'Điện thế trong một vùng không gian được cho bởi biểu thức $V = 5x^2 + y + z\\text{ (V)}$, với khoảng cách tính bằng mét. Tính độ lớn cường độ điện trường tại điểm $A(1; 1; 3)$.',
    given: [
      'Hàm điện thế $V(x,y,z) = 5x^2 + y + z\\text{ (V)}$',
      'Tọa độ điểm xét: $A(1; 1; 3)$',
    ],
    find: 'Độ lớn cường độ điện trường $E$ tại $A$',
    keyFormulaLatex:
      '\\vec{E} = -\\left(\\frac{\\partial V}{\\partial x}\\vec{i} + \\frac{\\partial V}{\\partial y}\\vec{j} + \\frac{\\partial V}{\\partial z}\\vec{k}\\right) = -10x\\vec{i} - \\vec{j} - \\vec{k}',
  },
  {
    id: 'oisp-tr-10',
    topic: 'electrostatics',
    source: 'BKEL Quiz — Ch. 6 Capacitors',
    enText:
      'A parallel-plate capacitor of capacitance $C_0 = 12\\text{ }\\mu\\text{F}$ is charged by a $V_0 = 100\\text{ V}$ battery and then disconnected. A dielectric slab with $\\kappa = 4.0$ is inserted to fill the gap. Find the new stored electric potential energy.',
    keywords: [
      {
        term: 'parallel-plate capacitor',
        vi: 'tụ điện phẳng',
        symbol: '$C_0 = \\varepsilon_0 A / d$',
      },
      {
        term: 'disconnected',
        vi: 'ngắt khỏi nguồn (điện tích $Q$ không đổi)',
        symbol: '$Q = \\text{const}$',
        note: 'Cực kỳ quan trọng: ngắt nguồn $\\Rightarrow Q$ bảo toàn; giữ nguồn $\\Rightarrow V$ bảo toàn.',
      },
      {
        term: 'dielectric slab',
        vi: 'tấm điện môi',
        symbol: '$\\kappa$ (hằng số điện môi)',
        note: 'Đưa điện môi vào làm điện dung tăng: $C = \\kappa C_0$.',
      },
      {
        term: 'electric potential energy',
        vi: 'năng lượng điện trường / thế năng tĩnh điện',
        symbol: '$U = \\frac{Q^2}{2C}$',
        note: 'Khi $Q$ không đổi và $C$ tăng $\\kappa$ lần thì năng lượng $U$ GIẢM $\\kappa$ lần.',
      },
    ],
    viTranslation:
      'Một tụ điện phẳng có điện dung $C_0 = 12\\text{ }\\mu\\text{F}$ được nạp bởi nguồn $V_0 = 100\\text{ V}$ rồi ngắt khỏi nguồn. Sau đó người ta chèn một tấm điện môi có $\\kappa = 4.0$ lấp đầy khoảng trống giữa hai bản tụ. Tìm năng lượng điện trường dự trữ lúc sau.',
    given: [
      '$C_0 = 12\\text{ }\\mu\\text{F}$, $V_0 = 100\\text{ V}$',
      'Ngắt nguồn ($Q = C_0 V_0 = \\text{const}$), chèn điện môi $\\kappa = 4{,}0 \\implies C = \\kappa C_0$',
    ],
    find: 'Năng lượng tụ điện lúc sau $U$',
    keyFormulaLatex:
      'U = \\frac{Q^2}{2C} = \\frac{(C_0 V_0)^2}{2(\\kappa C_0)} = \\frac{C_0 V_0^2}{2\\kappa} = 15\\text{ mJ}',
  },

  // ===================== MAGNETISM (5) =====================
  {
    id: 'oisp-tr-11',
    topic: 'magnetism',
    source: 'Physics A1 Final 2018',
    enText:
      'A proton (charge $+e$), traveling perpendicular to a uniform magnetic field, experiences the same magnetic force as an alpha particle (charge $+2e$) traveling perpendicular to the same field. Find the ratio of their speeds, $v_{\\text{proton}} / v_{\\text{alpha}}$.',
    keywords: [
      {
        term: 'perpendicular',
        vi: 'vuông góc',
        symbol: '$\\theta = 90^\\circ, \\sin\\theta = 1$',
        note: 'Lực Lorentz cực đại $F = |q|vB$. Nếu song song ($\\theta = 0^\\circ$) thì $F = 0$.',
      },
      {
        term: 'uniform magnetic field',
        vi: 'từ trường đều',
        symbol: '$\\vec{B} = \\text{const}$',
      },
      {
        term: 'experiences',
        vi: 'chịu tác dụng (lực)',
      },
      {
        term: 'alpha particle',
        vi: 'hạt alpha (hạt nhân Heli)',
        symbol: '$q_\\alpha = +2e, m_\\alpha \\approx 4m_p$',
      },
      {
        term: 'ratio',
        vi: 'tỉ số',
        note: 'Đọc kỹ tử số và mẫu số trong đề: $v_{\\text{proton}} / v_{\\text{alpha}}$ hay nghịch đảo!',
      },
    ],
    viTranslation:
      'Một hạt proton (điện tích $+e$) chuyển động vuông góc với một từ trường đều chịu tác dụng lực từ bằng với một hạt alpha (điện tích $+2e$) chuyển động vuông góc trong cùng từ trường đó. Tìm tỉ số vận tốc của chúng, $v_{\\text{proton}} / v_{\\text{alpha}}$.',
    given: [
      '$q_p = e$, $q_\\alpha = 2e$, góc $\\theta = 90^\\circ$',
      'Cùng từ trường $\\vec{B}$ và độ lớn lực từ bằng nhau: $F_p = F_\\alpha$',
    ],
    find: 'Tỉ số vận tốc $v_{\\text{proton}} / v_{\\text{alpha}}$',
    keyFormulaLatex:
      'F = |q|vB\\sin 90^\\circ \\implies e v_p B = 2e v_\\alpha B \\implies \\frac{v_p}{v_\\alpha} = 2',
  },
  {
    id: 'oisp-tr-12',
    topic: 'magnetism',
    source: 'Physics A1 Final 2018',
    enText:
      'A long solenoid that has $2000$ turns uniformly distributed over a length of $0.50\\text{ m}$ produces a magnetic field of $8.0 \\times 10^{-3}\\text{ T}$ at its center. What electric current is required?',
    keywords: [
      {
        term: 'solenoid',
        vi: 'ống dây hình trụ (solenoid)',
        symbol: '$B = \\mu_0 n I$',
        note: 'Mật độ vòng dây $n = N / L$ (vòng/m), không nhầm với tổng số vòng $N$.',
      },
      {
        term: 'turns',
        vi: 'số vòng dây',
        symbol: '$N = 2000$',
      },
      {
        term: 'uniformly distributed',
        vi: 'quấn đều (phân bố đều)',
      },
      {
        term: 'magnetic field',
        vi: 'cảm ứng từ (từ trường)',
        symbol: '$B$ (Tesla, T)',
      },
      {
        term: 'electric current',
        vi: 'cường độ dòng điện',
        symbol: '$I$ (Ampe, A)',
      },
    ],
    viTranslation:
      'Một ống dây dài có $2000$ vòng dây quấn đều trên chiều dài $0.50\\text{ m}$ tạo ra cảm ứng từ $8.0 \\times 10^{-3}\\text{ T}$ tại tâm ống dây. Cần cường độ dòng điện bằng bao nhiêu?',
    given: [
      'Tổng số vòng $N = 2000$, chiều dài $L = 0{,}50\\text{ m}$',
      'Cảm ứng từ tại tâm $B = 8{,}0 \\times 10^{-3}\\text{ T}$, $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$',
    ],
    find: 'Cường độ dòng điện $I$ (A)',
    keyFormulaLatex:
      'B = \\mu_0 \\frac{N}{L} I \\implies I = \\frac{BL}{\\mu_0 N} \\approx 1{,}59\\text{ A}',
  },
  {
    id: 'oisp-tr-13',
    topic: 'magnetism',
    source: 'Physics A1 Final 2019',
    enText:
      'Two infinitely long straight parallel wires carry currents $I_1 = 5.0\\text{ A}$ and $I_2 = 8.0\\text{ A}$ in opposite directions, separated by $d = 0.10\\text{ m}$. Determine whether they attract or repel and find the magnetic force per unit length.',
    keywords: [
      {
        term: 'infinitely long',
        vi: 'dài vô hạn',
      },
      {
        term: 'parallel wires',
        vi: 'hai dây dẫn song song',
      },
      {
        term: 'opposite directions',
        vi: 'ngược chiều nhau',
        note: 'Cùng chiều $\\Rightarrow$ HÚT nhau; ngược chiều $\\Rightarrow$ ĐẨY nhau (ngược với điện tích!).',
      },
      {
        term: 'repel',
        vi: 'đẩy nhau',
      },
      {
        term: 'per unit length',
        vi: 'trên mỗi đơn vị chiều dài',
        symbol: '$F / L$ ($\\text{N/m}$)',
      },
    ],
    viTranslation:
      'Hai dây dẫn thẳng dài vô hạn đặt song song mang dòng điện $I_1 = 5.0\\text{ A}$ và $I_2 = 8.0\\text{ A}$ ngược chiều nhau, cách nhau $d = 0.10\\text{ m}$. Xác định chúng hút hay đẩy nhau và tính lực từ trên mỗi đơn vị chiều dài.',
    given: [
      '$I_1 = 5{,}0\\text{ A}$, $I_2 = 8{,}0\\text{ A}$ ngược chiều',
      'Khoảng cách giữa hai dây $d = 0{,}10\\text{ m}$',
    ],
    find: 'Tính chất tương tác (hút/đẩy) và lực trên mỗi đơn vị dài $F/L$',
    keyFormulaLatex:
      '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = 8{,}0 \\times 10^{-5}\\text{ N/m} \\quad (\\text{đẩy nhau})',
  },
  {
    id: 'oisp-tr-14',
    topic: 'magnetism',
    source: 'OISP PH1003 Final 2022',
    enText:
      'A rectangular coil of $N = 50$ turns and area $A = 0.040\\text{ m}^2$ rotates in a uniform magnetic field $B = 0.25\\text{ T}$ such that the magnetic flux drops from maximum to zero in $\\Delta t = 0.020\\text{ s}$. Calculate the average induced electromotive force.',
    keywords: [
      {
        term: 'rectangular coil',
        vi: 'khung dây hình chữ nhật',
        symbol: '$N = 50$ vòng',
      },
      {
        term: 'magnetic flux',
        vi: 'từ thông',
        symbol: '$\\Phi_B = B A \\cos\\theta$ (Wb)',
        note: 'Từ thông cực đại khi mặt khung vuông góc với $\\vec{B}$ ($\\theta = 0^\\circ, \\Phi_{\\max} = BA$).',
      },
      {
        term: 'average',
        vi: 'trung bình (trong khoảng thời gian $\\Delta t$)',
      },
      {
        term: 'induced electromotive force',
        vi: 'suất điện động cảm ứng',
        symbol: '$\\mathcal{E}_{\\text{ind}}$ (V)',
        note: 'Theo định luật Faraday, nhớ nhân hệ số số vòng $N$ của cuộn dây!',
      },
    ],
    viTranslation:
      'Một khung dây chữ nhật gồm $N = 50$ vòng có diện tích $A = 0.040\\text{ m}^2$ quay trong từ trường đều $B = 0.25\\text{ T}$ sao cho từ thông giảm từ cực đại về không trong $\\Delta t = 0.020\\text{ s}$. Tính suất điện động cảm ứng trung bình.',
    given: [
      '$N = 50$ vòng, $A = 0{,}040\\text{ m}^2$, $B = 0{,}25\\text{ T}$',
      '$\\Phi_1 = BA$, $\\Phi_2 = 0$, $\\Delta t = 0{,}020\\text{ s}$',
    ],
    find: 'Độ lớn suất điện động cảm ứng trung bình $|\\mathcal{E}_{\\text{avg}}|$',
    keyFormulaLatex:
      '|\\mathcal{E}_{\\text{avg}}| = N \\left|\\frac{\\Delta \\Phi_B}{\\Delta t}\\right| = N \\frac{BA}{\\Delta t} = 25\\text{ V}',
  },
  {
    id: 'oisp-tr-15',
    topic: 'magnetism',
    source: 'BKEL Quiz — Ch. 8 Inductance',
    enText:
      'An inductor with self-inductance $L = 0.40\\text{ H}$ carries a steady current $I_0 = 3.0\\text{ A}$ that decreases uniformly to zero in $0.15\\text{ s}$. Find the magnitude of the self-induced EMF and the initial magnetic energy stored.',
    keywords: [
      {
        term: 'inductor',
        vi: 'cuộn cảm',
      },
      {
        term: 'self-inductance',
        vi: 'hệ số tự cảm (độ tự cảm)',
        symbol: '$L$ (Henry, H)',
      },
      {
        term: 'steady current',
        vi: 'dòng điện ổn định (ban đầu)',
        symbol: '$I_0 = 3{,}0\\text{ A}$',
      },
      {
        term: 'decreases',
        vi: 'giảm dần',
        note: 'Dòng giảm nên suất điện động tự cảm cùng chiều dòng ban đầu (chống lại sự giảm theo Lenz).',
      },
      {
        term: 'magnetic energy',
        vi: 'năng lượng từ trường',
        symbol: '$U_B = \\frac{1}{2} L I_0^2$',
      },
    ],
    viTranslation:
      'Một cuộn cảm có độ tự cảm $L = 0.40\\text{ H}$ mang dòng điện ổn định $I_0 = 3.0\\text{ A}$ giảm đều về không trong $0.15\\text{ s}$. Tìm độ lớn suất điện động tự cảm và năng lượng từ trường dự trữ ban đầu.',
    given: [
      '$L = 0{,}40\\text{ H}$, dòng giảm đều từ $I_0 = 3{,}0\\text{ A}$ về $0$ trong $\\Delta t = 0{,}15\\text{ s}$',
    ],
    find: 'Độ lớn suất điện động tự cảm $|\\mathcal{E}_L|$ và năng lượng từ $U_B$',
    keyFormulaLatex:
      '|\\mathcal{E}_L| = L \\left|\\frac{\\Delta I}{\\Delta t}\\right| = 8{,}0\\text{ V}, \\qquad U_B = \\frac{1}{2} L I_0^2 = 1{,}8\\text{ J}',
  },
];

export const OISP_GLOSSARY: OispGlossaryEntry[] = [
  // ===================== THERMO (15) =====================
  {
    id: 'gl-th-1',
    topic: 'thermo',
    en: 'Ideal gas',
    vi: 'Khí lý tưởng',
    symbol: '$pV = nRT$',
    trap: 'Nhiệt độ $T$ bắt buộc đổi sang Kelvin ($K = {}^\\circ\\text{C} + 273$).',
  },
  {
    id: 'gl-th-2',
    topic: 'thermo',
    en: 'Isochoric (isovolumetric)',
    vi: 'Quá trình đẳng tích',
    symbol: '$V = \\text{const}$',
    trap: 'Công bằng $0$ ($W = 0$), toàn bộ nhiệt lượng làm biến thiên nội năng: $\\Delta U = Q$.',
  },
  {
    id: 'gl-th-3',
    topic: 'thermo',
    en: 'Isobaric process',
    vi: 'Quá trình đẳng áp',
    symbol: '$p = \\text{const}$',
    trap: 'Dùng nhiệt dung mol đẳng áp $C_p = C_V + R$, không nhầm với $C_V$.',
  },
  {
    id: 'gl-th-4',
    topic: 'thermo',
    en: 'Isothermal process',
    vi: 'Quá trình đẳng nhiệt',
    symbol: '$T = \\text{const}$',
    trap: 'Với khí lý tưởng, $\\Delta U = 0 \\implies Q = W_{\\text{by}} = nRT\\ln(V_2/V_1)$.',
  },
  {
    id: 'gl-th-5',
    topic: 'thermo',
    en: 'Adiabatic process',
    vi: 'Quá trình đoạn nhiệt',
    symbol: '$Q = 0$',
    trap: 'Đồ thị $p$-$V$ dốc hơn đẳng nhiệt; $pV^\\gamma = \\text{const}$ (KHÔNG phải $pV = \\text{const}$).',
  },
  {
    id: 'gl-th-6',
    topic: 'thermo',
    en: 'Internal energy',
    vi: 'Nội năng',
    symbol: '$U = \\frac{i}{2}nRT$',
    trap: 'Là hàm trạng thái: $\\Delta U = nC_V\\Delta T$ đúng cho MỌI quá trình của khí lý tưởng, kể cả đẳng áp!',
  },
  {
    id: 'gl-th-7',
    topic: 'thermo',
    en: 'Work done by the gas',
    vi: 'Công do khí sinh ra',
    symbol: '$W_{\\text{by}} = \\int p\\,dV$',
    trap: 'Quy ước Halliday/OISP: $\\Delta U = Q - W_{\\text{by}}$. Nếu khí bị nén, $W_{\\text{by}} < 0$.',
  },
  {
    id: 'gl-th-8',
    topic: 'thermo',
    en: 'Work done on the gas',
    vi: 'Công thực hiện lên khí (công nhận)',
    symbol: '$W_{\\text{on}} = -\\int p\\,dV$',
    trap: 'Khi viết $\\Delta U = Q + W_{\\text{on}}$, công nén khí mang dấu dương ($W_{\\text{on}} > 0$).',
  },
  {
    id: 'gl-th-9',
    topic: 'thermo',
    en: 'Degrees of freedom',
    vi: 'Bậc tự do',
    symbol: '$i$',
    trap: 'Đơn nguyên tử (He, Ar): $i=3$; hai nguyên tử ($\\text{O}_2, \\text{N}_2$): $i=5$; đa nguyên tử: $i=6$.',
  },
  {
    id: 'gl-th-10',
    topic: 'thermo',
    en: 'Adiabatic index (ratio of specific heats)',
    vi: 'Hệ số đoạn nhiệt',
    symbol: '$\\gamma = C_p / C_V$',
    trap: '$\\gamma = (i+2)/i$: bằng $1{,}67$ (đơn nguyên tử) hoặc $1{,}40$ (hai nguyên tử).',
  },
  {
    id: 'gl-th-11',
    topic: 'thermo',
    en: 'Root-mean-square speed',
    vi: 'Tốc độ căn quân phương',
    symbol: '$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$',
    trap: 'Khối lượng mol $M$ PHẢI đổi sang $\\text{kg/mol}$ (vd: $\\text{O}_2$ là $0{,}032\\text{ kg/mol}$).',
  },
  {
    id: 'gl-th-12',
    topic: 'thermo',
    en: 'Heat engine efficiency',
    vi: 'Hiệu suất động cơ nhiệt',
    symbol: '$\\eta = W / Q_h$',
    trap: 'Luôn $\\eta < 1$ (hoặc $< 100\\%$); Carnot $\\eta_C = 1 - T_c/T_h$.',
  },
  {
    id: 'gl-th-13',
    topic: 'thermo',
    en: 'Coefficient of performance (COP)',
    vi: 'Hệ số làm lạnh / bơm nhiệt',
    symbol: '$K_{\\text{ref}} = Q_c / W$',
    trap: 'Có thể lớn hơn $1$; chú ý đề hỏi máy lạnh ($Q_c/W$) hay bơm nhiệt ($Q_h/W$).',
  },
  {
    id: 'gl-th-14',
    topic: 'thermo',
    en: 'Entropy change',
    vi: 'Độ biến thiên entropy',
    symbol: '$\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}$',
    trap: 'Chu trình kín luôn có $\\Delta S_{\\text{cycle}} = 0$; quá trình bất thuận nghịch cô lập $\\Delta S_{\\text{univ}} > 0$.',
  },
  {
    id: 'gl-th-15',
    topic: 'thermo',
    en: 'Latent heat of fusion / vaporization',
    vi: 'Nhiệt nóng chảy riêng / nhiệt hóa hơi riêng',
    symbol: '$L_f, L_v$',
    trap: 'Đông đặc / ngưng tụ thì khí/lỏng TỎA nhiệt ($Q = -mL$), không phải thu nhiệt.',
  },

  // ===================== ELECTROSTATICS (15) =====================
  {
    id: 'gl-el-1',
    topic: 'electrostatics',
    en: 'Linear charge density',
    vi: 'Mật độ điện dài',
    symbol: '$\\lambda = dq/dl$',
    trap: 'Đơn vị $\\text{C/m}$, dùng cho dây thẳng dài hoặc vòng tròn tích điện.',
  },
  {
    id: 'gl-el-2',
    topic: 'electrostatics',
    en: 'Surface charge density',
    vi: 'Mật độ điện mặt',
    symbol: '$\\sigma = dq/dA$',
    trap: 'Đơn vị $\\text{C/m}^2$; mặt phẳng dẫn cho $E = \\sigma/\\varepsilon_0$, mặt không dẫn cho $E = \\sigma/(2\\varepsilon_0)$.',
  },
  {
    id: 'gl-el-3',
    topic: 'electrostatics',
    en: 'Volume charge density',
    vi: 'Mật độ điện khối',
    symbol: '$\\rho = dq/dV$',
    trap: 'Đơn vị $\\text{C/m}^3$, chỉ xuất hiện trong vật không dẫn điện tích điện khối.',
  },
  {
    id: 'gl-el-4',
    topic: 'electrostatics',
    en: 'Electric dipole moment',
    vi: 'Moment lưỡng cực điện',
    symbol: '$\\vec{p} = q\\vec{d}$',
    trap: 'Chiều vector $\\vec{p}$ hướng từ điện tích ÂM ($-q$) sang điện tích DƯƠNG ($+q$).',
  },
  {
    id: 'gl-el-5',
    topic: 'electrostatics',
    en: 'Electric flux',
    vi: 'Thông lượng điện trường (điện thông)',
    symbol: '$\\Phi_E = \\int \\vec{E}\\cdot d\\vec{A}$',
    trap: 'Pháp tuyến $\\vec{A}$ vuông góc với mặt; mặt $yz$ có pháp tuyến theo trục $x$ ($\\vec{i}$).',
  },
  {
    id: 'gl-el-6',
    topic: 'electrostatics',
    en: 'Gaussian surface',
    vi: 'Mặt kín Gauss',
    symbol: '$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}$',
    trap: 'Chỉ tính tổng đại số các điện tích NẰM BÊN TRONG mặt kín ($q_{\\text{enc}}$).',
  },
  {
    id: 'gl-el-7',
    topic: 'electrostatics',
    en: 'Conducting shell',
    vi: 'Vỏ cầu kim loại (dẫn điện)',
    trap: 'Ở cân bằng tĩnh điện: $E_{\\text{inside}} = 0$, điện thế bên trong không đổi $V = \\text{const}$.',
  },
  {
    id: 'gl-el-8',
    topic: 'electrostatics',
    en: 'Nonconducting solid sphere',
    vi: 'Quả cầu đặc cách điện',
    trap: 'Bên trong ($r < R$) vẫn có điện trường tỉ lệ thuận với $r$: $E \\propto r$.',
  },
  {
    id: 'gl-el-9',
    topic: 'electrostatics',
    en: 'Electrostatic equilibrium',
    vi: 'Trạng thái cân bằng tĩnh điện',
    trap: 'Vật dẫn là một khối đẳng thế; điện tích chỉ tập trung ở bề mặt ngoài.',
  },
  {
    id: 'gl-el-10',
    topic: 'electrostatics',
    en: 'Electric potential',
    vi: 'Điện thế',
    symbol: '$V$ (Volt)',
    trap: 'Là đại lượng VÔ HƯỚNG ($V = \\sum kq_i/r_i$), cộng đại số, không chiếu vector.',
  },
  {
    id: 'gl-el-11',
    topic: 'electrostatics',
    en: 'Electric potential energy',
    vi: 'Thế năng tĩnh điện',
    symbol: '$U = qV$ (Joule)',
    trap: 'Khác với điện thế $V$: có đơn vị Joule, phụ thuộc vào điện tích thử $q$.',
  },
  {
    id: 'gl-el-12',
    topic: 'electrostatics',
    en: 'Equipotential surface',
    vi: 'Mặt đẳng thế',
    symbol: '$V = \\text{const}$',
    trap: 'Đường sức điện luôn VUÔNG GÓC với mặt đẳng thế; công dịch chuyển trên mặt đẳng thế bằng $0$.',
  },
  {
    id: 'gl-el-13',
    topic: 'electrostatics',
    en: 'Parallel-plate capacitor',
    vi: 'Tụ điện phẳng',
    symbol: '$C = \\kappa\\varepsilon_0 A / d$',
    trap: 'Điện dung $C$ chỉ phụ thuộc hình học và điện môi, không phụ thuộc $Q$ hay $V$.',
  },
  {
    id: 'gl-el-14',
    topic: 'electrostatics',
    en: 'Dielectric constant',
    vi: 'Hằng số điện môi',
    symbol: '$\\kappa$ (hoặc $\\varepsilon$)',
    trap: 'Đưa điện môi vào làm giảm điện trường trong tụ ($\\kappa$ lần) nếu $Q$ không đổi.',
  },
  {
    id: 'gl-el-15',
    topic: 'electrostatics',
    en: 'Electric energy density',
    vi: 'Mật độ năng lượng điện trường',
    symbol: '$u_e = \\frac{1}{2}\\varepsilon_0 \\kappa E^2$',
    trap: 'Đơn vị $\\text{J/m}^3$; đừng nhầm với $u_m = B^2/(2\\mu_0)$ của từ trường.',
  },

  // ===================== MAGNETISM (15) =====================
  {
    id: 'gl-mg-1',
    topic: 'magnetism',
    en: 'Magnetic field (flux density)',
    vi: 'Cảm ứng từ',
    symbol: '$\\vec{B}$ (Tesla, T)',
    trap: 'Đường sức từ luôn khép kín ($\\oint \\vec{B}\\cdot d\\vec{A} = 0$), không có đơn cực từ.',
  },
  {
    id: 'gl-mg-2',
    topic: 'magnetism',
    en: 'Lorentz magnetic force',
    vi: 'Lực từ tác dụng lên hạt mang điện',
    symbol: '$\\vec{F}_B = q\\vec{v} \\times \\vec{B}$',
    trap: 'Luôn vuông góc với $\\vec{v}$ nên KHÔNG sinh công và không đổi độ lớn vận tốc $v$.',
  },
  {
    id: 'gl-mg-3',
    topic: 'magnetism',
    en: 'Velocity selector',
    vi: 'Bộ lọc vận tốc',
    symbol: '$v = E / B$',
    trap: 'Hạt đi thẳng khi lực điện cân bằng lực từ ($qE = qvB$), độc lập với $q$ và $m$.',
  },
  {
    id: 'gl-mg-4',
    topic: 'magnetism',
    en: 'Cyclotron radius',
    vi: 'Bán kính quỹ đạo tròn trong từ trường',
    symbol: '$R = \\frac{mv}{|q|B}$',
    trap: 'Chu kỳ quay $T = \\frac{2\\pi m}{|q|B}$ KHÔNG phụ thuộc vào vận tốc $v$.',
  },
  {
    id: 'gl-mg-5',
    topic: 'magnetism',
    en: 'Magnetic dipole moment',
    vi: 'Moment lưỡng cực từ',
    symbol: '$\\vec{\\mu} = N I \\vec{A}$',
    trap: 'Đơn vị $\\text{A}\\cdot\\text{m}^2$; moment lực $\\vec{\\tau} = \\vec{\\mu} \\times \\vec{B}$ triệt tiêu khi $\\vec{\\mu} \\parallel \\vec{B}$.',
  },
  {
    id: 'gl-mg-6',
    topic: 'magnetism',
    en: 'Biot-Savart law',
    vi: 'Định luật Biot-Savart',
    symbol: '$d\\vec{B} = \\frac{\\mu_0 I}{4\\pi} \\frac{d\\vec{l}\\times\\hat{r}}{r^2}$',
    trap: 'Dây thẳng vô hạn: $B = \\frac{\\mu_0 I}{2\\pi r}$; tâm vòng tròn: $B = \\frac{\\mu_0 I}{2R}$.',
  },
  {
    id: 'gl-mg-7',
    topic: 'magnetism',
    en: 'Ampère’s circuital law',
    vi: 'Định lý lưu số Ampère',
    symbol: '$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$',
    trap: '$I_{\\text{enc}}$ là tổng đại số dòng điện xuyên qua đường cong kín Amperian loop.',
  },
  {
    id: 'gl-mg-8',
    topic: 'magnetism',
    en: 'Solenoid',
    vi: 'Ống dây điện từ (solenoid)',
    symbol: '$B = \\mu_0 n I$',
    trap: '$n = N/L$ là số vòng trên một mét chiều dài; bên ngoài ống dây lý tưởng $B \\approx 0$.',
  },
  {
    id: 'gl-mg-9',
    topic: 'magnetism',
    en: 'Toroid',
    vi: 'Ống dây hình xuyến',
    symbol: '$B = \\frac{\\mu_0 N I}{2\\pi r}$',
    trap: 'Khác với solenoid, $B$ bên trong toroid phụ thuộc bán kính $r$ ($B \\propto 1/r$).',
  },
  {
    id: 'gl-mg-10',
    topic: 'magnetism',
    en: 'Magnetic flux',
    vi: 'Từ thông',
    symbol: '$\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A}$ (Wb)',
    trap: 'Góc $\\theta$ trong $BA\\cos\\theta$ là góc giữa $\\vec{B}$ và PHÁP TUYẾN $\\vec{n}$ (không phải mặt phẳng khung!).',
  },
  {
    id: 'gl-mg-11',
    topic: 'magnetism',
    en: 'Faraday’s law of induction',
    vi: 'Định luật cảm ứng Faraday',
    symbol: '$\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$',
    trap: 'Suất điện động tỉ lệ với tốc độ biến thiên TỪ THÔNG, không phải độ lớn $B$.',
  },
  {
    id: 'gl-mg-12',
    topic: 'magnetism',
    en: 'Lenz’s law',
    vi: 'Định luật Lenz',
    trap: 'Dòng cảm ứng có chiều chống lại sự BIẾN THIÊN từ thông (tăng thì chống tăng, giảm thì chống giảm).',
  },
  {
    id: 'gl-mg-13',
    topic: 'magnetism',
    en: 'Motional EMF',
    vi: 'Suất điện động chuyển động (thanh dẫn cắt đường sức)',
    symbol: '$\\mathcal{E} = B l v$',
    trap: 'Chỉ xuất hiện khi thanh cắt ngang đường sức từ ($\\vec{v} \\not\\parallel \\vec{B}$ và $\\vec{l} \\not\\parallel \\vec{v}$).',
  },
  {
    id: 'gl-mg-14',
    topic: 'magnetism',
    en: 'Self-inductance',
    vi: 'Độ tự cảm (hệ số tự cảm)',
    symbol: '$L = N\\Phi_B / I$ (H)',
    trap: 'Ống dây dài: $L = \\mu_0 n^2 A l$, tỉ lệ bình phương mật độ vòng dây $n^2$.',
  },
  {
    id: 'gl-mg-15',
    topic: 'magnetism',
    en: 'Displacement current',
    vi: 'Dòng điện dịch',
    symbol: '$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$',
    trap: 'Xuất hiện giữa hai bản tụ điện đang nạp/xả khi điện thông $\\Phi_E$ biến thiên.',
  },
];

export const OISP_CONFUSABLE_PAIRS: OispConfusablePair[] = [
  {
    id: 'pair-1',
    leftEn: 'Work done BY the gas ($W_{\\text{by}}$)',
    leftVi: 'Công DO khí sinh ra: $W_{\\text{by}} = \\int p\\,dV$',
    rightEn: 'Work done ON the gas ($W_{\\text{on}}$)',
    rightVi: 'Công thực hiện LÊN khí: $W_{\\text{on}} = -\\int p\\,dV$',
    examTrapNote:
      'Đề tiếng Anh (Halliday/OISP) thường viết $\\Delta E_{\\text{int}} = Q - W$ với $W$ là công DO khí sinh. Khi khí bị nén (compression), công khí sinh mang dấu âm ($W_{\\text{by}} < 0$), còn công thực hiện lên khí mang dấu dương ($W_{\\text{on}} > 0$).',
  },
  {
    id: 'pair-2',
    leftEn: 'Isochoric (isovolumetric) process',
    leftVi: 'Quá trình đẳng tích ($V = \\text{const}, W = 0$)',
    rightEn: 'Isobaric process',
    rightVi: 'Quá trình đẳng áp ($p = \\text{const}, W = p\\Delta V$)',
    examTrapNote:
      'Đẳng tích dùng nhiệt dung mol $C_V$ và không sinh công ($\\Delta U = Q$); đẳng áp dùng $C_p = C_V + R$ và có cả biến thiên nội năng lẫn công.',
  },
  {
    id: 'pair-3',
    leftEn: 'Isothermal process ($T = \\text{const}$)',
    leftVi: 'Đẳng nhiệt: $pV = \\text{const}, \\Delta U = 0$',
    rightEn: 'Adiabatic process ($Q = 0$)',
    rightVi: 'Đoạn nhiệt: $pV^\\gamma = \\text{const}, \\Delta U = -W_{\\text{by}}$',
    examTrapNote:
      'Đề OISP hay bẫy câu trắc nghiệm: "During adiabatic expansion, which is NOT true?" $\\rightarrow$ $pV = \\text{const}$ là SAI (đó là của đẳng nhiệt!).',
  },
  {
    id: 'pair-4',
    leftEn: 'Nonconducting solid sphere',
    leftVi: 'Quả cầu đặc CÁCH ĐIỆN (tích điện đều theo khối $\\rho$)',
    rightEn: 'Conducting shell / solid sphere',
    rightVi: 'Vỏ cầu / quả cầu DẪN ĐIỆN (tích điện bề mặt $\\sigma$)',
    examTrapNote:
      'Bên trong ($r < R$): quả cầu cách điện tích điện đều có $E = \\frac{Qr}{4\\pi\\varepsilon_0 R^3} \\neq 0$, còn vật dẫn cân bằng tĩnh điện luôn có $E_{\\text{in}} = 0$ và $V_{\\text{in}} = V_{\\text{surface}}$.',
  },
  {
    id: 'pair-5',
    leftEn: 'Electric potential ($V$)',
    leftVi: 'Điện thế: đại lượng vô hướng ($\\text{V} = \\text{J/C}$)',
    rightEn: 'Electric potential energy ($U$)',
    rightVi: 'Thế năng tĩnh điện: năng lượng của điện tích $q$ ($\\text{J}$)',
    examTrapNote:
      '$U = qV$. Khi $q < 0$ (electron) di chuyển về nơi có điện thế $V$ thấp hơn thì thế năng $U = (-e)V$ lại TĂNG lên!',
  },
  {
    id: 'pair-6',
    leftEn: 'Heat engine (động cơ nhiệt)',
    leftVi: 'Hiệu suất $\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h} < 1$',
    rightEn: 'Refrigerator / Heat pump (máy lạnh / bơm nhiệt)',
    rightVi: 'Hệ số $K_{\\text{ref}} = \\frac{Q_c}{W}$, $K_{\\text{HP}} = \\frac{Q_h}{W}$ (có thể $> 1$)',
    examTrapNote:
      'Đọc kỹ đề hỏi "refrigerator" (lấy nhiệt từ nguồn lạnh $Q_c$) hay "heat pump" (sưởi ấm nguồn nóng $Q_h$): luôn có $K_{\\text{HP}} = K_{\\text{ref}} + 1$.',
  },
  {
    id: 'pair-7',
    leftEn: 'Through the $yz$-plane',
    leftVi: 'Xuyên QUA mặt phẳng $yz$ $\\rightarrow \\vec{n} \\parallel \\vec{i}$',
    rightEn: 'Parallel to the $yz$-plane',
    rightVi: 'Diện tích nằm SONG SONG mặt $yz$ (cũng $\\vec{n} \\parallel \\vec{i}$), nhưng vector $\\vec{E}$ song song mặt $yz$ thì $\\Phi = 0$',
    examTrapNote:
      'Khi tính thông lượng $\\Phi = \\vec{E}\\cdot\\vec{A}$: mặt phẳng $yz$ có pháp tuyến dọc theo trục $x$ ($\\vec{i}$), còn $xy$ có pháp tuyến $\\vec{k}$, $xz$ có pháp tuyến $\\vec{j}$. Đừng lấy nhầm thành phần của $\\vec{E}$!',
  },
  {
    id: 'pair-8',
    leftEn: 'Increases BY $200\\%$ (or by $\\Delta X$)',
    leftVi: 'Tăng THÊM $200\\%$ $\\rightarrow X_2 = X_1 + 2X_1 = 3X_1$',
    rightEn: 'Increases TO $200\\%$ (or doubles)',
    rightVi: 'Tăng LÊN ĐẾN $200\\%$ $\\rightarrow X_2 = 2X_1$',
    examTrapNote:
      'Giới từ "by" chỉ lượng biến thiên $\\Delta X = X_2 - X_1$, còn "to" chỉ giá trị cuối $X_2$. Nhầm chữ này làm sai đáp số gấp rưỡi hoặc gấp đôi.',
  },
  {
    id: 'pair-9',
    leftEn: 'Dielectric inserted: battery CONNECTED',
    leftVi: 'Giữ nguyên nguồn ($V = \\text{const}$): $C \\uparrow, Q \\uparrow, U \\uparrow$',
    rightEn: 'Dielectric inserted: battery DISCONNECTED',
    rightVi: 'Ngắt nguồn ($Q = \\text{const}$): $C \\uparrow, V \\downarrow, U \\downarrow$',
    examTrapNote:
      'Cùng chèn điện môi $\\kappa > 1$ nhưng nếu nối nguồn thì năng lượng tăng $\\kappa$ lần ($U = \\frac{1}{2}CV^2$), còn ngắt nguồn thì năng lượng GIẢM $\\kappa$ lần ($U = \\frac{Q^2}{2C}$)!',
  },
  {
    id: 'pair-10',
    leftEn: 'Magnetic flux ($\\Phi_B = B A \\cos\\theta$)',
    leftVi: 'Từ thông (đơn vị Weber, Wb)',
    rightEn: 'Magnetic field ($B$)',
    rightVi: 'Cảm ứng từ (đơn vị Tesla, T)',
    examTrapNote:
      'Định luật Faraday nói suất điện động $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$ tỉ lệ với tốc độ biến thiên TỪ THÔNG, ngay cả khi $B$ không đổi mà diện tích $A$ hoặc góc $\\theta$ thay đổi.',
  },
];
