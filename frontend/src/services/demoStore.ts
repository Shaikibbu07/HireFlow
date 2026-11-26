import { Application, CandidateProfile, Interview, Job, Notification, User } from '../types';
import { mockApplications, mockCandidateProfile, mockJobs, mockNotifications } from './mockData';

const STORAGE_KEYS = {
  JOBS: 'hireflow_jobs_v1',
  APPLICATIONS: 'hireflow_applications_v1',
  INTERVIEWS: 'hireflow_interviews_v1',
  NOTIFICATIONS: 'hireflow_notifications_v1',
  CANDIDATE: 'hireflow_candidate_v1',
  INITIALIZED: 'hireflow_demo_initialized_v1',
};

export const demoStore = {
  init: () => {
    if (!localStorage.getItem(STORAGE_KEYS.INITIALIZED)) {
      demoStore.reset();
    }
  },

  reset: () => {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(mockJobs));
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(mockApplications));
    localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify([
      {
        id: 1,
        applicationId: 102,
        candidateName: 'Sarah Jenkins',
        candidateEmail: 'sarah.candidate@hireflow.com',
        jobTitle: 'Senior Frontend Engineer (React, TypeScript & Design Systems)',
        companyName: 'Fintech Nexus',
        scheduledAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
        interviewType: 'VIDEO',
        meetingLink: 'https://meet.google.com/hfw-demo-live',
        interviewerId: 2,
        interviewerName: 'Alex Turner',
        result: 'PENDING',
        createdAt: new Date().toISOString(),
      }
    ]));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(mockNotifications));
    localStorage.setItem(STORAGE_KEYS.CANDIDATE, JSON.stringify(mockCandidateProfile));
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  },

  // Jobs
  getJobs: (): Job[] => {
    demoStore.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.JOBS) || '[]') || mockJobs;
    } catch {
      return mockJobs;
    }
  },

  saveJobs: (jobs: Job[]) => {
    localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
  },

  addJob: (job: Job) => {
    const jobs = demoStore.getJobs();
    jobs.unshift(job);
    demoStore.saveJobs(jobs);
    return job;
  },

  updateJob: (id: number, data: Partial<Job>) => {
    const jobs = demoStore.getJobs();
    const idx = jobs.findIndex(j => j.id === id);
    if (idx !== -1) {
      jobs[idx] = { ...jobs[idx], ...data };
      demoStore.saveJobs(jobs);
      return jobs[idx];
    }
    return null;
  },

  // Applications
  getApplications: (): Application[] => {
    demoStore.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS) || '[]') || mockApplications;
    } catch {
      return mockApplications;
    }
  },

  saveApplications: (apps: Application[]) => {
    localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(apps));
  },

  addApplication: (app: Application) => {
    const apps = demoStore.getApplications();
    apps.unshift(app);
    demoStore.saveApplications(apps);
    // Auto-create notification for recruiter
    demoStore.addNotification({
      id: Date.now(),
      title: 'New Candidate Application',
      message: `${app.candidateName} applied for ${app.jobTitle}.`,
      type: 'APPLICATION_STATUS_CHANGED',
      isRead: false,
      createdAt: new Date().toISOString(),
    });
    return app;
  },

  updateApplicationStatus: (id: number, status: string) => {
    const apps = demoStore.getApplications();
    const idx = apps.findIndex(a => a.id === id);
    if (idx !== -1) {
      apps[idx] = { ...apps[idx], status: status as any };
      demoStore.saveApplications(apps);

      // Create notification for candidate
      demoStore.addNotification({
        id: Date.now(),
        title: `Application Status: ${status}`,
        message: `Your application for ${apps[idx].jobTitle} has been moved to ${status}.`,
        type: 'APPLICATION_STATUS_CHANGED',
        isRead: false,
        createdAt: new Date().toISOString(),
      });
      return apps[idx];
    }
    return null;
  },

  // Interviews
  getInterviews: (): Interview[] => {
    demoStore.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.INTERVIEWS) || '[]') || [];
    } catch {
      return [];
    }
  },

  saveInterviews: (interviews: Interview[]) => {
    localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(interviews));
  },

  addInterview: (interview: Interview) => {
    const interviews = demoStore.getInterviews();
    interviews.unshift(interview);
    demoStore.saveInterviews(interviews);

    // Also update application status to INTERVIEW
    demoStore.updateApplicationStatus(interview.applicationId, 'INTERVIEW');

    // Notify candidate
    demoStore.addNotification({
      id: Date.now(),
      title: 'Interview Scheduled',
      message: `Your ${interview.interviewType} interview for ${interview.jobTitle} is scheduled for ${new Date(interview.scheduledAt).toLocaleString()}.`,
      type: 'INTERVIEW_SCHEDULED',
      isRead: false,
      createdAt: new Date().toISOString(),
    });

    return interview;
  },

  // Notifications
  getNotifications: (): Notification[] => {
    demoStore.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || '[]') || mockNotifications;
    } catch {
      return mockNotifications;
    }
  },

  addNotification: (notif: Notification) => {
    const notifs = demoStore.getNotifications();
    notifs.unshift(notif);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  markNotificationRead: (id: number) => {
    const notifs = demoStore.getNotifications();
    const n = notifs.find(item => item.id === id);
    if (n) {
      n.isRead = true;
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    }
  },

  markAllNotificationsRead: () => {
    const notifs = demoStore.getNotifications();
    notifs.forEach(n => (n.isRead = true));
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  // Candidate Profile
  getCandidateProfile: (): CandidateProfile => {
    demoStore.init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CANDIDATE) || '{}') || mockCandidateProfile;
    } catch {
      return mockCandidateProfile;
    }
  },

  saveCandidateProfile: (profile: CandidateProfile) => {
    localStorage.setItem(STORAGE_KEYS.CANDIDATE, JSON.stringify(profile));
  },

  // Demo Personas
  personas: {
    candidate: {
      user: {
        id: 3,
        fullName: 'Sarah Jenkins',
        email: 'sarah.candidate@hireflow.com',
        role: 'CANDIDATE' as const,
        isActive: true,
        createdAt: '2026-01-10T09:00:00Z',
      },
      tagline: 'Candidate — Software Engineer (Java, React)',
      destination: '/candidate/dashboard',
    },
    recruiter: {
      user: {
        id: 2,
        fullName: 'Alex Turner',
        email: 'alex.recruiter@hireflow.com',
        role: 'RECRUITER' as const,
        isActive: true,
        createdAt: '2026-01-05T09:00:00Z',
      },
      tagline: 'Recruiter @ CloudScale Technologies',
      destination: '/recruiter/dashboard',
    },
    admin: {
      user: {
        id: 1,
        fullName: 'Shaik Ibraheem (Admin)',
        email: 'admin@hireflow.com',
        role: 'ADMIN' as const,
        isActive: true,
        createdAt: '2026-01-01T00:00:00Z',
      },
      tagline: 'Platform Administrator',
      destination: '/admin/dashboard',
    },
  },
};
