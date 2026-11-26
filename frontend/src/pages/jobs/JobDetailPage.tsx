import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { applicationService } from '../../services/applicationService';
import { resumeService } from '../../services/resumeService';
import { useAuth } from '../../context/AuthContext';
import { Job, Resume } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiMapPin, FiBriefcase, FiDollarSign, FiCalendar, FiArrowLeft, FiCheck } from 'react-icons/fi';

export const JobDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResumeId, setSelectedResumeId] = useState<number | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    if (id) {
      jobService.getJobById(Number(id))
        .then(setJob)
        .catch(() => toast.error('Job not found'))
        .finally(() => setLoading(false));

      if (isAuthenticated && user?.role === 'CANDIDATE') {
        resumeService.getMyResumes()
          .then((res) => {
            setResumes(res);
            if (res.length > 0) setSelectedResumeId(res[0].id);
          })
          .catch(console.error);

        applicationService.getMyApplications()
          .then((res) => {
            const hasApplied = res.content.some((app) => app.jobId === Number(id));
            setAlreadyApplied(hasApplied);
          })
          .catch(console.error);
      }
    }
  }, [id, isAuthenticated, user]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setSubmitting(true);
    try {
      await applicationService.apply(Number(id), {
        coverLetter,
        resumeId: selectedResumeId,
      });
      toast.success('Application submitted successfully!');
      setAlreadyApplied(true);
      setIsModalOpen(false);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading job details..." />;
  if (!job) return <div className="container">Job not found.</div>;

  return (
    <div className="container" style={{ maxWidth: '900px' }}>
      <Link to="/jobs" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#64748b', marginBottom: '20px' }}>
        <FiArrowLeft /> Back to all jobs
      </Link>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="flex-between" style={{ alignItems: 'flex-start', marginBottom: '16px' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', marginBottom: '6px' }}>
              {job.title}
            </h1>
            <p style={{ fontSize: '1.1rem', color: '#475569', fontWeight: 600 }}>
              {job.companyName || 'Direct Hire'} • Posted by {job.recruiterName}
            </p>
          </div>
          <StatusBadge status={job.status} />
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          background: '#f8fafc',
          padding: '16px',
          borderRadius: '10px',
          margin: '20px 0'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Location</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
              <FiMapPin color="#2563eb" /> {job.location}
            </div>
          </div>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Job Type</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
              <FiBriefcase color="#2563eb" /> {job.employmentType.replace('_', ' ')}
            </div>
          </div>
          {job.salaryMin && job.salaryMax && (
            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Salary Range</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600, color: '#16a34a' }}>
                <FiDollarSign /> {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()}
              </div>
            </div>
          )}
          {job.deadline && (
            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Deadline</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                <FiCalendar color="#2563eb" /> {job.deadline}
              </div>
            </div>
          )}
        </div>

        {/* Action Button */}
        {user?.role === 'CANDIDATE' ? (
          alreadyApplied ? (
            <button className="btn-secondary" disabled style={{ padding: '12px 28px', opacity: 0.8 }}>
              <FiCheck color="#16a34a" /> Already Applied
            </button>
          ) : (
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
              style={{ padding: '12px 32px', fontSize: '1rem' }}
            >
              Apply Now
            </button>
          )
        ) : !user ? (
          <Link to="/login" className="btn-primary" style={{ padding: '12px 32px', display: 'inline-block' }}>
            Sign In to Apply
          </Link>
        ) : user.role === 'RECRUITER' && user.id === job.recruiterId ? (
          <Link to={`/recruiter/jobs/${job.id}/applicants`} className="btn-primary" style={{ padding: '10px 24px' }}>
            View Applicants for this Job
          </Link>
        ) : null}
      </div>

      {/* Description & Requirements */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px' }}>Job Description</h2>
        <div style={{ whiteSpace: 'pre-line', color: '#334155', lineHeight: 1.7, marginBottom: '24px' }}>
          {job.description}
        </div>

        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>Required Skills</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {job.requiredSkills?.map((skill, idx) => (
            <span key={idx} style={{
              background: '#eff6ff',
              color: '#2563eb',
              fontWeight: 600,
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.85rem'
            }}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Apply Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Apply for ${job.title}`}>
        <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>
              Select Resume
            </label>
            {resumes.length === 0 ? (
              <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>
                No resumes uploaded yet. Go to your <Link to="/candidate/profile">Profile</Link> to upload a resume first, or submit without one.
              </p>
            ) : (
              <select
                className="input-field"
                value={selectedResumeId}
                onChange={(e) => setSelectedResumeId(Number(e.target.value))}
              >
                {resumes.map((r) => (
                  <option key={r.id} value={r.id}>{r.fileName} (Uploaded: {new Date(r.uploadedAt).toLocaleDateString()})</option>
                ))}
              </select>
            )}
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>
              Cover Letter (Optional)
            </label>
            <textarea
              className="input-field"
              rows={5}
              placeholder="Explain why you are a great fit for this position..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
