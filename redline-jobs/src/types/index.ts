export type JobType = 'Full Time' | 'Part Time' | 'Contract' | 'Internship' | 'Remote';

export type ExperienceLevel = 'Fresher (0-1y)' | 'Junior (1-3y)' | 'Mid-Level (3-5y)' | 'Senior (5-8y)' | 'Lead / Staff (8+y)';

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  salary: string;
  salaryMin?: number;
  salaryMax?: number;
  jobType: JobType;
  experience: ExperienceLevel;
  skills: string[];
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  aboutCompany: {
    overview: string;
    industry: string;
    size: string;
    founded: string;
    website: string;
  };
  source: string;
  sourceUrl: string;
  postedAt: string;
  isFeatured?: boolean;
  matchScore?: number;
}

export interface JobFilterState {
  searchQuery: string;
  location: string;
  jobTypes: JobType[];
  experienceLevels: ExperienceLevel[];
  sources: string[];
  salaryRange: [number, number]; // in LPA or thousands
  isRemoteOnly: boolean;
  datePosted: 'all' | 'today' | '3days' | 'week' | 'month';
  sortBy: 'latest' | 'salary_high' | 'salary_low' | 'match_score';
}

export type ApplicationStage = 'SAVED' | 'APPLIED' | 'INTERVIEW' | 'SELECTED' | 'REJECTED';

export interface Application {
  id: string;
  jobId?: string;
  jobTitle: string;
  company: string;
  location: string;
  salary: string;
  appliedDate: string;
  stage: ApplicationStage;
  notes: string;
  source: string;
  nextStep?: string;
  nextStepDate?: string;
  priority?: 'High' | 'Medium' | 'Low';
  matchScore?: number;
}

export interface JobSource {
  id: string;
  name: string;
  iconName: string;
  status: 'ACTIVE' | 'DELAYED' | 'PAUSED' | 'SYNCING';
  totalJobs: number;
  newJobsToday: number;
  lastFetchTime: string;
  fetchIntervalMinutes: number;
  latencyMs: number;
  successRate: number;
  endpointUrl: string;
  description: string;
}

export type PipelineNodeStatus = 'OPTIMAL' | 'RUNNING' | 'STANDBY' | 'WARNING' | 'ERROR';

export interface PipelineNodeData {
  id: string;
  name: string;
  category: string;
  description: string;
  status: PipelineNodeStatus;
  rpmRate: number; // visual RPM metric
  processedCount: number;
  latencyMs: number;
  errorRate: number;
  lastActive: string;
  icon: string;
  subMetrics: {
    label: string;
    value: string;
  }[];
}

export interface TelemetryLog {
  id: string;
  timestamp: string;
  nodeId: string;
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'ERROR';
  message: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  headline: string;
  phone: string;
  location: string;
  bio: string;
  experienceYears: number;
  skills: string[];
  preferredJobTypes: JobType[];
  preferredLocations: string[];
  expectedSalary: string;
  currentSalary?: string;
  noticePeriod: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  resumeFileSize?: string;
  resumeUpdatedAt?: string;
  avatarUrl?: string;
}

export interface UserSettings {
  account: {
    fullName: string;
    email: string;
    twoFactorEnabled: boolean;
  };
  appearance: {
    theme: 'dark' | 'contrast';
    reducedMotion: boolean;
    tachometerGaugeStyle: 'redline' | 'digital' | 'analog';
  };
  notifications: {
    emailAlerts: boolean;
    instantJobAlerts: boolean;
    applicationStageChange: boolean;
    weeklyCareerDigest: boolean;
    soundEffects: boolean;
  };
  jobPreferences: {
    defaultLocation: string;
    remoteFirst: boolean;
    minSalaryLPA: number;
    blacklistedCompanies: string[];
  };
}

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}
