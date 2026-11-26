import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { applicationService } from '../../services/applicationService';
import { interviewService } from '../../services/interviewService';
import { Application } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Modal } from '../../components/common/Modal';
import { Pagination } from '../../components/common/Pagination';
import toast from 'react-hot-toast';
import { FiCalendar, FiArrowLeft, FiDownload } from 'react-icons/fi';

export const JobApplicantsPage: React.FC = () => {
  const { jobId } = useParams<{ jobId: string }>();
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Interview Schedule Modal
  const [scheduleModal, setScheduleModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [scheduledAt, setScheduledAt] = useState('');
  const [interviewType, setInterviewType] = useState('VIDEO');
  const [meetingLink, setMeetingLink] = useState('');

  const fetchApplicants = async (pageNumber: number) => {
    if (!jobId) return;
    setLoading(true);
    try {
      const res = await applicationService.getJobApplicants(Number(jobId), { page: pageNumber, size: 10 });
      setApplicants(res.content);
      setTotalPages(res.totalPages);
      setPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicants(0);
  }, [jobId]);

  const handleUpdateStatus = async (applicationId: number, newStatus: string) => {
    try {
      await applicationService.updateStatus(applicationId, newStatus);
      toast.success(`Applicant moved to ${newStatus}`);
      fetchApplicants(page);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Invalid state transition');
    }
  };

  const handleScheduleInterview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    try {
      await interviewService.schedule({
        applicationId: selectedApp.id,
        scheduledAt,
        interviewType,
        meetingLink,
      });
      toast.success('Interview scheduled and candidate notified!');
      setScheduleModal(false);
      fetchApplicants(page);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Scheduling failed');
    }
  };

  return (
    <div className="container">
      <Link to="/recruiter/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#64748b', marginBottom: '16px' }}>
        <FiArrowLeft /> Back to Manage Jobs
      </Link>

      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>
        Job Applicants ({applicants.length})
      </h1>

      {loading ? (
        <LoadingSpinner text="Loading applicants..." />
      ) : applicants.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          No candidates have applied for this position yet.
        </div>
      ) : (
        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Candidate</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Resume</th>
                  <th>Cover Letter</th>
                  <th>Pipeline Action</th>
                </tr>
              </thead>
              <tbody>
                {applicants.map((app) => (
                  <tr key={app.id}>
                    <td>
                      <div style={{ fontWeight: 600 }}>{app.candidateName}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{app.candidateEmail}</div>
                    </td>
                    <td><StatusBadge status={app.status} /></td>
                    <td style={{ color: '#64748b' }}>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    <td>
                      {app.resumeId ? (
                        <a
                          href={`http://localhost:8080/api/v1/resumes/${app.resumeId}/download`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline"
                          style={{ padding: '2px 8px', fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <FiDownload /> Download
                        </a>
                      ) : (
                        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>None</span>
                      )}
                    </td>
                    <td>
                      <span style={{ fontSize: '0.85rem', color: '#475569' }} title={app.coverLetter}>
                        {app.coverLetter ? `${app.coverLetter.substring(0, 30)}...` : '-'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {app.status === 'APPLIED' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'UNDER_REVIEW')}
                            className="btn-secondary"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          >
                            Review
                          </button>
                        )}
                        {app.status === 'UNDER_REVIEW' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'SHORTLISTED')}
                            className="btn-primary"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          >
                            Shortlist
                          </button>
                        )}
                        {app.status === 'SHORTLISTED' && (
                          <button
                            onClick={() => { setSelectedApp(app); setScheduleModal(true); }}
                            className="btn-primary"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          >
                            <FiCalendar /> Schedule
                          </button>
                        )}
                        {app.status === 'INTERVIEW' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'OFFERED')}
                            className="btn-primary"
                            style={{ padding: '4px 8px', fontSize: '0.75rem', background: '#9333ea' }}
                          >
                            Offer
                          </button>
                        )}
                        {app.status === 'OFFERED' && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'HIRED')}
                            className="btn-primary"
                            style={{ padding: '4px 8px', fontSize: '0.75rem', background: '#16a34a' }}
                          >
                            Hire
                          </button>
                        )}
                        {!['HIRED', 'REJECTED', 'WITHDRAWN'].includes(app.status) && (
                          <button
                            onClick={() => handleUpdateStatus(app.id, 'REJECTED')}
                            className="btn-danger"
                            style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={fetchApplicants} />
        </div>
      )}

      {/* Schedule Interview Modal */}
      <Modal isOpen={scheduleModal} onClose={() => setScheduleModal(false)} title={`Schedule Interview for ${selectedApp?.candidateName}`}>
        <form onSubmit={handleScheduleInterview} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Date & Time</label>
            <input
              type="datetime-local"
              required
              className="input-field"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Interview Type</label>
            <select className="input-field" value={interviewType} onChange={(e) => setInterviewType(e.target.value)}>
              <option value="VIDEO">Video Call</option>
              <option value="PHONE">Phone Screen</option>
              <option value="TECHNICAL">Technical Interview</option>
              <option value="HR">HR Round</option>
              <option value="IN_PERSON">In Person</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Meeting Link</label>
            <input
              type="url"
              className="input-field"
              placeholder="https://meet.google.com/xyz"
              value={meetingLink}
              onChange={(e) => setMeetingLink(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
            <button type="button" onClick={() => setScheduleModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Schedule & Notify Candidate</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
