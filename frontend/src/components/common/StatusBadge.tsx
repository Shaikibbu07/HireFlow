import React from 'react';

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  let badgeClass = 'badge-gray';

  switch (status) {
    case 'OPEN':
    case 'HIRED':
    case 'PASSED':
      badgeClass = 'badge-green';
      break;
    case 'SHORTLISTED':
    case 'INTERVIEW':
      badgeClass = 'badge-blue';
      break;
    case 'OFFERED':
      badgeClass = 'badge-purple';
      break;
    case 'APPLIED':
    case 'UNDER_REVIEW':
    case 'PENDING':
      badgeClass = 'badge-yellow';
      break;
    case 'CLOSED':
    case 'REJECTED':
    case 'FAILED':
      badgeClass = 'badge-red';
      break;
    default:
      badgeClass = 'badge-gray';
  }

  return <span className={`badge ${badgeClass}`}>{status.replace('_', ' ')}</span>;
};
