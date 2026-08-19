import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Job, JobFilterState } from '../types';
import { jobsService } from '../services/jobs';
import { JobCard } from '../components/jobs/JobCard';
import { JobFilters } from '../components/jobs/JobFilters';
import { SearchBar } from '../components/jobs/SearchBar';
import { ApplyModal } from '../components/jobs/ApplyModal';
import { JobCardSkeleton } from '../components/ui/LoadingSkeleton';
import { Button } from '../components/ui/Button';
import {
  ArrowUpDown,
  Layers,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export const JobSearch: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialQuery = searchParams.get('q') || '';
  const initialLoc = searchParams.get('loc') || '';

  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLoc);

  const [filters, setFilters] = useState<JobFilterState>({
    searchQuery: initialQuery,
    location: initialLoc,
    jobTypes: [],
    experienceLevels: [],
    sources: [],
    salaryRange: [0, 65],
    isRemoteOnly: false,
    datePosted: 'all',
    sortBy: 'latest',
  });

  const [jobs, setJobs] = useState<Job[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Selected job for Apply Modal
  const [selectedApplyJob, setSelectedApplyJob] = useState<Job | null>(null);

  // Sync state if query params change
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const loc = searchParams.get('loc') || '';
    setQuery(q);
    setLocation(loc);
    setFilters((prev) => ({ ...prev, searchQuery: q, location: loc }));
  }, [searchParams]);

  // Fetch Jobs when filters, page, or sort changes
  useEffect(() => {
    let isCancelled = false;
    const fetchJobs = async () => {
      setIsLoading(true);
      try {
        const result = await jobsService.getJobs({
          filter: filters,
          page: currentPage,
          limit: 8,
        });
        if (!isCancelled) {
          setJobs(result.jobs);
          setTotalCount(result.total);
          setTotalPages(result.totalPages);
        }
      } catch (err) {
        console.error('Error fetching jobs', err);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchJobs();
    return () => {
      isCancelled = true;
    };
  }, [filters, currentPage]);

  const handleSearchSubmit = () => {
    setCurrentPage(1);
    setFilters((prev) => ({
      ...prev,
      searchQuery: query,
      location: location,
    }));
  };

  const handleResetFilters = () => {
    setQuery('');
    setLocation('');
    setCurrentPage(1);
    setFilters({
      searchQuery: '',
      location: '',
      jobTypes: [],
      experienceLevels: [],
      sources: [],
      salaryRange: [0, 65],
      isRemoteOnly: false,
      datePosted: 'all',
      sortBy: 'latest',
    });
    setSearchParams({});
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.jobTypes.length > 0) count += filters.jobTypes.length;
    if (filters.experienceLevels.length > 0) count += filters.experienceLevels.length;
    if (filters.sources.length > 0) count += filters.sources.length;
    if (filters.isRemoteOnly) count += 1;
    if (filters.salaryRange[0] > 0) count += 1;
    return count;
  }, [filters]);

  return (
    <div className="space-y-6 pb-12">
      {/* Search Header Banner */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-[#35C759] shadow-[0_0_6px_#35C759]" />
          <span className="text-xs font-mono font-bold text-[#929292] uppercase tracking-wider">
            HIGH SPEED AGGREGATOR
          </span>
        </div>
        <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">Find Jobs</h1>
        <p className="text-sm text-[#929292] mt-0.5">
          Scan aggregated listings across verified startups and tech enterprises.
        </p>
      </div>

      {/* Main Search Bar */}
      <SearchBar
        query={query}
        onQueryChange={setQuery}
        location={location}
        onLocationChange={setLocation}
        onSearch={handleSearchSubmit}
        onToggleMobileFilters={() => setIsMobileFiltersOpen(true)}
        activeFilterCount={activeFilterCount}
      />

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Desktop Filter Column */}
        <div className="hidden lg:block lg:col-span-1 sticky top-24">
          <JobFilters
            filters={filters}
            onChange={(newFilters) => {
              setCurrentPage(1);
              setFilters(newFilters);
            }}
            onReset={handleResetFilters}
          />
        </div>

        {/* Job Listings Column */}
        <div className="lg:col-span-3 space-y-4">
          {/* Results Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#121212] border border-[#292929] rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#B5121B]" />
              <span className="text-xs font-mono text-[#929292]">
                Showing <strong className="text-white">{jobs.length}</strong> of{' '}
                <strong className="text-white">{totalCount}</strong> results
              </span>
              {activeFilterCount > 0 && (
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#B5121B]/20 text-[#B5121B] border border-[#B5121B]/40 font-bold ml-2">
                  {activeFilterCount} Filters Applied
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-[#929292] font-mono">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort by:</span>
              </div>
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    sortBy: e.target.value as JobFilterState['sortBy'],
                  })
                }
                className="bg-[#080808] border border-[#292929] focus:border-[#B5121B] text-[#F5F5F5] text-xs rounded-xl px-3 py-1.5 outline-none font-semibold cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="salary_high">Salary: High to Low</option>
                <option value="salary_low">Salary: Low to High</option>
                <option value="match_score">Match Score (AI)</option>
              </select>
            </div>
          </div>

          {/* Job Cards Feed */}
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.map((job, index) => (
                <JobCard
                  key={job.id}
                  job={job}
                  index={index}
                  onApplyClick={(j) => setSelectedApplyJob(j)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-[#121212] border border-[#292929] rounded-2xl p-12 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#181818] border border-[#292929] mx-auto flex items-center justify-center text-[#B5121B]">
                <Layers className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#F5F5F5]">No Matching Positions Found</h3>
                <p className="text-xs text-[#929292] mt-1 max-w-sm mx-auto">
                  Try adjusting your keywords, removing salary restrictions, or clearing active
                  filters.
                </p>
              </div>
              <Button variant="secondary" size="md" onClick={handleResetFilters}>
                Clear All Filters
              </Button>
            </div>
          )}

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4 border-t border-[#292929] text-xs font-mono text-[#929292]">
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  leftIcon={<ChevronLeft className="w-4 h-4" />}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  rightIcon={<ChevronRight className="w-4 h-4" />}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="relative ml-auto w-80 max-w-full h-full bg-[#121212] border-l border-[#292929] p-5 overflow-y-auto z-10 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#292929]">
                <h3 className="font-bold text-sm text-[#F5F5F5] font-mono">FILTERS</h3>
                <button
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="p-1 rounded text-[#929292] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <JobFilters
                filters={filters}
                onChange={(newFilters) => {
                  setCurrentPage(1);
                  setFilters(newFilters);
                }}
                onReset={handleResetFilters}
              />

              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setIsMobileFiltersOpen(false)}
              >
                Apply Filters ({jobs.length} Results)
              </Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Quick Apply Modal */}
      <ApplyModal
        job={selectedApplyJob}
        isOpen={!!selectedApplyJob}
        onClose={() => setSelectedApplyJob(null)}
      />
    </div>
  );
};

export default JobSearch;
