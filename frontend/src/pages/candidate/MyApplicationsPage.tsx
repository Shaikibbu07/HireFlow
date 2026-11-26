import React, { useState, useEffect } from 'react';
import { applicationService } from '../../services/applicationService';
import { Application } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

export const MyApplicationsPage: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchApplications = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await applicationService.getMyApplications({ page: pageNumber, size: 10 });
      setApplications(res.content);
      setTotalPages(res.totalPages);
      setPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications(0);
  }, []);

  const handleWithdraw = async (id: number) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) return;
    try {
      await applicationService.withdraw(id);
      toast.success('Application withdrawn');
      fetchApplications(page);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Could not withdraw application');
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>My Applications</h1>

      {loading ? (
        <LoadingSpinner text="Loading applications..." />
      ) : applications.length === 0 ? (
        <EmptyState
          title="No applications submitted yet"
          description="Explore opportunities and apply with your resume in one click."
          action={<Link to="/jobs" className="btn-primary">Find Jobs</Link>}
        />
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Applied On</th>
                  <th>Status</th>
                  <th>Resume</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id}>
                    <td style={{ fontWeight: 600 }}>{app.jobTitle}</td>
                    <td style={{ color: '#64748b' }}>{app.companyName || 'HireFlow Partner'}</td>
                    <td style={{ color: '#64748b' }}>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td><StatusBadge status={app.status} /></td>
                    <td style={{ fontSize: '0.85rem', color: '#475569' }}>{app.resumeFileName || 'Profile'}</td>
                    <td>
                      {app.status === 'APPLIED' && (
                        <button
                          onClick={() => handleWithdraw(app.id)}
                          className="btn-danger"
                          style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                        >
                          Withdraw
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={fetchApplications} />
        </div>
      )}
    </div>
  );
};
