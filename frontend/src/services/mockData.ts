import { Application, CandidateProfile, Job, Notification, User } from '../types';

export const mockJobs: Job[] = [
  {
    id: 1,
    title: 'Senior Java Backend Engineer (Platform & Core Services)',
    description: `We are looking for an experienced Java Backend Engineer to join our Core Infrastructure team. You will design, build, and scale high-throughput microservices handling millions of financial events daily.

What you'll do:
• Architect clean, maintainable RESTful services using Spring Boot 3 and Java 17.
• Optimize PostgreSQL query performance, indexes, and connection pooling.
• Collaborate with frontend and mobile teams to define API contracts and error models.
• Drive engineering excellence through code reviews, automated integration tests, and CI/CD pipelines.

Requirements:
• 4+ years building distributed backend services in Java.
• Strong hands-on experience with Spring Boot, Spring Data JPA, and Hibernate.
• Deep understanding of relational databases, transactions, and indexing strategies.
• Experience with Docker containerization and cloud deployments.`,
    location: 'San Francisco, CA (Remote Friendly)',
    employmentType: 'FULL_TIME',
    experienceMin: 4,
    experienceMax: 8,
    salaryMin: 140000,
    salaryMax: 185000,
    status: 'OPEN',
    deadline: '2026-12-31',
    requiredSkills: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Docker', 'Distributed Systems'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 1,
    companyName: 'CloudScale Technologies',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: 'Senior Frontend Engineer (React, TypeScript & Design Systems)',
    description: `Join our Product Experience team to craft performant, accessible web applications. You'll own end-to-end frontend architecture for our recruitment dashboard, interview management pipeline, and candidate discovery tools.

What you'll do:
• Build modular, reusable UI components using React 18, TypeScript, and modern CSS.
• Optimize client-side state, caching, and bundle size for lightning-fast page loads.
• Collaborate closely with product designers to implement responsive, accessible layouts.
• Mentor junior engineers and champion modern frontend testing practices.

Requirements:
• 3+ years experience building production Single Page Applications with React and TypeScript.
• Strong mastery of modern JavaScript/ESNext, DOM APIs, and CSS layout engines.
• Experience with state management, REST integration, and client-side routing.`,
    location: 'New York, NY (Hybrid)',
    employmentType: 'FULL_TIME',
    experienceMin: 3,
    experienceMax: 6,
    salaryMin: 125000,
    salaryMax: 165000,
    status: 'OPEN',
    deadline: '2026-12-15',
    requiredSkills: ['React 18', 'TypeScript', 'Vite', 'CSS Architecture', 'REST APIs'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 2,
    companyName: 'Fintech Nexus',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: 'Staff Full Stack Developer (Java + React)',
    description: `We're seeking a seasoned Full Stack Developer who enjoys bridging robust Spring Boot APIs with polished React frontends. You'll lead technical initiatives from database schema design all the way to customer-facing dashboards.

What you'll do:
• Lead cross-functional architecture reviews across frontend and backend services.
• Implement end-to-end features with Spring Boot 3, PostgreSQL, and React TypeScript.
• Enforce security best practices, OAuth/JWT authentication, and role-based access control.

Requirements:
• 5+ years of full stack web development experience.
• Proficiency in both modern Java (17+) and TypeScript/React.
• Experience designing RESTful APIs and database schemas with strong data integrity guarantees.`,
    location: 'Austin, TX (Remote)',
    employmentType: 'FULL_TIME',
    experienceMin: 5,
    experienceMax: 9,
    salaryMin: 155000,
    salaryMax: 200000,
    status: 'OPEN',
    deadline: '2026-12-20',
    requiredSkills: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    recruiterId: 2,
    recruiterName: 'Alex Turner',
    companyId: 3,
    companyName: 'InnoHire Labs',
    createdAt: new Date().toISOString(),
  },
  {
    id: 4,
    title: 'DevOps & Site Reliability Engineer',
    description: `Help us build rock-solid infrastructure automation, continuous integration pipelines, and monitoring dashboards for our enterprise recruiting platform.

What you'll do:
• Design and maintain automated CI/CD workflows using GitHub Actions and Docker.
• Manage container orchestration, service discovery, and database failover strategies.
• Monitor application metrics, logging, and error tracking using Spring Actuator and Prometheus.`,
    location: 'Remote (US/Canada)',
    employmentType: 'CONTRACT',
    experienceMin: 3,
    experienceMax: 7,
    salaryMin: 95000,
    salaryMax: 135000,
    status: 'OPEN',
    deadline: '2026-12-25',
    requiredSkills: ['Docker', 'CI/CD', 'GitHub Actions', 'PostgreSQL', 'Kubernetes'],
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
  email: 'sarah.candidate@hireflow.com',
  headline: 'Full-Stack Software Engineer | Java, Spring Boot & React Specialist',
  summary: 'Software engineer with 4+ years of experience designing scalable microservices, RESTful APIs, and responsive React web applications. Passionate about clean code, test-driven development, and modular architecture.',
  phone: '+1 (555) 234-5678',
  location: 'San Francisco, CA',
  linkedinUrl: 'https://linkedin.com/in/sarahjenkins',
  portfolioUrl: 'https://sarahjenkins.dev',
  skills: ['Java 17', 'Spring Boot 3', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'JUnit 5', 'REST APIs'],
  educations: [
    {
      id: 1,
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      startDate: '2018-09-01',
      endDate: '2022-05-15',
      grade: '3.85 GPA'
    }
  ],
  experiences: [
    {
      id: 1,
      companyName: 'TechCorp Solutions',
      title: 'Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2022-06-01',
      description: 'Engineered high-throughput payment microservices in Spring Boot. Reduced P99 API response times by 35% through indexing and caching optimizations. Built real-time analytics dashboards in React and TypeScript.',
      isCurrent: true
    }
  ]
};

export const mockApplications: Application[] = [
  {
    id: 101,
    candidateId: 3,
    candidateName: 'Sarah Jenkins',
    candidateEmail: 'sarah.candidate@hireflow.com',
    jobId: 1,
    jobTitle: 'Senior Java Backend Engineer (Platform & Core Services)',
    companyName: 'CloudScale Technologies',
    status: 'SHORTLISTED',
    coverLetter: 'I have 4+ years of hands-on Java and Spring Boot experience building production services with PostgreSQL. I would love to bring my expertise in performance tuning and clean API design to CloudScale.',
    appliedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 102,
    candidateId: 3,
    candidateName: 'Sarah Jenkins',
    candidateEmail: 'sarah.candidate@hireflow.com',
    jobId: 2,
    jobTitle: 'Senior Frontend Engineer (React, TypeScript & Design Systems)',
    companyName: 'Fintech Nexus',
    status: 'INTERVIEW',
    coverLetter: 'Having built design systems and responsive web applications for fintech platforms, I am passionate about crafting accessible, type-safe user experiences with React 18.',
    appliedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 1,
    title: 'Interview Scheduled',
    message: 'Your Technical Interview for Senior Frontend Engineer has been scheduled for tomorrow at 2:00 PM EST via Google Meet.',
    type: 'INTERVIEW_SCHEDULED',
    isRead: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  },
  {
    id: 2,
    title: 'Application Shortlisted',
    message: 'Great news! CloudScale Technologies has moved your application for Senior Java Backend Engineer to SHORTLISTED.',
    type: 'APPLICATION_STATUS_CHANGED',
    isRead: true,
    createdAt: new Date(Date.now() - 1000 * 3600 * 24).toISOString()
  }
];
