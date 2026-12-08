import { FormulaItem, TheoryTrap, TopicId } from '../types';

export const FORMULA_CHAPTER_META: Record<
  4 | 5 | 6 | 7 | 8,
  { chapter: 4 | 5 | 6 | 7 | 8; shortLabel: string; label: string; topic: TopicId }
> = {
  4: {
    chapter: 4,
    shortLabel: 'Ch.4: Khí lý tưởng',
    label: 'Chương 4: Khí lý tưởng & Thuyết động học phân tử',
    topic: 'thermo',
  },
  5: {
    chapter: 5,
    shortLabel: 'Ch.5: Nhiệt động lực học',
    label: 'Chương 5: Nguyên lý I & II Nhiệt động lực học',
    topic: 'thermo',
  },
  6: {
    chapter: 6,
    shortLabel: 'Ch.6: Điện trường tĩnh',
    label: 'Chương 6: Điện trường tĩnh & Điện thế',
    topic: 'electrostatics',
  },
  7: {
    chapter: 7,
    shortLabel: 'Ch.7: Vật dẫn & Điện môi',
    label: 'Chương 7: Vật dẫn, Tụ điện & Điện môi',
    topic: 'electrostatics',
  },
  8: {
    chapter: 8,
    shortLabel: 'Ch.8: Từ trường & CƯĐT',
    label: 'Chương 8: Từ trường tĩnh & Cảm ứng điện từ',
    topic: 'magnetism',
  },
};

export const FORMULAS: FormulaItem[] = [
  // ================= CHƯƠNG 4: KHÍ LÝ TƯỞNG & ĐỘNG HỌC PHÂN TỬ =================
  {
    id: 'th-1',
    topic: 'thermo',
    chapter: 4,
    subtopic: 'Khí lý tưởng & Phương trình trạng thái',
    title: 'Phương trình trạng thái khí lý tưởng & Khối lượng riêng',
    latex:
      'pV = nRT = \\frac{m}{M}RT = N k_B T \\quad \\Rightarrow \\quad p = n_0 k_B T, \\quad \\rho = \\frac{pM}{RT}',
    variables: [
      'p: áp suất (Pa); n₀ = N/V: mật độ phân tử (m⁻³)',
      'V: thể tích (m³); n: số mol (mol)',
      'M: khối lượng mol (kg/mol); ρ: khối lượng riêng (kg/m³)',
    ],
    tip: 'Luôn đổi T sang Kelvin (K = °C + 273) và M sang kg/mol (vd: O₂ là 0,032 kg/mol). Ở T = const, áp suất p tỉ lệ thuận với mật độ phân tử n₀.',
    frequency: 'high',
    examRefs: ['HK251 (Q1, Q14)', 'HK241 (Q1)', 'HK232-2231 (Q7)', 'HK212-1001 (Q3, Q7)', 'HK212-1002 (Q3)'],
  },
  {
    id: 'th-2',
    topic: 'thermo',
    chapter: 4,
    subtopic: 'Thuyết động học phân tử',
    title: 'Vận tốc phân tử (v_rms, v_p) & Động năng tịnh tiến trung bình',
    latex:
      'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\qquad v_p = \\sqrt{\\frac{2RT}{M}}, \\qquad \\bar{K}_{\\text{tịnh tiến}} = \\frac{3}{2} k_B T',
    variables: [
      'v_rms: vận tốc căn quân phương (m/s)',
      'v_p: vận tốc có xác suất lớn nhất (m/s), tăng khi T tăng',
      'K̄_tịnh tiến: động năng tịnh tiến trung bình của 1 phân tử (chỉ phụ thuộc T)',
    ],
    tip: 'Ở cùng nhiệt độ, tỉ số v_rms tỉ lệ nghịch với căn bậc hai khối lượng mol: v₁/v₂ = √(M₂/M₁).',
    frequency: 'high',
    examRefs: ['HK251 (Q2, Q14)', 'HK241 (Q2)', 'K23 (Q7)', 'HK212-1001 (Q9)', 'HK212-1002 (Q7, Q9)', '2018-EN (Q16)'],
  },
  {
    id: 'th-3',
    topic: 'thermo',
    chapter: 4,
    subtopic: 'Nội năng & Nhiệt dung mol',
    title: 'Nội năng, Nhiệt dung mol & Hệ số Poisson',
    latex:
      'U = \\frac{i}{2} nRT, \\quad C_V = \\frac{i}{2}R, \\quad C_p = C_V + R = \\frac{i+2}{2}R, \\quad \\gamma = \\frac{C_p}{C_V} = \\frac{i+2}{i}',
    variables: [
      'Đơn nguyên tử (He, Ar): i = 3 → C_V = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1,67',
      'Lưỡng nguyên tử (H₂, O₂, N₂): i = 5 → C_V = 5R/2, C_p = 7R/2, γ = 7/5 = 1,4',
      'Đa nguyên tử (CO₂, H₂O): i = 6 → C_V = 3R, C_p = 4R, γ = 4/3 ≈ 1,33',
    ],
    tip: 'Nội năng U chỉ phụ thuộc T (hàm trạng thái). Với khí lưỡng nguyên tử (i = 5), tổng động năng tịnh tiến K_tt = (3/2)nRT ⇒ U = (5/3)K_tt.',
    frequency: 'high',
    examRefs: ['HK251 (Q3, Q4)', 'HK241 (Q4, Q5)', 'HK232-2231 (Q9, Q11)', 'HK221-Ca3 (Q9)', 'HK191-Đ2 (Q20)'],
  },
  {
    id: 'th-9',
    topic: 'thermo',
    chapter: 4,
    subtopic: 'Bài toán 2 bình thông nhau',
    title: 'Mở van 2 bình chứa khí: Cách nhiệt vs. Giữ nhiệt độ riêng',
    latex:
      '\\begin{aligned} \\text{Hệ cách nhiệt hoàn toàn}:\\ & T_c = \\frac{n_1 T_1 + n_2 T_2}{n_1 + n_2} = \\frac{p_1 V_1 + p_2 V_2}{\\frac{p_1 V_1}{T_1} + \\frac{p_2 V_2}{T_2}} \\\\ \\text{Mỗi bình giữ } T_1, T_2 \\text{ riêng}:\\ & p_c = \\frac{\\frac{p_1 V_1}{T_1} + \\frac{p_2 V_2}{T_2}}{\\frac{V_1}{T_1} + \\frac{V_2}{T_2}} \\end{aligned}',
    variables: [
      'Hệ cách nhiệt: bảo toàn nội năng (U₁ + U₂ = U_c) và bảo toàn số mol',
      'Giữ nhiệt độ riêng từng bình: bảo toàn số mol (n₁ + n₂ = n\'₁ + n\'₂)',
    ],
    tip: 'Phân biệt kỹ đề cho hệ cách nhiệt hoàn toàn hay giữ nhiệt độ ở 2 bình không đổi nhờ điều hòa nhiệt độ riêng.',
    frequency: 'high',
    examRefs: ['HK221-Ca1 (Q4)', 'HK221-Ca3 (Q7)', 'HK201-Ca3 (Q14)', 'HK191-Đ3 (Q32)', 'HK181-Ca1 (Q18)'],
  },

  // ================= CHƯƠNG 5: NGUYÊN LÝ I & II NHIỆT ĐỘNG LỰC HỌC =================
  {
    id: 'th-4',
    topic: 'thermo',
    chapter: 5,
    subtopic: 'Nguyên lý I Nhiệt động lực học',
    title: 'Nguyên lý I Nhiệt động lực học',
    latex:
      '\\Delta U = Q - A_{\\text{sinh}} = Q + A_{\\text{nhận}} \\quad \\text{với } A_{\\text{sinh}} = \\int_{V_1}^{V_2} p\\,dV',
    variables: [
      'Q > 0: hệ nhận nhiệt; Q < 0: hệ tỏa nhiệt',
      'A_sinh > 0: khí giãn nở sinh công (dV > 0)',
      'Chu trình kín: ΔU = 0 ⇒ A_chu trình = Q_nhận - |Q_nhả| = diện tích trên giản đồ p-V',
    ],
    tip: 'Chu trình đi theo chiều kim đồng hồ trên p-V là động cơ (A_sinh > 0); ngược chiều là máy lạnh (A_sinh < 0).',
    frequency: 'high',
    examRefs: ['HK251 (Q4, Q5)', 'HK241 (Q5, Q7)', 'HK232-2231 (Q1, Q13)', 'HK212-1002 (Q2)', 'HK221-Ca1 (Q6)'],
  },
  {
    id: 'th-5',
    topic: 'thermo',
    chapter: 5,
    subtopic: 'Các đẳng quá trình',
    title: 'Công & Nhiệt trong 4 quá trình đặc biệt',
    latex:
      '\\begin{aligned} \\text{Đẳng tích } (V=\\text{const}):\\ & A=0,\\ Q=\\Delta U=nC_V\\Delta T \\\\ \\text{Đẳng áp } (p=\\text{const}):\\ & A=p\\Delta V=nR\\Delta T,\\ Q=nC_p\\Delta T \\\\ \\text{Đẳng nhiệt } (T=\\text{const}):\\ & \\Delta U=0,\\ Q=A=nRT\\ln\\frac{V_2}{V_1}=nRT\\ln\\frac{p_1}{p_2} \\\\ \\text{Đoạn nhiệt } (Q=0):\\ & A=-\\Delta U=-nC_V(T_2-T_1) \\end{aligned}',
    variables: [
      'Phương trình Poisson đoạn nhiệt thuận nghịch: pV^γ = const, TV^(γ-1) = const, T^γ p^(1-γ) = const',
    ],
    tip: 'Khi giãn nở đoạn nhiệt, khí sinh công nhờ giảm nội năng nên nhiệt độ luôn giảm.',
    frequency: 'high',
    examRefs: ['HK251 (Q3, Q12)', 'HK241 (Q3, Q6)', 'HK232-2231 (Q3, Q8, Q10)', 'HK212-1001 (Q18, Q23)', 'HK201-Ca2 (Q19)'],
  },
  {
    id: 'th-6',
    topic: 'thermo',
    chapter: 5,
    subtopic: 'Nguyên lý II & Máy nhiệt',
    title: 'Hiệu suất động cơ & Chu trình Carnot',
    latex:
      '\\eta = \\frac{A}{Q_1} = 1 - \\frac{|Q_2|}{Q_1} \\le \\eta_{\\text{Carnot}} = 1 - \\frac{T_2}{T_1}',
    variables: [
      'T₁: nhiệt độ nguồn nóng (K)',
      'T₂: nhiệt độ nguồn lạnh (K)',
      'Q₁: nhiệt nhận từ nguồn nóng; |Q₂|: nhiệt nhả cho nguồn lạnh',
    ],
    tip: 'Hiệu suất Carnot chỉ phụ thuộc T₁, T₂ (tính bằng Kelvin!), không phụ thuộc bản chất khí.',
    frequency: 'high',
    examRefs: ['HK251 (Q6)', 'HK241 (Q7, Q11)', 'HK232-2231 (Q6)', 'HK212-1002 (Q5, Q8)', 'HK161-EN (P1)'],
  },
  {
    id: 'th-7',
    topic: 'thermo',
    chapter: 5,
    subtopic: 'Nguyên lý II & Máy nhiệt',
    title: 'Hệ số làm lạnh (Máy lạnh) & Máy bơm nhiệt',
    latex:
      '\\varepsilon_{\\text{lạnh}} = \\frac{|Q_2|}{A} \\le \\frac{T_2}{T_1 - T_2}, \\qquad K_{\\text{bơm nhiệt}} = \\frac{|Q_1|}{A} \\le \\frac{T_1}{T_1 - T_2} = \\varepsilon_{\\text{lạnh}} + 1',
    variables: [
      'Máy lạnh lấy nhiệt Q₂ từ phòng lạnh (T₂)',
      'Máy bơm nhiệt đưa nhiệt Q₁ vào phòng ấm (T₁)',
    ],
    tip: 'Phân biệt kỹ đề hỏi "máy lạnh" (tử số là T₂) hay "máy bơm nhiệt/sưởi ấm" (tử số là T₁).',
    frequency: 'high',
    examRefs: ['HK251 (Q7)', 'K23 (Q23)', 'HK232-2231 (Q12)', 'HK212-1001 (Q10)', 'HK212-1002 (Q10)', 'HK201-Ca2 (Q35)'],
  },
  {
    id: 'th-8',
    topic: 'thermo',
    chapter: 5,
    subtopic: 'Entropy',
    title: 'Độ biến thiên Entropy',
    latex:
      '\\Delta S = \\int_1^2 \\frac{\\delta Q_{\\text{tn}}}{T} = n C_V \\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = n C_p \\ln\\frac{T_2}{T_1} - nR\\ln\\frac{p_2}{p_1}',
    variables: [
      'Giãn nở đẳng nhiệt / giãn nở tự do vào chân không: ΔS = nR ln(V₂/V₁)',
      'Làm nóng chất rắn/lỏng: ΔS = mc ln(T₂/T₁)',
      'Chuyển pha ở nhiệt độ T không đổi: ΔS = ±mL / T',
    ],
    tip: 'Entropy là hàm trạng thái! Giãn nở tự do vào chân không tuy Q = 0 nhưng không thuận nghịch nên ΔS = nR ln(V₂/V₁) > 0.',
    frequency: 'high',
    examRefs: ['HK251 (Q8, Q13)', 'HK241 (Q8, Q12)', 'K23 (Q3)', 'HK232-2231 (Q4)', 'HK212-1001 (Q4)', 'HK212-1002 (Q4)'],
  },

  // ================= CHƯƠNG 6: ĐIỆN TRƯỜNG TĨNH =================
  {
    id: 'el-1',
    topic: 'electrostatics',
    chapter: 6,
    subtopic: 'Định luật Coulomb & Điện trường',
    title: 'Lực Coulomb & Cường độ điện trường điểm',
    latex:
      'F = k\\frac{|q_1 q_2|}{\\varepsilon r^2}, \\qquad E = k\\frac{|q|}{\\varepsilon r^2}, \\qquad \\vec{F} = q\\vec{E}',
    variables: [
      'k = 1/(4πε₀) = 9×10⁹ N·m²/C²',
      'ε: hằng số điện môi (chân không / không khí: ε = 1)',
    ],
    tip: 'Hai quả cầu kim loại giống nhau tiếp xúc rồi tách ra sẽ có điện tích bằng nhau: q\' = (q₁ + q₂)/2.',
    frequency: 'high',
    examRefs: ['HK251 (Q15)', 'HK241 (Q15, Q22)', 'HK221-Ca2 (Q18)', 'HK212 (Q9)', 'HK212-1001 (Q22)'],
  },
  {
    id: 'el-2',
    topic: 'electrostatics',
    chapter: 6,
    subtopic: 'Điện trường phân bố liên tục',
    title: 'Các công thức điện trường phân bố liên tục hay thi',
    latex:
      '\\begin{aligned} \\text{Cung tròn tâm } O\\ (\\text{góc } \\alpha):\\ & E = \\frac{2k\\lambda}{R}\\sin\\frac{\\alpha}{2} \\xrightarrow{\\text{nửa vòng}} E = \\frac{2k\\lambda}{R} = \\frac{2kQ}{\\pi R^2} \\\\ \\text{Trên trục vòng tròn bán kính } R:\\ & E = \\frac{k Q x}{(R^2 + x^2)^{3/2}} \\\\ \\text{Thanh dài } L\\text{ (trên trục, cách đầu gần } b):\\ & E = \\frac{k Q}{b(b+L)} \\\\ \\text{Dây thẳng dài vô hạn}:\\ & E = \\frac{|\\lambda|}{2\\pi\\varepsilon\\varepsilon_0 r} = \\frac{2k|\\lambda|}{\\varepsilon r} \\\\ \\text{Mặt phẳng rộng vô hạn}:\\ & E = \\frac{|\\sigma|}{2\\varepsilon\\varepsilon_0} \\quad (\\text{2 mặt trái dấu: } E_{\\text{giữa}} = \\frac{\\sigma}{\\varepsilon\\varepsilon_0}) \\end{aligned}',
    variables: [
      'λ = Q/L: mật độ điện dài (C/m)',
      'σ = Q/S: mật độ điện mặt (C/m²)',
    ],
    tip: 'Thuộc công thức thanh trên trục E = kQ/[b(b+L)] và nửa vòng tròn E = 2kλ/R giúp giải trong 15 giây.',
    frequency: 'high',
    examRefs: ['HK251 (Q23, Q26)', 'HK241 (Q16, Q17)', 'HK232-2231 (Q19, Q23)', 'HK212-1002 (Q18, Q29)', 'HK192-EN (P2)'],
  },
  {
    id: 'el-3',
    topic: 'electrostatics',
    chapter: 6,
    subtopic: 'Định lý Gauss',
    title: 'Định lý Gauss, Thông lượng điện & Phân bố E(r) quả cầu',
    latex:
      '\\Phi_E = \\oint_S \\vec{E}\\cdot d\\vec{S} = \\frac{\\sum q_{\\text{trong}}}{\\varepsilon\\varepsilon_0}, \\qquad \\Phi_{\\text{1 mặt lập phương (q ở tâm)}} = \\frac{q}{6\\varepsilon\\varepsilon_0}',
    variables: [
      'Mặt phẳng diện tích S trong điện trường đều: Φ_E = E⃗·S⃗ = E S cosθ',
      'Quả cầu dẫn điện / vỏ cầu (bán kính R): E_trong = 0; E_ngoài = k|Q|/r²',
      'Quả cầu cách điện đặc tích điện đều (ρ = const): E_trong = k|Q|r/R³ = ρr/(3ε₀); E_ngoài = k|Q|/r²',
      'Mật độ không đều: ρ = ar ⇒ E_trong ∝ r²; ρ = a/r ⇒ E_trong = const',
    ],
    tip: 'Rất hay ra câu hỏi đồ thị E(r)! Nhớ phân biệt quả cầu dẫn điện (kim loại) hay cách điện (điện môi) và kiểm tra ρ có phụ thuộc r hay không.',
    frequency: 'high',
    examRefs: ['HK241 (Q20)', 'HK232-2231 (Q21, Q29)', 'HK212-1001 (Q16, Q21)', 'HK171-Ca1 (Q21, Q23)', 'HK171-Ca2 (Q20)', 'HK161-EN (P2)'],
  },
  {
    id: 'el-4',
    topic: 'electrostatics',
    chapter: 6,
    subtopic: 'Điện thế & Thế năng tĩnh điện',
    title: 'Điện thế, Thế năng hệ điện tích & Liên hệ E = -∇V',
    latex:
      'V = k\\frac{q}{\\varepsilon r}, \\quad A_{MN} = q(V_M - V_N), \\quad \\vec{E} = -\\nabla V, \\quad U_e = \\sum_{i<j} k\\frac{q_i q_j}{\\varepsilon r_{ij}}',
    variables: [
      'Điện trường đều: V_A - V_B = E⃗ · AB⃗ = E · d_AB',
      'Thành phần vector E⃗: E_x = -∂V/∂x, E_y = -∂V/∂y, E_z = -∂V/∂z',
      'Hạt tăng tốc từ nghỉ qua hiệu điện thế U: ½mv² = |q|U',
    ],
    tip: 'Công di chuyển điện tích trên mặt đẳng thế luôn bằng 0. Đừng quên dấu trừ khi đạo hàm E_x = -∂V/∂x!',
    frequency: 'high',
    examRefs: ['HK251 (Q17, Q20)', 'HK241 (Q19, Q24, Q36)', 'HK212-1002 (Q22, Q25)', 'HK191-Đ1 (Q19)', '2018-EN (P2)'],
  },
  {
    id: 'el-4b',
    topic: 'electrostatics',
    chapter: 6,
    subtopic: 'Lưỡng cực điện',
    title: 'Moment lưỡng cực điện & Tác dụng của điện trường đều',
    latex:
      '\\vec{p}_e = q\\vec{\\ell} \\ (\\text{từ } -q \\text{ sang } +q), \\qquad \\vec{\\tau} = \\vec{p}_e \\times \\vec{E}, \\qquad A = p_e E (\\cos\\theta_1 - \\cos\\theta_2)',
    variables: [
      'ℓ⃗: vector nối từ điện tích âm (-q) đến điện tích dương (+q)',
      'τ = p_e E sinθ: độ lớn moment lực quay lưỡng cực về hướng song song E⃗',
    ],
    tip: 'Chú ý cực hay bẫy chiều vector p⃗_e: hướng từ ÂM sang DƯƠNG (ngược chiều đường sức điện trường bên trong lưỡng cực).',
    frequency: 'medium',
    examRefs: ['HK201-Ca1 (Q27)', 'HK201-Ca2 (Q24)', 'HK201-Ca3 (Q28)', 'HK191-Đ1 (Q17)', 'HK181-Ca1 (Q17, Q29)'],
  },

  // ================= CHƯƠNG 7: VẬT DẪN, TỤ ĐIỆN & ĐIỆN MÔI =================
  {
    id: 'el-5',
    topic: 'electrostatics',
    chapter: 7,
    subtopic: 'Vật dẫn cân bằng tĩnh điện',
    title: 'Vật dẫn cân bằng tĩnh điện & Hai quả cầu nối dây',
    latex:
      '\\vec{E}_{\\text{trong}} = \\vec{0}, \\quad V = \\text{const}, \\quad \\frac{Q_1}{R_1} = \\frac{Q_2}{R_2} \\Rightarrow Q_1 = Q\\frac{R_1}{R_1+R_2}',
    variables: [
      'Điện tích chỉ phân bố trên bề mặt ngoài vật dẫn; E vuông góc bề mặt',
      'Hai quả cầu xa nhau nối dây: V₁ = V₂ ⇒ Q tỉ lệ thuận với bán kính R',
      'Vỏ cầu dẫn / khoang rỗng chứa q: q_mặt trong = -q_tâm; q_mặt ngoài = q_vỏ + q_tâm',
    ],
    tip: 'Khi đặt điện tích q vào khoang rỗng của vật dẫn cô lập có tổng điện tích Q_vật, mặt trong cảm ứng -q còn mặt ngoài mang Q_vật + q.',
    frequency: 'high',
    examRefs: ['HK251 (Q21)', 'HK241 (Q21, Q23)', 'K23 (Q13)', 'HK232-2231 (Q16, Q18, Q36)', 'HK221-Ca1 (Q28)', 'HK212 (Q13)'],
  },
  {
    id: 'el-6',
    topic: 'electrostatics',
    chapter: 7,
    subtopic: 'Tụ điện & Năng lượng điện trường',
    title: 'Tụ điện & Năng lượng điện trường',
    latex:
      'C_{\\text{phẳng}} = \\frac{\\varepsilon\\varepsilon_0 S}{d}, \\quad W = \\frac{1}{2}CU^2 = \\frac{Q^2}{2C}, \\quad w_e = \\frac{1}{2}\\varepsilon\\varepsilon_0 E^2, \\quad W_{\\text{ngoài}} = \\frac{k Q^2}{2R}',
    variables: [
      'Ngắt nguồn rồi đưa điện môi vào: Q = const, C tăng ε lần; U, E, W giảm ε lần',
      'Giữ nguồn nối rồi đưa điện môi vào: U = const; C, Q, W tăng ε lần; E không đổi',
      'w_e: mật độ năng lượng điện trường (J/m³), phụ thuộc hằng số điện môi ε',
    ],
    tip: 'Năng lượng điện trường bên ngoài mặt cầu/quả cầu tích điện Q bán kính R trong không khí là W_ngoài = kQ²/(2R).',
    frequency: 'high',
    examRefs: ['HK212 (Q20)', 'HK201-Ca1 (Q5)', 'HK201-Ca2 (Q16, Q40)', 'HK191-Đ2 (Q24)', 'HK181-Ca1 (Q1)', '2018-EN (Q20)'],
  },
  {
    id: 'el-7',
    topic: 'electrostatics',
    chapter: 7,
    subtopic: 'Điện môi & Phân cực điện môi',
    title: 'Vector phân cực điện môi, Điện cảm & Điện tích liên kết',
    latex:
      '\\vec{P}_e = \\varepsilon_0 \\chi_e \\vec{E} = \\vec{D} - \\varepsilon_0\\vec{E}, \\quad \\vec{D} = \\varepsilon\\varepsilon_0\\vec{E}, \\quad \\sigma\' = \\vec{P}_e \\cdot \\vec{n} = \\frac{\\varepsilon - 1}{\\varepsilon}\\sigma',
    variables: [
      'P⃗_e: vector phân cực điện môi (C/m²); χ_e = ε - 1: hệ số cảm điện của điện môi',
      'D⃗: vector điện cảm (C/m²)',
      'σ\': mật độ điện tích mặt liên kết trên mặt giới hạn (n⃗ là pháp tuyến ngoài)',
    ],
    tip: 'Khi nhúng hệ vào điện môi có hằng số ε làm lực tương tác giảm ε lần, nhớ ngay hệ số cảm điện χ_e = ε - 1.',
    frequency: 'medium',
    examRefs: ['HK201-Ca1 (Q38)', 'HK201-Ca2 (Q7)', 'HK201-Ca3 (Q25)', 'HK191-Đ1 (Q18)', 'HK191-Đ2 (Q29)', 'HK191-Đ3 (Q23)'],
  },

  // ================= CHƯƠNG 8: TỪ TRƯỜNG TĨNH & CẢM ỨNG ĐIỆN TỪ =================
  {
    id: 'mg-1',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Định luật Biot-Savart',
    title: 'Cảm ứng từ của các dòng điện cơ bản',
    latex:
      '\\begin{aligned} \\text{Dây thẳng dài vô hạn}:\\ & B = \\frac{\\mu_0 I}{2\\pi r} \\\\ \\text{Đoạn dây thẳng hữu hạn}:\\ & B = \\frac{\\mu_0 I}{4\\pi d}(\\cos\\theta_1 - \\cos\\theta_2) \\\\ \\text{Tâm vòng tròn (N vòng)}:\\ & B = \\frac{\\mu_0 N I}{2R} \\quad \\text{(Cung góc } \\alpha:\\ B = \\frac{\\mu_0 I \\alpha}{4\\pi R}\\text{)} \\\\ \\text{Tâm hình vuông cạnh } a:\\ & B = \\frac{2\\sqrt{2}\\,\\mu_0 I}{\\pi a} \\end{aligned}',
    variables: [
      'μ₀ = 4π×10⁻⁷ T·m/A',
      'Điểm nằm trên đường kéo dài của đoạn dây thẳng ⇒ B = 0',
    ],
    tip: 'Nếu giữ nguyên chiều dài dây và uốn từ 1 vòng thành N vòng sát nhau: R giảm N lần, số vòng tăng N lần ⇒ B tăng N² lần!',
    frequency: 'high',
    examRefs: ['HK251 (Q29, Q30)', 'HK241 (Q28)', 'K23 (Q15)', 'HK232-2231 (Q30)', 'HK212-1001 (Q27, Q40)', 'HK191-Đ3 (Q38)'],
  },
  {
    id: 'mg-2',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Định lý Ampère & Dây trụ',
    title: 'Định lý Ampère, Dây trụ đặc & Cáp đồng trục',
    latex:
      '\\oint_C \\vec{B}\\cdot d\\vec{\\ell} = \\mu_0 \\sum I_{\\text{xuyên qua}}, \\qquad B_{\\text{trụ đặc } (r<R)} = \\frac{\\mu_0 I r}{2\\pi R^2}',
    variables: [
      'Ngoài dây trụ đặc (r > R): B = μ₀ I / (2πr)',
      'Cáp đồng trục (lõi mang I, vỏ ngược chiều -I): vùng r > b ⇒ B = 0!',
      'Mật độ dòng không đều J = br^k: tính dòng trong bán kính r bằng I_in = ∫₀ʳ J(r\')·2πr\' dr\'',
    ],
    tip: 'Với cáp đồng trục hai dòng ngược chiều có cùng độ lớn I, ngoài vỏ (r > b) từ trường triệt tiêu hoàn toàn (B = 0).',
    frequency: 'high',
    examRefs: ['HK251 (Q36, Q37)', 'HK241 (Q33)', 'HK232-2231 (Q33)', 'HK212-1001 (Q39)', 'HK212 (Q16)', 'HK171-Ca1 (Q32)'],
  },
  {
    id: 'mg-2b',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Solenoid & Hình xuyến',
    title: 'Ống dây Solenoid, Hình xuyến (Toroid) & Chiều dài dây quấn',
    latex:
      'B_{\\text{solenoid}} = \\mu_0 n I = \\mu_0 \\frac{N}{\\ell} I, \\qquad L_{\\text{dây}} = N(\\pi d) = \\frac{B\\ell}{\\mu_0 I}\\cdot \\pi d, \\qquad B_{\\text{toroid}} = \\frac{\\mu_0 N I}{2\\pi r}',
    variables: [
      'n = N/ℓ: mật độ vòng dây trên 1 đơn vị dài (vòng/m); bên ngoài solenoid lý tưởng B = 0',
      'd: đường kính ống dây solenoid; ℓ: chiều dài ống dây; L_dây: chiều dài sợi dây đồng quấn ống',
      'r: khoảng cách từ tâm cuộn dây hình xuyến đến điểm xét bên trong lõi',
    ],
    tip: 'Đề thi tiếng Anh rất hay hỏi chiều dài dây quấn solenoid: suy ra số vòng N = Bℓ/(μ₀I) rồi nhân chu vi 1 vòng (πd).',
    frequency: 'high',
    examRefs: ['HK251 (Q35)', 'HK241 (Q30)', 'HK232-2231 (Q27)', 'HK212-1001 (Q28, Q38)', 'HK212-1002 (Q38)', 'HK192-EN (Q19)'],
  },
  {
    id: 'mg-3',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Lực Lorentz & Bộ lọc vận tốc',
    title: 'Lực Lorentz, Quỹ đạo tròn, Cyclotron & Bộ lọc vận tốc',
    latex:
      '\\vec{F}_L = q(\\vec{v}\\times\\vec{B}), \\quad R = \\frac{mv}{|q|B} = \\frac{\\sqrt{2mK}}{|q|B}, \\quad T = \\frac{2\\pi m}{|q|B}, \\quad v_{\\text{lọc}} = \\frac{E}{B}',
    variables: [
      'Lực từ luôn vuông góc vận tốc ⇒ KHÔNG SINH CÔNG ⇒ động năng K không đổi!',
      'v⃗ ⊥ B⃗: quỹ đạo tròn đều; v⃗ hợp góc α ≠ 0, 90°: đường xoắn ốc',
      'Bộ lọc vận tốc (F⃗_điện + F⃗_từ = 0 khi v⃗ ⊥ E⃗ ⊥ B⃗): qE = |q|vB ⇒ v = E/B',
    ],
    tip: 'Chu kỳ T không phụ thuộc vận tốc! Để hạt bay thẳng không lệch qua bộ lọc vận tốc cần E⃗ = -v⃗ × B⃗ (cân bằng lực điện và lực từ).',
    frequency: 'high',
    examRefs: ['HK251 (Q32, Q34, Q39)', 'HK241 (Q31)', 'HK232-2231 (Q15, Q31, Q38)', 'HK212-1001 (Q15, Q36)', 'HK191-Đ2 (Q1)'],
  },
  {
    id: 'mg-4',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Lực Ampère & Moment từ',
    title: 'Lực Ampère, Hai dây song song & Moment lực từ',
    latex:
      '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}, \\quad F_{\\text{dây}} = I\\ell B\\sin\\alpha, \\quad p_m = N I S, \\quad \\vec{\\tau} = \\vec{p}_m \\times \\vec{B}, \\quad \\tau_{\\max} = N I S B',
    variables: [
      'Hai dòng song song CÙNG chiều ⇒ HÚT nhau; NGƯỢC chiều ⇒ ĐẨY nhau',
      'Khung dây kín trong từ trường đều: tổng lực F = 0, moment lực τ = NISB sinθ (θ = ∠ (n⃗, B⃗))',
      'Công lực từ khi quay khung dây: A = I(Φ₂ - Φ₁) = p_m B (cosθ₁ - cosθ₂)',
    ],
    tip: 'Mặt khung song song B⃗ ⇒ pháp tuyến n⃗ ⊥ B⃗ (θ = 90°) ⇒ moment lực τ đạt CỰC ĐẠI!',
    frequency: 'high',
    examRefs: ['HK251 (Q28, Q33, Q40)', 'HK241 (Q35, Q40)', 'HK232-2231 (Q14, Q26)', 'HK212-1001 (Q26)', 'HK191-Đ2 (Q27)', 'HK192-EN (P3)'],
  },
  {
    id: 'mg-5',
    topic: 'magnetism',
    chapter: 8,
    subtopic: 'Cảm ứng điện từ & Tự cảm',
    title: 'Định luật Faraday, Thanh chuyển động, Tự cảm & Gauss từ',
    latex:
      '\\Phi_m = \\int \\vec{B}\\cdot d\\vec{S}, \\quad \\mathcal{E}_c = -N\\frac{d\\Phi_m}{dt}, \\quad |\\mathcal{E}_{\\text{thanh}}| = B L v, \\quad L_{\\text{solenoid}} = \\mu_0 n^2 V = \\frac{\\mu_0 N^2 S}{\\ell}',
    variables: [
      'Đĩa kim loại quay quanh trục trong từ trường đều ⊥ đĩa: |E_đĩa| = ½ B ω R²',
      'Suất điện động tự cảm: ε_tc = -L (dI/dt); mạch RL đảo khóa tắt dần: I(t) = I₀ e^{-(R+r)t/L}',
      'Định lý Gauss cho từ trường: ∮ B⃗·dS⃗ = 0 (mọi mặt kín đều có từ thông bằng 0)',
    ],
    tip: 'Từ thông của solenoid xuyên qua vòng dây/đĩa tròn lớn hơn chỉ tính trên tiết diện solenoid (S = πr_solenoid²)!',
    frequency: 'high',
    examRefs: ['HK232-2231 (Q35)', 'HK221-Ca1 (Q32)', 'HK191-Đ1 (Q23)', 'HK191-Đ2 (Q14)', 'HK181-Ca1 (Q7)', 'HK171-Ca2 (Q31)', '2019-EN (Q13)'],
  },
];

export const THEORY_TRAPS: TheoryTrap[] = [
  {
    id: 'trap-1',
    topic: 'thermo',
    statement: '“Nguyên lý I Nhiệt động lực học chỉ áp dụng cho khí lý tưởng.”',
    truth: 'SAI! Nguyên lý I là định luật bảo toàn năng lượng, đúng cho MỌI vật (rắn, lỏng, khí) và mọi quá trình.',
    examRef: 'HK232-2231 (Q13), HK221-Ca1 (Q6), HK191-Đ1 (Q33)',
  },
  {
    id: 'trap-2',
    topic: 'thermo',
    statement: '“Khí lý tưởng giãn nở tự do vào chân không (bình cách nhiệt) có ΔS = 0 vì Q = 0.”',
    truth: 'SAI! Quá trình giãn nở tự do là KHÔNG thuận nghịch nên không dùng Q/T được. Thực tế T không đổi nên ΔS = nR ln(V₂/V₁) > 0.',
    examRef: 'HK251 (Q8)',
  },
  {
    id: 'trap-3',
    topic: 'thermo',
    statement: '“Phòng kín bật máy lạnh làm entropy không khí giảm là vi phạm Nguyên lý II.”',
    truth: 'SAI! Không khí trong phòng KHÔNG phải hệ cô lập (có máy lạnh trao đổi công và xả nhiệt ra ngoài). Tổng entropy (phòng + môi trường) vẫn tăng.',
    examRef: 'HK232-2231 (Q5), HK201-Ca3 (Q6), HK171-Ca2 (Q6)',
  },
  {
    id: 'trap-4',
    topic: 'thermo',
    statement: '“Khi nhiệt độ tăng, vận tốc có xác suất lớn nhất v_p của phân tử khí giảm.”',
    truth: 'SAI! v_p = √(2RT/M) tăng khi T tăng (đỉnh phân bố Maxwell dịch sang phải và hạ thấp xuống).',
    examRef: 'HK251 (Q14)',
  },
  {
    id: 'trap-5',
    topic: 'electrostatics',
    statement: '“Điện tích dương luôn chuyển động dọc theo đường sức điện.”',
    truth: 'SAI! Đường sức điện cho biết hướng của LỰC (gia tốc), không phải quỹ đạo. Đường sức điện tĩnh cũng không bao giờ khép kín.',
    examRef: 'HK251 (Q22), HK232-2231 (Q20), HK212 (Q3)',
  },
  {
    id: 'trap-6',
    topic: 'electrostatics',
    statement: '“Chạm vật kim loại dương A vào vật trung hòa B thì điện tích dương chạy từ A sang B.”',
    truth: 'SAI! Trong kim loại chỉ có ELECTRON tự do (điện tích âm) di chuyển: electron chạy từ B sang A cho đến khi điện thế V_A = V_B.',
    examRef: 'HK221-Ca1 (Q17), HK191-Đ1 (Q30)',
  },
  {
    id: 'trap-7',
    topic: 'electrostatics',
    statement: '“Điện dung tụ điện phụ thuộc vào hiệu điện thế áp lên tụ.”',
    truth: 'SAI! Điện dung C chỉ phụ thuộc hình dạng, kích thước bản tụ và chất điện môi giữa hai bản, KHÔNG phụ thuộc Q hay U.',
    examRef: 'HK191-Đ2 (Q17), HK191-Đ3 (Q34)',
  },
  {
    id: 'trap-8',
    topic: 'magnetism',
    statement: '“Lực từ làm thay đổi động năng của hạt mang điện khi bay vào từ trường không đều.”',
    truth: 'SAI! Dù từ trường đều hay không đều, lực Lorentz F⃗ = q(v⃗×B⃗) luôn vuông góc với v⃗ nên KHÔNG sinh công ⇒ động năng luôn BẢO TOÀN.',
    examRef: 'HK232-2231 (Q32), HK221-Ca3 (Q32), HK212 (Q11)',
  },
  {
    id: 'trap-9',
    topic: 'magnetism',
    statement: '“Từ thông qua một mặt kín khác 0 nếu bên trong chứa nam châm hoặc dòng điện.”',
    truth: 'SAI! Định lý Gauss cho từ trường khẳng định ∮ B⃗·dS⃗ = 0 với MỌI mặt kín và MỌI từ trường vì đường sức từ luôn khép kín.',
    examRef: 'HK232-2231 (Q35), HK221-Ca1 (Q29), HK221-Ca2 (Q34)',
  },
  {
    id: 'trap-10',
    topic: 'magnetism',
    statement: '“Mặt phẳng khung dây song song với B⃗ thì moment lực từ bằng 0.”',
    truth: 'SAI! Khi mặt phẳng khung song song B⃗ thì pháp tuyến n⃗ vuông góc B⃗ (θ = 90°) ⇒ τ = NISB sin90° đạt CỰC ĐẠI! Ngược lại, mặt phẳng vuông góc B⃗ thì τ = 0.',
    examRef: 'HK251 (Q33), HK241 (Q35)',
  },
];
