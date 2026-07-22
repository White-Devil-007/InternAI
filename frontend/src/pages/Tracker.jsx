import React, { useState, useEffect } from 'react';
import { Plus, Kanban, CheckCircle2, Clock, XCircle, FileText, Loader2 } from 'lucide-react';
import TrackerCard from '../components/TrackerCard';
import api from '../services/api';

export const Tracker = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState('Applied');

  const fetchApps = () => {
    setLoading(true);
    api.get('/tracker/applications')
      .then((res) => setApplications(res.data))
      .catch((err) => {
        console.error('Error fetching applications', err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleStatusChange = async (appId, newStat) => {
    try {
      await api.put(`/tracker/applications/${appId}`, { status: newStat });
      setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStat } : a));
    } catch (err) {
      setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStat } : a));
    }
  };

  const handleCreateApp = async (e) => {
    e.preventDefault();
    if (!newCompany || !newRole) return;

    try {
      const res = await api.post('/tracker/apply', {
        company: newCompany,
        role_title: newRole,
        status: newStatus,
        match_score: 85
      });
      setApplications([...applications, res.data]);
    } catch (err) {
      console.error('Failed to create application entry', err);
    }
    setNewCompany('');
    setNewRole('');
    setShowAddModal(false);
  };

  const columns = [
    { title: 'Saved', key: 'Saved', color: '#818cf8', icon: FileText },
    { title: 'Applied', key: 'Applied', color: '#06b6d4', icon: Clock },
    { title: 'Interviewing', key: 'Interviewing', color: '#a855f7', icon: Kanban },
    { title: 'Offered', key: 'Offered', color: '#34d399', icon: CheckCircle2 },
    { title: 'Rejected', key: 'Rejected', color: '#f43f5e', icon: XCircle }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Application Pipeline Tracker</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Manage and track your internship applications across each recruitment stage.
          </p>
        </div>

        <button className="btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={18} /> Track New Application
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Loader2 size={24} className="spin" style={{ animation: 'spin 1s linear infinite', color: 'var(--primary)' }} />
        </div>
      ) : (
        /* Kanban Board Layout */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(240px, 1fr))',
          gap: '1rem',
          overflowX: 'auto',
          paddingBottom: '1rem'
        }}>
          {columns.map(col => {
            const Icon = col.icon;
            const items = applications.filter(a => a.status === col.key);
            return (
              <div key={col.key} className="glass-card" style={{ padding: '1rem', minHeight: '500px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '0.95rem' }}>
                    <Icon size={16} color={col.color} />
                    <span>{col.title}</span>
                  </div>
                  <span className="badge" style={{ background: `${col.color}20`, color: col.color, border: `1px solid ${col.color}40`, fontSize: '0.75rem' }}>
                    {items.length}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {items.map(app => (
                    <TrackerCard 
                      key={app.id} 
                      application={app} 
                      onStatusChange={handleStatusChange} 
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Modal */}
      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
          <div className="glass-card" style={{ width: '400px' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Track Application</h3>
            <form onSubmit={handleCreateApp} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Company Name</label>
                <input type="text" required placeholder="e.g. Stripe" className="input-field" value={newCompany} onChange={(e) => setNewCompany(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Role Title</label>
                <input type="text" required placeholder="e.g. Software Engineering Intern" className="input-field" value={newRole} onChange={(e) => setNewRole(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Stage Status</label>
                <select className="input-field" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                  {columns.map(c => <option key={c.key} value={c.key}>{c.title}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowAddModal(false)} style={{ flex: 1 }}>Cancel</button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>Save Entry</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default Tracker;
