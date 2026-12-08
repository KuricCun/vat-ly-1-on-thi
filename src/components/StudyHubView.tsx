import React, { useState } from 'react';
import {
  Youtube,
  ExternalLink,
  FileText,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  FolderOpen,
  Folder,
  Info,
} from 'lucide-react';
import { DriveResource, TopicId } from '../types';
import { ESSAY_PROBLEMS, YOUTUBE_PLAYLIST } from '../data/essays';
import { DRIVE_RESOURCES, DRIVE_ROOT_URL } from '../data/sbtChecklist';
import { TOPIC_META } from '../data/constants';
import { MathText } from './MathText';

type DriveCategoryFilter = 'all' | DriveResource['category'];

const DRIVE_CATEGORY_TABS: { id: DriveCategoryFilter; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'sbt', label: 'Sách Bài Tập' },
  { id: 'finals', label: 'Đề Cuối Kỳ (HK201/221)' },
  { id: 'oisp', label: 'CLC & OISP' },
  { id: 'slides', label: 'Slide Thầy Cô' },
];

export const StudyHubView: React.FC = () => {
  const [driveCategory, setDriveCategory] = useState<DriveCategoryFilter>('all');
  const [topicFilter, setTopicFilter] = useState<'all' | TopicId>('all');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const filteredDriveResources = DRIVE_RESOURCES.filter(
    (res) => driveCategory === 'all' || res.category === driveCategory
  );

  const filteredProblems = ESSAY_PROBLEMS.filter(
    (p) => topicFilter === 'all' || p.topic === topicFilter
  );

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <h1 className="text-xl font-extrabold text-stone-900 dark:text-stone-100">
          Video Bài Giảng &amp; Tự Luận Mẫu (Problems)
        </h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Kết hợp xem chuỗi video bài giảng YouTube và luyện giải các bài tự luận kinh điển chắt lọc
          từ <strong>Exercise Cô Miền (Halliday)</strong> &amp;{' '}
          <strong>Đề thi Final Physics A1 có lời giải chính thức</strong>.
        </p>
      </div>

      {/* Curated Google Drive Resources (Final Exam Ch. 4-8) */}
      <section className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-start gap-2.5">
            <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-amber-800 dark:text-amber-400" />
            <div>
              <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
                Kho Tài Liệu Google Drive Chắt Lọc (Cuối Kỳ Chương 4–8)
              </h2>
              <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400">
                Chọn lọc trực tiếp các tài liệu trọng tâm cho kỳ thi Cuối kỳ PH1003: SBT bản mới/cũ,
                đề HK201/HK221, tài liệu CLC/OISP và slide bài giảng thầy cô.
              </p>
            </div>
          </div>

          <a
            href={DRIVE_ROOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-800 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-amber-700 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            Mở Thư Mục Drive Gốc
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Formula PDF scope note */}
        <div className="flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
          <span>
            <strong>Lưu ý về file PDF công thức trên Drive:</strong> File tổng hợp công thức có sẵn
            trong Drive chỉ bao phủ <strong>Chương 1–3 (Giữa kỳ)</strong>. Để ôn{' '}
            <strong>Cuối kỳ (Chương 4–8)</strong>, hãy dùng mục{' '}
            <strong>Công thức &amp; Bẫy</strong> tích hợp sẵn trong app và nút{' '}
            <strong>In Tờ Công Thức A4 (PDF)</strong>!
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {DRIVE_CATEGORY_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? DRIVE_RESOURCES.length
                : DRIVE_RESOURCES.filter((r) => r.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDriveCategory(tab.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  driveCategory === tab.id
                    ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDriveResources.map((res) => {
            const Icon =
              res.badge === 'YouTube' ? Youtube : res.isFolder ? Folder : FileText;
            return (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-stone-200 bg-[#faf7f2]/70 p-4 transition hover:border-amber-700/50 hover:bg-amber-50/50 dark:border-stone-800 dark:bg-stone-950/50 dark:hover:border-amber-700/60 dark:hover:bg-stone-800/70"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/80 bg-amber-100/80 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-900 dark:border-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                      <Icon className="h-3 w-3" />
                      {res.badge}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-stone-400 transition group-hover:text-amber-800 dark:group-hover:text-amber-400" />
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-stone-900 group-hover:text-amber-900 dark:text-stone-100 dark:group-hover:text-amber-300">
                    {res.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {res.description}
                  </p>
                </div>
                <span className="mt-3 text-[11px] font-semibold text-amber-800 dark:text-amber-400">
                  Mở tài liệu →
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Embedded YouTube Playlist */}
      <section className="overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-stone-50/80 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-800/60">
          <div className="flex items-center gap-2.5">
            <Youtube className="h-5 w-5 text-rose-600" />
            <div>
              <h2 className="text-sm font-bold text-stone-900 dark:text-stone-100">
                {YOUTUBE_PLAYLIST.title}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Bấm biểu tượng danh sách phát (góc trên phải khung video) để chọn bài giảng từng
                chương
              </p>
            </div>
          </div>
          <a
            href={YOUTUBE_PLAYLIST.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            Mở trên YouTube
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="aspect-video w-full bg-stone-950">
          <iframe
            className="h-full w-full"
            src={YOUTUBE_PLAYLIST.embedUrl}
            title={YOUTUBE_PLAYLIST.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      {/* Essay Problems Section */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-amber-800 dark:text-amber-400" />
            <h2 className="text-base font-bold text-stone-900 dark:text-stone-100">
              6 Bài Tự Luận Kinh Điển Có Lời Giải Từng Bước
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['all', 'thermo', 'electrostatics', 'magnetism'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTopicFilter(t)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  topicFilter === t
                    ? 'border-amber-800 bg-amber-800 text-white dark:border-amber-500 dark:bg-amber-600'
                    : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300'
                }`}
              >
                {t === 'all' ? 'Tất cả 3 chương' : TOPIC_META[t].shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredProblems.map((prob, idx) => {
            const meta = TOPIC_META[prob.topic];
            const isOpen = !!openSolutions[prob.id];
            return (
              <article
                key={prob.id}
                className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-md border px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
                  >
                    Bài tự luận #{idx + 1} • {meta.shortLabel}
                  </span>
                  <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
                    {prob.source}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-stone-900 dark:text-stone-100">
                  {prob.title}
                </h3>

                <div className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                  <MathText text={prob.statement} />
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => toggleSolution(prob.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/40 bg-amber-50/70 px-3.5 py-2 text-xs font-bold text-amber-900 transition hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-950/70"
                  >
                    {isOpen ? (
                      <>
                        <ChevronUp className="h-4 w-4" />
                        Ẩn lời giải chi tiết
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        Xem hướng dẫn giải từng bước
                      </>
                    )}
                  </button>
                </div>

                {isOpen && (
                  <div className="mt-4 space-y-3 border-t border-stone-200 pt-4 dark:border-stone-800">
                    {prob.steps.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg border border-stone-200/80 bg-[#faf7f2] p-3.5 text-sm dark:border-stone-700 dark:bg-stone-950/60"
                      >
                        <div className="mb-1 text-xs font-bold text-amber-900 dark:text-amber-400">
                          {st.label}
                        </div>
                        <div className="whitespace-pre-line leading-relaxed text-stone-800 dark:text-stone-200">
                          <MathText text={st.content} />
                        </div>
                      </div>
                    ))}
                    <div className="flex items-start gap-2 rounded-lg border border-emerald-300 bg-emerald-50/70 p-3 text-sm text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Đáp số cuối cùng: </strong>
                        <MathText text={prob.finalAnswer} />
                      </span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
