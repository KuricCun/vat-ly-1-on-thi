import React from 'react';
import { FORMULAS } from '../data/formulas';
import { PHYSICS_CONSTANTS, TOPIC_META } from '../data/constants';
import { TopicId } from '../types';
import { MathBlock, MathText } from './MathText';

const TOPIC_ORDER: TopicId[] = ['thermo', 'electrostatics', 'magnetism'];

export const PrintableCheatSheet: React.FC = () => {
  return (
    <section
      id="printable-cheatsheet"
      aria-label="Tờ công thức ôn thi cuối kỳ A4"
      className="hidden bg-white text-black print:block"
    >
      {/* Document Header */}
      <header className="mb-3 border-b-2 border-black pb-2">
        <div className="flex items-baseline justify-between gap-2">
          <h1 className="text-[14px] font-extrabold tracking-tight text-black">
            TỜ CÔNG THỨC ÔN THI CUỐI KỲ VẬT LÝ 1 (PH1003 — HCMUT)
          </h1>
          <span className="font-mono text-[9.5px] font-semibold text-black">
            Chương 4–8 • A4 Cheat Sheet
          </span>
        </div>
        <p className="mt-0.5 text-[9.5px] text-neutral-800">
          Nhiệt học &amp; Nhiệt động lực học • Điện trường tĩnh &amp; Vật dẫn • Từ trường &amp; Cảm ứng điện từ
        </p>
      </header>

      {/* Thermodynamic Sign Convention Box */}
      <div className="print-card mb-3 rounded border border-black bg-white px-2.5 py-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-400 pb-1">
          <span className="text-[10.5px] font-bold uppercase tracking-wide text-black">
            Quy ước dấu Nguyên lý I Nhiệt động lực học (Chuẩn HCMUT)
          </span>
          <span className="text-[10.5px] font-bold text-black">
            <MathText text="$\Delta U = Q - A_{\text{sinh}}$" />
          </span>
        </div>
        <div className="mt-1 grid grid-cols-3 gap-2 text-[9px] leading-snug text-black">
          <div>
            <strong>Nhiệt lượng (<MathText text="$Q$" />):</strong> <MathText text="$Q > 0$" /> hệ nhận nhiệt;{' '}
            <MathText text="$Q < 0$" /> hệ tỏa nhiệt.
          </div>
          <div>
            <strong>Công sinh ra (<MathText text="$A_{\text{sinh}}$" />):</strong>{' '}
            <MathText text="$A_{\text{sinh}} > 0$" /> khí giãn nở (<MathText text="$dV > 0$" />);{' '}
            <MathText text="$A_{\text{sinh}} < 0$" /> khí bị nén.
          </div>
          <div>
            <strong>Chu trình kín:</strong> <MathText text="$\Delta U = 0 \Rightarrow A_{\text{ct}} = Q_{\text{nhận}} - |Q_{\text{nhả}}|$" />{' '}
            (cùng chiều KĐH: động cơ).
          </div>
        </div>
      </div>

      {/* Formulas Grouped by Topic (2-Column A4 Layout) */}
      <div className="space-y-3">
        {TOPIC_ORDER.map((topicId, topicIdx) => {
          const items = FORMULAS.filter((f) => f.topic === topicId);
          const meta = TOPIC_META[topicId];
          return (
            <div key={topicId}>
              <h2 className="print-section-title mb-1.5 border-b border-black pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-black">
                {topicIdx + 1}. {meta.label}
              </h2>

              <div className="grid grid-cols-2 gap-2">
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="print-card flex flex-col justify-between rounded border border-neutral-500 bg-white px-2.5 py-1.5 text-black"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h3 className="text-[10px] font-bold leading-tight text-black">
                          {item.title}
                        </h3>
                        {item.frequency === 'high' && (
                          <span className="shrink-0 font-mono text-[8.5px] font-bold text-black">
                            ★
                          </span>
                        )}
                      </div>

                      <div className="my-1 border-y border-neutral-300 py-0.5 text-black">
                        <MathBlock latex={item.latex} display />
                      </div>
                    </div>

                    <ul className="space-y-0.5 text-[8.5px] leading-tight text-neutral-900">
                      {item.variables.map((v, i) => (
                        <li key={i}>• {v}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Physics Constants Table */}
      <div className="print-card mt-3">
        <h2 className="print-section-title mb-1.5 border-b border-black pb-0.5 text-[11px] font-extrabold uppercase tracking-wide text-black">
          4. Bảng Hằng Số Vật Lý Cơ Bản
        </h2>
        <table className="w-full border-collapse border border-black text-[9px] text-black">
          <thead>
            <tr className="border-b border-black bg-neutral-100">
              <th className="border-r border-neutral-500 px-2 py-1 text-left font-bold">Ký hiệu</th>
              <th className="border-r border-neutral-500 px-2 py-1 text-left font-bold">Đại lượng</th>
              <th className="border-r border-neutral-500 px-2 py-1 text-left font-bold">Giá trị</th>
              <th className="border-r border-neutral-500 px-2 py-1 text-left font-bold">Đơn vị</th>
              <th className="px-2 py-1 text-left font-bold">Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {PHYSICS_CONSTANTS.map((c) => (
              <tr key={c.symbol} className="border-b border-neutral-300 last:border-b-0">
                <td className="border-r border-neutral-400 px-2 py-0.5 font-semibold">
                  <MathBlock latex={c.symbol} />
                </td>
                <td className="border-r border-neutral-400 px-2 py-0.5">{c.name}</td>
                <td className="border-r border-neutral-400 px-2 py-0.5 font-mono">
                  <MathBlock latex={c.valueLatex} />
                </td>
                <td className="border-r border-neutral-400 px-2 py-0.5">
                  <MathBlock latex={c.unit} />
                </td>
                <td className="px-2 py-0.5 text-neutral-800">{c.note ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
