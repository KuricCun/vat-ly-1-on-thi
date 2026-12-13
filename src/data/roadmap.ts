import { RoadmapDay, RoadmapTier } from '../types';

export const ROADMAP_TIER_META: Record<
  RoadmapTier,
  { label: string; description: string; badgeClass: string }
> = {
  tier1: {
    label: 'Mốc 5.0đ — Chống liệt',
    description: 'Nắm chắc công thức cốt lõi, quy ước dấu Nhiệt & bài tập nền tảng SBT Chương 4–5.',
    badgeClass:
      'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
  },
  tier2: {
    label: 'Mốc 6.5–7.5đ — Cốt lõi SBT & Dạng hay ra',
    description: 'Quét sạch bài trọng tâm SBT Ch.5–8, chống bẫy L.O.1 và thuật ngữ OISP.',
    badgeClass:
      'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
  },
  tier3: {
    label: 'Mốc 8.0đ+ — Thi thử bấm giờ & Tự luận',
    description: 'Thi thử áp lực thời gian 75 phút, giải tự luận chuẩn trình bày & đề HK221/241/251.',
    badgeClass:
      'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
  },
};

export const ROADMAP_DAYS: RoadmapDay[] = [
  {
    day: 1,
    tier: 'tier1',
    title: 'Khí lý tưởng & Động học phân tử (Ch. 4)',
    goal: 'Nắm vững phương trình trạng thái, bậc tự do i và các loại vận tốc phân tử.',
    estHours: '2.5 – 3 giờ',
    tasks: [
      {
        id: 'd1-t1',
        title: 'Học công thức nền tảng Chương 4',
        detail:
          'Nắm chắc $pV = nRT$, $p = nk_BT$, bậc tự do $i$ ($3, 5, 6$), nội năng $U = \\frac{i}{2}nRT$ và $v_{\\text{rms}}, \\bar{v}, v_p$.',
        targetTab: 'formulas',
        audience: 'all',
      },
      {
        id: 'd1-t2',
        title: 'Giải SBT Ch.4: Phương trình trạng thái (19 bài)',
        detail:
          'Hoàn thành nhóm bài 1, 6, 12, 14, 16, 21, 23–26, 29–31, 36, 37, 76–78, 93.',
        sbtRef: 'ch4-state',
        audience: 'all',
      },
      {
        id: 'd1-t3',
        title: 'Giải SBT Ch.4: Thuyết động học phân tử (11 bài)',
        detail:
          'Làm trọn 11 bài (43, 44, 47, 50–53, 110, 111, 113, 114) về mật độ phân tử, áp suất và động năng tịnh tiến.',
        sbtRef: 'ch4-kinetic',
        audience: 'all',
      },
      {
        id: 'd1-t4',
        title: 'OISP: Đọc & dịch 5 câu Nhiệt học tiếng Anh',
        detail:
          'Phân biệt kỹ molar mass ($M$ tính theo kg/mol) với molecular mass ($m_0$) và ideal monatomic/diatomic gas.',
        targetTab: 'oisp',
        audience: 'oisp',
      },
    ],
  },
  {
    day: 2,
    tier: 'tier1',
    title: 'Nội năng & Nguyên lý I Nhiệt động lực học (Ch. 4–5)',
    goal: 'Không nhầm dấu A và Q trong 4 đẳng quá trình kinh điển.',
    estHours: '3 giờ',
    tasks: [
      {
        id: 'd2-t1',
        title: 'Chốt quy ước dấu & 4 đẳng quá trình',
        detail:
          'Phân biệt rõ $\\Delta U = Q - A_{\\text{sinh}}$ (Halliday) và $\\Delta U = Q + A_{\\text{nhận}}$ (giáo trình VN), hệ số $\\gamma = C_p/C_v$.',
        targetTab: 'formulas',
        audience: 'all',
      },
      {
        id: 'd2-t2',
        title: 'Giải SBT Ch.4: Nội năng (9 bài)',
        detail:
          'Làm sạch các bài 54, 62–64, 70–72, 120, 121; chú ý bài toán trộn khí đẳng tích và biến đổi bậc tự do.',
        sbtRef: 'ch4-energy',
        audience: 'all',
      },
      {
        id: 'd2-t3',
        title: 'Giải SBT Ch.5: Nguyên lý 1 (15 bài)',
        detail:
          'Xử lý trọn vẹn bài 2–9, 12, 16–21 về đẳng tích, đẳng áp, đẳng nhiệt, đoạn nhiệt và quá trình đa biến.',
        sbtRef: 'ch5-law1',
        audience: 'all',
      },
      {
        id: 'd2-t4',
        title: 'Kiểm chứng công & nhiệt bằng Máy tính',
        detail:
          'Dùng Máy tính Chu trình Nhiệt để đối chiếu lại 3 bài tập đẳng quá trình và hiệu suất Carnot $\\eta = 1 - T_2/T_1$.',
        targetTab: 'calculator',
        audience: 'all',
      },
    ],
  },
  {
    day: 3,
    tier: 'tier2',
    title: 'Nguyên lý II, Entropy, Máy lạnh & Lý thuyết Nhiệt',
    goal: 'Ăn trọn điểm Entropy, máy lạnh Carnot (đã giảm tải máy bơm nhiệt) và các câu hỏi lý thuyết Nhiệt.',
    estHours: '3 giờ',
    tasks: [
      {
        id: 'd3-t1',
        title: 'Giải SBT Ch.5: Nguyên lý 2 & Entropy (14 bài)',
        detail:
          'Hoàn thành 14 bài (25, 26, 28–34, 37–41). Nhớ: chu trình kín thuận nghịch $\\Delta S = 0$, giãn nở tự do $\\Delta S > 0$.',
        sbtRef: 'ch5-law2',
        audience: 'all',
      },
      {
        id: 'd3-t2',
        title: 'Giải SBT Ch.5: Máy nhiệt (6 bài)',
        detail:
          'Làm bài 47, 48, 52–54, 57; phân biệt động cơ nhiệt ($\\eta$) với máy làm lạnh ($\\varepsilon = Q_2/A$).',
        sbtRef: 'ch5-engine',
        audience: 'all',
      },
      {
        id: 'd3-t3',
        title: 'OISP: Bẫy dịch Nhiệt & Mini-Quiz 60s',
        detail:
          'Soi kỹ cặp "work done BY the gas" vs "ON the gas", "isochoric vs isobaric"; đạt từ 10 điểm trở lên ở Mini-Quiz 60s.',
        targetTab: 'oisp',
        audience: 'oisp',
      },
      {
        id: 'd3-t4',
        title: 'Đại trà: Cày câu Lý thuyết Nhiệt (Ch. 4–5)',
        detail:
          'Làm trực tiếp các câu trắc nghiệm lý thuyết Chương 4–5 về phân bố Maxwell, biến thiên entropy, chu trình Carnot và hiệu suất cực đại.',
        targetTab: 'theory',
        audience: 'vi',
      },
    ],
  },
  {
    day: 4,
    tier: 'tier2',
    title: 'Điện trường tĩnh & Định lý Gauss (Ch. 6)',
    goal: 'Thành thạo nguyên lý chồng chất điện trường và chọn mặt Gauss đối xứng.',
    estHours: '3.5 giờ',
    tasks: [
      {
        id: 'd4-t1',
        title: 'Ôn công thức Coulomb, Gauss & Điện thế',
        detail:
          'Nắm dạng $\\vec{E}$ của dây thẳng, vòng dây, đĩa tròn, mặt phẳng vô hạn và hình cầu tích điện đều (đặc vs rỗng).',
        targetTab: 'formulas',
        audience: 'all',
      },
      {
        id: 'd4-t2',
        title: 'Giải SBT Ch.6 phần 1: Lực Coulomb & Vector E',
        detail:
          'Cày trước nhóm bài 3–11, 13, 16–52, 56–94 trong checklist Chương 6 để thành thạo tích phân mật độ $\\lambda, \\sigma, \\rho$.',
        sbtRef: 'ch6-main',
        audience: 'all',
      },
      {
        id: 'd4-t3',
        title: 'Dùng Máy tính Điện trường & Gauss kiểm tra đáp số',
        detail:
          'Thử nhập thông số quả cầu/vỏ cầu, dây dẫn và tụ điện để hiểu nhanh quy luật thay đổi $E(r)$ và $V(r)$.',
        targetTab: 'calculator',
        audience: 'all',
      },
      {
        id: 'd4-t4',
        title: 'OISP: Luyện 5 câu Điện trường tĩnh tiếng Anh',
        detail:
          'Phân biệt dứt khoát "nonconducting solid sphere" (tích điện theo khối) với "conducting shell" (điện tích tập trung mặt ngoài).',
        targetTab: 'oisp',
        audience: 'oisp',
      },
    ],
  },
  {
    day: 5,
    tier: 'tier2',
    title: 'Điện thế, Vật dẫn & Điện môi (Ch. 6–7)',
    goal: 'Giải quyết triệt để bài toán tụ điện có điện môi và vật dẫn cân bằng tĩnh điện.',
    estHours: '3.5 giờ',
    tasks: [
      {
        id: 'd5-t1',
        title: 'Ôn SBT Ch.7: Lý thuyết Vật dẫn & Điện môi (15 bài)',
        detail:
          'Hoàn thành 15 bài lý thuyết trọng tâm 1–5, 12, 13, 17, 19, 20, 22–25, 53 (Chương 7 chỉ thi lý thuyết, đã giảm tải bài tập & hiệu ứng Hall).',
        sbtRef: 'ch7-main',
        audience: 'all',
      },
      {
        id: 'd5-t2',
        title: 'Hoàn tất SBT Ch.6 phần 2: Điện thế & Công',
        detail:
          'Làm nốt nhóm bài 98–187 trong checklist Ch.6 (liên hệ $\\vec{E} = -\\nabla V$, thế năng hệ điện tích và công dịch chuyển).',
        sbtRef: 'ch6-main',
        audience: 'all',
      },
      {
        id: 'd5-t3',
        title: 'Luyện bộ câu Lý thuyết Điện trường & Vật dẫn (Ch. 6–7)',
        detail:
          'Thực hành trắc nghiệm lý thuyết phân biệt đường sức, mặt đẳng thế và bẫy vật dẫn cân bằng ($E = 0$, $V = \\text{const}$, không phải $V = 0$!).',
        targetTab: 'theory',
        audience: 'all',
      },
      {
        id: 'd5-t4',
        title: 'Thi nhanh 15 phút (Quick Sprint) kiểm tra phản xạ',
        detail:
          'Làm 15 câu trộn 3 chương với chế độ bấm giờ để đo tốc độ giải và phát hiện sớm lỗ hổng công thức.',
        targetTab: 'exams',
        audience: 'all',
      },
    ],
  },
  {
    day: 6,
    tier: 'tier2',
    title: 'Từ trường tĩnh & Cảm ứng điện từ (Ch. 8)',
    goal: 'Thuần thục Biot-Savart, Ampère, quy tắc bàn tay phải và Faraday/Lenz.',
    estHours: '3.5 giờ',
    tasks: [
      {
        id: 'd6-t1',
        title: 'Nắm công thức Biot-Savart, Ampère & Faraday',
        detail:
          'Ghi nhớ $B$ dây thẳng, cung tròn, trục vòng tròn, solenoid/toroid; lực Lorentz $R = \\frac{mv}{|q|B}$ và $\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$.',
        targetTab: 'formulas',
        audience: 'all',
      },
      {
        id: 'd6-t2',
        title: 'Giải SBT Ch.8: Toàn bộ bài trọng tâm Từ trường (44 bài)',
        detail:
          'Cày 44 bài trọng tâm Chương 8 (1–4, 10–47, 52–85, 94–132), đặc biệt chú ý chiều dòng cảm ứng và năng lượng từ trường.',
        sbtRef: 'ch8-main',
        audience: 'all',
      },
      {
        id: 'd6-t3',
        title: 'OISP: Luyện 5 câu Từ trường & Thuật ngữ mặt phẳng',
        detail:
          'Nắm chắc phân biệt "through yz-plane" (véc-tơ pháp tuyến dọc Ox) với "parallel to yz-plane" và "counterclockwise".',
        targetTab: 'oisp',
        audience: 'oisp',
      },
      {
        id: 'd6-t4',
        title: 'Tính nhanh quỹ đạo Lorentz & Độ tự cảm L',
        detail:
          'Dùng Máy tính Từ trường kiểm tra chu kỳ $T$, bước xoắn $h$ và độ tự cảm của ống dây thẳng dài.',
        targetTab: 'calculator',
        audience: 'all',
      },
    ],
  },
  {
    day: 7,
    tier: 'tier3',
    title: 'Tổng duyệt Đề thi thật, Tự luận & Đích 8.0+',
    goal: 'Làm đề bấm giờ chuẩn 75 phút, trình bày tự luận sạch đẹp và chốt công thức A4.',
    estHours: '3.5 – 4 giờ',
    tasks: [
      {
        id: 'd7-t1',
        title: 'Thi thử bấm giờ ít nhất 2 đề Chính thức',
        detail:
          'Đại trà làm đề HK251/HK241/HK231; OISP làm bộ đề Physics A1 (EN) kết hợp Kho đề HK221/HK201.',
        targetTab: 'exams',
        audience: 'all',
      },
      {
        id: 'd7-t2',
        title: 'Luyện 6 bài Tự luận kinh điển & Kho Drive Đề thi',
        detail:
          'Đọc kỹ lời giải từng bước của Exercise Cô Miền (Halliday) và mở Kho Drive xem lại format đề HK221/HK201.',
        targetTab: 'studyhub',
        audience: 'all',
      },
      {
        id: 'd7-t3',
        title: 'Chinh phục SBT Ch.5 Nâng cao (11 bài)',
        detail:
          'Giải thêm các bài 61–65, 69–71, 93–95 Chương 5 để chắc tay cho câu phân loại điểm 8.5–9+.',
        sbtRef: 'ch5-advanced',
        audience: 'all',
      },
      {
        id: 'd7-t4',
        title: 'In Tờ Công Thức A4 & Ôn lại Bảng Hằng số',
        detail:
          'Xuất PDF Tờ Công Thức A4 từ tab Công thức, rà lại các hằng số $R, k_B, \\varepsilon_0, \\mu_0, e$ và ngủ đủ giấc trước giờ thi.',
        targetTab: 'formulas',
        audience: 'all',
      },
    ],
  },
];

export const TOTAL_ROADMAP_TASKS: number = ROADMAP_DAYS.reduce(
  (sum, day) => sum + day.tasks.length,
  0
);
