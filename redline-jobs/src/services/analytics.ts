import { ANALYTICS_MOCK_DATA } from '../data/mockJobs';

export const analyticsService = {
  /**
   * Fetch complete analytics metrics for charts
   */
  async getAnalytics() {
    await new Promise((res) => setTimeout(res, 100));
    return ANALYTICS_MOCK_DATA;
  },

  /**
   * Fetch top-level dashboard statistics
   */
  async getSummaryStats() {
    await new Promise((res) => setTimeout(res, 60));
    return {
      totalJobs: 12480,
      totalJobsGrowth: '+14.2%',
      newToday: 1248,
      newTodayGrowth: '+28.4%',
      savedJobs: 42,
      savedJobsActive: '3 expiring soon',
      applications: 18,
      applicationsInterviewRate: '33% in interview',
      collectionRateHourly: '2,480 / hr',
      validationAccuracy: '96.8%',
      activeSourcesCount: 12,
      avgLatencyMs: '138ms',
      engineRpm: '7,200 RPM',
      engineStatus: 'PEAK PERFORMANCE'
    };
  }
};
