import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { demoStore } from '../../services/demoStore';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiBriefcase, FiUser, FiShield, FiArrowRight } from 'react-icons/fi';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login({ email, password });
      toast.success(`Welcome back, ${user.fullName}!`);
      if (user.role === 'RECRUITER') {
        navigate('/recruiter/dashboard');
      } else if (user.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/candidate/dashboard');
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFastPass = async (role: 'candidate' | 'recruiter' | 'admin') => {
    const persona = demoStore.personas[role];
    setEmail(persona.user.email);
    setPassword('password123');
    setLoading(true);
    try {
      const user = await login({
        email: persona.user.email,
        password: 'password123',
      });
      toast.success(`Signed in as ${user.fullName} (${user.role})`);
      navigate(persona.destination);
    } catch (err: any) {
      toast.error('Quick login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px 16px' }}>
      <div style={{ maxWidth: '440px', width: '100%' }}>
        {/* Sign In Card */}
        <div className="card" style={{ padding: '36px', marginBottom: '24px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '12px',
              background: '#2563eb',
              color: 'white',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '12px',
              boxShadow: '0 4px 12px rgba(37,99,235,0.3)'
            }}>
              <FiBriefcase size={26} />
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0f172a' }}>Sign in to HireFlow</h2>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '4px' }}>
              Complete recruitment lifecycle & placement management platform
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Email Address
              </label>
              <input
                type="email"
                required
                className="input-field"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                Password
              </label>
              <input
                type="password"
                required
                className="input-field"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '12px 16px', marginTop: '6px', fontSize: '0.95rem' }}
            >
              {loading ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem', color: '#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ fontWeight: 600, color: '#2563eb' }}>Create account</Link>
          </div>
        </div>

        {/* 1-Click Fast-Pass Demo Card for Recruiters and Placement Interviewers */}
        <div style={{
          background: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{
              background: '#2563eb',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: '4px',
              textTransform: 'uppercase'
            }}>
              Recruiter & Interviewer Fast-Pass
            </span>
          </div>
          <p style={{ fontSize: '0.82rem', color: '#64748b', marginBottom: '14px', lineHeight: '1.4' }}>
            Reviewing this project for a campus or technical interview? Click any role below to test the complete lifecycle instantly:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              type="button"
              onClick={() => handleFastPass('candidate')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'white',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#eff6ff', color: '#2563eb', padding: '6px', borderRadius: '6px' }}>
                  <FiUser size={16} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1e293b' }}>Sarah Jenkins (Candidate)</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Explore jobs, submit applications, view real-time status</div>
                </div>
              </div>
              <FiArrowRight color="#94a3b8" />
            </button>

            <button
              type="button"
              onClick={() => handleFastPass('recruiter')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'white',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#ecfdf5', color: '#16a34a', padding: '6px', borderRadius: '6px' }}>
                  <FiBriefcase size={16} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1e293b' }}>Alex Turner (Recruiter)</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Post jobs, shortlist candidates, schedule interviews</div>
                </div>
              </div>
              <FiArrowRight color="#94a3b8" />
            </button>

            <button
              type="button"
              onClick={() => handleFastPass('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'white',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'border-color 0.15s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#f5f3ff', color: '#8b5cf6', padding: '6px', borderRadius: '6px' }}>
                  <FiShield size={16} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', color: '#1e293b' }}>Shaik Ibraheem (Admin)</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Platform metrics, user governance, audit trail</div>
                </div>
              </div>
              <FiArrowRight color="#94a3b8" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
