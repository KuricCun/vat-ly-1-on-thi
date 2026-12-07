import React, { useEffect, useRef } from 'react';
import { X, Atom } from 'lucide-react';
import { PHYSICS_CONSTANTS } from '../data/constants';
import { MathBlock } from './MathText';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ConstantsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="constants-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xl dark:border-stone-700 dark:bg-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-amber-50/70 px-5 py-4 dark:border-stone-800 dark:bg-stone-800/70">
          <div className="flex items-center gap-2.5">
            <Atom className="h-5 w-5 text-amber-800 dark:text-amber-400" />
            <h2 id="constants-title" className="text-base font-bold text-stone-900 dark:text-stone-100">
              Bảng Hằng Số Vật Lý Chuẩn Đề Thi HCMUT
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            onClick={onClose}
            aria-label="Đóng bảng hằng số"
            className="rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-700 dark:hover:text-stone-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(85vh-68px)] overflow-y-auto p-5">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 text-xs uppercase tracking-wider text-stone-500 dark:border-stone-700 dark:text-stone-400">
                  <th className="py-2.5 pr-3">Ký hiệu</th>
                  <th className="py-2.5 pr-3">Đại lượng</th>
                  <th className="py-2.5 pr-3">Giá trị</th>
                  <th className="py-2.5">Đơn vị / Ghi chú</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
                {PHYSICS_CONSTANTS.map((c) => (
                  <tr key={c.symbol} className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40">
                    <td className="py-2.5 pr-3 font-semibold text-amber-900 dark:text-amber-400">
                      <MathBlock latex={c.symbol} />
                    </td>
                    <td className="py-2.5 pr-3 font-medium text-stone-800 dark:text-stone-200">
                      {c.name}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-stone-900 dark:text-stone-100">
                      <MathBlock latex={c.valueLatex} />
                    </td>
                    <td className="py-2.5 text-stone-600 dark:text-stone-400">
                      <MathBlock latex={c.unit} />
                      {c.note && (
                        <div className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                          {c.note}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
