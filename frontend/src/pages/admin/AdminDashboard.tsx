import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService } from '../../services/analyticsService';
import { AdminAnalytics } from '../../types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { FiUsers, FiBriefcase, FiFileText, FiShield } from 'react-icons/fi';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService.getAdminAnalytics()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading platform administration stats..." />;

  return (
    <div className="container">
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Platform Administration</h1>
        <p style={{ color: '#64748b' }}>System-wide oversight, user access governance, and health metrics.</p>
      </div>

      <div className="grid-cols-3" style={{ marginBottom: '32px' }}>
        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#eff6ff', color: '#2563eb' }}>
            <FiUsers />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats?.totalUsers || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>
              Total Users ({stats?.totalCandidates} Candidates / {stats?.totalRecruiters} Recruiters)
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#fef9c3', color: '#a16207' }}>
            <FiBriefcase />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats?.totalJobs || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Job Listings</div>
          </div>
        </div>

        <div className="stats-card">
          <div className="stats-icon" style={{ background: '#dcfce7', color: '#16a34a' }}>
            <FiFileText />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats?.totalApplications || 0}</div>
            <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Total Applications Submitted</div>
          </div>
        </div>
      </div>

      {/* Admin Actions */}
      <div className="card">
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>Quick Control Center</h2>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/admin/users" className="btn-primary">
            <FiUsers /> Manage User Accounts
          </Link>
          <Link to="/admin/jobs" className="btn-secondary">
            <FiBriefcase /> Manage Platform Jobs
          </Link>
          <a
            href="http://localhost:8080/swagger-ui.html"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            <FiShield /> Open API Swagger Docs
          </a>
        </div>
      </div>
    </div>
  );
};
