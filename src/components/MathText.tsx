import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, display = false, className = '' }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  if (display) {
    return (
      <div
        className={`overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders text with inline LaTeX ($...$), display LaTeX ($$...$$), and **bold** spans.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const tokens = useMemo(() => {
    // Split by $$...$$, $...$, or **...**
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$|\*\*[^*]+?\*\*)/g;
    const parts = text.split(regex);
    return parts.filter((p) => p.length > 0);
  }, [text]);

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.startsWith('$$') && token.endsWith('$$')) {
          return <MathBlock key={idx} latex={token.slice(2, -2)} display />;
        }
        if (token.startsWith('$') && token.endsWith('$')) {
          return <MathBlock key={idx} latex={token.slice(1, -1)} />;
        }
        if (token.startsWith('**') && token.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-stone-900 dark:text-stone-100">
              {token.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{token}</React.Fragment>;
      })}
    </span>
  );
};
