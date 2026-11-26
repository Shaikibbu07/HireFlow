import React, { useState, useEffect } from 'react';
import { notificationService } from '../../services/notificationService';
import { Notification } from '../../types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import toast from 'react-hot-toast';
import { FiCheck, FiBell } from 'react-icons/fi';

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchNotifications = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await notificationService.getNotifications({ page: pageNumber, size: 10 });
      setNotifications(res.content);
      setTotalPages(res.totalPages);
      setPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications(0);
  }, []);

  const handleMarkAll = async () => {
    try {
      await notificationService.markAllAsRead();
      toast.success('All marked as read');
      fetchNotifications(page);
    } catch (err) {
      toast.error('Failed to update notifications');
    }
  };

  return (
    <div className="container" style={{ maxWidth: '780px' }}>
      <div className="flex-between" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Notifications</h1>
        {notifications.length > 0 && (
          <button onClick={handleMarkAll} className="btn-secondary" style={{ fontSize: '0.85rem' }}>
            <FiCheck /> Mark all as read
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner text="Loading notifications..." />
      ) : notifications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          <FiBell size={32} style={{ marginBottom: '12px', color: '#94a3b8' }} />
          <div>No notifications yet.</div>
        </div>
      ) : (
        <div className="card" style={{ padding: '0' }}>
          {notifications.map((n) => (
            <div
              key={n.id}
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid #f1f5f9',
                background: n.isRead ? 'transparent' : '#f0fdf4'
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>
                {n.title}
              </div>
              <div style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '6px' }}>
                {n.message}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                {new Date(n.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
          <div style={{ padding: '16px' }}>
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={fetchNotifications} />
          </div>
        </div>
      )}
    </div>
  );
};
