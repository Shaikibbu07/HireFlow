import React, { useState } from 'react';
import { Modal } from './Modal';
import { FiLayers, FiShield, FiDatabase, FiCpu, FiAward, FiCheckCircle } from 'react-icons/fi';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'statemachine' | 'erd' | 'security' | 'interview'>('architecture');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="📐 HireFlow — System Architecture & Engineering Specs">
      <div style={{ maxHeight: '75vh', overflowY: 'auto', paddingRight: '6px' }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          borderBottom: '1px solid #e2e8f0',
          paddingBottom: '12px',
          marginBottom: '20px',
          flexWrap: 'wrap'
        }}>
          {[
            { id: 'architecture', label: '🏛️ System Architecture', icon: FiLayers },
            { id: 'statemachine', label: '🔄 Application FSM', icon: FiCpu },
            { id: 'erd', label: '🗄️ Relational Schema', icon: FiDatabase },
            { id: 'security', label: '🛡️ Security & NFRs', icon: FiShield },
            { id: 'interview', label: '🎤 Placement Talking Points', icon: FiAward },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                fontWeight: 600,
                background: activeTab === tab.id ? '#2563eb' : '#f1f5f9',
                color: activeTab === tab.id ? '#ffffff' : '#475569',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Architecture */}
        {activeTab === 'architecture' && (
          <div>
            <div style={{
              background: '#0f172a',
              color: '#f8fafc',
              padding: '20px',
              borderRadius: '12px',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
              lineHeight: '1.6',
              marginBottom: '20px',
              overflowX: 'auto'
            }}>
              <div style={{ color: '#38bdf8', fontWeight: 'bold', marginBottom: '8px' }}>// SYSTEM ARCHITECTURE OVERVIEW</div>
              {`+---------------------------------------------------------------------------------+
|                              CLIENT LAYER (React 18 + TS)                         |
|  - Vite Bundler  •  HashRouter (Zero-404 Static Deploy)  •  Context State Store   |
+---------------------------------------------------------------------------------+
                                       |
                                       | HTTPS / REST (JSON)
                                       v
+---------------------------------------------------------------------------------+
|                        GATEWAY & SECURITY (Spring Security 6)                    |
|  - JwtAuthenticationFilter  •  Stateless Session  •  BCrypt Password Encoder    |
|  - Role-Based Access Control (RBAC): CANDIDATE, RECRUITER, ADMIN                |
+---------------------------------------------------------------------------------+
                                       |
                                       v
+---------------------------------------------------------------------------------+
|                           BUSINESS LOGIC (Spring Boot 3)                        |
|  - Job Management Service        •  Application Finite State Machine (FSM)      |
|  - Interview Scheduling Engine   •  Event-Driven In-App Notification Hub        |
|  - Analytics & Metrics Pipeline  •  Spring Actuator Health Monitoring           |
+---------------------------------------------------------------------------------+
                                       |
                                       v
+---------------------------------------------------------------------------------+
|                           DATA LAYER (PostgreSQL 15)                            |
|  - Spring Data JPA / Hibernate   •  ACID-Compliant Transactions (@Transactional) |
|  - Composite Unique Constraints  •  B-Tree Indexes on High-Cardinality Filters  |
+---------------------------------------------------------------------------------+`}
            </div>

            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
              Architectural Highlights:
            </h4>
            <ul style={{ paddingLeft: '20px', color: '#475569', fontSize: '0.9rem', lineHeight: '1.7' }}>
              <li><strong>Clean Layered Architecture</strong>: Clear separation of concerns into Controller, Service, Repository, Entity, and DTO layers preventing business leakage.</li>
              <li><strong>Zero 404 Routing on Static CDNs</strong>: Uses React <code>HashRouter</code> with fallback handlers to ensure deep linking works seamlessly on GitHub Pages.</li>
              <li><strong>Failover Demo Store</strong>: In offline or static environments, graceful demo fallback enables 100% interactive testing without a live PostgreSQL instance.</li>
            </ul>
          </div>
        )}

        {/* Tab 2: State Machine */}
        {activeTab === 'statemachine' && (
          <div>
            <div style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              padding: '16px',
              borderRadius: '12px',
              marginBottom: '20px'
            }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>
                Application Lifecycle State Machine (FSM):
              </h4>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                padding: '12px',
                background: 'white',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '0.85rem'
              }}>
                <span className="badge badge-applied">APPLIED</span>
                <span>➔</span>
                <span className="badge badge-shortlisted">SCREENED / SHORTLISTED</span>
                <span>➔</span>
                <span className="badge badge-interview">INTERVIEW</span>
                <span>➔</span>
                <span className="badge badge-offered">OFFERED / HIRED</span>
                <span style={{ color: '#94a3b8' }}>or</span>
                <span className="badge badge-rejected">REJECTED</span>
              </div>
            </div>

            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
              State Transition Rules & Integrity Checks:
            </h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', fontSize: '0.85rem', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', color: '#334155' }}>
                    <th style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>Current State</th>
                    <th style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>Allowed Next States</th>
                    <th style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>Validation Enforcement</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 600 }}>APPLIED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>SCREENED, SHORTLISTED, REJECTED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>Prevents jumping directly to OFFERED without review.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 600 }}>SHORTLISTED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>INTERVIEW, REJECTED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>Triggers candidate notification and unlocks interview scheduler.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 600 }}>INTERVIEW</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>OFFERED, REJECTED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>Requires interview feedback recorded prior to final offer.</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', fontWeight: 600 }}>REJECTED / HIRED</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>Terminal State</td>
                    <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#64748b' }}>Immutable terminal state protecting audit integrity.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: ERD & Relational Schema */}
        {activeTab === 'erd' && (
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
              Relational Database Entities & Constraints:
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px', marginBottom: '16px' }}>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#2563eb' }}>users</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  id (PK), email (UNIQUE), password_hash, role (ENUM), is_active, created_at
                </p>
              </div>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#2563eb' }}>jobs</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  id (PK), title, recruiter_id (FK), status, employment_type, salary_range, deadline
                </p>
              </div>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#2563eb' }}>applications</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  id (PK), candidate_id (FK), job_id (FK), status (ENUM), cover_letter, UNIQUE(candidate_id, job_id)
                </p>
              </div>
              <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <strong style={{ color: '#2563eb' }}>interviews</strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#64748b' }}>
                  id (PK), application_id (FK), interviewer_id (FK), scheduled_at, interview_type, result
                </p>
              </div>
            </div>

            <div style={{ padding: '12px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe', fontSize: '0.85rem', color: '#1e40af' }}>
              <strong>🔑 Double-Application Prevention:</strong> Enforced at the database level via a composite unique index on <code>(candidate_id, job_id)</code>, preventing race conditions even under concurrent submission spikes.
            </div>
          </div>
        )}

        {/* Tab 4: Security */}
        {activeTab === 'security' && (
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b', marginBottom: '8px' }}>
              Security Implementation & Best Practices:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem', color: '#475569' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <FiCheckCircle color="#16a34a" size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Stateless JWT Authentication</strong>: Tokens carry role claims and expiration timestamps signed with HMAC-SHA256, eliminating server-side session memory overhead.
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <FiCheckCircle color="#16a34a" size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>BCrypt Password Hashing</strong>: Passwords are salted and hashed with a work factor of 12 rounds to safeguard credentials against rainbow table and brute-force attacks.
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <FiCheckCircle color="#16a34a" size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Fine-Grained Role-Based Access Control</strong>: Methods guarded using <code>@PreAuthorize("hasRole('RECRUITER')")</code> ensure candidates cannot alter job statuses or review other applicants.
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <FiCheckCircle color="#16a34a" size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>SQL Injection & XSS Immunity</strong>: Parameterized JPA criteria queries and React automatic output escaping prevent injection vulnerabilities out-of-the-box.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Placement Q&A */}
        {activeTab === 'interview' && (
          <div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b', marginBottom: '12px' }}>
              🎯 How to Ace Recruiter & Technical Interview Questions:
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.85rem' }}>
              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #2563eb' }}>
                <strong style={{ color: '#0f172a' }}>Q: "Can you walk me through the architecture of HireFlow?"</strong>
                <p style={{ margin: '6px 0 0', color: '#475569', lineHeight: '1.6' }}>
                  <em>"HireFlow is a full-stack recruitment platform engineered with Spring Boot 3 on the backend and React 18 with TypeScript on the frontend. I chose a clean layered architecture with a dedicated security filter chain for stateless JWT authentication. On the persistence layer, PostgreSQL ensures strict referential integrity and prevents duplicate applications through composite unique constraints. The entire hiring lifecycle is governed by an explicit Finite State Machine that guarantees reliable, auditable candidate progression."</em>
                </p>
              </div>

              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #16a34a' }}>
                <strong style={{ color: '#0f172a' }}>Q: "How did you prevent duplicate job applications?"</strong>
                <p style={{ margin: '6px 0 0', color: '#475569', lineHeight: '1.6' }}>
                  <em>"I handled duplicate applications at two levels: in the business layer, a transactional check validates that no active application exists before persisting; at the database level, a composite unique index on <code>(candidate_id, job_id)</code> acts as the definitive source of truth, completely eliminating race conditions even under concurrent requests."</em>
                </p>
              </div>

              <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '8px', borderLeft: '4px solid #8b5cf6' }}>
                <strong style={{ color: '#0f172a' }}>Q: "How did you structure deployment and testing?"</strong>
                <p style={{ margin: '6px 0 0', color: '#475569', lineHeight: '1.6' }}>
                  <em>"I implemented multi-stage Docker builds to keep production images lightweight. The backend has unit and integration test coverage with JUnit 5 and Mockito. The frontend is deployed live on GitHub Pages with an automated GitHub Actions CI/CD pipeline, configured with HashRouter to prevent client-side 404 routing errors on static CDNs."</em>
                </p>
              </div>
            </div>
          </div>
        )}

        <div style={{ marginTop: '24px', textAlign: 'right' }}>
          <button onClick={onClose} className="btn-primary" style={{ padding: '8px 20px' }}>
            Close Walkthrough
          </button>
        </div>
      </div>
    </Modal>
  );
};
