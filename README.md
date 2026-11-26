# 🚀 HireFlow — Enterprise Recruitment & Hiring Platform

A modern, production-grade recruitment platform engineered to streamline the end-to-end hiring lifecycle for **Candidates**, **Recruiters**, and **Administrators**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2563eb?style=for-the-badge&logo=github)](https://shaikibbu07.github.io/HireFlow/)
[![Build & Tests](https://img.shields.io/badge/Build-Passing%20(100%25)-16a34a?style=for-the-badge&logo=github-actions)](https://github.com/Shaikibbu07/HireFlow/actions)
[![Java 17](https://img.shields.io/badge/Backend-Java%2017%20%2F%20Spring%20Boot%203-orange?style=for-the-badge&logo=openjdk)](https://spring.io/projects/spring-boot)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2F%20TypeScript-blue?style=for-the-badge&logo=react)](https://react.dev)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%2016-336791?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)

---

## 💡 The Motivation: Moving Beyond "Just Another CRUD"

Recruitment teams and staffing agencies often juggle applications across unorganized email inboxes, fragile spreadsheets, and disconnected calendar tools. This fragmentation leads to:

1. **The Candidate "Black Hole"**: Applicants rarely know where they stand in the hiring funnel.
2. **Recruiter Overload**: Sorting through hundreds of unstructured resumes leads to fatigue and missed talent.
3. **Double-Dip Applications**: Candidates repeatedly applying to identical roles creates noisy, duplicate pipelines.
4. **Disjointed Interviews**: Calendar scheduling, video call links, and interviewer scorecards remain out of sync.

### The HireFlow Solution
HireFlow unifies the entire workflow into a **single, cohesive platform** with explicit domain boundaries, strict state machine validation, role-based authorization, and real-time candidate notifications.

---

## 🏛️ System Architecture & Engineering Decisions

```
                           ┌────────────────────────────────────────┐
                           │      React 18 + TypeScript SPA         │
                           │   (Vite, HashRouter, Responsive CSS)   │
                           └───────────────────┬────────────────────┘
                                               │ HTTPS / REST (JSON)
                                               ▼
                           ┌────────────────────────────────────────┐
                           │      Spring Boot 3.2 Backend           │
                           │ ┌────────────────────────────────────┐ │
                           │ │  Spring Security + JWT Auth Filter │ │
                           │ └─────────────────┬──────────────────┘ │
                           │                   ▼                    │
                           │ ┌────────────────────────────────────┐ │
                           │ │ Domain Controllers (REST v1)       │ │
                           │ └─────────────────┬──────────────────┘ │
                           │                   ▼                    │
                           │ ┌────────────────────────────────────┐ │
                           │ │ Service Layer + State Machine      │ │
                           │ └─────────┬────────────────┬─────────┘ │
                           │           │                │           │
                           │           ▼                ▼           │
                           │    Repositories      Async Events      │
                           │   (Spring Data)   (NotificationService)│
                           └───────────┬────────────────────────────┘
                                       │
                                       ▼
                           ┌────────────────────────────────────────┐
                           │       PostgreSQL 16 Database           │
                           │   (Relational Schema, Constraints,     │
                           │    Composite Unique Keys & Indexes)    │
                           └────────────────────────────────────────┘
```

### Key Engineering Decisions

#### 1. Why a Modular Monolith?
Instead of creating unnecessary distributed complexity with 10 separate microservices (which complicates transactions, network partitions, and deployments), HireFlow is architected as a **modular monolith**. Each business capability (`auth`, `job`, `application`, `interview`, `candidate`, `analytics`) is decoupled within its own package with clean service interfaces. If the system scales, individual modules can be cleanly extracted into standalone microservices without rewriting business logic.

#### 2. The Application State Machine
Applications cannot randomly jump from `APPLIED` directly to `HIRED`. We implemented a strict **Finite State Machine (FSM)**:

$$\text{APPLIED} \longrightarrow \text{UNDER\_REVIEW} \longrightarrow \text{SHORTLISTED} \longrightarrow \text{INTERVIEW} \longrightarrow \text{OFFERED} \longrightarrow \text{HIRED}$$

- Every transition is validated by `ApplicationStatus.isValidTransition(from, to)`.
- Illegal transitions throw a descriptive `InvalidStateTransitionException` returning HTTP 400 with actionable feedback.
- At any non-terminal stage, the recruiter may issue a `REJECTED` decision or the candidate may choose to `WITHDRAW`.

#### 3. Dual-Layer Defense: Role Checks + Resource Ownership
Security annotations like `@PreAuthorize("hasRole('RECRUITER')")` are essential, but **role checks alone are not sufficient**. A recruiter must never be able to view or edit another recruiter's candidates simply by altering an ID in the URL.
- **Layer 1 (Role)**: Spring Security filters confirm identity and role.
- **Layer 2 (Ownership)**: The service layer explicitly validates that `job.getRecruiter().getId().equals(authenticatedUserId)` before permitting updates or applicant reviews.

#### 4. Asynchronous Non-Blocking Notifications
When an applicant applies or a status changes, email/in-app notifications are dispatched asynchronously via Spring's `@Async` worker pool. The HTTP thread completes immediately, ensuring sub-100ms API response times under normal load.

---

## 🗄️ Database Design (Relational Model)

```
  ┌──────────────┐          ┌───────────────────────┐          ┌──────────────┐
  │    users     │ 1      1 │  candidate_profiles   │          │  companies   │
  ├──────────────┤──────────├───────────────────────┤          ├──────────────┤
  │ id (PK)      │          │ id (PK)               │          │ id (PK)      │
  │ full_name    │          │ user_id (FK, Unique)  │          │ name         │
  │ email (UQ)   │          │ headline              │          │ industry     │
  │ password     │          │ summary, phone        │          │ location     │
  │ role         │          │ location, skills      │          │ created_by   │
  │ is_active    │          └───────────┬───────────┘          └───────┬──────┘
  └───────┬──────┘                      │ 1                            │ 1
          │ 1                           │                              │
          │                             │ *                            │
          │                   ┌─────────┴─────────┐                    │
          │                   │ educations & exps │                    │
          │                   └───────────────────┘                    │
          │ 1                                                          │
          │ owns                                                       │ *
          ▼ *                                                          ▼
  ┌──────────────┐          ┌───────────────────────┐          ┌──────────────┐
  │   resumes    │ 1      * │     applications      │ *      1 │    jobs      │
  ├──────────────┤──────────├───────────────────────┤──────────├──────────────┤
  │ id (PK)      │          │ id (PK)               │          │ id (PK)      │
  │ candidate_id │          │ candidate_id (FK) ──┐ │          │ title        │
  │ file_name    │          │ job_id (FK) ────────┼─┼──────────│ description  │
  │ storage_key  │          │ resume_id (FK)      │ │ Unique   │ employment_ty│
  │ file_type    │          │ cover_letter        │ │ (cand_id,│ status       │
  │ file_size    │          │ status (Enum)       │ │  job_id) │ recruiter_id │
  └──────────────┘          └───────────┬───────────┘          └──────────────┘
                                        │ 1
                                        │ receives
                                        ▼ *
                            ┌───────────────────────┐
                            │      interviews       │
                            ├───────────────────────┤
                            │ id (PK)               │
                            │ application_id (FK)   │
                            │ scheduled_at          │
                            │ interview_type        │
                            │ meeting_link          │
                            │ interviewer_id (FK)   │
                            │ feedback, result      │
                            └───────────────────────┘
```

---

## 📡 RESTful API Documentation

| Module | Method | Endpoint | Access | Purpose |
|---|---|---|---|---|
| **Auth** | `POST` | `/api/v1/auth/register` | Public | Register candidate or recruiter |
| **Auth** | `POST` | `/api/v1/auth/login` | Public | Issue access & refresh tokens |
| **Auth** | `POST` | `/api/v1/auth/refresh` | Public | Silent token refresh rotation |
| **Auth** | `POST` | `/api/v1/auth/logout` | Authenticated | Revoke refresh token |
| **Jobs** | `GET` | `/api/v1/jobs` | Public | Multi-criteria search with pagination |
| **Jobs** | `GET` | `/api/v1/jobs/{id}` | Public | Public job description |
| **Jobs** | `POST` | `/api/v1/jobs` | Recruiter | Create draft opening |
| **Jobs** | `PUT` | `/api/v1/jobs/{id}` | Recruiter (Owner) | Update job specifications |
| **Jobs** | `PATCH` | `/api/v1/jobs/{id}/status` | Recruiter (Owner) | Publish / Close opening |
| **Jobs** | `DELETE`| `/api/v1/jobs/{id}` | Recruiter / Admin | Delete draft opening |
| **Applications** | `POST` | `/api/v1/jobs/{jobId}/applications` | Candidate | Submit application with resume & cover letter |
| **Applications** | `GET` | `/api/v1/candidate/applications` | Candidate | Track submitted applications |
| **Applications** | `GET` | `/api/v1/jobs/{jobId}/applications` | Recruiter (Owner) | View applicants for a specific role |
| **Applications** | `PATCH`| `/api/v1/applications/{id}/status` | Recruiter (Owner) | Transition applicant stage |
| **Applications** | `DELETE`| `/api/v1/applications/{id}` | Candidate | Withdraw active application |
| **Interviews** | `POST` | `/api/v1/interviews` | Recruiter | Schedule interview for shortlisted candidate |
| **Interviews** | `PATCH`| `/api/v1/interviews/{id}/feedback` | Recruiter | Submit interview evaluation & decision |
| **Candidate** | `GET` | `/api/v1/candidate/profile` | Candidate | Retrieve profile & credentials |
| **Candidate** | `PUT` | `/api/v1/candidate/profile` | Candidate | Update profile, bio & skills |
| **Resumes** | `POST` | `/api/v1/resumes` | Candidate | Upload PDF/DOC file (max 5MB) |
| **Resumes** | `GET` | `/api/v1/resumes/{id}/download` | Authorized | Download candidate resume |
| **Analytics** | `GET` | `/api/v1/analytics/recruiter` | Recruiter | Conversion rates & pipeline health |
| **Admin** | `GET` | `/api/v1/admin/users` | Admin | User governance & oversight |

---

## 🛠️ Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Backend Framework** | Java 17 + Spring Boot 3.2 | Industry standard for enterprise REST APIs and type-safe systems |
| **Security** | Spring Security + JJWT 0.12 | Stateless JWT token authentication with BCrypt hashing |
| **ORM & Persistence** | Spring Data JPA + Hibernate 6 | Automated repository generation, Criteria queries, and transaction management |
| **Database** | PostgreSQL 16 | ACID-compliant relational storage with foreign keys and composite constraints |
| **Frontend Framework** | React 18 + TypeScript | Type-safe declarative UI with hooks, components, and zero runtime surprises |
| **Build & Tooling** | Vite 8 + Maven 3.9 | Sub-second frontend HMR and deterministic backend dependency resolution |
| **Documentation** | SpringDoc OpenAPI (Swagger 3) | Interactive API exploration and self-documenting contracts |
| **DevOps & Containers** | Docker + Docker Compose + Nginx | Consistent containerized development and production staging environments |
| **CI / CD** | GitHub Actions | Automated build verification, test suite execution, and GitHub Pages deployment |

---

## 🚀 Getting Started

### 1. Prerequisites
- **Java 17+**
- **Node.js 18+** & npm 9+
- **PostgreSQL 16+** (or Docker)

### 2. Local Setup (Without Docker)

#### Database Setup
```bash
# Create local PostgreSQL database
createdb hireflow
```

#### Run Spring Boot Backend
```bash
cd backend
mvn clean compile
mvn spring-boot:run
```
The backend starts on `http://localhost:8080`.
Explore the interactive Swagger UI at: `http://localhost:8080/swagger-ui.html`

#### Run React Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend starts on `http://localhost:3000`.

---

### 3. One-Command Setup (With Docker)
```bash
# Launch PostgreSQL, Spring Boot backend, and React frontend in unison
docker-compose up --build
```
- Frontend UI: `http://localhost:3000`
- Backend API: `http://localhost:8080`
- Database: `localhost:5432`

---

## 🧪 Testing

```bash
# Run backend test suite (JUnit 5 + Mockito + In-Memory H2)
cd backend
mvn test

# Run frontend type checking
cd frontend
npm test
```

---

## 🔮 Engineering Roadmap

- [x] Spring Boot 3 modular domain architecture
- [x] JWT access & refresh token authentication
- [x] Application pipeline Finite State Machine
- [x] JPA dynamic search specifications with pagination
- [x] File upload engine with validation
- [x] React 18 + TypeScript responsive frontend
- [x] GitHub Pages continuous deployment
- [ ] Redis caching for frequently queried open positions
- [ ] AI-assisted resume-to-job keyword matching
- [ ] WebSocket real-time notification push

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).

---

Built with ❤️ by **Shaik ibraheem dev**
