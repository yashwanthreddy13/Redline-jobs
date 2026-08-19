import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Flame,
  ArrowRight,
  Layers,
  ShieldCheck,
  Zap,
  Bookmark,
  FileSpreadsheet,
  BarChart3,
  Briefcase,
  IndianRupee,
  Clock,
  CheckCircle2,
  TrendingUp,
  Star,
} from 'lucide-react';
import { Button } from '../components/ui/Button';

// Mock job previews for the product showcase
const SHOWCASE_JOBS = [
  {
    id: 1,
    title: 'Senior Python Engineer',
    company: 'Zepto',
    location: 'Bangalore',
    salary: '₹28L – ₹40L',
    type: 'Full-time',
    skills: ['Python', 'FastAPI', 'PostgreSQL'],
    match: 98,
    posted: '2h ago',
    color: '#35C759',
  },
  {
    id: 2,
    title: 'Staff Frontend Engineer',
    company: 'Razorpay',
    location: 'Remote',
    salary: '₹32L – ₹48L',
    type: 'Remote',
    skills: ['React', 'TypeScript', 'GraphQL'],
    match: 94,
    posted: '4h ago',
    color: '#B5121B',
  },
  {
    id: 3,
    title: 'ML Infrastructure Lead',
    company: 'Sarvam AI',
    location: 'Bangalore',
    salary: '₹40L – ₹60L',
    type: 'Full-time',
    skills: ['PyTorch', 'Kubernetes', 'Go'],
    match: 88,
    posted: '6h ago',
    color: '#FFB020',
  },
  {
    id: 4,
    title: 'DevOps Platform Engineer',
    company: 'Postman',
    location: 'Pune / Remote',
    salary: '₹22L – ₹34L',
    type: 'Hybrid',
    skills: ['Terraform', 'AWS', 'Docker'],
    match: 82,
    posted: '9h ago',
    color: '#35C759',
  },
];

const PIPELINE_STAGES = [
  { label: 'Applied', count: 8, color: '#929292' },
  { label: 'Interview', count: 3, color: '#FFB020' },
  { label: 'Offer', count: 1, color: '#35C759' },
  { label: 'Rejected', count: 2, color: '#B5121B' },
];

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [activeJobIdx, setActiveJobIdx] = useState(0);

  // Cycle through jobs in the showcase
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveJobIdx((prev) => (prev + 1) % SHOWCASE_JOBS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword.trim()) params.append('q', keyword.trim());
    if (location.trim()) params.append('loc', location.trim());
    navigate(`/jobs?${params.toString()}`);
  };

  const features = [
    {
      icon: Layers,
      title: 'Multi-Source Aggregation',
      description: 'Collects verified engineering opportunities from public job feeds in real-time.',
    },
    {
      icon: Zap,
      title: 'High-Velocity Smart Search',
      description: 'Filter instantly across tech stacks, experience levels, and salary ranges.',
    },
    {
      icon: ShieldCheck,
      title: 'Automated Validation Gate',
      description: 'Deduplication and anti-spam filters ensure only active, verified roles reach you.',
    },
    {
      icon: Bookmark,
      title: 'Gear Bag Saved Jobs',
      description: 'Bookmark high-priority vacancies with instant localStorage persistence.',
    },
    {
      icon: FileSpreadsheet,
      title: 'Kanban Application Tracker',
      description: 'Track your career from application to hire on a fluid 4-stage board.',
    },
    {
      icon: BarChart3,
      title: 'Precision Career Analytics',
      description: 'Real-time telemetry on salary distributions, location clusters, and tech stacks.',
    },
  ];

  const steps = [
    { step: '01', title: 'DISCOVER', desc: 'Scan 12+ public endpoints 24/7' },
    { step: '02', title: 'COLLECT', desc: 'Async fetchers stream data' },
    { step: '03', title: 'VALIDATE', desc: 'Deduplicate & normalize schemas' },
    { step: '04', title: 'SEARCH', desc: 'Match your exact stack & salary' },
    { step: '05', title: 'APPLY', desc: 'Dispatch at full throttle' },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] selection:bg-[#B5121B] selection:text-white relative overflow-hidden">
      {/* Background ambience */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-[#B5121B]/10 blur-[160px] rounded-full" />
        <div className="absolute top-[35%] right-[5%] w-[450px] h-[450px] bg-[#780A10]/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-[radial-gradient(#292929_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.15]" />
      </div>

      {/* Navigation */}
      <header className="relative z-20 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-[#292929]/60">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B5121B] to-[#780A10] shadow-[0_0_20px_rgba(181,18,27,0.5)] flex items-center justify-center">
            <Flame className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <span className="font-black text-xl tracking-widest text-[#F5F5F5]">
              RED<span className="text-[#B5121B]">LINE</span>
            </span>
            <span className="text-[10px] block font-mono text-[#929292] -mt-1 tracking-wider">
              ACCELERATE YOUR CAREER
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#929292]">
          <Link to="/jobs" className="hover:text-white transition-colors">Find Jobs</Link>
          <Link to="/sources" className="hover:text-white transition-colors">Job Sources</Link>
          <Link to="/pipeline" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B5121B] animate-pulse" />
            Engine Room
          </Link>
          <Link to="/analytics" className="hover:text-white transition-colors">Analytics</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-semibold text-[#929292] hover:text-[#F5F5F5] px-4 py-2 transition-colors">
            Log In
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="md">Sign Up Free</Button>
          </Link>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121212] border border-[#292929] text-xs font-mono text-[#929292] mb-6 shadow-inner"
        >
          <span className="w-2 h-2 rounded-full bg-[#35C759] shadow-[0_0_8px_#35C759]" />
          <span>PARALLEL-TWIN ARCHITECTURE • 12-SOURCE AGGREGATION</span>
          <span className="text-[#B5121B] font-bold">● LIVE</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#F5F5F5] mb-6 leading-[1.08]"
        >
          Accelerate Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F5F5F5] via-[#B5121B] to-[#780A10]">
            Career Journey.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#929292] max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          One platform to search, save, track, and analyze tech opportunities — aggregated
          from multiple sources, validated in real-time.
        </motion.p>

        {/* Hero Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <form
            onSubmit={handleSearch}
            className="p-2 sm:p-3 rounded-2xl bg-[#121212] border border-[#292929] shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(181,18,27,0.15)] flex flex-col md:flex-row gap-2.5"
          >
            <div className="flex-1 flex items-center bg-[#080808] border border-[#292929] focus-within:border-[#B5121B] rounded-xl px-4 py-3.5 transition-colors">
              <Search className="w-5 h-5 text-[#929292] mr-3 shrink-0" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Job title or skill (Python, React, FastAPI, Go...)"
                className="w-full bg-transparent border-none text-sm text-[#F5F5F5] placeholder-[#929292]/60 focus:outline-none"
              />
            </div>
            <div className="flex-1 flex items-center bg-[#080808] border border-[#292929] focus-within:border-[#B5121B] rounded-xl px-4 py-3.5 transition-colors">
              <MapPin className="w-5 h-5 text-[#B5121B] mr-3 shrink-0" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location (Bangalore, Remote, Pune...)"
                className="w-full bg-transparent border-none text-sm text-[#F5F5F5] placeholder-[#929292]/60 focus:outline-none"
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full md:w-auto px-8 font-bold tracking-wide uppercase font-mono text-sm"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              SEARCH JOBS
            </Button>
          </form>

          {/* Trending tags */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-[#929292]">
            <span className="font-mono">Trending:</span>
            {['Python Architect', 'FastAPI', 'React 19', 'AI/ML', 'Remote Go', 'DevOps'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => { setKeyword(tag); navigate(`/jobs?q=${encodeURIComponent(tag)}`); }}
                className="px-2.5 py-1 rounded-full bg-[#181818] border border-[#292929] hover:border-[#B5121B] hover:text-[#F5F5F5] transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Live Metrics Ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 p-6 rounded-2xl bg-[#121212]/70 border border-[#292929] backdrop-blur-sm"
        >
          {[
            { val: '12,480+', label: 'Verified Jobs', color: '#F5F5F5' },
            { val: '96.8%', label: 'Validation Rate', color: '#35C759' },
            { val: '<120ms', label: 'Query Latency', color: '#B5121B' },
            { val: '12 Active', label: 'Ingestion Feeds', color: '#F5F5F5' },
          ].map((m) => (
            <div key={m.label}>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono" style={{ color: m.color }}>{m.val}</div>
              <p className="text-xs text-[#929292] font-mono uppercase mt-1">{m.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── PRODUCT SHOWCASE (THE KEY SECTION) ── */}
      <section className="relative z-10 border-t border-[#292929] bg-gradient-to-b from-[#080808] to-[#0d0d0d] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold font-mono text-[#B5121B] uppercase tracking-widest">
              See It In Action
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] mt-2">
              Everything You Need, Engineered in One Place
            </h2>
            <p className="text-sm text-[#929292] mt-2 max-w-lg mx-auto">
              Search, save, apply and track — here's the actual interface, not a marketing screenshot.
            </p>
          </div>

          {/* 2-col layout: Job Feed Preview + Tracker Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

            {/* LEFT: Animated Job Cards Feed */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 pb-3 border-b border-[#292929]">
                <div className="w-2 h-2 rounded-full bg-[#B5121B] animate-pulse shadow-[0_0_8px_#B5121B]" />
                <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
                  Live Job Feed — 12,480 Active Listings
                </span>
              </div>

              {/* Search bar mockup */}
              <div className="flex items-center gap-2 p-3 rounded-xl bg-[#121212] border border-[#292929]">
                <Search className="w-4 h-4 text-[#929292] shrink-0" />
                <span className="text-sm text-[#929292]">Python, FastAPI, React...</span>
                <div className="ml-auto flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#B5121B]/20 border border-[#B5121B]/40 text-[10px] font-mono text-[#B5121B] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B5121B] animate-pulse" />
                  SEARCHING
                </div>
              </div>

              {/* Animated Job Cards */}
              <AnimatePresence mode="popLayout">
                {SHOWCASE_JOBS.map((job, idx) => {
                  const isActive = idx === activeJobIdx;
                  return (
                    <motion.div
                      key={job.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{
                        opacity: isActive ? 1 : 0.55,
                        y: 0,
                        scale: isActive ? 1 : 0.98,
                        borderColor: isActive ? 'rgba(181,18,27,0.45)' : 'rgba(41,41,41,1)',
                      }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                      className="group p-4 rounded-2xl bg-[#121212] border border-[#292929] hover:border-[#B5121B]/40 cursor-pointer relative overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-all"
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeGlow"
                          className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#B5121B] to-[#780A10]"
                        />
                      )}

                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#181818] border border-[#292929] flex items-center justify-center text-sm font-extrabold text-[#F5F5F5] shrink-0">
                          {job.company.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-bold text-sm text-[#F5F5F5] truncate">{job.title}</h4>
                            <span
                              className="text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0"
                              style={{
                                background: `${job.color}18`,
                                color: job.color,
                                border: `1px solid ${job.color}44`,
                              }}
                            >
                              {job.match}% MATCH
                            </span>
                          </div>
                          <p className="text-xs text-[#929292] mt-0.5">{job.company}</p>
                          <div className="flex items-center flex-wrap gap-3 mt-2 text-[11px] font-mono text-[#929292]">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-[#B5121B]" />{job.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <IndianRupee className="w-3 h-3 text-[#35C759]" />{job.salary}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />{job.posted}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mt-2.5">
                            {job.skills.map((s) => (
                              <span key={s} className="px-2 py-0.5 rounded-full bg-[#181818] border border-[#292929] text-[10px] font-mono text-[#929292]">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#292929]">
                        <span className="text-[10px] font-mono text-[#929292] flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />{job.type}
                        </span>
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#292929] text-[#929292] hover:text-[#F5F5F5] transition-all border border-[#292929]">
                            <Bookmark className="w-3.5 h-3.5" />
                          </button>
                          <button className="px-3 py-1.5 rounded-lg bg-[#B5121B]/20 hover:bg-[#B5121B]/40 text-[#B5121B] text-[10px] font-mono font-bold border border-[#B5121B]/40 transition-all">
                            APPLY NOW
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* RIGHT: Application Tracker + Analytics mini-panel */}
            <div className="space-y-5">
              {/* Kanban Tracker Preview */}
              <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-4 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-4 h-4 text-[#B5121B]" />
                    <span className="font-bold text-sm text-[#F5F5F5] font-mono uppercase tracking-wide">
                      Application Tracker
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#929292]">14 total</span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {PIPELINE_STAGES.map((stage) => (
                    <div key={stage.label} className="p-3 rounded-xl bg-[#080808] border border-[#292929] text-center space-y-1">
                      <div className="text-2xl font-extrabold font-mono" style={{ color: stage.color }}>
                        {stage.count}
                      </div>
                      <div className="text-[10px] font-mono text-[#929292] uppercase">{stage.label}</div>
                    </div>
                  ))}
                </div>

                {/* Mini bar visual */}
                <div className="space-y-2">
                  {PIPELINE_STAGES.map((stage) => (
                    <div key={stage.label} className="flex items-center gap-3">
                      <span className="text-[10px] font-mono text-[#929292] w-14 shrink-0">{stage.label}</span>
                      <div className="flex-1 h-1.5 bg-[#292929] rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(stage.count / 14) * 100}%` }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: 0.5 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: stage.color }}
                        />
                      </div>
                      <span className="text-[10px] font-mono text-[#929292] w-6 text-right">{stage.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Analytics mini-card */}
              <div className="bg-[#121212] border border-[#292929] rounded-2xl p-5 space-y-4 shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
                <div className="flex items-center gap-2 pb-3 border-b border-[#292929]">
                  <BarChart3 className="w-4 h-4 text-[#35C759]" />
                  <span className="font-bold text-sm text-[#F5F5F5] font-mono uppercase tracking-wide">
                    Career Analytics
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Applied', value: '8', icon: CheckCircle2, color: '#929292' },
                    { label: 'Interviews', value: '3', icon: TrendingUp, color: '#FFB020' },
                    { label: 'Offer Rate', value: '12.5%', icon: Star, color: '#35C759' },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="p-3 rounded-xl bg-[#080808] border border-[#292929] text-center space-y-1.5">
                        <Icon className="w-4 h-4 mx-auto" style={{ color: stat.color }} />
                        <div className="text-xl font-extrabold font-mono" style={{ color: stat.color }}>
                          {stat.value}
                        </div>
                        <div className="text-[10px] font-mono text-[#929292]">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Simulated bar chart */}
                <div className="pt-2 border-t border-[#292929]">
                  <span className="text-[10px] font-mono text-[#929292] uppercase block mb-2">Jobs Per Day (7d)</span>
                  <div className="flex items-end gap-1.5 h-12">
                    {[32, 58, 44, 76, 62, 90, 71].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${(h / 90) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                        className="flex-1 rounded-t-sm"
                        style={{
                          backgroundColor: i === 5 ? '#B5121B' : '#292929',
                          boxShadow: i === 5 ? '0 0 8px rgba(181,18,27,0.6)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA link */}
              <Link to="/dashboard">
                <motion.div
                  whileHover={{ scale: 1.015 }}
                  className="w-full p-4 rounded-2xl bg-gradient-to-r from-[#B5121B]/20 to-[#780A10]/10 border border-[#B5121B]/40 flex items-center justify-between cursor-pointer hover:border-[#B5121B]/80 transition-all shadow-[0_0_20px_rgba(181,18,27,0.15)]"
                >
                  <div>
                    <p className="text-sm font-bold text-[#F5F5F5]">Enter the Cockpit</p>
                    <p className="text-xs text-[#929292] mt-0.5">Open your full career dashboard</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#B5121B]" />
                </motion.div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-20 border-t border-[#292929]">
        <div className="text-center mb-14">
          <span className="text-xs font-bold font-mono text-[#B5121B] uppercase tracking-widest">
            High-Performance Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] mt-2">
            How REDLINE Accelerates You
          </h2>
          <p className="text-sm text-[#929292] mt-2 max-w-md mx-auto">
            From raw web streaming to your dream offer in five precision stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative bg-[#121212] border border-[#292929] hover:border-[#B5121B]/50 rounded-2xl p-5 text-center group transition-all"
            >
              <span className="text-[11px] font-bold font-mono text-[#B5121B] block mb-2">STAGE {s.step}</span>
              <h3 className="text-base font-extrabold text-[#F5F5F5] group-hover:text-white font-mono">{s.title}</h3>
              <p className="text-xs text-[#929292] mt-1.5 leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FEATURES GRID ── */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-[#292929]">
        <div className="text-center mb-14">
          <span className="text-xs font-bold font-mono text-[#B5121B] uppercase tracking-widest">
            Engineered For Engineers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F5F5] mt-2">
            Built Like a Café-Racer: Pure Speed &amp; Power
          </h2>
          <p className="text-sm text-[#929292] mt-2 max-w-lg mx-auto">
            Zero bloat, dark mechanical precision, and real-time synchronization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-[#121212] border border-[#292929] hover:border-[#B5121B]/50 rounded-2xl p-6 transition-all duration-200 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(181,18,27,0.12)] group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#292929] group-hover:border-[#B5121B]/40 group-hover:bg-[#B5121B]/10 flex items-center justify-center text-[#F5F5F5] group-hover:text-[#B5121B] transition-colors mb-4 shadow-inner">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#F5F5F5] group-hover:text-white mb-2">{f.title}</h3>
                <p className="text-xs text-[#929292] leading-relaxed">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── BIG CTA ── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-b from-[#181818] to-[#121212] border border-[#292929] p-10 sm:p-16 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_30px_rgba(181,18,27,0.2)]"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#B5121B]/20 blur-[90px] rounded-full pointer-events-none" />
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#B5121B]/60 to-transparent" />

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F5F5F5] tracking-tight mb-4">
            Ready to Shift Into High Gear?
          </h2>
          <p className="text-sm sm:text-base text-[#929292] max-w-xl mx-auto mb-8 leading-relaxed">
            Join developers accelerating their career trajectory with REDLINE's real-time aggregation engine.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <Button variant="primary" size="lg" className="w-full sm:w-auto px-8 font-bold">
                Start Your Career Journey
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8">
                Explore 12,480+ Jobs
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#292929] bg-[#080808] py-8 text-center text-xs text-[#929292] font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#F5F5F5]">REDLINE JOBS</span>
            <span>•</span>
            <span>Accelerate Your Career.</span>
          </div>
          <div>© {new Date().getFullYear()} REDLINE. High Performance Frontend Engine.</div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
