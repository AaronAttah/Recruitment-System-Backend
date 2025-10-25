export interface RecruiterDashboard {
  overview: {
    totalJobs: number;
    activeJobs: number;
    totalApplications: number;
    totalInterviews: number;
    recentMessages: number;
  };
  applicationFunnel: {
    [status: string]: number;
  };
  topSkills: Array<{
    skill: string;
    count: number;
  }>;
  trends: {
    applications: Array<{
      date: string;
      count: number;
    }>;
    interviews: Array<{
      date: string;
      count: number;
    }>;
  };
}

export interface JobAnalytics {
  job: any;
  applications: any[];
  interviews: any[];
  skillsBreakdown: Array<{
    skill: string;
    count: number;
  }>;
  metrics: {
    totalApplications: number;
    interviewRate: number;
    averageResponseTime: number;
  };
}

export interface ApplicantDashboard {
  overview: {
    totalApplications: number;
    activeApplications: number;
    completedInterviews: number;
  };
  applicationStatuses: {
    [status: string]: number;
  };
  interviews: any[];
  skillsProfile: {
    skills: string[];
    matchScore: number | null;
  } | null;
  recentActivity: {
    applications: any[];
    interviews: any[];
  };
}
