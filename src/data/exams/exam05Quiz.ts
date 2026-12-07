import { ExamSet } from '../../types';

export const EXAM_BKEL_QUIZ: ExamSet = {
  id: 'bkel-quiz-curated',
  code: 'BKEL',
  title: 'BKEL Quiz Tuyển Chọn (Nhiệt – Điện – Từ)',
  subtitle: '25 câu sát Quiz BKEL & Bài tập Cô Miền (Halliday) — Song ngữ kèm giải chi tiết',
  durationMinutes: 50,
  language: 'en',
  sourceNote: 'Chắt lọc từ Quiz 2 (Thermodynamics), Quiz Final Exam 1 & 2, Exercise Cô Miền (E:\\PHYSICS 1)',
  questions: [
    // === THERMODYNAMICS (Quiz 2 & Ex Ch.4) ===
    {
      id: 'bkel-1',
      number: 1,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'One mole of a diatomic ideal gas does $3000\\text{ J}$ of work on its surroundings as it expands adiabatically. The molar specific heat at constant volume $C_V$ (in $\\text{J/mol}\\cdot\\text{K}$) is:',
      options: ['$25$', '$29.1$', '$305$', '$20.8$'],
      correctIndex: 3,
      explanation:
        'Khí lưỡng nguyên tử có $i = 5 \\Rightarrow C_V = \\dfrac{5}{2}R = 2.5 \\times 8.31 = 20.78 \\approx 20.8\\text{ J/(mol}\\cdot\\text{K)}$. (Lưu ý: $C_p = \\dfrac{7}{2}R \\approx 29.1$).',
    },
    {
      id: 'bkel-2',
      number: 2,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'The change of temperature of one mole of an ideal gas is $30\\text{ K}$ through an isovolumetric (đẳng tích) process. The heat transferred to the gas is $374.13\\text{ J}$. The degree of freedom $i$ of this gas is:',
      options: ['$7$', '$8.6$', '$3$', '$5$'],
      correctIndex: 2,
      explanation:
        'Quá trình đẳng tích: $Q = n C_V \\Delta T = n\\dfrac{i}{2}R\\Delta T \\Rightarrow i = \\dfrac{2Q}{nR\\Delta T} = \\dfrac{2 \\times 374.13}{1 \\times 8.314 \\times 30} = 3$ (khí đơn nguyên tử).',
    },
    {
      id: 'bkel-3',
      number: 3,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'What is $\\Delta S$, the change in the entropy of $10\\text{ moles}$ of an ideal monatomic gas that is expanded slowly and isothermally at $293\\text{ K}$ from a pressure of $2\\text{ atm}$ to $1\\text{ atm}$?',
      options: ['$\\Delta S = 57.6\\text{ J/K}$', '$\\Delta S = 203.4\\text{ J/K}$', '$\\Delta S = -57.6\\text{ J/K}$', '$\\Delta S = 21.7\\text{ J/K}$'],
      correctIndex: 0,
      explanation:
        'Giãn đẳng nhiệt: $\\Delta S = nR\\ln\\dfrac{p_1}{p_2} = 10 \\times 8.31 \\times \\ln\\dfrac{2}{1} \\approx 57.6\\text{ J/K}$.',
    },
    {
      id: 'bkel-4',
      number: 4,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'One mole of a diatomic ideal gas ($\\gamma = 1.4$) at $300\\text{ K}$ and $1\\text{ atm}$ expands adiabatically to a final pressure of $0.8\\text{ atm}$. The final temperature of the gas is:',
      options: ['$196.9\\text{ K}$', '$281.5\\text{ K}$', '$269.5\\text{ K}$', '$240.0\\text{ K}$'],
      correctIndex: 1,
      explanation:
        'Quá trình đoạn nhiệt liên hệ $T$ và $p$: $T_2 = T_1 \\left(\\dfrac{p_2}{p_1}\\right)^{\\frac{\\gamma - 1}{\\gamma}} = 300 \\times (0.8)^{0.4/1.4} \\approx 281.5\\text{ K}$.',
    },
    {
      id: 'bkel-5',
      number: 5,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'A heat engine uses $3\\text{ g}$ of nitrogen ($\\text{N}_2$, $M = 28\\text{ g/mol}$) in a rectangular cycle with $p_1 = 1\\times 10^6\\text{ Pa}, V_1 = 500\\text{ cm}^3$. What is the temperature $T$ at point $(p_1, V_1)$?',
      options: ['$120\\text{ K}$', '$842\\text{ K}$', '$1404\\text{ K}$', '$561\\text{ K}$'],
      correctIndex: 3,
      explanation:
        '$n = \\dfrac{3}{28}\\text{ mol}$. $T = \\dfrac{p_1 V_1}{nR} = \\dfrac{10^6 \\times 500\\cdot 10^{-6}}{(3/28) \\times 8.31} = \\dfrac{500}{0.890} \\approx 561\\text{ K}$.',
    },
    {
      id: 'bkel-6',
      number: 6,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'A Carnot refrigerator operates between hot reservoir $T_1 = 206^\\circ\\text{C}$ and cold reservoir $T_2 = 47^\\circ\\text{C}$. How much work $W$ must be done on the machine to extract $1\\text{ kJ}$ of heat from the cold reservoir?',
      options: ['$0.183\\text{ kJ}$', '$0.173\\text{ kJ}$', '$0.496\\text{ kJ}$', '$0.793\\text{ kJ}$'],
      correctIndex: 2,
      explanation:
        '$T_1 = 479\\text{ K}, T_2 = 320\\text{ K}$. Hệ số làm lạnh $\\varepsilon = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{320}{159} \\approx 2.013$. Công cần thiết: $W = \\dfrac{Q_2}{\\varepsilon} = \\dfrac{1}{2.013} \\approx 0.496\\text{ kJ}$.',
    },
    {
      id: 'bkel-7',
      number: 7,
      topic: 'thermo',
      lo: 'BKEL Q2',
      text: 'Just $9.00\\text{ g}$ of water ($M = 18\\text{ g/mol}$) is placed in a $2.00\\text{ L}$ pressure cooker and heated to $500^\\circ\\text{C}$ (all vaporized as ideal gas). What is the pressure inside the container?',
      options: ['$16\\text{ atm}$', '$25\\text{ atm}$', '$29\\text{ atm}$', '$30\\text{ atm}$'],
      correctIndex: 0,
      explanation:
        '$n = 9/18 = 0.5\\text{ mol}$, $T = 500 + 273 = 773\\text{ K}$. Dùng $R = 0.082\\text{ atm}\\cdot\\text{L/(mol}\\cdot\\text{K)}$: $p = \\dfrac{nRT}{V} = \\dfrac{0.5 \\times 0.082 \\times 773}{2.00} \\approx 15.85 \\approx 16\\text{ atm}$.',
    },
    {
      id: 'bkel-8',
      number: 8,
      topic: 'thermo',
      lo: 'Ex Ch.4',
      text: '(Exercise Cô Miền 1.4) Container A holds an ideal gas at $p_A = 5.0\\times 10^5\\text{ Pa}, T_A = 300\\text{ K}$. Container B has volume $V_B = 4V_A$ with the same gas at $p_B = 1.0\\times 10^5\\text{ Pa}, T_B = 400\\text{ K}$. The valve is opened while **each container maintains its own temperature**. What is the final equilibrium pressure?',
      options: ['$1.5\\times 10^5\\text{ Pa}$', '$2.0\\times 10^5\\text{ Pa}$', '$2.5\\times 10^5\\text{ Pa}$', '$3.0\\times 10^5\\text{ Pa}$'],
      correctIndex: 1,
      explanation:
        'Bảo toàn số mol: $n_A + n_B = n\'_A + n\'_B \\Rightarrow \\dfrac{p_A V_A}{T_A} + \\dfrac{p_B (4V_A)}{T_B} = p\\left(\\dfrac{V_A}{T_A} + \\dfrac{4V_A}{T_B}\\right) \\Rightarrow p = \\dfrac{5/300 + 4/400}{1/300 + 4/400}\\cdot 10^5 = \\dfrac{8/300}{4/300}\\cdot 10^5 = 2.0\\times 10^5\\text{ Pa}$.',
    },

    // === ELECTROSTATICS (Quiz Final 1 & Ex Ch.5) ===
    {
      id: 'bkel-9',
      number: 9,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'Particles 1 ($q_1$) and 2 ($q_2$) are on the $x$-axis at $x = a$ and $x = -2a$. For the net force on a third charged particle at the origin to be zero, $q_2$ must equal:',
      options: ['$2q_1$', '$4q_1$', '$-2q_1$', '$-4q_1$'],
      correctIndex: 1,
      explanation:
        'Vì gốc $O$ nằm giữa hai điện tích nên để hai lực ngược chiều nhau, $q_1$ và $q_2$ phải **cùng dấu**. Cân bằng độ lớn: $\\dfrac{|q_1|}{a^2} = \\dfrac{|q_2|}{(2a)^2} \\Rightarrow q_2 = 4q_1$.',
    },
    {
      id: 'bkel-10',
      number: 10,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'An electron moves from point $i$ to point $f$ in the **direction of a uniform electric field** $\\vec{E}$. During this displacement:',
      options: [
        'work done by the field is positive and potential energy increases',
        'work done by the field is negative and potential energy increases',
        'work done by the field is positive and potential energy decreases',
        'work done by the field is negative and potential energy decreases',
      ],
      correctIndex: 1,
      explanation:
        'Electron ($q < 0$) chịu lực $\\vec{F} = q\\vec{E}$ **ngược chiều** $\\vec{E}$ (ngược chiều dịch chuyển) $\\Rightarrow$ công lực điện $W < 0$, và thế năng $\\Delta U = -W > 0$ (tăng).',
    },
    {
      id: 'bkel-11',
      number: 11,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'The electric field in a region around the origin is given by $\\vec{E} = C(x\\vec{i} + y\\vec{j})$, where $C$ is a constant. The equipotential surfaces (mặt đẳng thế) in that region are:',
      options: [
        'concentric cylinders with axes along the $z$-axis',
        'concentric cylinders with axes along the $x$-axis',
        'concentric spheres centered at the origin',
        'planes parallel to the $xy$ plane',
      ],
      correctIndex: 0,
      explanation:
        '$V = -\\int \\vec{E}\\cdot d\\vec{r} = -\\dfrac{C}{2}(x^2 + y^2) + \\text{const}$. Mặt đẳng thế $V = \\text{const} \\Leftrightarrow x^2 + y^2 = R^2$ (không phụ thuộc $z$): các **mặt trụ đồng tâm** trục $Oz$.',
    },
    {
      id: 'bkel-12',
      number: 12,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'If the electric field is in the positive $x$ direction and has magnitude $E = Cx^2$, then the electric potential $V$ (with $V(0)=0$) is:',
      options: ['$2Cx$', '$-2Cx$', '$Cx^3/3$', '$-Cx^3/3$'],
      correctIndex: 3,
      explanation: '$V(x) = -\\int_0^x E_x\\,dx = -\\int_0^x Cx^2\\,dx = -\\dfrac{Cx^3}{3}$.',
    },
    {
      id: 'bkel-13',
      number: 13,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'A thin rubber rod with uniform linear charge density $\\lambda$ is shaped into a semicircle of center $O$ and radius $R$. A point charge $q_0$ is placed at $O$. The electric potential energy of $q_0$ is:',
      options: [
        '$U = \\dfrac{q_0\\lambda}{2\\varepsilon_0}$',
        '$U = \\dfrac{q_0\\lambda}{4\\varepsilon_0 R}$',
        '$U = \\dfrac{q_0\\lambda}{4\\varepsilon_0}$',
        '$U = \\dfrac{q_0\\lambda}{2\\varepsilon_0 R}$',
      ],
      correctIndex: 2,
      explanation:
        'Mọi điểm trên nửa vòng tròn đều cách $O$ một khoảng $R$. Điện thế tại $O$: $V = \\dfrac{k Q}{R} = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{\\lambda(\\pi R)}{R} = \\dfrac{\\lambda}{4\\varepsilon_0} \\Rightarrow U = q_0 V = \\dfrac{q_0\\lambda}{4\\varepsilon_0}$.',
    },
    {
      id: 'bkel-14',
      number: 14,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'Three identical point charges $q$ are placed at three vertices of a square of side $a$. The electric potential energy $U_e$ of the system is:',
      options: [
        '$k\\dfrac{q}{a}(4 + \\sqrt{2})$',
        '$k\\dfrac{q^2}{2a}(4 + \\sqrt{2})$',
        '$k\\dfrac{q}{2a}(4 + \\sqrt{2})$',
        '$k\\dfrac{q^2}{a}(4 + \\sqrt{2})$',
      ],
      correctIndex: 1,
      explanation:
        'Có 2 cặp cách nhau $a$ và 1 cặp trên đường chéo cách nhau $a\\sqrt{2}$: $U_e = 2\\dfrac{kq^2}{a} + \\dfrac{kq^2}{a\\sqrt{2}} = \\dfrac{kq^2}{a}\\left(2 + \\dfrac{\\sqrt{2}}{2}\\right) = k\\dfrac{q^2}{2a}(4 + \\sqrt{2})$.',
    },
    {
      id: 'bkel-15',
      number: 15,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'A point charge $q = 4\\times 10^{-9}\\text{ C}$ moves in an electric field. Its kinetic energy at $A$ and $B$ are $6\\times 10^{-7}\\text{ J}$ and $10.8\\times 10^{-7}\\text{ J}$ respectively. Knowing $V_A = 200\\text{ V}$, find $V_B$:',
      options: ['$18\\text{ V}$', '$70\\text{ V}$', '$80\\text{ V}$', '$800\\text{ V}$'],
      correctIndex: 2,
      explanation:
        'Bảo toàn cơ năng: $K_A + qV_A = K_B + qV_B \\Rightarrow V_B = V_A - \\dfrac{K_B - K_A}{q} = 200 - \\dfrac{4.8\\times 10^{-7}}{4\\times 10^{-9}} = 200 - 120 = 80\\text{ V}$.',
    },
    {
      id: 'bkel-16',
      number: 16,
      topic: 'electrostatics',
      lo: 'Ex Ch.5',
      text: '(Exercise Cô Miền 3.3) A proton ($+e$) is placed a distance $d/2$ directly above the center of a square of side $d$. What is the electric flux through the square?',
      options: [
        '$\\dfrac{e}{\\varepsilon_0}$',
        '$\\dfrac{e}{2\\varepsilon_0}$',
        '$\\dfrac{e}{4\\varepsilon_0}$',
        '$\\dfrac{e}{6\\varepsilon_0}$',
      ],
      correctIndex: 3,
      explanation:
        'Mẹo kinh điển: Xem hình vuông cạnh $d$ là **1 trong 6 mặt** của hình lập phương cạnh $d$ có proton nằm đúng tại tâm. Theo Gauss và tính đối xứng: $\\Phi_{\\text{1 mặt}} = \\dfrac{e}{6\\varepsilon_0} \\approx 3.01\\times 10^{-9}\\text{ N}\\cdot\\text{m}^2/\\text{C}$.',
    },
    {
      id: 'bkel-17',
      number: 17,
      topic: 'electrostatics',
      lo: 'Quiz F1',
      text: 'A particle with charge $Q = 5.00\\text{ }\\mu\\text{C}$ is located a small distance $\\delta$ immediately above the center of the flat face of a hemisphere of radius $R$. What is the electric flux through the **flat face** as $\\delta \\to 0$ (outward normal points downward into hemisphere)?',
      options: [
        '$+2.82\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
        '$-2.82\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
        '$0$',
        '$+5.65\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$',
      ],
      correctIndex: 1,
      explanation:
        'Khi $\\delta \\to 0$, đúng một nửa số đường sức từ $+Q$ đi **vào** mặt phẳng đáy của bán cầu (ngược pháp tuyến hướng ra ngoài): $\\Phi_{\\text{đáy}} = -\\dfrac{Q}{2\\varepsilon_0} = -\\dfrac{5\\times 10^{-6}}{2 \\times 8.85\\times 10^{-12}} \\approx -2.82\\times 10^5\\text{ N}\\cdot\\text{m}^2/\\text{C}$.',
    },

    // === MAGNETISM (Quiz Final 2 & Ex Ch.6 & Final 2018) ===
    {
      id: 'bkel-18',
      number: 18,
      topic: 'magnetism',
      lo: 'Quiz F2',
      text: 'A solid, infinitely-long conducting rod of radius $a = 15\\text{ cm}$ lies along the $z$-axis and carries $I = 30\\text{ A}$ uniformly in the $+z$ direction. Surrounded by a coaxial shell at $b = 30\\text{ cm}$ with $-I$. Find $B$ at distance $r = 10\\text{ cm}$ from the axis:',
      options: [
        '$2.67\\times 10^{-5}\\text{ T}$',
        '$3.52\\times 10^{-5}\\text{ T}$',
        '$4.80\\times 10^{-5}\\text{ T}$',
        '$6.15\\times 10^{-5}\\text{ T}$',
      ],
      correctIndex: 0,
      explanation:
        'Vì $r = 10\\text{ cm} < a = 15\\text{ cm}$, chỉ tính dòng trong lõi: $B = \\dfrac{\\mu_0 I r}{2\\pi a^2} = \\dfrac{2\\times 10^{-7} \\times 30 \\times 0.10}{0.15^2} = 2.67\\times 10^{-5}\\text{ T}$.',
    },
    {
      id: 'bkel-19',
      number: 19,
      topic: 'magnetism',
      lo: 'Quiz F2',
      text: 'With the coaxial rod in Question 18 ($I$ in $+z$ direction), what is the **direction** of the magnetic field $\\vec{B}$ at the point $(x = 0, y = 10\\text{ cm})$?',
      options: ['negative $x$ direction ($-\\vec{i}$)', 'negative $y$ direction ($-\\vec{j}$)', 'positive $y$ direction ($+\\vec{j}$)', 'positive $x$ direction ($+\\vec{i}$)'],
      correctIndex: 0,
      explanation:
        'Áp dụng quy tắc nắm tay phải: ngón cái hướng $+z$ (đi ra khỏi mặt giấy), các ngón tay cuộn ngược chiều kim đồng hồ. Tại điểm trên trục $+y$, tiếp tuyến đường tròn hướng sang trái (chiều $-x$).',
    },
    {
      id: 'bkel-20',
      number: 20,
      topic: 'magnetism',
      lo: 'Quiz F2',
      text: 'A cyclotron is designed to accelerate protons ($m_p = 1.67\\times 10^{-27}\\text{ kg}$) to a kinetic energy of $10\\text{ MeV}$, with radius $R = 1.20\\text{ m}$. The uniform magnetic field $B$ required is:',
      options: ['$3.33\\text{ T}$', '$1.09\\text{ T}$', '$0.38\\text{ T}$', '$0.17\\text{ T}$'],
      correctIndex: 2,
      explanation:
        '$K = 10\\text{ MeV} = 10\\times 10^6 \\times 1.6\\times 10^{-19} = 1.6\\times 10^{-12}\\text{ J}$. $B = \\dfrac{\\sqrt{2m_p K}}{eR} = \\dfrac{\\sqrt{2 \\times 1.67\\times 10^{-27} \\times 1.6\\times 10^{-12}}}{1.6\\times 10^{-19} \\times 1.20} \\approx 0.38\\text{ T}$.',
    },
    {
      id: 'bkel-21',
      number: 21,
      topic: 'magnetism',
      lo: 'Quiz F2',
      text: 'A solenoid is $3\\text{ cm}$ long and has radius $0.5\\text{ cm}$. It is wrapped with $500$ turns carrying $2\\text{ A}$. The magnetic field at the center of the solenoid is:',
      options: ['$9.9\\times 10^{-8}\\text{ T}$', '$1.3\\times 10^{-3}\\text{ T}$', '$4.2\\times 10^{-2}\\text{ T}$', '$16\\text{ T}$'],
      correctIndex: 2,
      explanation:
        '$B = \\mu_0 \\dfrac{N}{\\ell} I = 4\\pi\\times 10^{-7} \\times \\dfrac{500}{0.03} \\times 2 \\approx 4.19\\times 10^{-2} \\approx 4.2\\times 10^{-2}\\text{ T}$.',
    },
    {
      id: 'bkel-22',
      number: 22,
      topic: 'magnetism',
      lo: 'Final 2018',
      text: 'Three long vertical wires hang parallel. Wire 1 (left) carries $1.50\\text{ A}$ upward; Wire 2 ($10.0\\text{ cm}$ to the right) carries $4.00\\text{ A}$ downward. Where must Wire 3 be placed relative to Wire 1 so each wire experiences zero net force?',
      options: ['$6\\text{ cm}$ to the left of Wire 1', '$12\\text{ cm}$ to the left of Wire 1', '$6\\text{ cm}$ between Wire 1 & 2', '$24\\text{ cm}$ to the right of Wire 2'],
      correctIndex: 0,
      explanation:
        'Hai dòng 1 & 2 ngược chiều nên Wire 3 phải nằm **ngoài khoảng** và gần dây có dòng nhỏ hơn (bên trái Wire 1 một đoạn $x$). Cân bằng lực: $\\dfrac{I_1}{x} = \\dfrac{I_2}{x + 10} \\Rightarrow \\dfrac{1.5}{x} = \\dfrac{4}{x+10} \\Rightarrow x = 6\\text{ cm}$.',
    },
    {
      id: 'bkel-23',
      number: 23,
      topic: 'magnetism',
      lo: 'Final 2018',
      text: 'Calculate the self-induced emf in an air-core solenoid ($N = 300$ turns, $\\ell = 25\\text{ cm}$, cross-section $S = 4\\text{ cm}^2$) if the current is decreasing at a rate of $50\\text{ A/s}$:',
      options: ['$-8.05\\text{ mV}$', '$5.30\\text{ mV}$', '$13.05\\text{ mV}$', '$9.05\\text{ mV}$'],
      correctIndex: 3,
      explanation:
        '$L = \\dfrac{\\mu_0 N^2 S}{\\ell} = \\dfrac{4\\pi\\times 10^{-7} \\times 300^2 \\times 4\\times 10^{-4}}{0.25} \\approx 1.81\\times 10^{-4}\\text{ H}$. Vì dòng giảm ($dI/dt = -50\\text{ A/s}$): $\\varepsilon = -L\\dfrac{dI}{dt} = +9.05\\text{ mV}$.',
    },
    {
      id: 'bkel-24',
      number: 24,
      topic: 'magnetism',
      lo: 'Ex Ch.6',
      text: '(Exercise Cô Miền 1.8) A solenoid $1.30\\text{ m}$ long and $2.60\\text{ cm}$ in diameter carries $18.0\\text{ A}$. The magnetic field inside is $23.0\\text{ mT}$. Find the **total length of wire** forming the solenoid:',
      options: ['$54\\text{ m}$', '$108\\text{ m}$', '$216\\text{ m}$', '$320\\text{ m}$'],
      correctIndex: 1,
      explanation:
        'Số vòng $N = \\dfrac{B\\ell}{\\mu_0 I} = \\dfrac{0.023 \\times 1.30}{4\\pi\\times 10^{-7} \\times 18} \\approx 1322$ vòng. Chiều dài dây: $L_{\\text{dây}} = N \\cdot (\\pi d) = 1322 \\times \\pi \\times 0.026 \\approx 108\\text{ m}$.',
    },
    {
      id: 'bkel-25',
      number: 25,
      topic: 'magnetism',
      lo: 'Ex Ch.6',
      text: '(Exercise Cô Miền 4.4) A solenoid of diameter $2.50\\text{ cm}$, length $30.0\\text{ cm}$, $300$ turns carries $12.0\\text{ A}$. Calculate the magnetic flux through a circular disk of radius $5.00\\text{ cm}$ centered perpendicular to the solenoid axis:',
      options: ['$7.5\\times 10^{-6}\\text{ Wb}$', '$1.2\\times 10^{-4}\\text{ Wb}$', '$3.0\\times 10^{-5}\\text{ Wb}$', '$0$'],
      correctIndex: 0,
      explanation:
        'Bẫy rất hay gặp! Từ trường chỉ tồn tại **trong lòng solenoid** (bán kính $r_s = 1.25\\text{ cm}$), bên ngoài bằng 0. Do đó chỉ lấy diện tích tiết diện solenoid $S_s = \\pi r_s^2$: $B = \\mu_0(300/0.3)(12) = 0.01508\\text{ T} \\Rightarrow \\Phi = B \\cdot \\pi (0.0125)^2 \\approx 7.4\\times 10^{-6} \\approx 7.5\\times 10^{-6}\\text{ Wb}$.',
    },
  ],
};
