import React, { useState, useEffect } from 'react';
import { TelemetryLog } from '../../types';
import { INITIAL_TELEMETRY_LOGS } from '../../data/mockJobs';
import { Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const TelemetryFeed: React.FC = () => {
  const [logs, setLogs] = useState<TelemetryLog[]>(INITIAL_TELEMETRY_LOGS);

  // Live simulation adding new telemetry logs periodically
  useEffect(() => {
    const timer = setInterval(() => {
      const sampleMessages = [
        { node: 'PYTHON FETCHER', level: 'SUCCESS' as const, msg: 'Streamed 14 new records from DevHiring Hub (latency 118ms).' },
        { node: 'PARSER', level: 'INFO' as const, msg: 'Normalized schemas: Extracted Python, React, and FastAPI skill clusters.' },
        { node: 'VALIDATION', level: 'SUCCESS' as const, msg: 'Anti-spam check passed: 14/14 payloads verified.' },
        { node: 'DATABASE', level: 'INFO' as const, msg: 'Batch committed: Vector embeddings generated.' },
        { node: 'FASTAPI', level: 'SUCCESS' as const, msg: 'Cache warm: Ingestion p99 at 14ms.' },
      ];

      const chosen = sampleMessages[Math.floor(Math.random() * sampleMessages.length)];
      const now = new Date();
      const timestamp = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');

      const newLog: TelemetryLog = {
        id: 'log-' + Date.now(),
        timestamp,
        nodeId: chosen.node,
        level: chosen.level,
        message: chosen.msg,
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 19)]);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-[#0e0e0e] border border-[#292929] rounded-2xl p-5 overflow-hidden">
      <div className="flex items-center justify-between pb-3 border-b border-[#292929] mb-4">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#B5121B]" />
          <h4 className="text-xs font-bold text-[#F5F5F5] uppercase tracking-wider font-mono">
            Live Engine Telemetry Stream
          </h4>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-mono text-[#929292]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#35C759] shadow-[0_0_6px_#35C759] animate-pulse" />
          <span>RECEIVING 60 FPS</span>
        </div>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto font-mono text-xs pr-2">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="p-2 rounded-lg bg-[#080808] border border-[#202020] flex items-start gap-2.5"
            >
              <span className="text-[#929292] text-[10px] shrink-0 pt-0.5">[{log.timestamp}]</span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 border ${
                  log.level === 'SUCCESS'
                    ? 'bg-[#35C759]/10 text-[#35C759] border-[#35C759]/30'
                    : log.level === 'WARN'
                    ? 'bg-[#FFB020]/10 text-[#FFB020] border-[#FFB020]/30'
                    : 'bg-[#181818] text-[#929292] border-[#292929]'
                }`}
              >
                {log.nodeId}
              </span>
              <p className="text-[#F5F5F5] text-xs leading-relaxed flex-1">{log.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
