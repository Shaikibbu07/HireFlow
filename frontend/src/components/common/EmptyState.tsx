import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div style={{
    textAlign: 'center',
    padding: '48px 24px',
    background: 'white',
    borderRadius: '12px',
    border: '1px dashed #cbd5e1',
    margin: '16px 0'
  }}>
    {icon && <div style={{ fontSize: '2.5rem', color: '#94a3b8', marginBottom: '12px' }}>{icon}</div>}
    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>{title}</h3>
    {description && <p style={{ color: '#64748b', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto 16px' }}>{description}</p>}
    {action && <div>{action}</div>}
  </div>
);
