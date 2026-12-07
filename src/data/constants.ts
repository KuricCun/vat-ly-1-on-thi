import { ConstantItem, TopicId } from '../types';

export const TOPIC_META: Record<
  TopicId,
  { label: string; shortLabel: string; description: string; colorClass: string; badgeClass: string }
> = {
  thermo: {
    label: 'Nhiệt học & Nhiệt động lực học',
    shortLabel: 'Nhiệt học',
    description: 'Khí lý tưởng, Nguyên lý I & II, Chu trình Carnot, Entropy',
    colorClass: 'text-amber-700 dark:text-amber-400',
    badgeClass:
      'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-800',
  },
  electrostatics: {
    label: 'Điện trường tĩnh & Vật dẫn',
    shortLabel: 'Điện trường',
    description: 'Coulomb, Định lý Gauss, Điện thế, Vật dẫn, Tụ điện & Điện môi',
    colorClass: 'text-sky-700 dark:text-sky-400',
    badgeClass:
      'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-800',
  },
  magnetism: {
    label: 'Từ trường & Cảm ứng điện từ',
    shortLabel: 'Từ trường',
    description: 'Biot-Savart, Ampère, Lực Lorentz, Moment từ, Faraday & Tự cảm',
    colorClass: 'text-emerald-700 dark:text-emerald-400',
    badgeClass:
      'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-800',
  },
};

export const PHYSICS_CONSTANTS: ConstantItem[] = [
  {
    symbol: 'R',
    name: 'Hằng số khí lý tưởng',
    valueLatex: '8{,}31',
    unit: '\\text{J/(mol}\\cdot\\text{K)}',
    note: 'Hoặc 0,082 atm·L/(mol·K)',
  },
  {
    symbol: 'k_B',
    name: 'Hằng số Boltzmann',
    valueLatex: '1{,}38 \\times 10^{-23}',
    unit: '\\text{J/K}',
    note: 'k_B = R / N_A',
  },
  {
    symbol: 'N_A',
    name: 'Số Avogadro',
    valueLatex: '6{,}02 \\times 10^{23}',
    unit: '\\text{mol}^{-1}',
  },
  {
    symbol: 'k',
    name: 'Hằng số Coulomb',
    valueLatex: '\\frac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^9',
    unit: '\\text{N}\\cdot\\text{m}^2/\\text{C}^2',
  },
  {
    symbol: '\\varepsilon_0',
    name: 'Hằng số điện môi chân không',
    valueLatex: '8{,}85 \\times 10^{-12}',
    unit: '\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)',
  },
  {
    symbol: '\\mu_0',
    name: 'Độ từ thẩm chân không',
    valueLatex: '4\\pi \\times 10^{-7}',
    unit: '\\text{T}\\cdot\\text{m/A}',
  },
  {
    symbol: 'e',
    name: 'Điện tích nguyên tố',
    valueLatex: '1{,}6 \\times 10^{-19}',
    unit: '\\text{C}',
    note: 'Electron mang điện -e, proton mang +e',
  },
  {
    symbol: 'm_e',
    name: 'Khối lượng electron',
    valueLatex: '9{,}1 \\times 10^{-31}',
    unit: '\\text{kg}',
  },
  {
    symbol: 'm_p',
    name: 'Khối lượng proton',
    valueLatex: '1{,}67 \\times 10^{-27}',
    unit: '\\text{kg}',
    note: 'Hạt alpha: m_α = 4m_p, q_α = 2e',
  },
  {
    symbol: '1\\text{ atm}',
    name: 'Áp suất khí quyển chuẩn',
    valueLatex: '1{,}013 \\times 10^5',
    unit: '\\text{Pa}',
    note: '760 mmHg; 1 at = 9,8×10⁴ Pa',
  },
];
