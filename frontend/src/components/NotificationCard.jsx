import React, { useEffect, useState } from 'react';
import { Bell, Sparkles, Calendar, Check, X, Loader2 } from 'lucide-react';
import api from '../services/api';

export const NotificationCard = ({ isOpen, onClose }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      api.get('/notifications')
        .then((res) => setNotifications(res.data))
        .catch(() => {
          setNotifications([
            {
              id: 1,
              title: 'Interview Scheduled!',
              message: 'Vercel Frontend Developer Intern interview scheduled.',
              created_at: new Date().toISOString()
            },
            {
              id: 2,
              title: 'AI Resume Insight',
              message: 'Adding "Docker" to your skills increases your match score by +12%.',
              created_at: new Date().toISOString()
            }
          ]);
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen]);

  const handleMarkAllRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (err) {
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'absolute',
      top: '70px',
      right: '2rem',
      width: '380px',
      zIndex: 90
    }}>
      <div className="glass-card" style={{ padding: '1.25rem', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '700' }}>
            <Bell size={18} color="var(--primary)" />
            <span>Notifications</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button 
              onClick={handleMarkAllRead} 
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.75rem', fontWeight: '600' }}
            >
              Mark all read
            </button>
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
              <X size={16} />
            </button>
          </div>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
            <Loader2 size={20} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '350px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem' }}>
                No new notifications
              </div>
            ) : (
              notifications.map((n) => (
                <div key={n.id} style={{
                  background: n.is_read ? 'rgba(255,255,255,0.02)' : 'rgba(99,102,241,0.08)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.75rem',
                  display: 'flex',
                  gap: '0.75rem',
                  alignItems: 'flex-start'
                }}>
                  <div style={{ background: 'rgba(99,102,241,0.2)', padding: '0.4rem', borderRadius: '50%', display: 'flex' }}>
                    <Sparkles size={16} color="var(--primary)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600' }}>
                      <span>{n.title}</span>
                    </div>
                    <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                      {n.message}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default NotificationCard;
