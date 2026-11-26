# 🚀 HireFlow — Recruitment Platform

A full-stack recruitment platform that manages the complete hiring lifecycle. Built with **Spring Boot 3**, **React**, **TypeScript**, and **PostgreSQL**.

🌐 **Live Demo:** [https://shaikibbu07.github.io/HireFlow/](https://shaikibbu07.github.io/HireFlow/)

![Java](https://img.shields.io/badge/Java-17-orange?style=flat-square&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2-green?style=flat-square&logo=spring-boot)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=flat-square&logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Database Design](#database-design)
- [API Endpoints](#api-endpoints)
- [Getting Started](#getting-started)
- [Running with Docker](#running-with-docker)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

HireFlow is a comprehensive recruitment management platform where:
- **Candidates** discover jobs, build profiles, upload resumes, apply, and track their applications.
- **Recruiters** create job openings, review candidates, manage hiring stages, and schedule interviews.
- **Administrators** manage users, monitor platform activity, and view analytics.

## 🔍 Problem Statement

Recruitment companies often handle applications using emails, spreadsheets, and separate tools. This creates problems:

- ❌ Candidates don't know their application status
- ❌ Recruiters struggle to organize hundreds of applicants
- ❌ Duplicate applications create unnecessary work
- ❌ Interview schedules are difficult to manage
- ❌ Hiring analytics are difficult to generate
- ❌ Candidate data is scattered across different systems

**HireFlow solves this** by providing a single platform to manage the complete hiring lifecycle.

## ✨ Features

### Authentication & Security
- JWT-based authentication with access & refresh tokens
- BCrypt password hashing
- Role-based access control (Candidate, Recruiter, Admin)
- Resource ownership verification
- CORS configuration

### Candidate Features
- Profile management (education, experience, skills)
- Resume upload & management
- Job search with filters (location, type, experience, skills, salary)
- One-click job application with cover letter
- Application status tracking
- Duplicate application prevention

### Recruiter Features
- Company profile management
- Job posting with full lifecycle (Draft → Open → Closed)
- Applicant review and management
- Application status state machine (APPLIED → UNDER_REVIEW → SHORTLISTED → INTERVIEW → OFFERED → HIRED)
- Interview scheduling with feedback
- Recruitment analytics dashboard

### Admin Features
- User management (activate/deactivate)
- Platform-wide job management
- Analytics dashboard

### Technical Features
- RESTful API with versioning (v1)
- Global exception handling with consistent error responses
- Pagination and sorting
- Input validation
- Swagger/OpenAPI documentation
- Database indexing for performance
- Modular monolith architecture

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────────────────────────┐     ┌──────────────┐
│                 │     │         Spring Boot Backend           │     │              │
│  React Frontend │────▶│  Security → Controllers → Services   │────▶│  PostgreSQL  │
│  (TypeScript)   │◀────│         → Repositories               │◀────│              │
│                 │     │                                      │     │              │
└─────────────────┘     └──────────────────────────────────────┘     └──────────────┘
                                       │
                                       ▼
                                ┌──────────────┐
                                │ File Storage  │
                                │  (Resumes)    │
                                └──────────────┘
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Java 17, Spring Boot 3.2 |
| **Security** | Spring Security, JWT (jjwt) |
| **Database** | PostgreSQL 16 |
| **ORM** | Spring Data JPA, Hibernate |
| **Frontend** | React 18, TypeScript |
| **API Docs** | SpringDoc OpenAPI (Swagger) |
| **Testing** | JUnit 5, Mockito |
| **Build** | Maven, npm |
| **Containers** | Docker, Docker Compose |

## 🗄️ Database Design

### Entity Relationship Diagram

```
┌──────────┐     ┌──────────────────┐     ┌──────────┐
│   User   │────▶│ CandidateProfile │     │ Company  │
│          │     │   - Education    │     │          │
│          │     │   - Experience   │     │          │
│          │     │   - Skills       │     │          │
└──────────┘     └──────────────────┘     └──────────┘
     │                                        │
     │           ┌──────────┐                 │
     │           │   Job    │◀────────────────┘
     │           └──────────┘
     │                │
     ▼                ▼
┌──────────┐   ┌──────────────┐   ┌───────────┐
│  Resume  │──▶│ Application  │──▶│ Interview │
└──────────┘   └──────────────┘   └───────────┘
                      │
                      ▼
              ┌──────────────┐
              │ Notification │
              └──────────────┘
```

### Application Status State Machine

```
APPLIED → UNDER_REVIEW → SHORTLISTED → INTERVIEW → OFFERED → HIRED
   ↓           ↓              ↓            ↓          ↓
   └───────────┴──────────────┴────────────┴──────────┘
                        REJECTED
   ↓
   WITHDRAWN
```

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | Register new user |
| POST | `/api/v1/auth/login` | Login |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/auth/logout` | Logout |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/jobs` | Search jobs (public) |
| GET | `/api/v1/jobs/{id}` | Get job details (public) |
| POST | `/api/v1/jobs` | Create job (Recruiter) |
| PUT | `/api/v1/jobs/{id}` | Update job (Recruiter) |
| PATCH | `/api/v1/jobs/{id}/status` | Update job status (Recruiter) |
| DELETE | `/api/v1/jobs/{id}` | Delete draft job (Recruiter) |
| GET | `/api/v1/jobs/my-jobs` | Get recruiter's jobs (Recruiter) |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/jobs/{jobId}/applications` | Apply to job (Candidate) |
| GET | `/api/v1/candidate/applications` | My applications (Candidate) |
| GET | `/api/v1/jobs/{jobId}/applications` | Job applicants (Recruiter) |
| GET | `/api/v1/applications/{id}` | Application details |
| PATCH | `/api/v1/applications/{id}/status` | Update status (Recruiter) |
| DELETE | `/api/v1/applications/{id}` | Withdraw (Candidate) |

### Interviews
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/interviews` | Schedule interview (Recruiter) |
| GET | `/api/v1/interviews` | List interviews |
| PUT | `/api/v1/interviews/{id}` | Reschedule (Recruiter) |
| PATCH | `/api/v1/interviews/{id}/feedback` | Add feedback (Recruiter) |

### Candidate Profile
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/candidate/profile` | Get profile |
| PUT | `/api/v1/candidate/profile` | Update profile |
| POST | `/api/v1/candidate/profile/education` | Add education |
| PUT | `/api/v1/candidate/profile/education/{id}` | Update education |
| DELETE | `/api/v1/candidate/profile/education/{id}` | Delete education |
| POST | `/api/v1/candidate/profile/experience` | Add experience |
| PUT | `/api/v1/candidate/profile/experience/{id}` | Update experience |
| DELETE | `/api/v1/candidate/profile/experience/{id}` | Delete experience |

### Notifications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/notifications` | Get notifications |
| GET | `/api/v1/notifications/unread-count` | Unread count |
| PATCH | `/api/v1/notifications/{id}/read` | Mark as read |
| PATCH | `/api/v1/notifications/read-all` | Mark all as read |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/analytics/recruiter` | Recruiter analytics |
| GET | `/api/v1/analytics/admin` | Admin analytics |

> 📖 **Full API documentation available at** `http://localhost:8080/swagger-ui.html` when running the backend.

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- npm 9+
- PostgreSQL 16+ (or use Docker)

### Database Setup

```bash
# Create PostgreSQL database
psql -U postgres -c "CREATE DATABASE hireflow;"
```

### Backend Setup

```bash
cd backend

# Configure database in src/main/resources/application.yml
# Update username/password if needed

# Build
mvn clean install

# Run
mvn spring-boot:run
```

Backend runs at: `http://localhost:8080`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend runs at: `http://localhost:3000`

### Default Admin Account

```
Email: admin@hireflow.com
Password: admin123
```

## 🐳 Running with Docker

```bash
# Build and start all services
docker-compose up --build

# Stop services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- PostgreSQL: `localhost:5432`

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Run all tests
mvn test

# Run with coverage
mvn test jacoco:report
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## 📁 Project Structure

```
HireFlow/
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/hireflow/
│   │   ├── HireFlowApplication.java
│   │   ├── auth/              # Authentication & JWT
│   │   ├── user/              # User management
│   │   ├── candidate/         # Candidate profiles
│   │   ├── company/           # Company management
│   │   ├── job/               # Job postings
│   │   ├── application/       # Job applications
│   │   ├── interview/         # Interview scheduling
│   │   ├── notification/      # Notifications
│   │   ├── analytics/         # Analytics & reporting
│   │   ├── admin/             # Admin operations
│   │   ├── resume/            # Resume management
│   │   ├── common/            # Shared utilities
│   │   └── config/            # Configuration
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── data.sql
│   └── pom.xml
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── context/           # React contexts
│   │   ├── types/             # TypeScript types
│   │   └── styles/            # CSS styles
│   └── package.json
├── docker-compose.yml
├── Dockerfile.backend
├── Dockerfile.frontend
├── .gitignore
└── README.md
```

## 🔮 Future Improvements

- [ ] Redis caching for job listings
- [ ] Email notifications (SMTP integration)
- [ ] AI-powered resume-job matching
- [ ] Advanced search with Elasticsearch
- [ ] Real-time notifications with WebSocket
- [ ] Audit logging
- [ ] Rate limiting
- [ ] CI/CD pipeline with GitHub Actions
- [ ] Microservice extraction
- [ ] Performance optimization with query tuning

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by Shaik Ibraheem 

