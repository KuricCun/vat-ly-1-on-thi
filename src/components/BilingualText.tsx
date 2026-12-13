import React from 'react';
import { Languages } from 'lucide-react';
import { QuestionTranslation } from '../types';
import { MathText } from './MathText';

interface StemProps {
  text: string;
  translation?: QuestionTranslation;
  showBilingual: boolean;
}

interface OptionProps {
  text: string;
  translatedText?: string;
  transLang?: 'vi' | 'en';
  showBilingual: boolean;
}

interface ToggleButtonProps {
  showBilingual: boolean;
  onToggle: () => void;
  compact?: boolean;
}

function normalizeForCompare(s: string): string {
  return s
    .replace(/\{,\}/g, '.')
    .replace(/\s+/g, ' ')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .trim()
    .toLowerCase();
}

export function isOptionTranslationMeaningful(original: string, translated?: string): boolean {
  if (!translated) return false;
  return normalizeForCompare(original) !== normalizeForCompare(translated);
}

export const BilingualTogglePill: React.FC<ToggleButtonProps> = ({
  showBilingual,
  onToggle,
  compact = false,
}) => (
  <button
    type="button"
    onClick={onToggle}
    aria-pressed={showBilingual}
    title="Bật/tắt hiển thị bản dịch song ngữ VI ↔ EN kế bên câu hỏi"
    className={`inline-flex items-center gap-1.5 rounded-lg border font-semibold transition ${
      compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
    } ${
      showBilingual
        ? 'border-sky-400 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60'
        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
    }`}
  >
    <Languages className="h-3.5 w-3.5 shrink-0" />
    <span>Song ngữ VI ↔ EN</span>
    <span
      className={`rounded px-1 py-0.2 font-mono text-[10px] font-bold uppercase ${
        showBilingual
          ? 'bg-sky-700 text-white dark:bg-sky-500 dark:text-stone-950'
          : 'bg-stone-200 text-stone-600 dark:bg-stone-700 dark:text-stone-300'
      }`}
    >
      {showBilingual ? 'Bật' : 'Tắt'}
    </span>
  </button>
);

export const BilingualStem: React.FC<StemProps> = ({ text, translation, showBilingual }) => {
  if (!showBilingual || !translation) {
    return <MathText text={text} />;
  }

  const origLabel = translation.lang === 'en' ? 'Đề gốc • VI' : 'Original • EN';
  const transLabel = translation.lang === 'en' ? 'Bản dịch • EN' : 'Bản dịch • VI';

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      <div className="rounded-lg border border-stone-200/90 bg-stone-50/50 p-3 dark:border-stone-800 dark:bg-stone-950/40">
        <div className="mb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
          {origLabel}
        </div>
        <div className="leading-relaxed text-stone-900 dark:text-stone-100">
          <MathText text={text} />
        </div>
      </div>

      <div className="rounded-lg border border-sky-200/90 bg-sky-50/45 p-3 dark:border-sky-900/60 dark:bg-sky-950/25">
        <div className="mb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-800 dark:text-sky-400">
          {transLabel}
        </div>
        <div className="leading-relaxed text-stone-800 dark:text-stone-200">
          <MathText text={translation.text} />
        </div>
      </div>
    </div>
  );
};

export const BilingualOption: React.FC<OptionProps> = ({
  text,
  translatedText,
  transLang,
  showBilingual,
}) => {
  if (!showBilingual || !translatedText || !isOptionTranslationMeaningful(text, translatedText)) {
    return <MathText text={text} />;
  }

  return (
    <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-3">
      <div>
        <MathText text={text} />
      </div>
      <div className="border-t border-stone-200/70 pt-1 text-stone-600 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3 dark:border-stone-700/70 dark:text-stone-300">
        <span className="mr-1.5 rounded bg-sky-100 px-1 py-0.5 font-mono text-[9.5px] font-bold uppercase text-sky-800 dark:bg-sky-950 dark:text-sky-300">
          {transLang === 'en' ? 'EN' : 'VI'}
        </span>
        <MathText text={translatedText} />
      </div>
    </div>
  );
};
