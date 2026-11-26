import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService } from '../../services/analyticsService';
import { jobService } from '../../services/jobService';
import { Job, RecruiterAnalytics } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { FiBriefcase, FiUsers, FiCalendar, FiCheckCircle, FiPlus } from 'react-icons/fi';

export const RecruiterDashboard: React.FC = () => {
  const [analytics, setAnalytics] = useState<RecruiterAnalytics | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      analyticsService.getRecruiterAnalytics(),
      jobService.getMyJobs({ page: 0, size: 5 })
    ])
      .then(([a, j]) => {
        setAnalytics(a);
        setJobs(j.content);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading recruiter dashboard..." />;

  return (
    <div className="container">
      <div className="flex-between" style={{ marginBottom: '28px' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Recruiter Dashboard</h1>
          <p style={{ color: '#64748b' }}>Manage hiring pipeline, open positions, and interviews.</p>
        </div>
        <Link to="/recruiter/jobs/create" className="btn-primary">
          <FiPlus /> Post New Job
        </Link>
      </div>

      {/* Analytics Cards */}
      <div className="grid-cols-3" style={{ marginBottom: '32px' }}>
        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            <FiBriefcase />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics?.totalJobs || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Job Postings</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#fef9c3', color: '#a16207' }}>
            <FiUsers />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics?.totalApplications || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Applicants</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
            <FiCheckCircle />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{analytics?.hiredCount || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Candidates Hired ({analytics?.hiringConversionRate || 0}%)</div>
          </div>
        </div>
      </div>

      {/* Active Postings */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>My Job Postings</h2>
          <Link to="/recruiter/jobs" style={{ fontSize: '0.9rem', fontWeight: 600 }}>Manage All Jobs</Link>
        </div>

        {jobs.length === 0 ? (
          <p style={{ color: '#64748b', textAlign: 'center', padding: '24px 0' }}>
            No jobs posted yet. <Link to="/recruiter/jobs/create">Create your first opening!</Link>
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Location</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td style={{ fontWeight: 600 }}>{job.title}</td>
                    <td>{job.location}</td>
                    <td><StatusBadge status={job.employmentType} /></td>
                    <td><StatusBadge status={job.status} /></td>
                    <td style={{ color: '#64748b' }}>{new Date(job.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Link to={`/recruiter/jobs/${job.id}/applicants`} className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          Applicants
                        </Link>
                        <Link to={`/recruiter/jobs/${job.id}/edit`} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          Edit
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
