import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import toast from 'react-hot-toast';

export const CreateJobPage: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('FULL_TIME');
  const [experienceMin, setExperienceMin] = useState<number>(0);
  const [experienceMax, setExperienceMax] = useState<number>(5);
  const [salaryMin, setSalaryMin] = useState<number>(50000);
  const [salaryMax, setSalaryMax] = useState<number>(100000);
  const [deadline, setDeadline] = useState('');
  const [skillsInput, setSkillsInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const skills = skillsInput.split(',').map((s) => s.trim()).filter(Boolean);
      await jobService.createJob({
        title,
        description,
        location,
        employmentType: employmentType as any,
        experienceMin,
        experienceMax,
        salaryMin,
        salaryMax,
        deadline: deadline || undefined,
        requiredSkills: skills,
      });
      toast.success('Job created as DRAFT!');
      navigate('/recruiter/jobs');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '760px' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Post a New Job Opening</h1>
      <div className="card">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Job Title</label>
            <input required className="input-field" placeholder="e.g. Senior Java Developer" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Location</label>
              <input required className="input-field" placeholder="e.g. Remote / New York, NY" value={location} onChange={(e) => setLocation(e.target.value)} />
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Min Experience (Years)</label>
              <input type="number" className="input-field" value={experienceMin} onChange={(e) => setExperienceMin(Number(e.target.value))} />
            </div>
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Application Deadline</label>
              <input type="date" className="input-field" value={deadline} onChange={(e) => setDeadline(e.target.value)} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Required Skills (Comma separated)</label>
            <input className="input-field" placeholder="Java, Spring Boot, PostgreSQL, Docker" value={skillsInput} onChange={(e) => setSkillsInput(e.target.value)} />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '6px' }}>Description & Responsibilities</label>
            <textarea required rows={7} className="input-field" placeholder="Describe the role, responsibilities, and qualifications..." value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
            <button type="button" onClick={() => navigate('/recruiter/jobs')} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Creating...' : 'Save as Draft'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};
