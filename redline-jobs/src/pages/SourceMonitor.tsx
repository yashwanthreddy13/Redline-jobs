import React, { useState, useEffect } from 'react';
import { JobSource } from '../types';
import { sourcesService } from '../services/sources';
import { Button } from '../components/ui/Button';
import { useToast } from '../context/ToastContext';
import {
  Layers,
  RefreshCw,
  Activity,
  Globe,
  Code2,
  Wifi,
  Cpu,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Code2,
  Wifi,
  Cpu,
  Briefcase,
};

export const SourceMonitor: React.FC = () => {
  const [sources, setSources] = useState<JobSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const { addToast } = useToast();

  const loadSources = async () => {
    setIsLoading(true);
    try {
      const data = await sourcesService.getSources();
      setSources(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  const handleTriggerSync = async (sourceId: string, name: string) => {
    setSyncingId(sourceId);
    addToast({
      title: `Syncing ${name}...`,
      message: 'Dispatching asynchronous worker to stream latest records.',
      type: 'info',
    });

    const updated = await sourcesService.triggerSourceSync(sourceId);
    setSyncingId(null);

    if (updated) {
      setSources((prev) => prev.map((s) => (s.id === sourceId ? updated : s)));
      addToast({
        title: `${name} Synchronized!`,
        message: `Fetched latest records. Ingestion latency: ${updated.latencyMs}ms.`,
        type: 'success',
      });
    }
  };

  const handleToggleStatus = async (sourceId: string) => {
    const updated = await sourcesService.toggleSourceStatus(sourceId);
    if (updated) {
      setSources((prev) => prev.map((s) => (s.id === sourceId ? updated : s)));
      addToast({
        title: `Source ${updated.status}`,
        message: `${updated.name} is now ${updated.status}.`,
        type: 'info',
      });
    }
  };

  const totalIndexed = sources.reduce((acc, s) => acc + s.totalJobs, 0);
  const totalToday = sources.reduce((acc, s) => acc + s.newJobsToday, 0);

  return (
    <div className="space-y-8 pb-12">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-4 h-4 text-[#B5121B]" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              TELEMETRY & INGESTION FEEDS
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Job Sources</h1>
          <p className="text-sm text-[#929292] mt-0.5">
            Monitor public aggregator connectors, streaming latency, and scraping health metrics.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={loadSources}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Refresh All Feeds
        </Button>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">TOTAL AGGREGATED JOBS</span>
          <div className="text-3xl font-extrabold font-mono text-[#F5F5F5]">
            {totalIndexed.toLocaleString()}
          </div>
          <p className="text-[11px] text-[#35C759] font-mono">Across {sources.length} active connectors</p>
        </div>

        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">COLLECTED TODAY</span>
          <div className="text-3xl font-extrabold font-mono text-[#B5121B]">
            +{totalToday.toLocaleString()}
          </div>
          <p className="text-[11px] text-[#929292] font-mono">Rate: ~2,480 items/hr</p>
        </div>

        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">AVERAGE LATENCY</span>
          <div className="text-3xl font-extrabold font-mono text-[#35C759]">
            172 ms
          </div>
          <p className="text-[11px] text-[#929292] font-mono">99.2% uptime SLA</p>
        </div>
      </div>

      {/* Sources Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#F5F5F5] flex items-center gap-2">
          <Activity className="w-5 h-5 text-[#B5121B]" /> Active Streaming Connectors
        </h2>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-[#121212] border border-[#292929] rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {sources.map((source) => {
              const Icon = ICON_MAP[source.iconName] || Globe;
              const isSyncing = syncingId === source.id || source.status === 'SYNCING';

              return (
                <div
                  key={source.id}
                  className="bg-[#121212] border border-[#292929] hover:border-[#B5121B]/50 rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_15px_rgba(181,18,27,0.12)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
                >
                  {/* Left info */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#292929] flex items-center justify-center text-[#F5F5F5] shrink-0 shadow-inner">
                      <Icon className="w-6 h-6 text-[#B5121B]" />
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-base font-bold text-[#F5F5F5]">{source.name}</h3>
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                            source.status === 'ACTIVE'
                              ? 'bg-[#35C759]/10 text-[#35C759] border-[#35C759]/30'
                              : source.status === 'DELAYED'
                              ? 'bg-[#FFB020]/10 text-[#FFB020] border-[#FFB020]/30'
                              : 'bg-[#929292]/10 text-[#929292] border-[#929292]/30'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              source.status === 'ACTIVE'
                                ? 'bg-[#35C759] animate-pulse'
                                : source.status === 'DELAYED'
                                ? 'bg-[#FFB020]'
                                : 'bg-[#929292]'
                            }`}
                          />
                          {source.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#929292] leading-relaxed">{source.description}</p>
                    </div>
                  </div>

                  {/* Middle Metrics Matrix */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto text-xs font-mono pt-3 lg:pt-0 border-t lg:border-t-0 border-[#292929]">
                    <div>
                      <span className="text-[#929292] text-[10px] block">TOTAL INDEXED</span>
                      <span className="text-[#F5F5F5] font-bold text-sm">
                        {source.totalJobs.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#929292] text-[10px] block">NEW TODAY</span>
                      <span className="text-[#35C759] font-bold text-sm">
                        +{source.newJobsToday}
                      </span>
                    </div>

                    <div>
                      <span className="text-[#929292] text-[10px] block">LATENCY</span>
                      <span className="text-[#F5F5F5] font-bold text-sm">{source.latencyMs}ms</span>
                    </div>

                    <div>
                      <span className="text-[#929292] text-[10px] block">LAST FETCH</span>
                      <span className="text-[#929292] text-xs font-sans">{source.lastFetchTime}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 w-full lg:w-auto">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleTriggerSync(source.id, source.name)}
                      isLoading={isSyncing}
                      className="flex-1 lg:flex-initial text-xs"
                      leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />}
                    >
                      Trigger Sync
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleToggleStatus(source.id)}
                      className="text-xs"
                    >
                      {source.status === 'PAUSED' ? 'Resume' : 'Pause'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SourceMonitor;
