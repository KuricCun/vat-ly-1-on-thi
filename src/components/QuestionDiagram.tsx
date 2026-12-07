import React from 'react';
import { Question } from '../types';

interface Props {
  diagramKey: NonNullable<Question['diagramKey']>;
}

export const QuestionDiagram: React.FC<Props> = ({ diagramKey }) => {
  const strokeMain = 'currentColor';
  const accent = '#9a3412';

  if (diagramKey === 'hk251-q5') {
    return (
      <div className="my-3 flex justify-center rounded-lg border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-700 dark:bg-stone-900/50">
        <svg viewBox="0 0 280 185" className="h-44 w-auto text-stone-700 dark:text-stone-300">
          {/* Axes */}
          <line x1="45" y1="150" x2="255" y2="150" stroke={strokeMain} strokeWidth="1.5" />
          <polygon points="255,150 247,146 247,154" fill={strokeMain} />
          <line x1="45" y1="150" x2="45" y2="20" stroke={strokeMain} strokeWidth="1.5" />
          <polygon points="45,20 41,28 49,28" fill={strokeMain} />
          <text x="20" y="16" fontSize="12" fill={strokeMain} fontStyle="italic">
            p (10⁵ Pa)
          </text>
          <text x="235" y="170" fontSize="12" fill={strokeMain} fontStyle="italic">
            V (lít)
          </text>

          {/* Dashed projections */}
          <line x1="95" y1="120" x2="95" y2="150" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />
          <line x1="205" y1="120" x2="205" y2="150" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />
          <line x1="45" y1="120" x2="95" y2="120" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />
          <line x1="45" y1="45" x2="95" y2="45" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />

          {/* Triangle A->B->C->A (CCW) */}
          <polygon
            points="95,120 205,120 95,45"
            fill="rgba(180, 83, 9, 0.12)"
            stroke={accent}
            strokeWidth="2"
          />
          {/* Arrows */}
          <polygon points="155,120 147,116 147,124" fill={accent} />
          <polygon points="145,79 154,81 149,88" fill={accent} />
          <polygon points="95,88 91,80 99,80" fill={accent} />

          {/* Labels */}
          <text x="80" y="128" fontSize="13" fontWeight="600" fill={strokeMain}>A</text>
          <text x="210" y="128" fontSize="13" fontWeight="600" fill={strokeMain}>B</text>
          <text x="80" y="42" fontSize="13" fontWeight="600" fill={strokeMain}>C</text>
          <text x="91" y="166" fontSize="12" fill={strokeMain}>2</text>
          <text x="201" y="166" fontSize="12" fill={strokeMain}>6</text>
          <text x="30" y="124" fontSize="12" fill={strokeMain}>1</text>
          <text x="30" y="49" fontSize="12" fill={strokeMain}>3</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'hk241-q29') {
    return (
      <div className="my-3 flex justify-center rounded-lg border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-700 dark:bg-stone-900/50">
        <svg viewBox="0 0 280 110" className="h-28 w-auto text-stone-700 dark:text-stone-300">
          {/* Left straight wire */}
          <line x1="20" y1="80" x2="95" y2="80" stroke={accent} strokeWidth="2.5" />
          <polygon points="62,80 54,76 54,84" fill={accent} />
          <text x="48" y="68" fontSize="13" fontStyle="italic" fill={strokeMain}>I</text>

          {/* Semicircle */}
          <path d="M 95 80 A 45 45 0 0 1 185 80" fill="none" stroke={accent} strokeWidth="2.5" />
          <polygon points="145,35 137,31 137,39" fill={accent} />

          {/* Right straight wire */}
          <line x1="185" y1="80" x2="260" y2="80" stroke={accent} strokeWidth="2.5" />

          {/* Center O and Radius R */}
          <circle cx="140" cy="80" r="3" fill={strokeMain} />
          <text x="135" y="98" fontSize="13" fontWeight="600" fill={strokeMain}>O</text>
          <line x1="140" y1="80" x2="172" y2="48" stroke={strokeMain} strokeDasharray="4 3" strokeWidth="1.2" />
          <text x="148" y="60" fontSize="12" fontStyle="italic" fill={strokeMain}>R</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'hk221-q12') {
    return (
      <div className="my-3 flex justify-center rounded-lg border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-700 dark:bg-stone-900/50">
        <svg viewBox="0 0 280 185" className="h-44 w-auto text-stone-700 dark:text-stone-300">
          {/* Axes */}
          <line x1="40" y1="155" x2="255" y2="155" stroke={strokeMain} strokeWidth="1.5" />
          <polygon points="255,155 247,151 247,159" fill={strokeMain} />
          <line x1="40" y1="155" x2="40" y2="20" stroke={strokeMain} strokeWidth="1.5" />
          <polygon points="40,20 36,28 44,28" fill={strokeMain} />
          <text x="26" y="25" fontSize="13" fontStyle="italic" fill={strokeMain}>V</text>
          <text x="250" y="172" fontSize="13" fontStyle="italic" fill={strokeMain}>T</text>

          {/* Isobars from origin */}
          <line x1="40" y1="155" x2="155" y2="45" stroke={strokeMain} strokeDasharray="3 3" opacity="0.45" />
          <line x1="40" y1="155" x2="220" y2="45" stroke={strokeMain} strokeDasharray="3 3" opacity="0.45" />

          {/* Cycle 1-2-3-4 */}
          <polygon
            points="92,105 122,105 202,55 145,55"
            fill="rgba(180, 83, 9, 0.12)"
            stroke={accent}
            strokeWidth="2"
          />
          <text x="72" y="102" fontSize="12" fontWeight="600" fill={strokeMain}>(1)</text>
          <text x="122" y="120" fontSize="12" fontWeight="600" fill={strokeMain}>(2)</text>
          <text x="206" y="52" fontSize="12" fontWeight="600" fill={strokeMain}>(3)</text>
          <text x="135" y="46" fontSize="12" fontWeight="600" fill={strokeMain}>(4)</text>

          <text x="86" y="170" fontSize="11" fill={strokeMain}>T₁</text>
          <text x="116" y="170" fontSize="11" fill={strokeMain}>T₂</text>
          <text x="142" y="170" fontSize="11" fill={strokeMain}>T₄</text>
          <text x="196" y="170" fontSize="11" fill={strokeMain}>T₃</text>
        </svg>
      </div>
    );
  }

  if (diagramKey === 'hk221-q25') {
    return (
      <div className="my-3 grid grid-cols-1 gap-4 rounded-lg border border-stone-200 bg-stone-50/70 p-4 sm:grid-cols-2 dark:border-stone-700 dark:bg-stone-900/50">
        {/* Hình 1 */}
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 180 130" className="h-32 w-auto text-stone-700 dark:text-stone-300">
            <line x1="25" y1="105" x2="165" y2="105" stroke={strokeMain} strokeWidth="1.4" />
            <line x1="25" y1="105" x2="25" y2="15" stroke={strokeMain} strokeWidth="1.4" />
            <text x="12" y="20" fontSize="12" fontStyle="italic" fill={strokeMain}>E</text>
            <text x="160" y="118" fontSize="12" fontStyle="italic" fill={strokeMain}>r</text>
            <line x1="75" y1="30" x2="75" y2="105" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />
            <text x="71" y="120" fontSize="11" fontStyle="italic" fill={strokeMain}>r&apos;</text>
            <line x1="25" y1="105" x2="75" y2="105" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M 75 30 Q 95 85 155 98" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <text x="100" y="62" fontSize="11" fill={strokeMain}>~ 1/r²</text>
          </svg>
          <span className="mt-1 text-xs font-medium text-stone-600 dark:text-stone-400">Hình 1</span>
        </div>
        {/* Hình 2 */}
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 180 130" className="h-32 w-auto text-stone-700 dark:text-stone-300">
            <line x1="25" y1="105" x2="165" y2="105" stroke={strokeMain} strokeWidth="1.4" />
            <line x1="25" y1="105" x2="25" y2="15" stroke={strokeMain} strokeWidth="1.4" />
            <text x="12" y="20" fontSize="12" fontStyle="italic" fill={strokeMain}>E</text>
            <text x="160" y="118" fontSize="12" fontStyle="italic" fill={strokeMain}>r</text>
            <line x1="75" y1="30" x2="75" y2="105" stroke={strokeMain} strokeDasharray="3 3" opacity="0.5" />
            <text x="71" y="120" fontSize="11" fontStyle="italic" fill={strokeMain}>r&apos;</text>
            <line x1="25" y1="105" x2="75" y2="30" stroke="#0284c7" strokeWidth="2.5" />
            <path d="M 75 30 Q 95 85 155 98" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <text x="32" y="62" fontSize="11" fill={strokeMain}>~ r</text>
            <text x="100" y="62" fontSize="11" fill={strokeMain}>~ 1/r²</text>
          </svg>
          <span className="mt-1 text-xs font-medium text-stone-600 dark:text-stone-400">Hình 2</span>
        </div>
      </div>
    );
  }

  // Stirling cycle
  return (
    <div className="my-3 flex justify-center rounded-lg border border-stone-200 bg-stone-50/70 p-4 dark:border-stone-700 dark:bg-stone-900/50">
      <svg viewBox="0 0 260 175" className="h-44 w-auto text-stone-700 dark:text-stone-300">
        <line x1="40" y1="145" x2="235" y2="145" stroke={strokeMain} strokeWidth="1.5" />
        <line x1="40" y1="145" x2="40" y2="20" stroke={strokeMain} strokeWidth="1.5" />
        <text x="25" y="24" fontSize="13" fontStyle="italic" fill={strokeMain}>p</text>
        <text x="232" y="160" fontSize="13" fontStyle="italic" fill={strokeMain}>V</text>

        {/* 2->3 isochoric up, 3->4 isothermal right, 4->1 isochoric down, 1->2 isothermal left */}
        <path
          d="M 85 100 L 85 35 Q 130 90 195 112 L 195 130 Q 130 122 85 100 Z"
          fill="rgba(180, 83, 9, 0.12)"
          stroke={accent}
          strokeWidth="2"
        />
        <text x="72" y="34" fontSize="12" fontWeight="600" fill={strokeMain}>3</text>
        <text x="72" y="106" fontSize="12" fontWeight="600" fill={strokeMain}>2</text>
        <text x="200" y="112" fontSize="12" fontWeight="600" fill={strokeMain}>4</text>
        <text x="200" y="135" fontSize="12" fontWeight="600" fill={strokeMain}>1</text>
        <text x="88" y="164" fontSize="11" fill={accent}>Chu trình Stirling (thuận)</text>
      </svg>
    </div>
  );
};
