import React, { useState, useEffect } from 'react';
import { candidateService } from '../../services/candidateService';
import { resumeService } from '../../services/resumeService';
import { CandidateProfile, Resume } from '../../types';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';
import { FiUpload, FiTrash2, FiPlus, FiBriefcase, FiBook } from 'react-icons/fi';

export const ProfilePage: React.FC = () => {
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit basic info
  const [headline, setHeadline] = useState('');
  const [summary, setSummary] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [skillsText, setSkillsText] = useState('');

  // Education modal
  const [eduModal, setEduModal] = useState(false);
  const [institution, setInstitution] = useState('');
  const [degree, setDegree] = useState('');
  const [fieldOfStudy, setFieldOfStudy] = useState('');

  // Experience modal
  const [expModal, setExpModal] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadProfile = async () => {
    try {
      const p = await candidateService.getProfile();
      setProfile(p);
      setHeadline(p.headline || '');
      setSummary(p.summary || '');
      setPhone(p.phone || '');
      setLocation(p.location || '');
      setSkillsText(p.skills?.join(', ') || '');

      const r = await resumeService.getMyResumes();
      setResumes(r);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const skills = skillsText.split(',').map(s => s.trim()).filter(Boolean);
      await candidateService.updateProfile({ headline, summary, phone, location, skills });
      toast.success('Profile updated successfully!');
      loadProfile();
    } catch (err: any) {
      toast.error('Failed to update profile');
    }
  };

  const handleUploadResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        await resumeService.uploadResume(file);
        toast.success('Resume uploaded successfully!');
        loadProfile();
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Resume upload failed');
      }
    }
  };

  const handleDeleteResume = async (id: number) => {
    try {
      await resumeService.deleteResume(id);
      toast.success('Resume removed');
      loadProfile();
    } catch (err) {
      toast.error('Failed to delete resume');
    }
  };

  const handleAddEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await candidateService.addEducation({ institution, degree, fieldOfStudy });
      toast.success('Education added!');
      setEduModal(false);
      setInstitution(''); setDegree(''); setFieldOfStudy('');
      loadProfile();
    } catch (err) {
      toast.error('Failed to add education');
    }
  };

  const handleAddExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await candidateService.addExperience({ companyName, title, description, isCurrent: true });
      toast.success('Experience added!');
      setExpModal(false);
      setCompanyName(''); setTitle(''); setDescription('');
      loadProfile();
    } catch (err) {
      toast.error('Failed to add experience');
    }
  };

  if (loading) return <LoadingSpinner text="Loading candidate profile..." />;

  return (
    <div className="container" style={{ maxWidth: '840px' }}>
      <h1 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '24px' }}>Candidate Profile</h1>

      {/* Basic Info */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '16px' }}>Personal Information</h2>
        <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Headline</label>
            <input className="input-field" placeholder="e.g. Senior Full-Stack Engineer" value={headline} onChange={(e) => setHeadline(e.target.value)} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Phone</label>
              <input className="input-field" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Location</label>
              <input className="input-field" placeholder="San Francisco, CA" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Skills (comma separated)</label>
            <input className="input-field" placeholder="Java, Spring Boot, React, Docker, PostgreSQL" value={skillsText} onChange={(e) => setSkillsText(e.target.value)} />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>About Me (Summary)</label>
            <textarea rows={4} className="input-field" placeholder="Brief summary of your professional background..." value={summary} onChange={(e) => setSummary(e.target.value)} />
          </div>

          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>Save Changes</button>
        </form>
      </div>

      {/* Resumes */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Resumes ({resumes.length})</h2>
          <label className="btn-primary" style={{ cursor: 'pointer', padding: '6px 14px', fontSize: '0.85rem' }}>
            <FiUpload /> Upload PDF
            <input type="file" accept=".pdf,.doc,.docx" onChange={handleUploadResume} style={{ display: 'none' }} />
          </label>
        </div>

        {resumes.length === 0 ? (
          <p style={{ color: '#64748b' }}>No resumes uploaded yet. Upload a PDF/DOC (max 5MB).</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {resumes.map((r) => (
              <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{r.fileName}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {(r.fileSize / 1024).toFixed(1)} KB • Uploaded {new Date(r.uploadedAt).toLocaleDateString()}
                  </div>
                </div>
                <button onClick={() => handleDeleteResume(r.id)} style={{ background: 'transparent', color: '#ef4444' }}>
                  <FiTrash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Education */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Education</h2>
          <button onClick={() => setEduModal(true)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
            <FiPlus /> Add Education
          </button>
        </div>

        {profile?.educations?.length === 0 ? (
          <p style={{ color: '#64748b' }}>No education records added.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {profile?.educations?.map((edu) => (
              <div key={edu.id} style={{ borderLeft: '3px solid #2563eb', paddingLeft: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{edu.institution}</div>
                <div style={{ color: '#475569', fontSize: '0.9rem' }}>{edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Experience */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '16px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Experience</h2>
          <button onClick={() => setExpModal(true)} className="btn-secondary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
            <FiPlus /> Add Experience
          </button>
        </div>

        {profile?.experiences?.length === 0 ? (
          <p style={{ color: '#64748b' }}>No work experiences added.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {profile?.experiences?.map((exp) => (
              <div key={exp.id} style={{ borderLeft: '3px solid #16a34a', paddingLeft: '12px' }}>
                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{exp.title} at {exp.companyName}</div>
                {exp.description && <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>{exp.description}</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Education Modal */}
      <Modal isOpen={eduModal} onClose={() => setEduModal(false)} title="Add Education">
        <form onSubmit={handleAddEducation} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Institution</label>
            <input required className="input-field" placeholder="e.g. Stanford University" value={institution} onChange={e => setInstitution(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Degree</label>
            <input required className="input-field" placeholder="e.g. Bachelor of Science" value={degree} onChange={e => setDegree(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Field of Study</label>
            <input className="input-field" placeholder="e.g. Computer Science" value={fieldOfStudy} onChange={e => setFieldOfStudy(e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
            <button type="button" onClick={() => setEduModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Add Record</button>
          </div>
        </form>
      </Modal>

      {/* Add Experience Modal */}
      <Modal isOpen={expModal} onClose={() => setExpModal(false)} title="Add Experience">
        <form onSubmit={handleAddExperience} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Company Name</label>
            <input required className="input-field" placeholder="e.g. Acme Corp" value={companyName} onChange={e => setCompanyName(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Title / Role</label>
            <input required className="input-field" placeholder="e.g. Software Engineer" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600 }}>Description</label>
            <textarea rows={4} className="input-field" placeholder="Key responsibilities and achievements..." value={description} onChange={e => setDescription(e.target.value)} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
            <button type="button" onClick={() => setExpModal(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Add Record</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
