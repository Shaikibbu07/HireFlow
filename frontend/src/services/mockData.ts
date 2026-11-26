import { Application, CandidateProfile, Job, Notification, User } from '../types';

export const mockJobs: Job[] = [
  {
    id: 1,
    title: 'Senior Java Backend Engineer',
    description: 'We are seeking an experienced Java Backend Engineer to design scalable microservices and manage core payment systems using Spring Boot 3, PostgreSQL, and Docker.',
    location: 'San Francisco, CA (Remote)',
    employmentType: 'FULL_TIME',
    experienceMin: 4,
    experienceMax: 8,
    salaryMin: 130000,
    salaryMax: 175000,
    status: 'OPEN',
    deadline: '2026-12-31',
    requiredSkills: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Docker', 'REST API'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 1,
    companyName: 'CloudScale Technologies',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'React & TypeScript Frontend Developer',
    description: 'Build cutting-edge user interfaces and responsive recruitment dashboards using modern React 18 hooks, TypeScript, and clean CSS component libraries.',
    location: 'New York, NY (Hybrid)',
    employmentType: 'FULL_TIME',
    experienceMin: 2,
    experienceMax: 5,
    salaryMin: 110000,
    salaryMax: 145000,
    status: 'OPEN',
    deadline: '2026-12-15',
    requiredSkills: ['React', 'TypeScript', 'Vite', 'CSS3', 'REST API'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 2,
    companyName: 'Fintech Nexus',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Full Stack Engineer (Java + React)',
    description: 'Join our product engineering squad to build end-to-end features spanning Spring Boot services, PostgreSQL schemas, and modern React SPAs.',
    location: 'Austin, TX (Remote)',
    employmentType: 'FULL_TIME',
    experienceMin: 3,
    experienceMax: 6,
    salaryMin: 120000,
    salaryMax: 160000,
    status: 'OPEN',
    deadline: '2026-12-20',
    requiredSkills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'SQL'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 3,
    companyName: 'InnoHire Labs',
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: 'DevOps & Cloud Infrastructure Specialist',
    description: 'Maintain CI/CD automation pipelines, Docker multi-stage container orchestration, and Kubernetes clusters in high-availability cloud environments.',
    location: 'Remote',
    employmentType: 'CONTRACT',
    experienceMin: 3,
    experienceMax: 7,
    salaryMin: 90000,
    salaryMax: 130000,
    status: 'OPEN',
    deadline: '2026-12-25',
    requiredSkills: ['Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'AWS'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 1,
    companyName: 'CloudScale Technologies',
    createdAt: new Date().toISOString(),
  }
];

export const mockCandidateProfile: CandidateProfile = {
  id: 1,
  userId: 3,
  fullName: 'Sarah Jenkins',
  email: 'sarah@example.com',
  headline: 'Full-Stack Developer | Java, Spring Boot & React Specialist',
  summary: 'Passionate software engineer with 4+ years designing high-throughput web applications, clean REST APIs, and responsive frontends.',
  phone: '+1 (555) 234-5678',
  location: 'San Francisco, CA',
  linkedinUrl: 'https://linkedin.com/in/sarahjenkins',
  portfolioUrl: 'https://sarahjenkins.dev',
  skills: ['Java 17', 'Spring Boot 3', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'REST API'],
  educations: [
    {
      id: 1,
      institution: 'University of California, Berkeley',
      degree: 'B.S.',
      fieldOfStudy: 'Computer Science',
      startDate: '2018-09-01',
      endDate: '2022-05-15',
      grade: '3.8 GPA'
    }
  ],
  experiences: [
    {
      id: 1,
      companyName: 'TechCorp Solutions',
      title: 'Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2022-06-01',
      description: 'Engineered microservices using Spring Boot, reduced API latency by 35%, and developed frontend analytics with React.',
      isCurrent: true
    }
  ]
};

export const mockApplications: Application[] = [
  {
    id: 101,
    candidateId: 3,
    candidateName: 'Sarah Jenkins',
    candidateEmail: 'sarah@example.com',
    jobId: 1,
    jobTitle: 'Senior Java Backend Engineer',
    companyName: 'CloudScale Technologies',
    status: 'SHORTLISTED',
    coverLetter: 'I have 4+ years of backend Java engineering experience building high-scale distributed systems.',
    appliedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 102,
    candidateId: 3,
    candidateName: 'Sarah Jenkins',
    candidateEmail: 'sarah@example.com',
    jobId: 2,
    jobTitle: 'React & TypeScript Frontend Developer',
    companyName: 'Fintech Nexus',
    status: 'INTERVIEW',
    coverLetter: 'Passionate about type-safe modern frontend development and performant React web applications.',
    appliedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 1,
    title: 'Interview Scheduled',
    message: 'Your Technical Interview for React & TypeScript Frontend Developer is scheduled for tomorrow at 2:00 PM.',
    type: 'INTERVIEW_SCHEDULED',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  },
  {
    id: 2,
    title: 'Application Shortlisted',
    message: 'Congratulations! Your application for Senior Java Backend Engineer has been moved to SHORTLISTED.',
    type: 'APPLICATION_STATUS_CHANGED',
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 3600 * 24).toISOString()
  }
];
