import React from 'react';
import { Building2, Calendar, Sparkles } from 'lucide-react';
import { formatScoreColor } from '../utils/formatters';

export const TrackerCard = ({ application, onStatusChange }) => {
  const matchScore = Math.round(application.match_score || 85);
  const badgeClass = formatScoreColor(matchScore);

  const statuses = ['Saved', 'Applied', 'Interviewing', 'Offered', 'Rejected'];

  const formattedDate = application.applied_at 
    ? new Date(application.applied_at).toLocaleDateString()
    : (application.applied_date || 'Recently');

  return (
    <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontWeight: '700', fontSize: '1rem', color: '#fff' }}>
            {application.role_title || 'Software Engineering Intern'}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.2rem' }}>
            <Building2 size={14} />
            <span>{application.company || 'Tech Company'}</span>
          </div>
        </div>
        <div className={`badge ${badgeClass}`} style={{ fontSize: '0.75rem' }}>
          <Sparkles size={12} />
          {matchScore}%
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-dim)', paddingTop: '0.5rem', borderTop: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Calendar size={12} />
          <span>{formattedDate}</span>
        </div>

        {/* Move Status Selector */}
        <select 
          value={application.status}
          onChange={(e) => onStatusChange && onStatusChange(application.id, e.target.value)}
          style={{
            background: 'rgba(15,23,42,0.8)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-main)',
            borderRadius: '4px',
            fontSize: '0.75rem',
            padding: '0.2rem 0.4rem'
          }}
        >
          {statuses.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
    </div>
  );
};
export default TrackerCard;
