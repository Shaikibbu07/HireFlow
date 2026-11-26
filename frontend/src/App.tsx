import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import { Layout } from './components/layout/Layout';
import { ProtectedRoute } from './components/common/ProtectedRoute';

import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { JobListPage } from './pages/jobs/JobListPage';
import { JobDetailPage } from './pages/jobs/JobDetailPage';
import { CreateJobPage } from './pages/jobs/CreateJobPage';
import { EditJobPage } from './pages/jobs/EditJobPage';

import { CandidateDashboard } from './pages/candidate/CandidateDashboard';
import { MyApplicationsPage } from './pages/candidate/MyApplicationsPage';
import { ProfilePage } from './pages/candidate/ProfilePage';

import { RecruiterDashboard } from './pages/recruiter/RecruiterDashboard';
import { ManageJobsPage } from './pages/recruiter/ManageJobsPage';
import { JobApplicantsPage } from './pages/recruiter/JobApplicantsPage';
import { InterviewsPage } from './pages/recruiter/InterviewsPage';

import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageUsersPage } from './pages/admin/ManageUsersPage';
import { ManageJobsAdminPage } from './pages/admin/ManageJobsAdminPage';

import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <>
      <Toaster position="top-right" />
      <Layout>
        <Routes>
          {/* Public */}
          <Route path="/" element={<JobListPage />} />
          <Route path="/jobs" element={<JobListPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Candidate */}
          <Route
            path="/candidate/dashboard"
            element={
              <ProtectedRoute role="CANDIDATE">
                <CandidateDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidate/applications"
            element={
              <ProtectedRoute role="CANDIDATE">
                <MyApplicationsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidate/profile"
            element={
              <ProtectedRoute role="CANDIDATE">
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Recruiter */}
          <Route
            path="/recruiter/dashboard"
            element={
              <ProtectedRoute role="RECRUITER">
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter/jobs"
            element={
              <ProtectedRoute role="RECRUITER">
                <ManageJobsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter/jobs/create"
            element={
              <ProtectedRoute role="RECRUITER">
                <CreateJobPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter/jobs/:id/edit"
            element={
              <ProtectedRoute role="RECRUITER">
                <EditJobPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter/jobs/:jobId/applicants"
            element={
              <ProtectedRoute role="RECRUITER">
                <JobApplicantsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/recruiter/interviews"
            element={
              <ProtectedRoute role="RECRUITER">
                <InterviewsPage />
              </ProtectedRoute>
            }
          />

          {/* Admin */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="ADMIN">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute role="ADMIN">
                <ManageUsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/jobs"
            element={
              <ProtectedRoute role="ADMIN">
                <ManageJobsAdminPage />
              </ProtectedRoute>
            }
          />

          {/* Common Authenticated */}
          <Route
            path="/notifications"
            element={
              <ProtectedRoute>
                <NotificationsPage />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </>
  );
};
