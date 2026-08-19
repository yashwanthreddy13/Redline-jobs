import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Job } from '../types';
import { jobsService } from '../services/jobs';
import { useSavedJobs } from '../context/SavedJobsContext';
import { JobCard } from '../components/jobs/JobCard';
import { Button } from '../components/ui/Button';
import { ApplyModal } from '../components/jobs/ApplyModal';
import { Bookmark, Search, Trash2, ArrowRight, Layers } from 'lucide-react';

export const SavedJobs: React.FC = () => {
  const navigate = useNavigate();
  const { savedJobIds, clearAllSaved } = useSavedJobs();

  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);
  const [applyJob, setApplyJob] = useState<Job | null>(null);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      setIsLoading(true);
      try {
        const result = await jobsService.getJobs({ limit: 50 });
        setAllJobs(result.jobs);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSavedJobs();
  }, []);

  const savedJobs = allJobs.filter((j) => savedJobIds.includes(j.id));

  const filteredSavedJobs = savedJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === 'All' || job.jobType === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bookmark className="w-4 h-4 text-[#B5121B]" />
            <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
              GEAR BAG
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Saved Jobs</h1>
          <p className="text-sm text-[#929292] mt-0.5">
            Manage your bookmarked opportunities stored locally.
          </p>
        </div>

        {savedJobs.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllSaved}
            className="text-xs text-[#929292] hover:text-[#B5121B]"
            leftIcon={<Trash2 className="w-3.5 h-3.5" />}
          >
            Clear Gear Bag
          </Button>
        )}
      </div>

      {/* Filter and Search Toolbar */}
      {savedJobs.length > 0 && (
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#121212] border border-[#292929] rounded-2xl p-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#929292] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved bookmarks..."
              className="w-full bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-xs text-[#F5F5F5] placeholder-[#929292]/60 rounded-xl pl-9 pr-4 py-2.5 outline-none focus:ring-1 focus:ring-[#B5121B]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#929292]">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl px-3 py-2 outline-none font-semibold"
            >
              <option value="All">All Types</option>
              <option value="Full Time">Full Time</option>
              <option value="Remote">Remote</option>
              <option value="Internship">Internship</option>
              <option value="Contract">Contract</option>
            </select>
          </div>
        </div>
      )}

      {/* Saved Jobs List or Empty State */}
      {isLoading ? (
        <div className="space-y-4">
          <div className="h-40 bg-[#121212] border border-[#292929] rounded-2xl animate-pulse" />
          <div className="h-40 bg-[#121212] border border-[#292929] rounded-2xl animate-pulse" />
        </div>
      ) : filteredSavedJobs.length > 0 ? (
        <div className="space-y-4">
          {filteredSavedJobs.map((job, idx) => (
            <JobCard
              key={job.id}
              job={job}
              index={idx}
              onApplyClick={(j) => setApplyJob(j)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#121212] border border-[#292929] rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#181818] border border-[#292929] mx-auto flex items-center justify-center text-[#B5121B] shadow-inner">
            <Bookmark className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#F5F5F5]">Your Gear Bag is Empty</h3>
            <p className="text-xs text-[#929292] mt-1 max-w-sm mx-auto">
              Save high-priority job openings as you browse the platform to compare and apply later.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/jobs')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            Explore 12,480+ Jobs
          </Button>
        </div>
      )}

      {/* Quick Apply Modal */}
      <ApplyModal
        job={applyJob}
        isOpen={!!applyJob}
        onClose={() => setApplyJob(null)}
      />
    </div>
  );
};

export default SavedJobs;
