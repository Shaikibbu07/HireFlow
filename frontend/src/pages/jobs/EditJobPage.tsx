import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import toast from 'react-hot-toast';

export const EditJobPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('FULL_TIME');
  const [salaryMin, setSalaryMin] = useState<number>(0);
  const [salaryMax, setSalaryMax] = useState<number>(0);
  const [skillsInput, setSkillsInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) {
      jobService.getJobById(Number(id))
        .then((job) => {
          setTitle(job.title);
          setDescription(job.description);
          setLocation(job.location);
          setEmploymentType(job.employmentType);
          setSalaryMin(job.salaryMin || 0);
          setSalaryMax(job.salaryMax || 0);
          setSkillsInput(job.requiredSkills?.join(', ') || '');
        })
        .catch(() => toast.error('Failed to load job'))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const skills = skillsInput.split(',').map((s) => s.trim()).filter(Boolean);
      await jobService.updateJob(Number(id), {
        title,
        description,
        location,
        employmentType: employmentType as any,
        salaryMin,
        salaryMax,
        requiredSkills: skills,
      });
      toast.success('Job updated successfully!');
      navigate('/recruiter/jobs');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update job');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading job for editing..." />;

  return (
    <div className="container" style={{ maxWidth: '760px' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Edit Job Opening</h1>
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Job Title</label>
            <input required className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Location</label>
              <input required className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Employment Type</label>
              <select className="input-field" value={employmentType} onChange={(e) => setEmploymentType(e.target.value)}>
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
                <option value="REMOTE">Remote</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Min Salary ($)</label>
              <input type="number" className="input-field" value={salaryMin} onChange={(e) => setSalaryMin(Number(e.target.value))} />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Max Salary ($)</label>
              <input type="number" className="input-field" value={salaryMax} onChange={(e) => setSalaryMax(Number(e.target.value))} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Required Skills</label>
            <input className="input-field" value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Description</label>
            <textarea required rows={7} className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => navigate('/recruiter/jobs')} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Update Job'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};
