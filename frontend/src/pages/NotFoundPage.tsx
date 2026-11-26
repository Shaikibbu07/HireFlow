import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <div style={{ textAlign: 'center', padding: '80px 24px' }}>
    <h1 style={{ fontSize: '4rem', fontWeight: 800, color: '#2563eb', marginBottom: '12px' }}>404</h1>
    <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>Page Not Found</h2>
    <p style={{ color: '#64748b', marginBottom: '24px' }}>The page you are looking for does not exist or has been moved.</p>
    <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>Back to Home</Link>
  </div>
);
