import React from 'react';
import { MapPin, DollarSign, Sparkles, ExternalLink, BookmarkPlus } from 'lucide-react';
import { formatScoreColor } from '../utils/formatters';

export const JobCard = ({ job, onApply, onMatchClick }) => {
  const matchScore = job.match_score || 88;
  const badgeClass = formatScoreColor(matchScore);

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '0.25rem' }}>{job.title}</h3>
          <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '600' }}>{job.company}</div>
        </div>
        
        {/* Match Score Badge */}
        <div 
          className={`badge ${badgeClass}`} 
          onClick={() => onMatchClick && onMatchClick(job)}
          style={{ cursor: 'pointer', padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}
          title="Click to view AI match analysis"
        >
          <Sparkles size={14} />
          <span>{matchScore}% Match</span>
        </div>
      </div>

      {/* Details Meta */}
      <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <MapPin size={14} />
          <span>{job.location}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
          <DollarSign size={14} />
          <span>{job.salary_range || '$45 - $55 / hr'}</span>
        </div>
      </div>

      {/* Description Snippet */}
      <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
        {job.description}
      </p>

      {/* Requirements / Key Skills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
        {job.requirements && job.requirements.map((req, idx) => (
          <span key={idx} style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-color)',
            padding: '0.2rem 0.6rem',
            borderRadius: '6px',
            fontSize: '0.75rem',
            color: 'var(--text-main)'
          }}>
            {req}
          </span>
        ))}
      </div>

      {/* Actions Footer */}
      <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
        <button 
          className="btn-primary" 
          onClick={() => onApply && onApply(job)}
          style={{ flex: 1, justifyContent: 'center', fontSize: '0.875rem' }}
        >
          Quick Apply with AI
        </button>
        <button 
          className="btn-secondary" 
          onClick={() => onMatchClick && onMatchClick(job)}
          title="AI Gap Analysis"
          style={{ padding: '0.75rem' }}
        >
          <Sparkles size={16} />
        </button>
        {job.source_url && (
          <a 
            href={job.source_url} 
            target="_blank" 
            rel="noreferrer" 
            className="btn-secondary" 
            style={{ padding: '0.75rem' }}
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  );
};
export default JobCard;
