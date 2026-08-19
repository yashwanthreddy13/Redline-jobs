import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  Bookmark,
  FileSpreadsheet,
  Layers,
  Workflow,
  BarChart3,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Flame,
  Zap,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSavedJobs } from '../../context/SavedJobsContext';

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen, onCloseMobile }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { session, profile, logout } = useAuth();
  const { savedCount } = useSavedJobs();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Find Jobs', path: '/jobs', icon: Search, badge: 'LIVE' },
    { label: 'Saved Jobs', path: '/saved', icon: Bookmark, count: savedCount },
    { label: 'Applications', path: '/applications', icon: FileSpreadsheet },
    { label: 'Job Sources', path: '/sources', icon: Layers },
    { label: 'Data Pipeline', path: '/pipeline', icon: Workflow, isSpecial: true },
    { label: 'Analytics', path: '/analytics', icon: BarChart3 },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#080808] border-r border-[#292929] text-[#F5F5F5] select-none relative">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#292929]">
        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 group focus:outline-none"
          onClick={() => onCloseMobile && onCloseMobile()}
        >
          {/* Café-Racer Emblem */}
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#B5121B] to-[#780A10] p-[1px] shadow-[0_0_15px_rgba(181,18,27,0.4)] flex items-center justify-center">
            <div className="w-full h-full bg-[#121212] rounded-[11px] flex items-center justify-center">
              <Flame className="w-5 h-5 text-[#B5121B] group-hover:scale-110 transition-transform" />
            </div>
          </div>

          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold tracking-widest text-base text-[#F5F5F5]">
                    RED<span className="text-[#B5121B]">LINE</span>
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-[#181818] text-[#929292] px-1.5 py-0.5 rounded border border-[#292929]">
                    GT650
                  </span>
                </div>
                <p className="text-[10px] text-[#929292] font-mono tracking-tight -mt-0.5">
                  ACCELERATE CAREER
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </NavLink>

        {/* Collapse toggle button on desktop */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden lg:flex w-7 h-7 rounded-lg bg-[#121212] border border-[#292929] text-[#929292] hover:text-[#F5F5F5] hover:border-[#B5121B]/40 items-center justify-center transition-colors"
          title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation List */}
      <div className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            location.pathname === item.path ||
            (item.path === '/jobs' && location.pathname.startsWith('/jobs/'));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => onCloseMobile && onCloseMobile()}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? 'bg-[#181818] text-[#F5F5F5] font-semibold border border-[#292929]'
                  : 'text-[#929292] hover:text-[#F5F5F5] hover:bg-[#121212]'
              }`}
            >
              {/* Active Redline Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeSidebarPill"
                  className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-[#B5121B] rounded-r shadow-[0_0_8px_#B5121B]"
                />
              )}

              <Icon
                className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-105 ${
                  isActive
                    ? 'text-[#B5121B]'
                    : item.isSpecial
                    ? 'text-[#B5121B]/80'
                    : 'text-[#929292] group-hover:text-[#F5F5F5]'
                }`}
              />

              {!collapsed && (
                <span className="flex-1 truncate">{item.label}</span>
              )}

              {!collapsed && item.badge && (
                <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded bg-[#B5121B]/20 text-[#B5121B] border border-[#B5121B]/40">
                  {item.badge}
                </span>
              )}

              {!collapsed && item.count !== undefined && item.count > 0 && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#181818] text-[#929292] border border-[#292929]">
                  {item.count}
                </span>
              )}

              {/* Tooltip on collapsed mode */}
              {collapsed && (
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-[#121212] border border-[#292929] text-[#F5F5F5] text-xs font-semibold rounded-lg shadow-xl opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                  {item.label}
                </div>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* Engine Status Banner in Sidebar */}
      {!collapsed && (
        <div className="px-4 py-3 mx-3 mb-3 bg-[#121212] border border-[#292929] rounded-xl text-xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[#929292] font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#35C759] shadow-[0_0_6px_#35C759]" />
              Engine RPM
            </span>
            <span className="text-[#B5121B] font-mono font-bold text-[11px]">7.2k REV</span>
          </div>
          <div className="w-full bg-[#080808] h-1.5 rounded-full overflow-hidden border border-[#292929]/50">
            <div className="bg-gradient-to-r from-[#F5F5F5] via-[#B5121B] to-[#780A10] h-full w-[78%] rounded-full shadow-[0_0_6px_rgba(181,18,27,0.5)]" />
          </div>
        </div>
      )}

      {/* Bottom User Profile Section */}
      <div className="p-3 border-t border-[#292929]">
        <div className="flex items-center justify-between p-2 rounded-xl bg-[#121212] border border-[#292929]">
          <NavLink
            to="/profile"
            className="flex items-center gap-3 min-w-0 flex-1 hover:opacity-90 transition-opacity"
            onClick={() => onCloseMobile && onCloseMobile()}
          >
            <div className="w-9 h-9 rounded-xl bg-[#181818] border border-[#292929] flex items-center justify-center text-[#F5F5F5] font-bold text-sm overflow-hidden shrink-0">
              {profile.avatarUrl ? (
                <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                'R'
              )}
            </div>
            {!collapsed && (
              <div className="truncate">
                <p className="text-xs font-bold text-[#F5F5F5] truncate">{profile.fullName}</p>
                <p className="text-[10px] text-[#929292] truncate font-mono">
                  {profile.email}
                </p>
              </div>
            )}
          </NavLink>

          {!collapsed && (
            <button
              onClick={handleLogout}
              className="text-[#929292] hover:text-[#B5121B] p-1.5 rounded-lg hover:bg-[#181818] transition-colors ml-1"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={`hidden md:block shrink-0 transition-all duration-200 z-30 sticky top-0 h-screen ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="relative w-72 h-full z-10"
            >
              {sidebarContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
