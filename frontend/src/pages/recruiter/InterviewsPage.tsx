import React, { useState, useEffect } from 'react';
import { interviewService } from '../../services/interviewService';
import { Interview } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiVideo, FiCalendar, FiMessageSquare } from 'react-icons/fi';

export const InterviewsPage: React.FC = () => {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(true);

  // Feedback modal
  const [feedbackModal, setFeedbackModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState<Interview | null>(null);
  const [feedback, setFeedback] = useState('');
  const [result, setResult] = useState('PASSED');

  const fetchInterviews = async () => {
    try {
      const res = await interviewService.getInterviews({ page: 0, size: 20 });
      setInterviews(res.content);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInterview) return;
    try {
      await interviewService.addFeedback(selectedInterview.id, { feedback, result });
      toast.success('Feedback recorded!');
      setFeedbackModal(false);
      fetchInterviews();
    } catch (err: any) {
      toast.error('Failed to submit feedback');
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Interviews Pipeline</h1>

      {loading ? (
        <LoadingSpinner text="Loading interviews..." />
      ) : interviews.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px', color: '#64748b' }}>
          No scheduled interviews found. Shortlist candidates from your job applicants to schedule interviews.
        </div>
      ) : (
        <div className="grid-cols-2">
          {interviews.map((item) => (
            <div key={item.id} className="card">
              <div className="flex-between" style={{ marginBottom: '12px' }}>
                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{item.candidateName}</span>
                <StatusBadge status={item.result} />
              </div>

              <div style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '8px' }}>
                Applied for: <strong>{item.jobTitle}</strong>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: '#64748b', margin: '14px 0' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiCalendar /> {new Date(item.scheduledAt).toLocaleString()}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FiVideo /> {item.interviewType}
                </span>
                {item.meetingLink && (
                  <a href={item.meetingLink} target="_blank" rel="noreferrer" style={{ fontWeight: 600 }}>
                    Join Meeting Link
                  </a>
                )}
              </div>

              {item.feedback && (
                <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '6px', fontSize: '0.85rem', marginBottom: '12px' }}>
                  <strong>Feedback:</strong> {item.feedback}
                </div>
              )}

              {item.result === 'PENDING' && (
                <button
                  onClick={() => { setSelectedInterview(item); setFeedbackModal(true); }}
                  className="btn-outline"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <FiMessageSquare /> Record Feedback & Outcome
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Feedback Modal */}
      <Modal isOpen={feedbackModal} onClose={() => setFeedbackModal(false)} title="Record Interview Outcome">
        <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Outcome / Decision</label>
            <select className="input-field" value={result} onChange={(e) => setResult(e.target.value)}>
              <option value="PASSED">Passed</option>
              <option value="FAILED">Failed</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Evaluation Notes & Feedback</label>
            <textarea
              required
              rows={5}
              className="input-field"
              placeholder="Candidate demonstrated strong Java skills..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
            <button type="button" onClick={() => setFeedbackModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Evaluation</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
