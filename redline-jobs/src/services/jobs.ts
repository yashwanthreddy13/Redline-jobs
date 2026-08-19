import { Job, JobFilterState } from '../types';
import { INITIAL_MOCK_JOBS } from '../data/mockJobs';

// Local storage key for custom/cached jobs
const STORAGE_KEY = 'redline_jobs_data';

const getStoredJobs = (): Job[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error reading jobs from localStorage', e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_JOBS));
  return INITIAL_MOCK_JOBS;
};

export const jobsService = {
  /**
   * Fetch all jobs matching search query, filters, sort, and pagination
   * API ready: Structure mimics GET /api/v1/jobs?query=...&page=...
   */
  async getJobs(params?: {
    filter?: Partial<JobFilterState>;
    page?: number;
    limit?: number;
  }): Promise<{ jobs: Job[]; total: number; totalPages: number }> {
    // Simulate realistic asynchronous network latency (100-250ms)
    await new Promise((res) => setTimeout(res, 120));

    let list = getStoredJobs();
    const filter = params?.filter;

    if (filter) {
      // Search query (checks title, company, skills, description)
      if (filter.searchQuery && filter.searchQuery.trim() !== '') {
        const q = filter.searchQuery.toLowerCase().trim();
        list = list.filter(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.company.toLowerCase().includes(q) ||
            j.skills.some((s) => s.toLowerCase().includes(q)) ||
            j.description.toLowerCase().includes(q) ||
            j.location.toLowerCase().includes(q)
        );
      }

      // Location filter
      if (filter.location && filter.location.trim() !== '') {
        const loc = filter.location.toLowerCase().trim();
        list = list.filter((j) => j.location.toLowerCase().includes(loc));
      }

      // Job types filter
      if (filter.jobTypes && filter.jobTypes.length > 0) {
        list = list.filter((j) => filter.jobTypes?.includes(j.jobType));
      }

      // Experience level filter
      if (filter.experienceLevels && filter.experienceLevels.length > 0) {
        list = list.filter((j) => filter.experienceLevels?.includes(j.experience));
      }

      // Sources filter
      if (filter.sources && filter.sources.length > 0) {
        list = list.filter((j) => filter.sources?.includes(j.source));
      }

      // Remote only filter
      if (filter.isRemoteOnly) {
        list = list.filter((j) => j.jobType === 'Remote' || j.location.toLowerCase().includes('remote'));
      }

      // Salary Range filter (in LPA)
      if (filter.salaryRange && filter.salaryRange.length === 2) {
        const [minSalary, maxSalary] = filter.salaryRange;
        list = list.filter((j) => {
          if (j.salaryMin !== undefined && j.salaryMax !== undefined) {
            return j.salaryMax >= minSalary && j.salaryMin <= maxSalary;
          }
          return true;
        });
      }

      // Sorting
      if (filter.sortBy) {
        if (filter.sortBy === 'salary_high') {
          list = [...list].sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
        } else if (filter.sortBy === 'salary_low') {
          list = [...list].sort((a, b) => (a.salaryMin || 0) - (b.salaryMin || 0));
        } else if (filter.sortBy === 'match_score') {
          list = [...list].sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
        }
        // default is latest (preserves natural order)
      }
    }

    const total = list.length;
    const page = params?.page || 1;
    const limit = params?.limit || 10;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedJobs = list.slice(startIndex, startIndex + limit);

    return {
      jobs: paginatedJobs,
      total,
      totalPages,
    };
  },

  /**
   * Fetch single job by ID
   * API ready: Structure mimics GET /api/v1/jobs/:id
   */
  async getJobById(id: string): Promise<Job | null> {
    await new Promise((res) => setTimeout(res, 80));
    const all = getStoredJobs();
    return all.find((j) => j.id === id) || null;
  },

  /**
   * Fetch featured jobs for hero / dashboard
   */
  async getFeaturedJobs(limit: number = 4): Promise<Job[]> {
    await new Promise((res) => setTimeout(res, 60));
    const all = getStoredJobs();
    return all.filter((j) => j.isFeatured).slice(0, limit);
  },

  /**
   * Fetch similar jobs for job details recommendation
   */
  async getSimilarJobs(jobId: string, limit: number = 3): Promise<Job[]> {
    await new Promise((res) => setTimeout(res, 60));
    const all = getStoredJobs();
    const current = all.find((j) => j.id === jobId);
    if (!current) return all.slice(0, limit);

    return all
      .filter((j) => j.id !== jobId && (j.jobType === current.jobType || j.skills.some((s) => current.skills.includes(s))))
      .slice(0, limit);
  }
};
