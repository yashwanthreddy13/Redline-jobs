import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ANALYTICS_MOCK_DATA } from '../data/mockJobs';
import { BarChart3, TrendingUp, MapPin, Layers, IndianRupee, Briefcase, Activity } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const Analytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'14d' | '30d' | '90d'>('14d');

  const COLORS = ['#B5121B', '#E53E3E', '#929292', '#780A10', '#4A5568', '#2D3748'];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BarChart3 className="w-4 h-4 text-[#B5121B]" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              MARKET TELEMETRY &amp; INTELLIGENCE
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Analytics</h1>
          <p className="text-sm text-[#929292] mt-0.5">
            Deep insights into hiring velocity, compensation distribution, and tech stack demand.
          </p>
        </div>

        {/* Time Filter */}
        <div className="flex items-center p-1 bg-[#121212] border border-[#292929] rounded-xl text-xs font-mono">
          {(['14d', '30d', '90d'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 rounded-lg transition-colors font-bold uppercase ${
                timeRange === range
                  ? 'bg-[#B5121B] text-white shadow-[0_0_10px_rgba(181,18,27,0.5)]'
                  : 'text-[#929292] hover:text-[#F5F5F5]'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">JOBS COLLECTED</span>
          <div className="text-3xl font-extrabold font-mono text-[#F5F5F5]">12,480</div>
          <p className="text-[11px] text-[#35C759] font-mono">+1,248 today</p>
        </div>

        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">COLLECTION RATE</span>
          <div className="text-3xl font-extrabold font-mono text-[#B5121B]">2,480 / hr</div>
          <p className="text-[11px] text-[#929292] font-mono">Peak RPM throughput</p>
        </div>

        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">VALIDATION RATE</span>
          <div className="text-3xl font-extrabold font-mono text-[#35C759]">96.8%</div>
          <p className="text-[11px] text-[#929292] font-mono">Dedup & anti-spam active</p>
        </div>

        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-1">
          <span className="text-xs font-mono text-[#929292] uppercase">ACTIVE SOURCES</span>
          <div className="text-3xl font-extrabold font-mono text-[#F5F5F5]">12 Connectors</div>
          <p className="text-[11px] text-[#929292] font-mono">Streaming 24/7</p>
        </div>
      </div>

      {/* Primary Chart: Daily Ingestion Velocity */}
      <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#292929]">
          <div>
            <h3 className="font-bold text-base text-[#F5F5F5] flex items-center gap-2 font-mono">
              <TrendingUp className="w-4 h-4 text-[#B5121B]" /> Daily Jobs Ingestion Velocity
            </h3>
            <p className="text-xs text-[#929292] mt-0.5">
              Comparison between raw stream payload and verified listings
            </p>
          </div>
          <span className="text-xs font-mono text-[#35C759] font-bold">● High Velocity</span>
        </div>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ANALYTICS_MOCK_DATA.jobsPerDay}>
              <defs>
                <linearGradient id="redlineGlow2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#B5121B" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#B5121B" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#929292" fontSize={11} tickLine={false} />
              <YAxis stroke="#929292" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#121212',
                  borderColor: '#292929',
                  borderRadius: '12px',
                  color: '#F5F5F5',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="jobs"
                name="Total Streamed"
                stroke="#B5121B"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#redlineGlow2)"
              />
              <Area
                type="monotone"
                dataKey="validated"
                name="Validated & Deduped"
                stroke="#F5F5F5"
                strokeWidth={2}
                fill="none"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Jobs by Location & Jobs by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jobs by Location */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
            <h3 className="font-bold text-sm text-[#F5F5F5] flex items-center gap-2 font-mono">
              <MapPin className="w-4 h-4 text-[#B5121B]" /> Jobs by Location Cluster
            </h3>
            <span className="text-xs font-mono text-[#929292]">Top Tech Hubs</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_MOCK_DATA.jobsByLocation} layout="vertical">
                <XAxis type="number" stroke="#929292" fontSize={11} tickLine={false} />
                <YAxis dataKey="location" type="category" stroke="#929292" fontSize={11} tickLine={false} width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#292929',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#B5121B" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Jobs by Category */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
            <h3 className="font-bold text-sm text-[#F5F5F5] flex items-center gap-2 font-mono">
              <Layers className="w-4 h-4 text-[#B5121B]" /> Jobs by Tech Specialization
            </h3>
            <span className="text-xs font-mono text-[#929292]">Demand Share</span>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ANALYTICS_MOCK_DATA.jobsByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {ANALYTICS_MOCK_DATA.jobsByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#292929',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-mono text-[#929292] pt-2 border-t border-[#292929]">
            {ANALYTICS_MOCK_DATA.jobsByCategory.map((c, i) => (
              <div key={c.name} className="flex items-center gap-1.5 truncate">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="truncate">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: Salary Distribution & Experience Demand */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Salary Distribution */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
            <h3 className="font-bold text-sm text-[#F5F5F5] flex items-center gap-2 font-mono">
              <IndianRupee className="w-4 h-4 text-[#35C759]" /> Compensation Brackets
            </h3>
            <span className="text-xs font-mono text-[#929292]">Annual LPA</span>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_MOCK_DATA.salaryDistribution}>
                <XAxis dataKey="bracket" stroke="#929292" fontSize={11} tickLine={false} />
                <YAxis stroke="#929292" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#292929',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#B5121B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Experience Demand */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
            <h3 className="font-bold text-sm text-[#F5F5F5] flex items-center gap-2 font-mono">
              <Briefcase className="w-4 h-4 text-[#FFB020]" /> Experience Level Demand
            </h3>
            <span className="text-xs font-mono text-[#929292]">Seniority Curve</span>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ANALYTICS_MOCK_DATA.experienceDemand}>
                <XAxis dataKey="level" stroke="#929292" fontSize={10} tickLine={false} />
                <YAxis stroke="#929292" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#292929',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" fill="#780A10" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
