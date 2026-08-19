import { JobSource } from '../types';
import { INITIAL_JOB_SOURCES } from '../data/mockJobs';

const SOURCES_STORAGE_KEY = 'redline_job_sources_data';

const getStoredSources = (): JobSource[] => {
  try {
    const saved = localStorage.getItem(SOURCES_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading job sources', e);
  }
  localStorage.setItem(SOURCES_STORAGE_KEY, JSON.stringify(INITIAL_JOB_SOURCES));
  return INITIAL_JOB_SOURCES;
};

export const sourcesService = {
  /**
   * Fetch all job sources with live health status
   */
  async getSources(): Promise<JobSource[]> {
    await new Promise((res) => setTimeout(res, 90));
    return getStoredSources();
  },

  /**
   * Trigger a simulated instant scrape/sync for a given source
   */
  async triggerSourceSync(sourceId: string): Promise<JobSource | null> {
    const sources = getStoredSources();
    const target = sources.find((s) => s.id === sourceId);
    if (!target) return null;

    // Set to SYNCING
    target.status = 'SYNCING';
    localStorage.setItem(SOURCES_STORAGE_KEY, JSON.stringify(sources));

    // Simulate async sync completion
    await new Promise((res) => setTimeout(res, 1200));

    // Update with new numbers
    target.status = 'ACTIVE';
    target.lastFetchTime = 'Just now';
    const newlyFetched = Math.floor(Math.random() * 45) + 12;
    target.totalJobs += newlyFetched;
    target.newJobsToday += newlyFetched;
    target.latencyMs = Math.floor(Math.random() * 80) + 120;

    localStorage.setItem(SOURCES_STORAGE_KEY, JSON.stringify(sources));
    return target;
  },

  /**
   * Toggle a source status (Pause / Activate)
   */
  async toggleSourceStatus(sourceId: string): Promise<JobSource | null> {
    const sources = getStoredSources();
    const target = sources.find((s) => s.id === sourceId);
    if (!target) return null;

    target.status = target.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
    localStorage.setItem(SOURCES_STORAGE_KEY, JSON.stringify(sources));
    return target;
  }
};
