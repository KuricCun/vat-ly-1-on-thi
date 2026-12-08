import { DriveResource, SbtSection } from '../types';

export type RangeSpec = number | [number, number];

/**
 * Expands a list of single problem numbers and inclusive [start, end] ranges
 * into a deduplicated array preserving input order.
 */
export function expandRanges(specs: RangeSpec[]): number[] {
  const result: number[] = [];
  const seen = new Set<number>();

  for (const item of specs) {
    if (typeof item === 'number') {
      if (!seen.has(item)) {
        seen.add(item);
        result.push(item);
      }
    } else {
      const [start, end] = item;
      const step = start <= end ? 1 : -1;
      for (let n = start; step > 0 ? n <= end : n >= end; n += step) {
        if (!seen.has(n)) {
          seen.add(n);
          result.push(n);
        }
      }
    }
  }

  return result;
}

export const SBT_PROBLEM_KEY = (chapter: number, num: number): string => `ch${chapter}-${num}`;

export const SBT_SECTIONS: SbtSection[] = [
  {
    id: 'ch4-state',
    chapter: 4,
    chapterTitle: 'Ch.4: Khí lý tưởng & Động học phân tử',
    topic: 'thermo',
    subtopic: 'Phương trình trạng thái',
    rawRangeText: '1, 3, 5–7, 12, 14, 16, 21, 23–25, 26, 29–31, 36, 37, 76–78, 93, 96, 104',
    problems: expandRanges([
      1,
      3,
      [5, 7],
      12,
      14,
      16,
      21,
      [23, 25],
      26,
      [29, 31],
      36,
      37,
      [76, 78],
      93,
      96,
      104,
    ]),
  },
  {
    id: 'ch4-kinetic',
    chapter: 4,
    chapterTitle: 'Ch.4: Khí lý tưởng & Động học phân tử',
    topic: 'thermo',
    subtopic: 'Thuyết động học phân tử',
    rawRangeText: '43, 44, 46–53, 110, 111, 113, 114',
    problems: expandRanges([43, 44, [46, 53], 110, 111, 113, 114]),
  },
  {
    id: 'ch4-energy',
    chapter: 4,
    chapterTitle: 'Ch.4: Khí lý tưởng & Động học phân tử',
    topic: 'thermo',
    subtopic: 'Nội năng',
    rawRangeText: '54, 57, 59, 61–64, 70–72, 120, 121',
    problems: expandRanges([54, 57, 59, [61, 64], [70, 72], 120, 121]),
  },
  {
    id: 'ch5-law1',
    chapter: 5,
    chapterTitle: 'Ch.5: Nguyên lý Nhiệt động lực học',
    topic: 'thermo',
    subtopic: 'Nguyên lý 1',
    rawRangeText: '2–12, 16–22, 24',
    problems: expandRanges([[2, 12], [16, 22], 24]),
  },
  {
    id: 'ch5-law2',
    chapter: 5,
    chapterTitle: 'Ch.5: Nguyên lý Nhiệt động lực học',
    topic: 'thermo',
    subtopic: 'Nguyên lý 2, Entropy',
    rawRangeText: '25, 26, 28–34, 37–41',
    problems: expandRanges([25, 26, [28, 34], [37, 41]]),
  },
  {
    id: 'ch5-engine',
    chapter: 5,
    chapterTitle: 'Ch.5: Nguyên lý Nhiệt động lực học',
    topic: 'thermo',
    subtopic: 'Máy nhiệt',
    rawRangeText: '47, 48, 50, 51–54, 56–57',
    problems: expandRanges([47, 48, 50, [51, 54], [56, 57]]),
  },
  {
    id: 'ch5-advanced',
    chapter: 5,
    chapterTitle: 'Ch.5: Nguyên lý Nhiệt động lực học',
    topic: 'thermo',
    subtopic: 'Nâng cao',
    rawRangeText: '61–65, 69–74, 93–95',
    problems: expandRanges([[61, 65], [69, 74], [93, 95]]),
  },
  {
    id: 'ch6-main',
    chapter: 6,
    chapterTitle: 'Ch.6: Điện trường tĩnh',
    topic: 'electrostatics',
    subtopic: 'Toàn bộ bài trọng tâm Chương 6',
    rawRangeText:
      '1–23, 25, 27, 28, 30, 34, 37, 38, 40–43, 46–52, 56, 58, 60–64, 67–69, 74–76, 80, 83, 86, 88–91, 93, 94, 98, 101, 103, 108, 111, 112, 114, 117, 119, 122–124, 133, 137, 138, 143, 145, 154, 160–164, 179, 187, 199',
    problems: expandRanges([
      [1, 23],
      25,
      27,
      28,
      30,
      34,
      37,
      38,
      [40, 43],
      [46, 52],
      56,
      58,
      [60, 64],
      [67, 69],
      [74, 76],
      80,
      83,
      86,
      [88, 91],
      93,
      94,
      98,
      101,
      103,
      108,
      111,
      112,
      114,
      117,
      119,
      [122, 124],
      133,
      137,
      138,
      143,
      145,
      154,
      [160, 164],
      179,
      187,
      199,
    ]),
  },
  {
    id: 'ch7-main',
    chapter: 7,
    chapterTitle: 'Ch.7: Vật dẫn trong điện trường tĩnh, điện môi',
    topic: 'electrostatics',
    subtopic: 'Toàn bộ bài trọng tâm Chương 7',
    rawRangeText: '1–5, 9, 12–25, 39, 52, 53, 62',
    problems: expandRanges([[1, 5], 9, [12, 25], 39, 52, 53, 62]),
  },
  {
    id: 'ch8-main',
    chapter: 8,
    chapterTitle: 'Ch.8: Từ trường tĩnh',
    topic: 'magnetism',
    subtopic: 'Toàn bộ bài trọng tâm Chương 8',
    rawRangeText:
      '1–5, 10, 12, 15, 19, 21, 23, 26, 30–33, 35, 37, 40, 42–44, 47, 52, 55, 58–64, 66, 67, 69, 71, 72, 74, 75, 82, 84, 85, 94–96, 104, 116, 118, 125, 132',
    problems: expandRanges([
      [1, 5],
      10,
      12,
      15,
      19,
      21,
      23,
      26,
      [30, 33],
      35,
      37,
      40,
      [42, 44],
      47,
      52,
      55,
      [58, 64],
      66,
      67,
      69,
      71,
      72,
      74,
      75,
      82,
      84,
      85,
      [94, 96],
      104,
      116,
      118,
      125,
      132,
    ]),
  },
];

export const TOTAL_SBT_PROBLEMS: number = SBT_SECTIONS.reduce(
  (sum, sec) => sum + sec.problems.length,
  0
);

export const DRIVE_ROOT_URL =
  'https://drive.google.com/drive/folders/1KjBLaGt-OWWrcNDlc9eOWTA7uj5LSS2S';

export const DRIVE_RESOURCES: DriveResource[] = [
  // SBT & Video Giải SBT
  {
    id: 'sbt-new-pdf',
    category: 'sbt',
    title: 'SÁCH BÀI TẬP VẬT LÝ 1 - bản mới.pdf',
    description: 'Giáo trình SBT Vật Lý Đại Cương A1 bản mới (đánh số chuẩn dùng cho checklist Ch.4–8).',
    url: 'https://drive.google.com/file/d/1aYZXo1kGgpkowXssrGCFsG4oFpjg0CdC/view',
    badge: 'PDF',
  },
  {
    id: 'sbt-old-pdf',
    category: 'sbt',
    title: 'SÁCH BÀI TẬP VẬT LÝ 1 - bản cũ.pdf',
    description: 'Bản cũ để đối chiếu đề bài và đáp số khi học cùng video hoặc tài liệu khóa trước.',
    url: 'https://drive.google.com/file/d/1ziCCwvT4-llhKhuZ2l5cuby_biBJqN5w/view',
    badge: 'PDF',
  },
  {
    id: 'sbt-yt-playlist',
    category: 'sbt',
    title: 'Playlist YouTube Video Giải SBT VL1',
    description: 'Chuỗi video hướng dẫn giải chi tiết các bài tập trọng tâm trong SBT Vật Lý 1.',
    url: 'https://www.youtube.com/playlist?list=PLIZQVdVySmmy7PnNDQBsf8Hzqb-Zsg7MU',
    badge: 'YouTube',
  },

  // Đề thi cuối kỳ
  {
    id: 'finals-folder',
    category: 'finals',
    title: 'Thư mục ĐỀ THI CUỐI KỲ',
    description: 'Kho tổng hợp toàn bộ đề thi cuối kỳ Vật Lý 1 (PH1003) các học kỳ.',
    url: 'https://drive.google.com/drive/folders/1LqF6XLrf4k_oTcVHOzu-HMo5pGyqhVJY',
    badge: 'Folder',
    isFolder: true,
  },
  {
    id: 'finals-hk221-ca1',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK221 — Ca 1',
    description: 'Đề thi chính thức học kỳ 221 ca 1 (Chương 4–8).',
    url: 'https://drive.google.com/file/d/1BmZ0-tzgGRNiqoiGv7_gctrsgoamYCRc/view',
    badge: 'HK221',
  },
  {
    id: 'finals-hk221-ca2',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK221 — Ca 2',
    description: 'Đề thi chính thức học kỳ 221 ca 2 (Chương 4–8).',
    url: 'https://drive.google.com/file/d/1N6C5Ks5okmxrfk2UVpZcwZ3qYdNHHXYj/view',
    badge: 'HK221',
  },
  {
    id: 'finals-hk221-ca3',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK221 — Ca 3',
    description: 'Đề thi chính thức học kỳ 221 ca 3 (Chương 4–8).',
    url: 'https://drive.google.com/file/d/1GmltvHo5Xry9t98_gacmmPX-YZ_FSE-T/view',
    badge: 'HK221',
  },
  {
    id: 'finals-hk201-ca1',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK201 — Ca 1',
    description: 'Đề thi học kỳ 201 ca 1 kèm đề cương câu hỏi ôn tập.',
    url: 'https://drive.google.com/file/d/1c4n26e2hU42XGxBqWF8yHypsSKoQJvCE/view',
    badge: 'HK201',
  },
  {
    id: 'finals-hk201-ca2',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK201 — Ca 2',
    description: 'Đề thi học kỳ 201 ca 2 (nền tảng tốt để kiểm tra tốc độ).',
    url: 'https://drive.google.com/file/d/1AoeiFgxjYymDf_Xu9_xErMeL0zWVCL3A/view',
    badge: 'HK201',
  },
  {
    id: 'finals-hk201-ca3',
    category: 'finals',
    title: 'Đề Cuối Kỳ HK201 — Ca 3',
    description: 'Đề thi học kỳ 201 ca 3 (tham khảo dạng câu bẫy lý thuyết).',
    url: 'https://drive.google.com/file/d/1ZWZi3LQROvkgcX_df1nBinsDIQeU9MEJ/view',
    badge: 'HK201',
  },

  // OISP / CLC
  {
    id: 'oisp-folder',
    category: 'oisp',
    title: 'Kho CLC / OISP',
    description: 'Thư mục tài liệu, đề thi và bài tập tiếng Anh dành cho chương trình CLC / OISP.',
    url: 'https://drive.google.com/drive/folders/1nxNWxPyIeYP-xIippjjvChwnIIXjXyQm',
    badge: 'OISP Folder',
    isFolder: true,
  },
  {
    id: 'oisp-physics1-zip',
    category: 'oisp',
    title: 'PHYSICS 1.zip',
    description: 'Gói tài liệu tổng hợp Physics 1 (English slides, problem sets & sample exams).',
    url: 'https://drive.google.com/file/d/1zUckRjsk_ZL1pf100_Wjq0vsNuSHvyMt/view',
    badge: 'ZIP',
  },

  // Slide Thầy Cô
  {
    id: 'slides-hai-mien',
    category: 'slides',
    title: 'Slide & Exercise — Cô Hải Miền',
    description: 'Bài giảng và bộ bài tập Exercise (Halliday) của Cô Hải Miền.',
    url: 'https://drive.google.com/drive/folders/1f3SCKU5MHEk1IoNFKfVsljGwKCMeuUxd',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-cat',
    category: 'slides',
    title: 'Slide Bài Giảng — Cô Cát',
    description: 'Hệ thống slide lý thuyết và ví dụ minh họa của Cô Cát.',
    url: 'https://drive.google.com/drive/folders/1DFmFkckLD0n8kzclCxjIaSl2H80EsTNW',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-khai',
    category: 'slides',
    title: 'Slide Bài Giảng — Thầy Khải',
    description: 'Tài liệu bài giảng và hướng dẫn giải nhanh của Thầy Khải.',
    url: 'https://drive.google.com/drive/folders/1ih9rAhQLzRn0LLzC76WK07ih0Vnkgi4f',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-le-quang-nguyen',
    category: 'slides',
    title: 'Slide Bài Giảng — Thầy Lê Quang Nguyên',
    description: 'Bài giảng Vật Lý 1 chi tiết của Thầy Lê Quang Nguyên.',
    url: 'https://drive.google.com/drive/folders/1OlvJbhw5GoASZqLRTDJRqfRBR5FBgeZb',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-nguyen-minh-chau',
    category: 'slides',
    title: 'Slide Bài Giảng — Thầy Nguyễn Minh Châu',
    description: 'Slide và ghi chú trọng tâm ôn thi của Thầy Nguyễn Minh Châu.',
    url: 'https://drive.google.com/drive/folders/13g_F8ruKgKfELQp18zcDQ1rL2DLF058c',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-quang',
    category: 'slides',
    title: 'Slide Bài Giảng — Thầy Quang',
    description: 'Bộ slide giảng dạy các chương Nhiệt – Điện – Từ của Thầy Quang.',
    url: 'https://drive.google.com/drive/folders/1msaLRhcJOrxYCB6AxqorzI2Uw2BequD6',
    badge: 'Slide',
    isFolder: true,
  },
  {
    id: 'slides-tran-anh-tu',
    category: 'slides',
    title: 'Slide Bài Giảng — Thầy Trần Anh Tú',
    description: 'Slide bài giảng và bài tập minh họa của Thầy Trần Anh Tú.',
    url: 'https://drive.google.com/drive/folders/1Y2fXFKRUT3WQrU5xis0QRw6PiPPbcmhS',
    badge: 'Slide',
    isFolder: true,
  },
];
