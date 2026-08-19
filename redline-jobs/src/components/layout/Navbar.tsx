import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Search, Bell, Activity, Sparkles, CheckCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const notifications = [
    {
      id: '1',
      title: 'New High Match Job',
      desc: 'Senior Python / FastAPI Architect matches 98% with your profile.',
      time: '10m ago',
      unread: true,
    },
    {
      id: '2',
      title: 'Interview Scheduled',
      desc: 'Apex Scale Labs confirmed Technical Round for Aug 21, 3:00 PM.',
      time: '2h ago',
      unread: true,
    },
    {
      id: '3',
      title: 'Pipeline Ingestion Burst',
      desc: 'TechBoards stream fetched 412 verified engineering positions.',
      time: '4h ago',
      unread: false,
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/jobs');
    }
  };

  return (
    <header className="h-16 bg-[#080808]/90 backdrop-blur-md border-b border-[#292929] sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6">
      {/* Left side: Mobile Menu Trigger + Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 rounded-lg bg-[#121212] border border-[#292929] text-[#929292] hover:text-[#F5F5F5] transition-colors"
          title="Open Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Top Quick Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md hidden sm:block">
          <Search className="w-4 h-4 text-[#929292] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search jobs, tech stacks, locations... (Press Enter)"
            className="w-full bg-[#121212] border border-[#292929] focus:border-[#B5121B] text-xs text-[#F5F5F5] placeholder-[#929292]/60 rounded-xl pl-9 pr-12 py-2 transition-all outline-none focus:ring-1 focus:ring-[#B5121B]"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono bg-[#181818] border border-[#292929] px-1.5 py-0.5 rounded text-[#929292]">
            /
          </span>
        </form>
      </div>

      {/* Right side: Engine Status Pill + Notification Center + Quick CTA */}
      <div className="flex items-center gap-3">
        {/* Live Engine Status Badge */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#121212] border border-[#292929] text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#35C759] shadow-[0_0_8px_#35C759] animate-pulse" />
          <span className="text-[#929292]">PIPELINE:</span>
          <span className="text-[#F5F5F5] font-bold">2.4k/HR</span>
          <span className="text-[#B5121B] font-bold">● ONLINE</span>
        </div>

        {/* Notifications Popover Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl bg-[#121212] border border-[#292929] text-[#929292] hover:text-[#F5F5F5] hover:border-[#B5121B]/40 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#B5121B] rounded-full shadow-[0_0_6px_#B5121B]" />
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#121212] border border-[#292929] rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8),0_0_20px_rgba(181,18,27,0.15)] z-50 overflow-hidden"
              >
                <div className="p-4 border-b border-[#292929] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#F5F5F5]">Telemetry Alerts</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B5121B]/20 text-[#B5121B] border border-[#B5121B]/40 font-bold">
                      2 NEW
                    </span>
                  </div>
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-[#929292] hover:text-white p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="divide-y divide-[#292929] max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3.5 hover:bg-[#181818] transition-colors cursor-pointer ${
                        n.unread ? 'bg-[#181818]/40' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h5 className="text-xs font-bold text-[#F5F5F5] flex items-center gap-1.5">
                          {n.unread && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#B5121B] shrink-0" />
                          )}
                          {n.title}
                        </h5>
                        <span className="text-[10px] text-[#929292] font-mono">{n.time}</span>
                      </div>
                      <p className="text-xs text-[#929292] mt-1 leading-relaxed">{n.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-3 border-t border-[#292929] bg-[#080808]/60 text-center">
                  <button
                    onClick={() => setShowNotifications(false)}
                    className="text-xs text-[#B5121B] hover:underline font-semibold flex items-center justify-center gap-1.5 w-full"
                  >
                    <CheckCheck className="w-3.5 h-3.5" /> Mark all telemetry read
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Find Jobs Fast Link */}
        <button
          onClick={() => navigate('/jobs')}
          className="btn-primary text-xs !py-2 !px-3.5 hidden sm:inline-flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Find Jobs</span>
        </button>
      </div>
    </header>
  );
};
