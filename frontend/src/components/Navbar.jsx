import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Sparkles, User, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Navbar = ({ onOpenNotifications }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const userName = user?.name || user?.full_name || 'Candidate';
  const initial = userName.charAt(0).toUpperCase();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?query=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header style={{
      height: '70px',
      borderBottom: '1px solid var(--border-color)',
      background: 'rgba(10, 13, 20, 0.7)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 40
    }}>
      {/* Search Input Form */}
      <form onSubmit={handleSearchSubmit} style={{ position: 'relative', width: '340px' }}>
        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Search internships, skills, companies..." 
          className="input-field"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ paddingLeft: '2.5rem', height: '40px', fontSize: '0.875rem' }}
        />
      </form>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* Gemini AI Free Tier Status Badge */}
        <div className="badge badge-indigo" style={{ cursor: 'pointer', padding: '0.4rem 0.85rem' }}>
          <Sparkles size={14} style={{ color: '#a855f7' }} />
          <span>Gemini 3.6 Flash</span>
        </div>

        {/* Notifications Icon */}
        <button 
          onClick={onOpenNotifications}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-color)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-main)',
            cursor: 'pointer'
          }}
        >
          <Bell size={18} />
        </button>

        {/* User Profile Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--border-color)' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--primary-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '0.9rem',
            color: '#fff'
          }}>
            {initial}
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#fff' }}>{userName}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.college || 'Candidate Profile'}</div>
          </div>
          <button 
            onClick={logout}
            title="Sign Out"
            style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer', marginLeft: '0.5rem' }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
