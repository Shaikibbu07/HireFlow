export interface User {
  id: number;
  fullName: string;
  email: string;
  role: 'CANDIDATE' | 'RECRUITER' | 'ADMIN';
  isActive: boolean;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface PagedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
}

export interface Job {
  id: number;
  title: string;
  description: string;
  location: string;
  employmentType: 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP' | 'REMOTE';
  experienceMin?: number;
  experienceMax?: number;
  salaryMin?: number;
  salaryMax?: number;
  status: 'DRAFT' | 'OPEN' | 'CLOSED';
  deadline?: string;
  requiredSkills: string[];
  recruiterId: number;
  recruiterName: string;
  companyId?: number;
  companyName?: string;
  companyLogoUrl?: string;
  createdAt: string;
  updatedAt?: string;
}

export type JobRequest = Omit<Job, 'id' | 'recruiterId' | 'recruiterName' | 'createdAt' | 'updatedAt' | 'status'> & {
  status?: 'DRAFT' | 'OPEN' | 'CLOSED';
};

export interface Application {
  id: number;
  candidateId: number;
  candidateName: string;
  candidateEmail: string;
  jobId: number;
  jobTitle: string;
  companyName?: string;
  resumeId?: number;
  resumeFileName?: string;
  coverLetter?: string;
  status: 'APPLIED' | 'UNDER_REVIEW' | 'SHORTLISTED' | 'INTERVIEW' | 'OFFERED' | 'HIRED' | 'REJECTED' | 'WITHDRAWN';
  appliedAt: string;
  updatedAt?: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
}

export interface Experience {
  id: number;
  companyName: string;
  title: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  isCurrent: boolean;
}

export interface CandidateProfile {
  id: number;
  userId: number;
  fullName: string;
  email: string;
  headline?: string;
  summary?: string;
  phone?: string;
  location?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  skills: string[];
  educations: Education[];
  experiences: Experience[];
}

export interface Interview {
  id: number;
  applicationId: number;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  companyName?: string;
  scheduledAt: string;
  interviewType: 'PHONE' | 'VIDEO' | 'IN_PERSON' | 'TECHNICAL' | 'HR';
  meetingLink?: string;
  interviewerId: number;
  interviewerName: string;
  feedback?: string;
  result: 'PENDING' | 'PASSED' | 'FAILED';
  createdAt: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  type: 'APPLICATION_RECEIVED' | 'APPLICATION_STATUS_CHANGED' | 'INTERVIEW_SCHEDULED' | 'INTERVIEW_RESCHEDULED' | 'JOB_CLOSED' | 'GENERAL';
  isRead: boolean;
  createdAt: string;
}

export interface Company {
  id: number;
  name: string;
  description?: string;
  website?: string;
  industry?: string;
  location?: string;
  logoUrl?: string;
  createdById?: number;
  createdAt?: string;
}

export interface Resume {
  id: number;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: string;
}

export interface RecruiterAnalytics {
  totalJobs: number;
  totalApplications: number;
  shortlistedCount: number;
  interviewsScheduled: number;
  hiredCount: number;
  hiringConversionRate: number;
  applicationsByStatus: Record<string, number>;
}

export interface AdminAnalytics {
  totalUsers: number;
  totalCandidates: number;
  totalRecruiters: number;
  totalJobs: number;
  totalApplications: number;
  jobsByStatus: Record<string, number>;
  applicationsByStatus: Record<string, number>;
}
