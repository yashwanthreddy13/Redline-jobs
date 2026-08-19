import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Activity,
  Bookmark,
  FileSpreadsheet,
  Search,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Flame,
} from 'lucide-react';
import { StatsCard } from '../components/ui/StatsCard';
import { JobCard } from '../components/jobs/JobCard';
import { Button } from '../components/ui/Button';
import { SpeedometerGauge } from '../components/ui/SpeedometerGauge';
import { Job } from '../types';
import { jobsService } from '../services/jobs';
import { applicationsService } from '../services/applications';
import { useAuth } from '../context/AuthContext';
import { useSavedJobs } from '../context/SavedJobsContext';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ANALYTICS_MOCK_DATA } from '../data/mockJobs';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { savedCount } = useSavedJobs();
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [appCount, setAppCount] = useState<number>(5);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        const [jobsRes, apps] = await Promise.all([
          jobsService.getJobs({ limit: 4 }),
          applicationsService.getApplications(),
        ]);
        setRecentJobs(jobsRes.jobs);
        setAppCount(apps.length);
      } catch (e) {
        console.error(e);
      }
    };
    loadDashboardData();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#121212] border border-[#292929] rounded-2xl p-6 relative overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-[#B5121B]/10 to-transparent pointer-events-none" />

        <div className="relative z-10 space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#35C759] shadow-[0_0_8px_#35C759]" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              PILOT COCKPIT ONLINE
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F5F5F5] tracking-tight">
            Welcome back, {profile.fullName.split(' ')[0] || 'Rider'} 👋
          </h1>
          <p className="text-sm text-[#929292]">
            Accelerate your career today. 1,248 new verified tech positions indexed since yesterday.
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-3 w-full sm:w-auto">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/jobs')}
            className="w-full sm:w-auto font-bold uppercase tracking-wider font-mono text-xs"
            leftIcon={<Search className="w-4 h-4" />}
          >
            + SEARCH JOBS
          </Button>
        </div>
      </div>

      {/* 4 Animated Stats Cards (GT650 Speedometer Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard
          title="Total Jobs"
          value={12480}
          change="+14.2%"
          isPositive={true}
          icon={Briefcase}
          delay={0.05}
          rpmGauge={85}
        />
        <StatsCard
          title="New Today"
          value={1248}
          change="+28.4%"
          isPositive={true}
          icon={Activity}
          delay={0.1}
          rpmGauge={92}
        />
        <StatsCard
          title="Saved Jobs"
          value={savedCount || 42}
          subText="In your gear bag"
          icon={Bookmark}
          delay={0.15}
          rpmGauge={60}
        />
        <StatsCard
          title="Applications"
          value={appCount || 18}
          change="+3 active"
          isPositive={true}
          icon={FileSpreadsheet}
          delay={0.2}
          rpmGauge={75}
        />
      </div>

      {/* Grid: Job Activity Chart + Career Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recharts Job Activity Curve */}
        <div className="lg:col-span-2 bg-[#121212] border border-[#292929] rounded-2xl p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-4 mb-2 border-b border-[#292929]">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#B5121B]" />
                <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
                  Job Ingestion Velocity (14 Days)
                </h3>
              </div>
              <p className="text-xs text-[#929292] mt-0.5">
                Daily stream volume and validated listings count
              </p>
            </div>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#35C759]/10 text-[#35C759] border border-[#35C759]/30">
              ● 2,480 / hr
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_MOCK_DATA.jobsPerDay}>
                <defs>
                  <linearGradient id="redlineGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#B5121B" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#B5121B" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  stroke="#929292"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#292929' }}
                />
                <YAxis
                  stroke="#929292"
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: '#292929' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#121212',
                    borderColor: '#292929',
                    borderRadius: '12px',
                    color: '#F5F5F5',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#B5121B' }}
                />
                <Area
                  type="monotone"
                  dataKey="jobs"
                  stroke="#B5121B"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#redlineGlow)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Col: Career Insights & Tachometer Gauge */}
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-6 flex flex-col justify-between items-center text-center">
          <div className="w-full text-left pb-3 border-b border-[#292929]">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#B5121B]" />
              <h3 className="font-bold text-sm text-[#F5F5F5] uppercase tracking-wider font-mono">
                Career Insights
              </h3>
            </div>
            <p className="text-xs text-[#929292] mt-0.5">Profile Match & Readiness Index</p>
          </div>

          <div className="my-4">
            <SpeedometerGauge
              value={94}
              label="MATCH RPM"
              subLabel="94% MATCH"
              size={160}
              redlineThreshold={85}
            />
          </div>

          <div className="w-full space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#080808] border border-[#292929]">
              <span className="text-[#929292]">Python & FastAPI Fit</span>
              <span className="text-[#35C759] font-bold">98% High</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#080808] border border-[#292929]">
              <span className="text-[#929292]">React & UI Systems</span>
              <span className="text-[#35C759] font-bold">94% High</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-[#080808] border border-[#292929]">
              <span className="text-[#929292]">Market Salary Bracket</span>
              <span className="text-[#F5F5F5] font-bold">₹28L - ₹40L</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent High-Priority Jobs Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-[#F5F5F5] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B5121B]" /> Recent Matching Opportunities
            </h2>
            <p className="text-xs text-[#929292] mt-0.5">
              Curated positions matching your stack and compensation target
            </p>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/jobs')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            View All 12,480 Jobs
          </Button>
        </div>

        <div className="space-y-4">
          {recentJobs.map((job, index) => (
            <JobCard key={job.id} job={job} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
