/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

interface IndicatorRingProps {
  key?: string;
  score: number;
  label: string;
  category: string;
  colorClass: string;
  onClick?: () => void;
  isActive?: boolean;
}

export default function IndicatorRing({
  score,
  label,
  category,
  colorClass,
  onClick,
  isActive = false,
}: IndicatorRingProps) {
  // SVG circle calculations
  const radius = 34;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s >= 90) return 'text-emerald-500 stroke-emerald-500 bg-emerald-50/50';
    if (s >= 50) return 'text-amber-500 stroke-amber-500 bg-amber-50/50';
    return 'text-red-500 stroke-red-500 bg-red-50/50';
  };

  const getScoreBgCircle = (s: number) => {
    if (s >= 90) return 'stroke-emerald-100';
    if (s >= 50) return 'stroke-amber-100';
    return 'stroke-red-100';
  };

  const scoreColorClasses = getScoreColor(score);
  const bgCircleClass = getScoreBgCircle(score);

  return (
    <button
      id={`indicator-ring-${category.toLowerCase()}`}
      onClick={onClick}
      className={`flex flex-col items-center p-4 rounded-xl text-center transition-all cursor-pointer ${
        isActive
          ? 'bg-blue-50/50 shadow-md border-2 border-blue-500 scale-102'
          : 'bg-white hover:bg-slate-50 border border-slate-250/70 shadow-xs'
      }`}
    >
      <div className="relative w-20 h-20 flex items-center justify-center">
        {/* Animated Radial Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            strokeWidth={strokeWidth}
            className={`${bgCircleClass} fill-transparent`}
          />
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            strokeWidth={strokeWidth}
            className={`${scoreColorClasses} fill-transparent stroke-linecap-round`}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            strokeDasharray={circumference}
          />
        </svg>

        {/* Precise percentage label */}
        <span className="absolute text-lg font-extrabold tracking-tight text-slate-800">
          {score}
        </span>
      </div>

      <span className="text-xs font-bold text-slate-800 mt-3 block leading-tight">
        {label}
      </span>
      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1 block">
        {category}
      </span>
    </button>
  );
}
