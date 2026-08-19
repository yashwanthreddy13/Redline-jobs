import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

export interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
  delay?: number;
  subText?: string;
  rpmGauge?: number; // 0 to 100
  accentColor?: string;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  delay = 0,
  subText,
  rpmGauge,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative group bg-[#121212] border border-[#292929] hover:border-[#B5121B]/50 rounded-2xl p-6 transition-all duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_25px_rgba(181,18,27,0.15)] overflow-hidden"
    >
      {/* Top subtle red LED gradient strip on hover */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B5121B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Background carbon/machined mesh accent */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#B5121B]/5 rounded-full blur-2xl pointer-events-none group-hover:bg-[#B5121B]/10 transition-colors" />

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B5121B] shadow-[0_0_6px_#B5121B]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[#929292] font-mono">
              {title}
            </span>
          </div>
          <div className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight font-mono">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </div>
        </div>

        <div className="w-11 h-11 rounded-xl bg-[#181818] border border-[#292929] group-hover:border-[#B5121B]/40 group-hover:bg-[#B5121B]/10 flex items-center justify-center text-[#929292] group-hover:text-[#F5F5F5] transition-all duration-200 shadow-inner">
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Progress / Gauge bar or Subtext */}
      <div className="mt-4 pt-4 border-t border-[#292929]/70 flex items-center justify-between text-xs">
        {change ? (
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center font-bold font-mono ${
                isPositive ? 'text-[#35C759]' : 'text-[#B5121B]'
              }`}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
              )}
              {change}
            </span>
            <span className="text-[#929292]">vs last week</span>
          </div>
        ) : subText ? (
          <span className="text-[#929292] font-mono">{subText}</span>
        ) : (
          <span className="text-[#929292] flex items-center gap-1">
            <Activity className="w-3 h-3 text-[#35C759]" /> Active Stream
          </span>
        )}

        {rpmGauge !== undefined && (
          <div className="flex items-center gap-1.5" title="Engine Throughput Index">
            <div className="w-16 h-1.5 bg-[#181818] rounded-full overflow-hidden border border-[#292929]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${rpmGauge}%` }}
                transition={{ duration: 1, delay: delay + 0.2 }}
                className={`h-full ${
                  rpmGauge > 80 ? 'bg-[#B5121B] shadow-[0_0_8px_#B5121B]' : 'bg-[#F5F5F5]'
                }`}
              />
            </div>
            <span className="text-[10px] font-mono text-[#929292]">{rpmGauge}%</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
export default StatsCard;
