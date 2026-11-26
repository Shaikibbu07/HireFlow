import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { User } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import toast from 'react-hot-toast';

export const ManageUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchUsers = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await adminService.getUsers({ page: pageNumber, size: 10 });
      setUsers(res.content);
      setTotalPages(res.totalPages);
      setPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(0);
  }, []);

  const toggleUserStatus = async (user: User) => {
    try {
      if (user.isActive) {
        await adminService.deactivateUser(user.id);
        toast.success(`User ${user.fullName} deactivated`);
      } else {
        await adminService.activateUser(user.id);
        toast.success(`User ${user.fullName} activated`);
      }
      fetchUsers(page);
    } catch (err: any) {
      toast.error('Action failed');
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Manage Users</h1>

      {loading ? (
        <LoadingSpinner text="Loading users..." />
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td style={{ fontWeight: 600 }}>{u.fullName}</td>
                    <td style={{ color: '#64748b' }}>{u.email}</td>
                    <td><StatusBadge status={u.role} /></td>
                    <td>
                      <span className={`badge ${u.isActive ? 'badge-green' : 'badge-red'}`}>
                        {u.isActive ? 'ACTIVE' : 'INACTIVE'}
                      </span>
                    </td>
                    <td style={{ color: '#64748b' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button
                        onClick={() => toggleUserStatus(u)}
                        className={u.isActive ? 'btn-danger' : 'btn-primary'}
                        style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={fetchUsers} />
        </div>
      )}
    </div>
  );
};
