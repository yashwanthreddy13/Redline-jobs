import React, { useState } from 'react';
import { PipelineNodeData } from '../types';
import { INITIAL_PIPELINE_NODES } from '../data/mockJobs';
import { PipelineNodeCard } from '../components/pipeline/PipelineNodeCard';
import { TelemetryFeed } from '../components/pipeline/TelemetryFeed';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useToast } from '../context/ToastContext';
import {
  Workflow,
  RotateCcw,
  Flame,
  Play,
  Pause,
} from 'lucide-react';

export const Pipeline: React.FC = () => {
  const [nodes, setNodes] = useState<PipelineNodeData[]>(INITIAL_PIPELINE_NODES);
  const [selectedNode, setSelectedNode] = useState<PipelineNodeData | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [rpmBoost, setRpmBoost] = useState(false);
  const { addToast } = useToast();

  const handleToggleRunning = () => {
    setIsRunning(!isRunning);
    addToast({
      title: isRunning ? 'Pipeline Streaming Paused' : 'Pipeline Streaming Resumed',
      message: isRunning ? 'Async fetchers standing by.' : 'Event loop engaged at 7,200 RPM.',
      type: isRunning ? 'warning' : 'success',
    });
  };

  const handleBoostRPM = () => {
    setRpmBoost(!rpmBoost);
    setNodes((prev) =>
      prev.map((n) => ({
        ...n,
        rpmRate: rpmBoost ? Math.max(n.rpmRate - 1200, 4500) : Math.min(n.rpmRate + 1400, 9000),
      }))
    );
    addToast({
      title: rpmBoost ? 'Overdrive Disengaged' : 'Overdrive Rev Engaged! ⚡',
      message: rpmBoost ? 'Standard 7.2k RPM nominal.' : 'Throttle wide open at 9,000 RPM peak rev.',
      type: 'success',
    });
  };

  const handleFlushCache = () => {
    addToast({
      title: 'FastAPI & Redis Cache Flushed',
      message: 'Warm-up cycle completed in 14ms.',
      type: 'info',
    });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] border border-[#292929] rounded-2xl p-6 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-[#B5121B]/15 to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#B5121B] shadow-[0_0_8px_#B5121B] animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              THE ENGINE ROOM • 8-STAGE PARALLEL PIPELINE
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Data Pipeline</h1>
          <p className="text-sm text-[#929292]">
            Visual architecture of our asynchronous scraping, normalization, and delivery engine.
          </p>
        </div>

        {/* Global Pipeline Controls */}
        <div className="relative z-10 flex flex-wrap items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleToggleRunning}
            leftIcon={isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          >
            {isRunning ? 'Pause Stream' : 'Resume Stream'}
          </Button>

          <Button
            variant={rpmBoost ? 'danger' : 'primary'}
            size="sm"
            onClick={handleBoostRPM}
            className="font-mono text-xs font-bold"
            leftIcon={<Flame className="w-3.5 h-3.5" />}
          >
            {rpmBoost ? '9.0k RPM (OVERDRIVE)' : 'Boost RPM'}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleFlushCache}
            className="text-xs text-[#929292]"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Flush Cache
          </Button>
        </div>
      </div>

      {/* 8-Stage Pipeline Interactive Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#F5F5F5] flex items-center gap-2">
            <Workflow className="w-5 h-5 text-[#B5121B]" /> Engine Architecture Diagram
          </h2>
          <span className="text-xs font-mono text-[#929292]">Click any node to inspect telemetry</span>
        </div>

        {/* Top Row: Stages 1 to 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {nodes.slice(0, 4).map((node, index) => (
            <PipelineNodeCard
              key={node.id}
              node={node}
              index={index}
              isSelected={selectedNode?.id === node.id}
              onSelect={(n) => setSelectedNode(n)}
            />
          ))}
        </div>

        {/* Mid Flow Indicator Banner */}
        <div className="py-2 flex items-center justify-center">
          <div className="px-4 py-1.5 rounded-full bg-[#121212] border border-[#292929] flex items-center gap-3 text-xs font-mono text-[#929292]">
            <span>INGESTION &amp; VALIDATION TIER</span>
            <span className="text-[#B5121B]">➔ ➔ ➔</span>
            <span>API &amp; EDGE DELIVERY TIER</span>
          </div>
        </div>

        {/* Bottom Row: Stages 5 to 8 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {nodes.slice(4, 8).map((node, index) => (
            <PipelineNodeCard
              key={node.id}
              node={node}
              index={index + 4}
              isSelected={selectedNode?.id === node.id}
              onSelect={(n) => setSelectedNode(n)}
            />
          ))}
        </div>
      </div>

      {/* Live Engine Telemetry Feed */}
      <TelemetryFeed />

      {/* Node Inspection Modal */}
      {selectedNode && (
        <Modal
          isOpen={!!selectedNode}
          onClose={() => setSelectedNode(null)}
          title={selectedNode.name}
          subtitle={`${selectedNode.category} • Telemetry Inspection`}
        >
          <div className="space-y-4 font-mono text-xs">
            <p className="text-sm font-sans text-[#929292] leading-relaxed">
              {selectedNode.description}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#292929]">
              <div className="p-3 rounded-xl bg-[#080808] border border-[#292929]">
                <span className="text-[#929292] text-[10px] block">THROUGHPUT</span>
                <span className="text-[#F5F5F5] font-bold text-sm">
                  {selectedNode.rpmRate} RPM
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#080808] border border-[#292929]">
                <span className="text-[#929292] text-[10px] block">TOTAL PROCESSED</span>
                <span className="text-[#35C759] font-bold text-sm">
                  {selectedNode.processedCount.toLocaleString()} items
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#080808] border border-[#292929]">
                <span className="text-[#929292] text-[10px] block">AVG LATENCY</span>
                <span className="text-[#F5F5F5] font-bold text-sm">
                  {selectedNode.latencyMs} ms
                </span>
              </div>
              <div className="p-3 rounded-xl bg-[#080808] border border-[#292929]">
                <span className="text-[#929292] text-[10px] block">ERROR RATE</span>
                <span className="text-[#35C759] font-bold text-sm">
                  {selectedNode.errorRate}%
                </span>
              </div>
            </div>

            {selectedNode.subMetrics && selectedNode.subMetrics.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-[11px] text-[#929292] uppercase font-bold">
                  Telemetry Registers
                </span>
                {selectedNode.subMetrics.map((sm, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between p-2 rounded-lg bg-[#080808] border border-[#202020]"
                  >
                    <span className="text-[#929292]">{sm.label}</span>
                    <span className="text-[#F5F5F5] font-bold">{sm.value}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-3 border-t border-[#292929] flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setSelectedNode(null)}>
                Close Inspector
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Pipeline;
