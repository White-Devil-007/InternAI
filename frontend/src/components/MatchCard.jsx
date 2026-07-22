import React from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Lightbulb, X } from 'lucide-react';

export const MatchCard = ({ matchData, jobTitle, company, onClose }) => {
  if (!matchData) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '1rem'
    }}>
      <div className="glass-card" style={{ maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Sparkles size={22} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.2rem' }}>AI Match Breakdown</h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Target Info */}
        <div style={{ marginBottom: '1.5rem', background: 'rgba(255,255,255,0.03)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ fontWeight: '600' }}>{jobTitle}</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--primary)' }}>{company}</div>
        </div>

        {/* Match Meter */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
          <div style={{ fontSize: '3rem', fontWeight: '800', className: 'brand-font' }} className="gradient-text">
            {matchData.match_score || 88}%
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            {matchData.summary || 'Strong candidate alignment with core tech requirements.'}
          </p>
        </div>

        {/* Matching Skills */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399', marginBottom: '0.6rem' }}>
            <CheckCircle2 size={16} /> Matching Technical Skills
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {matchData.matching_skills?.map((skill, idx) => (
              <span key={idx} className="badge badge-emerald">{skill}</span>
            ))}
          </div>
        </div>

        {/* Missing Skill Gaps */}
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fbbf24', marginBottom: '0.6rem' }}>
            <AlertTriangle size={16} /> Skill Gaps & Areas to Highlight
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {matchData.missing_skills?.map((skill, idx) => (
              <span key={idx} className="badge badge-amber">{skill}</span>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#818cf8', marginBottom: '0.6rem' }}>
            <Lightbulb size={16} /> Actionable Optimization Tips
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {matchData.recommendations?.map((tip, idx) => (
              <li key={idx} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', gap: '0.5rem' }}>
                <span style={{ color: 'var(--primary)' }}>•</span> {tip}
              </li>
            ))}
          </ul>
        </div>

        <button className="btn-primary" onClick={onClose} style={{ width: '100%', justifyContent: 'center' }}>
          Close Breakdown
        </button>
      </div>
    </div>
  );
};
export default MatchCard;
