import React from 'react';

export const Footer: React.FC = () => (
  <footer style={{
    background: 'white',
    borderTop: '1px solid var(--border)',
    padding: '24px 0',
    marginTop: '60px'
  }}>
    <div className="container" style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
      <p style={{ marginBottom: '6px' }}>© 2026 <strong>HireFlow</strong>. Complete Recruitment Lifecycle Platform.</p>
      <p>Built with Spring Boot 3, React, TypeScript, and PostgreSQL.</p>
    </div>
  </footer>
);
