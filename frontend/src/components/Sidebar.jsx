import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, Kanban, User, Sparkles } from 'lucide-react';

export const Sidebar = () => {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Internships & Jobs', path: '/jobs', icon: Briefcase },
    { label: 'AI Resume Studio', path: '/resume', icon: FileText },
    { label: 'Application Tracker', path: '/tracker', icon: Kanban },
    { label: 'Candidate Profile', path: '/profile', icon: User },
  ];

  return (
    <aside style={{
      width: '260px',
      background: 'rgba(12, 16, 26, 0.95)',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1.5rem 1rem',
      gap: '2rem'
    }}>
      {/* Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0 0.5rem' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'var(--primary-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <Sparkles size={22} color="#fff" />
        </div>
        <div>
          <h2 className="brand-font" style={{ fontSize: '1.25rem', lineHeight: '1.1' }}>
            Intern<span className="gradient-text">AI</span>
          </h2>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
            LYRA HACKATHON EDITION
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-sm)',
                color: isActive ? '#fff' : 'var(--text-muted)',
                background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
                textDecoration: 'none',
                fontWeight: isActive ? '600' : '500',
                fontSize: '0.925rem',
                transition: 'all 0.2s ease'
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* AI Pro Banner */}
      <div style={{
        marginTop: 'auto',
        background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(217,70,239,0.1) 100%)',
        border: '1px solid rgba(99,102,241,0.25)',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem 1rem',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '0.875rem', fontWeight: '700', marginBottom: '0.25rem' }}>
          AI Match Boost
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
          Get personalized job recommendations and automatic resume optimization.
        </p>
        <div className="badge badge-emerald" style={{ fontSize: '0.75rem' }}>
          ⚡ 94% Match Accuracy
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
