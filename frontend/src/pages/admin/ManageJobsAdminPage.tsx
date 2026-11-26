import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Job } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';

export const ManageJobsAdminPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchJobs = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await adminService.getAllJobs({ page: pageNumber, size: 10 });
      setJobs(res.content);
      setTotalPages(res.totalPages);
      setPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(0);
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Admin force delete job?')) return;
    try {
      await adminService.forceDeleteJob(id);
      toast.success('Job removed by admin');
      fetchJobs(page);
    } catch (err) {
      toast.error('Failed to delete job');
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Platform Jobs Governance</h1>

      {loading ? (
        <LoadingSpinner text="Loading jobs..." />
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Recruiter</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((j) => (
                  <tr key={j.id}>
                    <td style={{ fontWeight: 600 }}>{j.title}</td>
                    <td style={{ color: '#64748b' }}>{j.recruiterName}</td>
                    <td>{j.location}</td>
                    <td><StatusBadge status={j.status} /></td>
                    <td style={{ color: '#64748b' }}>{new Date(j.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button onClick={() => handleDelete(j.id)} className="btn-danger" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                        <FiTrash2 /> Force Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={fetchJobs} />
        </div>
      )}
    </div>
  );
};
