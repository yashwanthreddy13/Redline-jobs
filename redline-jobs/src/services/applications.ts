import { Application, ApplicationStage } from '../types';
import { INITIAL_APPLICATIONS } from '../data/mockJobs';

const APPS_STORAGE_KEY = 'redline_applications_data';

const getStoredApplications = (): Application[] => {
  try {
    const saved = localStorage.getItem(APPS_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error reading applications', e);
  }
  localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(INITIAL_APPLICATIONS));
  return INITIAL_APPLICATIONS;
};

export const applicationsService = {
  /**
   * Get all tracked applications
   */
  async getApplications(): Promise<Application[]> {
    await new Promise((res) => setTimeout(res, 80));
    return getStoredApplications();
  },

  /**
   * Add a new application
   */
  async addApplication(app: Omit<Application, 'id' | 'appliedDate'> & { appliedDate?: string }): Promise<Application> {
    await new Promise((res) => setTimeout(res, 100));
    const all = getStoredApplications();
    const newApp: Application = {
      ...app,
      id: 'app-' + Date.now().toString().slice(-6),
      appliedDate: app.appliedDate || new Date().toISOString().split('T')[0],
      matchScore: app.matchScore || Math.floor(Math.random() * 20) + 80,
    };
    const updated = [newApp, ...all];
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(updated));
    return newApp;
  },

  /**
   * Update an existing application's notes, details, or stage
   */
  async updateApplication(id: string, updates: Partial<Application>): Promise<Application | null> {
    await new Promise((res) => setTimeout(res, 80));
    const all = getStoredApplications();
    const index = all.findIndex((a) => a.id === id);
    if (index === -1) return null;

    all[index] = { ...all[index], ...updates };
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(all));
    return all[index];
  },

  /**
   * Move an application between Kanban stages
   */
  async moveStage(id: string, newStage: ApplicationStage): Promise<Application | null> {
    return this.updateApplication(id, { stage: newStage });
  },

  /**
   * Delete an application
   */
  async deleteApplication(id: string): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 80));
    const all = getStoredApplications();
    const filtered = all.filter((a) => a.id !== id);
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(filtered));
    return true;
  },

  /**
   * Reset to initial sample data
   */
  async resetToDefaults(): Promise<Application[]> {
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(INITIAL_APPLICATIONS));
    return INITIAL_APPLICATIONS;
  }
};
