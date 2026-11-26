import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobService } from '../../services/jobService';
import { Job } from '../../types';
import { StatusBadge } from '../../components/common/StatusBadge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { Pagination } from '../../components/common/Pagination';
import { EmptyState } from '../../components/common/EmptyState';
import { FiSearch, FiMapPin, FiBriefcase, FiDollarSign } from 'react-icons/fi';

export const JobListPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [employmentType, setEmploymentType] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async (page: number) => {
    setLoading(true);
    try {
      const params: any = { page, size: 9 };
      if (keyword) params.keyword = keyword;
      if (location) params.location = location;
      if (employmentType) params.employmentType = employmentType;

      const res = await jobService.searchJobs(params);
      setJobs(res.content);
      setTotalPages(res.totalPages);
      setTotalElements(res.totalElements);
      setCurrentPage(res.page);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs(0);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs(0);
  };

  return (
    <div className="container">
      {/* Hero Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        borderRadius: '16px',
        padding: '48px 32px',
        color: 'white',
        marginBottom: '32px',
        textAlign: 'center'
      }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.04em', marginBottom: '16px' }}>
          <span>⚡ ENTERPRISE RECRUITMENT & HIRING LIFECYCLE PLATFORM</span>
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '12px' }}>
          Find Your Next Career Move
        </h1>
        <p style={{ fontSize: '1.05rem', opacity: 0.9, maxWidth: '640px', margin: '0 auto 24px', lineHeight: '1.5' }}>
          Explore verified positions, track your application pipeline in real time, and manage end-to-end recruitment with automated interview scheduling.
        </p>

        {/* Search Bar */}
        <form onSubmit={handleSearch} style={{
          display: 'flex',
          gap: '12px',
          maxWidth: '780px',
          margin: '0 auto',
          background: 'white',
          padding: '8px',
          borderRadius: '12px',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)'
        }}>
          <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '8px' }}>
            <FiSearch color="#64748b" />
            <input
              type="text"
              placeholder="Job title, keywords, skills..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.95rem', color: '#0f172a' }}
            />
          </div>
          <div style={{ flex: 1.5, display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '1px solid #e2e8f0', paddingLeft: '12px' }}>
            <FiMapPin color="#64748b" />
            <input
              type="text"
              placeholder="Location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.95rem', color: '#0f172a' }}
            />
          </div>
          <select
            value={employmentType}
            onChange={(e) => setEmploymentType(e.target.value)}
            style={{ border: 'none', outline: 'none', background: '#f8fafc', padding: '0 12px', borderRadius: '8px', fontSize: '0.9rem', color: '#334155' }}
          >
            <option value="">All Types</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="REMOTE">Remote</option>
            <option value="INTERNSHIP">Internship</option>
            <option value="CONTRACT">Contract</option>
          </select>
          <button type="submit" className="btn-primary" style={{ padding: '10px 24px', borderRadius: '8px' }}>
            Search
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '20px', flexWrap: 'wrap', fontSize: '0.82rem', opacity: 0.95 }}>
          <span>🔒 Spring Security 6 & Stateless JWT</span>
          <span>•</span>
          <span>⚡ Finite State Machine Lifecycle</span>
          <span>•</span>
          <span>🗄️ PostgreSQL ACID Constraints</span>
          <span>•</span>
          <span>🐳 Multi-Stage Docker & CI/CD</span>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex-between" style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b' }}>
          Open Positions ({totalElements})
        </h2>
      </div>

      {loading ? (
        <LoadingSpinner text="Searching jobs..." />
      ) : jobs.length === 0 ? (
        <EmptyState
          icon={<FiBriefcase />}
          title="No jobs found matching your criteria"
          description="Try adjusting your keyword or location filters, or check back later for new openings."
        />
      ) : (
        <>
          <div className="grid-cols-3">
            {jobs.map((job) => (
              <div key={job.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="flex-between" style={{ marginBottom: '12px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748b' }}>
                      {job.companyName || 'HireFlow Partner'}
                    </span>
                    <StatusBadge status={job.employmentType} />
                  </div>

                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
                    {job.title}
                  </h3>

                  <p style={{
                    color: '#64748b',
                    fontSize: '0.9rem',
                    marginBottom: '16px',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {job.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {job.requiredSkills?.slice(0, 4).map((skill, idx) => (
                      <span key={idx} style={{
                        background: '#eff6ff',
                        color: '#2563eb',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '4px'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '14px', marginTop: '12px' }}>
                  <div className="flex-between" style={{ marginBottom: '12px', fontSize: '0.85rem', color: '#64748b' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <FiMapPin /> {job.location}
                    </span>
                    {job.salaryMin && job.salaryMax && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 600, color: '#16a34a' }}>
                        <FiDollarSign /> {job.salaryMin.toLocaleString()} - {job.salaryMax.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <Link to={`/jobs/${job.id}`} className="btn-outline" style={{ display: 'block', textAlign: 'center' }}>
                    View Details & Apply
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => fetchJobs(page)}
          />
        </>
      )}
    </div>
  );
};
