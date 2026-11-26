import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notificationService } from '../../services/notificationService';
import { ArchitectureModal } from '../common/ArchitectureModal';
import { FiBriefcase, FiBell, FiUser, FiLogOut, FiLayers } from 'react-icons/fi';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isArchModalOpen, setIsArchModalOpen] = useState(false);

  useEffect(() => {
    if (user) {
      notificationService.getUnreadCount()
        .then(setUnreadCount)
        .catch(() => setUnreadCount(0));
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav style={{
      background: 'white',
      borderBottom: '1px solid var(--border)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: 'var(--shadow-sm)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            background: '#2563eb',
            color: 'white',
            borderRadius: '8px',
            padding: '6px 8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <FiBriefcase size={20} />
          </div>
          <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f172a', letterSpacing: '-0.02em' }}>
            Hire<span style={{ color: '#2563eb' }}>Flow</span>
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <Link to="/jobs" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Browse Jobs</Link>

          <button
            onClick={() => setIsArchModalOpen(true)}
            style={{
              background: '#f1f5f9',
              color: '#334155',
              border: '1px solid #cbd5e1',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer'
            }}
            title="View full architectural design, state machine, and database ERD"
          >
            <FiLayers size={14} color="#2563eb" />
            <span>Architecture</span>
          </button>

          {user?.role === 'CANDIDATE' && (
            <>
              <Link to="/candidate/dashboard" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Dashboard</Link>
              <Link to="/candidate/applications" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>My Applications</Link>
              <Link to="/candidate/profile" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Profile</Link>
            </>
          )}

          {user?.role === 'RECRUITER' && (
            <>
              <Link to="/recruiter/dashboard" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Dashboard</Link>
              <Link to="/recruiter/jobs" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Manage Jobs</Link>
              <Link to="/recruiter/interviews" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Interviews</Link>
            </>
          )}

          {user?.role === 'ADMIN' && (
            <>
              <Link to="/admin/dashboard" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Admin Dashboard</Link>
              <Link to="/admin/users" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Manage Users</Link>
              <Link to="/admin/jobs" style={{ color: '#334155', fontWeight: 500, fontSize: '0.95rem' }}>Manage Jobs</Link>
            </>
          )}

          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Link to="/notifications" style={{ position: 'relative', color: '#475569', fontSize: '1.25rem', display: 'flex' }}>
                <FiBell />
                {unreadCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: '#ef4444',
                    color: 'white',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </Link>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '1px solid #e2e8f0', paddingLeft: '16px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: '#eff6ff',
                  color: '#2563eb',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}>
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#334155' }}>{user.fullName}</span>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'transparent',
                    color: '#64748b',
                    padding: '6px',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '4px'
                  }}
                  title="Logout"
                >
                  <FiLogOut size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Link to="/login" className="btn-secondary" style={{ padding: '6px 16px' }}>Sign In</Link>
              <Link to="/register" className="btn-primary" style={{ padding: '6px 16px' }}>Sign Up</Link>
            </div>
          )}
        </div>
      </div>
      <ArchitectureModal isOpen={isArchModalOpen} onClose={() => setIsArchModalOpen(false)} />
    </nav>
  );
};
