import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', margin: '24px 0' }}>
      <button
        className="btn-secondary"
        disabled={currentPage === 0}
        onClick={() => onPageChange(currentPage - 1)}
        style={{ opacity: currentPage === 0 ? 0.5 : 1, padding: '6px 12px' }}
      >
        Previous
      </button>

      <span style={{ fontSize: '0.9rem', color: '#64748b', margin: '0 8px' }}>
        Page {currentPage + 1} of {totalPages}
      </span>

      <button
        className="btn-secondary"
        disabled={currentPage >= totalPages - 1}
        onClick={() => onPageChange(currentPage + 1)}
        style={{ opacity: currentPage >= totalPages - 1 ? 0.5 : 1, padding: '6px 12px' }}
      >
        Next
      </button>
    </div>
  );
};
