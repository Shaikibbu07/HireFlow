import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { demoStore } from '../../services/demoStore';
import { ArchitectureModal } from '../common/ArchitectureModal';
import toast from 'react-hot-toast';
import { FiUser, FiBriefcase, FiShield, FiLayers, FiRefreshCw, FiChevronUp, FiChevronDown } from 'react-icons/fi';

export const DemoBanner: React.FC = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [isArchModalOpen, setIsArchModalOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const handleRoleSwitch = async (role: 'candidate' | 'recruiter' | 'admin') => {
    const persona = demoStore.personas[role];
    try {
      await login({
        email: persona.user.email,
        password: 'password123',
      });
      toast.success(`Switched to ${persona.user.fullName} (${persona.user.role})`);
      navigate(persona.destination);
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetData = () => {
    demoStore.reset();
    toast.success('Demo data reset to clean initial state!');
    window.location.reload();
  };

  if (isMinimized) {
    return (
      <>
        <button
          onClick={() => setIsMinimized(false)}
          style={{
            position: 'fixed',
            top: '12px',
            right: '12px',
            zIndex: 9999,
            background: '#1e40af',
            color: 'white',
            border: 'none',
            borderRadius: '20px',
            padding: '6px 14px',
            fontSize: '0.75rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            cursor: 'pointer'
          }}
        >
          <span>⚡ Placement Demo Bar</span>
          <FiChevronDown size={14} />
        </button>
        <ArchitectureModal isOpen={isArchModalOpen} onClose={() => setIsArchModalOpen(false)} />
      </>
    );
  }

  return (
    <>
      <div style={{
        background: 'linear-gradient(90deg, #0f172a 0%, #1e293b 100%)',
        color: '#f8fafc',
        padding: '8px 16px',
        fontSize: '0.8rem',
        borderBottom: '1px solid #334155',
        position: 'relative',
        zIndex: 101,
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{
              background: '#2563eb',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '6px',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}>
              Placement Walkthrough
            </span>
            <span style={{ color: '#cbd5e1', fontWeight: 500 }}>
              One-click live role switcher for interviewers & recruiters:
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {/* Candidate Button */}
            <button
              onClick={() => handleRoleSwitch('candidate')}
              style={{
                background: user?.role === 'CANDIDATE' ? '#2563eb' : '#334155',
                color: 'white',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              title="Sign in as Candidate (Sarah Jenkins)"
            >
              <FiUser size={13} />
              <span>Candidate</span>
            </button>

            {/* Recruiter Button */}
            <button
              onClick={() => handleRoleSwitch('recruiter')}
              style={{
                background: user?.role === 'RECRUITER' ? '#2563eb' : '#334155',
                color: 'white',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              title="Sign in as Recruiter (Alex Turner)"
            >
              <FiBriefcase size={13} />
              <span>Recruiter</span>
            </button>

            {/* Admin Button */}
            <button
              onClick={() => handleRoleSwitch('admin')}
              style={{
                background: user?.role === 'ADMIN' ? '#2563eb' : '#334155',
                color: 'white',
                border: 'none',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              title="Sign in as Platform Admin"
            >
              <FiShield size={13} />
              <span>Admin</span>
            </button>

            {/* Architecture Modal Trigger */}
            <button
              onClick={() => setIsArchModalOpen(true)}
              style={{
                background: '#4338ca',
                color: '#e0e7ff',
                border: '1px solid #6366f1',
                padding: '4px 10px',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                cursor: 'pointer'
              }}
            >
              <FiLayers size={13} />
              <span>System Design & Architecture</span>
            </button>

            {/* Reset Data */}
            <button
              onClick={handleResetData}
              style={{
                background: 'transparent',
                color: '#94a3b8',
                border: 'none',
                padding: '4px 6px',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.75rem'
              }}
              title="Reset Demo Data"
            >
              <FiRefreshCw size={12} />
              <span>Reset</span>
            </button>

            {/* Minimize */}
            <button
              onClick={() => setIsMinimized(true)}
              style={{
                background: 'transparent',
                color: '#64748b',
                border: 'none',
                padding: '4px',
                cursor: 'pointer'
              }}
              title="Minimize Demo Bar"
            >
              <FiChevronUp size={14} />
            </button>
          </div>
        </div>
      </div>

      <ArchitectureModal isOpen={isArchModalOpen} onClose={() => setIsArchModalOpen(false)} />
    </>
  );
};
