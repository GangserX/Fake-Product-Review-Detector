
import React from 'react';

interface GaugeProps {
  value: number; // 0-100
}

export const Gauge: React.FC<GaugeProps> = ({ value }) => {
  const clampedValue = Math.min(100, Math.max(0, value));
  const angle = (clampedValue / 100) * 180 - 90;
  
  const getPathColor = (val: number) => {
    if (val > 75) return 'stroke-red-500';
    if (val > 40) return 'stroke-yellow-400';
    return 'stroke-green-500';
  };

  const getTextColor = (val: number) => {
    if (val > 75) return 'fill-red-400';
    if (val > 40) return 'fill-yellow-300';
    return 'fill-green-400';
  };

  const pathColor = getPathColor(clampedValue);
  const textColor = getTextColor(clampedValue);

  return (
    <div className="relative w-48 h-24">
      <svg
        viewBox="0 0 100 50"
        className="w-full h-full"
      >
        {/* Background Arc */}
        <path
          d="M 10 40 A 30 30 0 0 1 90 40"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className="stroke-slate-700"
        />

        {/* Foreground Arc */}
        <path
          d="M 10 40 A 30 30 0 0 1 90 40"
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          className={pathColor}
          style={{
            strokeDasharray: 125.6,
            strokeDashoffset: 125.6 * (1 - clampedValue / 100),
            transition: 'stroke-dashoffset 0.5s ease-out, stroke 0.5s ease-out'
          }}
        />
        
        {/* Text */}
        <text
          x="50"
          y="35"
          textAnchor="middle"
          dy="5"
          className={`text-2xl font-bold transition-colors duration-500 ${textColor}`}
        >
          {clampedValue}
        </text>
      </svg>
    </div>
  );
};
