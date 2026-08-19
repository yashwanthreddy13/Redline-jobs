import React from 'react';
import { PipelineNodeData } from '../../types';
import { motion } from 'framer-motion';
import {
  Radio,
  Terminal,
  FileCode2,
  ShieldCheck,
  Database,
  Zap,
  Layout,
  Server,
  Activity,
} from 'lucide-react';

interface PipelineNodeCardProps {
  node: PipelineNodeData;
  index: number;
  isSelected?: boolean;
  onSelect?: (node: PipelineNodeData) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Radio,
  Terminal,
  FileCode2,
  ShieldCheck,
  Database,
  Zap,
  Layout,
  Server,
};

export const PipelineNodeCard: React.FC<PipelineNodeCardProps> = ({
  node,
  index,
  isSelected,
  onSelect,
}) => {
  const IconComponent = ICON_MAP[node.icon] || Activity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      onClick={() => onSelect && onSelect(node)}
      className={`group relative bg-[#121212] border rounded-2xl p-5 transition-all duration-200 cursor-pointer overflow-hidden select-none ${
        isSelected
          ? 'border-[#B5121B] shadow-[0_0_30px_rgba(181,18,27,0.3)] bg-[#161616]'
          : 'border-[#292929] hover:border-[#B5121B]/50 hover:shadow-[0_10px_25px_rgba(0,0,0,0.8)]'
      }`}
    >
      {/* Top redline status line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B5121B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Node Index + Category */}
      <div className="flex items-center justify-between mb-3 text-[10px] font-mono">
        <span className="text-[#929292] font-bold">
          STAGE 0{index + 1}
        </span>
        <span
          className={`flex items-center gap-1.5 font-bold uppercase ${
            node.status === 'RUNNING'
              ? 'text-[#35C759]'
              : node.status === 'OPTIMAL'
              ? 'text-[#F5F5F5]'
              : 'text-[#FFB020]'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              node.status === 'RUNNING'
                ? 'bg-[#35C759] shadow-[0_0_8px_#35C759] animate-pulse'
                : 'bg-[#B5121B] shadow-[0_0_8px_#B5121B]'
            }`}
          />
          {node.status}
        </span>
      </div>

      {/* Node Title & Icon */}
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl bg-[#181818] border border-[#292929] group-hover:border-[#B5121B]/40 group-hover:bg-[#B5121B]/10 flex items-center justify-center text-[#F5F5F5] group-hover:text-[#B5121B] transition-colors shadow-inner shrink-0">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-sm font-extrabold text-[#F5F5F5] group-hover:text-white truncate font-mono tracking-tight">
            {node.name}
          </h4>
          <p className="text-[11px] text-[#929292] truncate">{node.category}</p>
        </div>
      </div>

      {/* Processed Count & RPM metric */}
      <div className="grid grid-cols-2 gap-2 my-3 p-2.5 rounded-xl bg-[#080808] border border-[#292929] text-xs font-mono">
        <div>
          <span className="text-[10px] text-[#929292] block">PROCESSED</span>
          <span className="font-bold text-[#F5F5F5]">
            {node.processedCount.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-[10px] text-[#929292] block">LATENCY</span>
          <span className="font-bold text-[#35C759]">{node.latencyMs}ms</span>
        </div>
      </div>

      {/* Engine RPM gauge bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-[10px] font-mono text-[#929292]">
          <span>THROUGHPUT</span>
          <span className="text-[#B5121B] font-bold">{node.rpmRate} RPM</span>
        </div>
        <div className="w-full bg-[#181818] h-1.5 rounded-full overflow-hidden border border-[#292929]">
          <div
            className="bg-gradient-to-r from-[#929292] via-[#B5121B] to-[#780A10] h-full rounded-full"
            style={{ width: `${Math.min((node.rpmRate / 8000) * 100, 100)}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
