import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applicationService } from '../../services/applicationService';
import { useAuth } from '../../context/AuthContext';
import { Application } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { FiBriefcase, FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi';

export const CandidateDashboard: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    applicationService.getMyApplications({ page: 0, size: 5 })
      .then((res) => setApplications(res.content))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const totalApplied = applications.length;
  const inReview = applications.filter(a => a.status === 'UNDER_REVIEW' || a.status === 'APPLIED').length;
  const interviews = applications.filter(a => a.status === 'INTERVIEW').length;
  const offers = applications.filter(a => a.status === 'OFFERED' || a.status === 'HIRED').length;

  return (
    <div className="container">
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Welcome back, {user?.fullName}! 👋</h1>
        <p style={{ color: '#64748b' }}>Track your applications, interview schedules, and profile.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid-cols-3" style={{ marginBottom: '32px' }}>
        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            <FiBriefcase />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{totalApplied}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Recent Applications</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#fef9c3', color: '#a16207' }}>
            <FiClock />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{inReview}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Under Review</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
            <FiCheckCircle />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{offers}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Offers / Hired</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <Link to="/jobs" className="btn-primary">Browse Open Jobs</Link>
        <Link to="/candidate/profile" className="btn-secondary">Update Resume & Profile</Link>
      </div>

      {/* Recent Applications Table */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Recent Applications</h2>
          <Link to="/candidate/applications" style={{ fontSize: '0.9rem', fontWeight: 600 }}>View All</Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading your applications..." />
        ) : applications.length === 0 ? (
          <p style={{ color: '#64748b', textAlign: 'center', padding: '24px 0' }}>
            You haven't applied to any jobs yet. <Link to="/jobs">Start browsing!</Link>
          </p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Applied On</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td style={{ fontWeight: 600 }}>{app.jobTitle}</td>
                    <td style={{ color: '#64748b' }}>{app.companyName || 'HireFlow Partner'}</td>
                    <td><StatusBadge status={app.status} /></td>
                    <td style={{ color: '#64748b' }}>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td>
                      <Link to={`/jobs/${app.jobId}`} className="btn-outline" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                        View Job
                      </Link>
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
