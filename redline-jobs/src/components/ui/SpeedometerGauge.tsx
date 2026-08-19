import React from 'react';
import { motion } from 'framer-motion';

export interface SpeedometerGaugeProps {
  value: number; // 0 to 100
  label?: string;
  subLabel?: string;
  size?: number; // size in px
  redlineThreshold?: number; // e.g. 80
}

export const SpeedometerGauge: React.FC<SpeedometerGaugeProps> = ({
  value,
  label = 'RPM x1000',
  subLabel = 'PEAK REV',
  size = 140,
  redlineThreshold = 75,
}) => {
  // Angle range: -130deg to +130deg (260 deg arc)
  const clamped = Math.min(Math.max(value, 0), 100);
  const angle = -130 + (clamped / 100) * 260;
  const isRedlining = clamped >= redlineThreshold;

  // Arc calculation for SVG
  const radius = 48;
  const strokeWidth = 6;
  const center = 60;
  const circumference = 2 * Math.PI * radius;
  const arcLength = (260 / 360) * circumference;
  const strokeDashoffset = arcLength - (clamped / 100) * arcLength;

  return (
    <div className="relative flex flex-col items-center justify-center select-none" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="w-full h-full transform -rotate-[220deg]">
        {/* Background Arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#202020"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          strokeLinecap="round"
        />

        {/* Redline Zone highlight arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#780A10"
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength * 0.25} ${circumference}`}
          strokeDashoffset={-arcLength * 0.75}
          strokeLinecap="round"
          className="opacity-70"
        />

        {/* Active Animated Metric Arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={isRedlining ? '#B5121B' : '#F5F5F5'}
          strokeWidth={strokeWidth}
          strokeDasharray={`${arcLength} ${circumference}`}
          initial={{ strokeDashoffset: arcLength }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          strokeLinecap="round"
          style={{
            filter: isRedlining ? 'drop-shadow(0 0 6px #B5121B)' : 'drop-shadow(0 0 4px rgba(255,255,255,0.4))',
          }}
        />
      </svg>

      {/* Needle Center & Pivot */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-1.5 h-16 origin-bottom rounded-full"
          initial={{ rotate: -130 }}
          animate={{ rotate: angle }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            background: 'linear-gradient(to top, #292929 30%, #B5121B 100%)',
            boxShadow: isRedlining ? '0 0 10px #B5121B' : 'none',
            transformOrigin: '50% 85%',
          }}
        />
        <div className="absolute w-4 h-4 rounded-full bg-[#181818] border-2 border-[#B5121B] z-10" />
      </div>

      {/* Speedometer Center Value */}
      <div className="absolute bottom-2 flex flex-col items-center text-center">
        <span className="text-[10px] uppercase font-mono tracking-widest text-[#929292]">{label}</span>
        <span className={`text-xs font-bold font-mono ${isRedlining ? 'text-[#B5121B] animate-pulse' : 'text-[#F5F5F5]'}`}>
          {subLabel}
        </span>
      </div>
    </div>
  );
};
