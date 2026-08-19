import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  IndianRupee,
  Clock,
  Briefcase,
  ExternalLink,
  Bookmark,
  Sparkles,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { Job } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useSavedJobs } from '../../context/SavedJobsContext';

export interface JobCardProps {
  job: Job;
  index?: number;
  onApplyClick?: (job: Job) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, index = 0, onApplyClick }) => {
  const navigate = useNavigate();
  const { isSaved, toggleSave } = useSavedJobs();
  const saved = isSaved(job.id);

  const handleCardClick = (e: React.MouseEvent) => {
    // Avoid triggering when clicking buttons directly
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;
    navigate(`/jobs/${job.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.4) }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={handleCardClick}
      className="group relative bg-[#121212] border border-[#292929] hover:border-[#B5121B]/60 rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:shadow-[0_12px_35px_rgba(0,0,0,0.85),0_0_25px_rgba(181,18,27,0.18)] cursor-pointer overflow-hidden"
    >
      {/* Top redline acceleration accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#B5121B] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Header: Company Avatar + Title & Meta + Bookmark Button */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 flex-1 min-w-0">
          {/* Company Avatar / GT Badge */}
          <div className="w-12 h-12 rounded-xl bg-[#181818] border border-[#292929] group-hover:border-[#B5121B]/40 flex items-center justify-center text-[#F5F5F5] font-extrabold text-lg shrink-0 shadow-inner group-hover:bg-[#B5121B]/10 transition-colors">
            {job.company.charAt(0)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-base sm:text-lg font-bold text-[#F5F5F5] group-hover:text-white transition-colors truncate">
                {job.title}
              </h3>
              {job.isFeatured && (
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#B5121B]/20 text-[#B5121B] border border-[#B5121B]/40">
                  <Sparkles className="w-3 h-3" /> FEATURED
                </span>
              )}
              {job.matchScore && (
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#35C759]/15 text-[#35C759] border border-[#35C759]/30">
                  {job.matchScore}% MATCH
                </span>
              )}
            </div>
            <p className="text-sm font-medium text-[#929292]">{job.company}</p>
          </div>
        </div>

        {/* Save Job Bookmark Button */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(job.id, job.title);
          }}
          className={`p-2.5 rounded-xl border transition-all duration-200 shrink-0 ${
            saved
              ? 'bg-[#B5121B]/20 border-[#B5121B] text-[#B5121B] shadow-[0_0_12px_rgba(181,18,27,0.4)]'
              : 'bg-[#181818] border-[#292929] text-[#929292] hover:text-[#F5F5F5] hover:border-[#B5121B]/40'
          }`}
          title={saved ? 'Remove from Saved' : 'Save Job'}
        >
          <Bookmark className={`w-4 h-4 ${saved ? 'fill-[#B5121B]' : ''}`} />
        </motion.button>
      </div>

      {/* Key Specifications Grid (Location, Salary, Job Type, Experience) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4 pt-3 border-t border-[#292929]/60 text-xs">
        <div className="flex items-center gap-1.5 text-[#929292]">
          <MapPin className="w-3.5 h-3.5 text-[#B5121B] shrink-0" />
          <span className="truncate text-[#F5F5F5]">{job.location}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[#929292]">
          <IndianRupee className="w-3.5 h-3.5 text-[#35C759] shrink-0" />
          <span className="truncate text-[#F5F5F5] font-semibold">{job.salary}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[#929292]">
          <Briefcase className="w-3.5 h-3.5 text-[#929292] shrink-0" />
          <span className="truncate text-[#F5F5F5]">{job.jobType}</span>
        </div>

        <div className="flex items-center gap-1.5 text-[#929292]">
          <Clock className="w-3.5 h-3.5 text-[#929292] shrink-0" />
          <span className="truncate text-[#F5F5F5]">{job.experience}</span>
        </div>
      </div>

      {/* Skills Pill Badges */}
      <div className="flex flex-wrap items-center gap-1.5 mb-4">
        {job.skills.slice(0, 5).map((skill) => (
          <Badge key={skill} variant="dark" size="sm">
            {skill}
          </Badge>
        ))}
        {job.skills.length > 5 && (
          <span className="text-[11px] text-[#929292] font-mono self-center">
            +{job.skills.length - 5} more
          </span>
        )}
      </div>

      {/* Footer: Source + Posted Time + Action Buttons */}
      <div className="pt-3 border-t border-[#292929] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-[#929292] font-mono">
          <span className="flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#B5121B]" />
            Source: <strong className="text-[#F5F5F5] font-sans ml-1">{job.source}</strong>
          </span>
          <span>•</span>
          <span>{job.postedAt}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/jobs/${job.id}`);
            }}
            rightIcon={<ExternalLink className="w-3 h-3" />}
          >
            View Job
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              if (onApplyClick) {
                onApplyClick(job);
              } else {
                navigate(`/jobs/${job.id}`);
              }
            }}
            rightIcon={<CheckCircle2 className="w-3 h-3" />}
          >
            Quick Apply
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default JobCard;
