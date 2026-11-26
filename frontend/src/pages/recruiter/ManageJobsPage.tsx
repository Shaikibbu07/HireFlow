import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { Job } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit, FiTrash2, FiUsers } from 'react-icons/fi';

export const ManageJobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchJobs = async (pageNumber: number) => {
    setLoading(true);
    try {
      const res = await jobService.getMyJobs({ page: pageNumber, size: 10 });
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

  const handleStatusChange = async (jobId: number, status: string) => {
    try {
      await jobService.updateJobStatus(jobId, status as any);
      toast.success(`Job marked as ${status}`);
      fetchJobs(page);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Status update failed');
    }
  };

  const handleDelete = async (jobId: number) => {
    if (!window.confirm('Delete this job? Only DRAFT jobs can be deleted.')) return;
    try {
      await jobService.deleteJob(jobId);
      toast.success('Job deleted successfully');
      fetchJobs(page);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Could not delete job');
    }
  };

  return (
    <div className="container">
      <div className="flex-between" style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Manage Job Postings</h1>
        <Link to="/recruiter/jobs/create" className="btn-primary">
          <FiPlus /> Create New Job
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner text="Loading jobs..." />
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Type</th>
                  <th>Quick Action</th>
                  <th>Manage</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map((job) => (
                  <tr key={job.id}>
                    <td style={{ fontWeight: 600 }}>{job.title}</td>
                    <td>{job.location}</td>
                    <td><StatusBadge status={job.status} /></td>
                    <td><StatusBadge status={job.employmentType} /></td>
                    <td>
                      {job.status === 'DRAFT' && (
                        <button onClick={() => handleStatusChange(job.id, 'OPEN')} className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          Publish
                        </button>
                      )}
                      {job.status === 'OPEN' && (
                        <button onClick={() => handleStatusChange(job.id, 'CLOSED')} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          Close Job
                        </button>
                      )}
                      {job.status === 'CLOSED' && (
                        <button onClick={() => handleStatusChange(job.id, 'OPEN')} className="btn-outline" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          Re-open
                        </button>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Link to={`/recruiter/jobs/${job.id}/applicants`} className="btn-primary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          <FiUsers /> Applicants
                        </Link>
                        <Link to={`/recruiter/jobs/${job.id}/edit`} className="btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                          <FiEdit />
                        </Link>
                        {job.status === 'DRAFT' && (
                          <button onClick={() => handleDelete(job.id)} className="btn-danger" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>
                            <FiTrash2 />
                          </button>
                        )}
                      </div>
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
