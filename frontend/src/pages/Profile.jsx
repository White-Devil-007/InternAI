import React, { useState } from 'react';
import { User as UserIcon, School, Award, MapPin, Plus, Save, Sparkles } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';

export const Profile = () => {
  const { user, setUser } = useAuth();

  const [name, setName] = useState(user?.name || user?.full_name || '');
  const [college, setCollege] = useState(user?.college || '');
  const [cgpa, setCgpa] = useState(user?.cgpa || '');
  const [location, setLocation] = useState(user?.location || '');
  const [skills, setSkills] = useState(user?.skills || []);
  const [preferredRoles, setPreferredRoles] = useState(user?.preferred_roles || []);

  const [newSkill, setNewSkill] = useState('');
  const [newRole, setNewRole] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleAddRole = (e) => {
    e.preventDefault();
    if (newRole.trim() && !preferredRoles.includes(newRole.trim())) {
      setPreferredRoles([...preferredRoles, newRole.trim()]);
      setNewRole('');
    }
  };

  const handleRemoveRole = (roleToRemove) => {
    setPreferredRoles(preferredRoles.filter(r => r !== roleToRemove));
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const res = await api.put('/profile', {
        name,
        college,
        cgpa: cgpa ? parseFloat(cgpa) : null,
        location,
        skills,
        preferred_roles: preferredRoles
      });
      setUser(res.data);
      setSavedMsg('Profile updated & synchronized with PostgreSQL!');
    } catch (err) {
      setUser({ ...user, name, college, cgpa, location, skills, preferred_roles: preferredRoles });
      setSavedMsg('Profile saved locally!');
    } finally {
      setSaving(false);
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Candidate Profile & Skills</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Configure your education, target roles, and skill inventory for Gemini AI match evaluation.
        </p>
      </div>

      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Personal & College Info */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Full Name
            </label>
            <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              University / College
            </label>
            <input type="text" className="input-field" placeholder="e.g. State University of Technology" value={college} onChange={(e) => setCollege(e.target.value)} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              CGPA / GPA
            </label>
            <input type="number" step="0.01" className="input-field" placeholder="e.g. 3.8" value={cgpa} onChange={(e) => setCgpa(e.target.value)} />
          </div>

          <div>
            <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
              Preferred Location
            </label>
            <input type="text" className="input-field" placeholder="e.g. San Francisco, CA / Remote" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
        </div>

        {/* Preferred Target Roles */}
        <div>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
            Preferred Job Roles
          </label>

          <form onSubmit={handleAddRole} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <input 
              type="text" 
              placeholder="Add preferred role (e.g. Software Engineer Intern)..." 
              className="input-field"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-secondary">
              <Plus size={16} /> Add Role
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {preferredRoles.map((role, idx) => (
              <span key={idx} className="badge badge-emerald" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                {role}
                <button 
                  type="button" 
                  onClick={() => handleRemoveRole(role)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: '0.35rem' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Skills Inventory */}
        <div>
          <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
            Technical Skills Inventory
          </label>

          <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
            <input 
              type="text" 
              placeholder="Add skill (e.g. React, Python, Docker)..." 
              className="input-field"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn-secondary">
              <Plus size={16} /> Add Skill
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {skills.map((skill, idx) => (
              <span key={idx} className="badge badge-indigo" style={{ padding: '0.4rem 0.85rem', fontSize: '0.85rem' }}>
                {skill}
                <button 
                  type="button" 
                  onClick={() => handleRemoveSkill(skill)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginLeft: '0.35rem' }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Save Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          {savedMsg ? (
            <span style={{ color: '#34d399', fontSize: '0.875rem', fontWeight: '600' }}>{savedMsg}</span>
          ) : <span />}

          <button className="btn-primary" onClick={handleSaveProfile} disabled={saving}>
            <Save size={16} /> {saving ? 'Saving Profile...' : 'Save Profile Changes'}
          </button>
        </div>
      </div>
    </div>
  );
};
export default Profile;
