import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from './ToastContext';

const SAVED_STORAGE_KEY = 'redline_saved_jobs_ids';

interface SavedJobsContextType {
  savedJobIds: string[];
  isSaved: (jobId: string) => boolean;
  toggleSave: (jobId: string, jobTitle?: string) => void;
  clearAllSaved: () => void;
  savedCount: number;
}

const SavedJobsContext = createContext<SavedJobsContextType | undefined>(undefined);

export const SavedJobsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(SAVED_STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Error reading saved jobs', e);
    }
    // Default 3 sample saved job IDs for initial high polish state
    return ['job-001', 'job-002', 'job-014'];
  });

  const { addToast } = useToast();

  useEffect(() => {
    localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  const isSaved = (jobId: string) => savedJobIds.includes(jobId);

  const toggleSave = (jobId: string, jobTitle?: string) => {
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
      addToast({
        title: 'Job Removed from Saved',
        message: jobTitle ? `"${jobTitle}" was removed.` : 'Job removed from your saved list.',
        type: 'info',
      });
    } else {
      setSavedJobIds((prev) => [jobId, ...prev]);
      addToast({
        title: 'Job Saved Successfully',
        message: jobTitle ? `"${jobTitle}" saved to your gear bag.` : 'Job saved to your bookmarks.',
        type: 'success',
      });
    }
  };

  const clearAllSaved = () => {
    setSavedJobIds([]);
    addToast({
      title: 'Saved Jobs Cleared',
      message: 'All bookmarked jobs have been cleared.',
      type: 'info',
    });
  };

  return (
    <SavedJobsContext.Provider
      value={{
        savedJobIds,
        isSaved,
        toggleSave,
        clearAllSaved,
        savedCount: savedJobIds.length,
      }}
    >
      {children}
    </SavedJobsContext.Provider>
  );
};

export const useSavedJobs = (): SavedJobsContextType => {
  const context = useContext(SavedJobsContext);
  if (!context) {
    throw new Error('useSavedJobs must be used within a SavedJobsProvider');
  }
  return context;
};
