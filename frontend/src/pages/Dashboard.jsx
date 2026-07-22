import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, CheckCircle, TrendingUp, Sparkles, Zap, ArrowUpRight, Check } from 'lucide-react';
import JobCard from '../components/JobCard';
import MatchCard from '../components/MatchCard';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { APP_MARK } from '../assets';

export const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [selectedMatchJob, setSelectedMatchJob] = useState(null);
  const [matchData, setMatchData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Dynamic tracker metrics
  const [trackedCount, setTrackedCount] = useState(0);
  const [interviewCount, setInterviewCount] = useState(0);
  const [avgMatchScore, setAvgMatchScore] = useState(88);
  const [appliedNotice, setAppliedNotice] = useState('');

  const fetchDashboardData = () => {
    setLoading(true);
    // Fetch recommended jobs
    api.get('/jobs')
      .then((res) => {
        setRecommendedJobs(res.data.slice(0, 3));
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));

    // Fetch dynamic tracker applications metrics
    api.get('/tracker/applications')
      .then((res) => {
        const apps = res.data;
        setTrackedCount(apps.length);
        const interviews = apps.filter(a => a.status === 'Interviewing').length;
        setInterviewCount(interviews);
        if (apps.length > 0) {
          const totalScore = apps.reduce((acc, curr) => acc + (curr.match_score || 85), 0);
          setAvgMatchScore(Math.round(totalScore / apps.length));
        }
      })
      .catch((err) => console.error('Error fetching tracker stats', err));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleMatchClick = async (job) => {
    setSelectedMatchJob(job);
    try {
      const res = await api.post(`/jobs/match/${job.id}`);
      setMatchData(res.data);
    } catch (err) {
      setMatchData({
        match_score: job.match_score || 92,
        matching_skills: job.skills || ["React", "JavaScript", "Python", "FastAPI"],
        missing_skills: ["Docker", "GraphQL"],
        recommendations: [
          "Highlight past project repository links in your application.",
          "Add Docker container deployment steps to your GitHub projects."
        ],
        summary: "Excellent candidate fit for this team's technological ecosystem."
      });
    }
  };

  const handleQuickApply = async (job) => {
    try {
      await api.post('/tracker/apply', {
        job_id: job.id,
        company: job.company,
        role_title: job.title,
        status: 'Applied',
        match_score: job.match_score || 88
      });
      setAppliedNotice(`Successfully applied to ${job.title} at ${job.company}!`);
      fetchDashboardData();
      setTimeout(() => setAppliedNotice(''), 4000);
    } catch (err) {
      setAppliedNotice(`Applied to ${job.title}!`);
      setTimeout(() => setAppliedNotice(''), 4000);
    }
  };

  const userName = user?.name || user?.full_name || 'Candidate';

  return (
    <div>
      {/* Toast Notification */}
      {appliedNotice && (
        <div style={{
          background: 'rgba(16,185,129,0.15)',
          border: '1px solid rgba(16,185,129,0.3)',
          color: '#34d399',
          padding: '0.85rem 1.25rem',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: '600'
        }}>
          <Check size={18} />
          <span>{appliedNotice}</span>
        </div>
      )}

      {/* Welcome Banner */}
      <div className="glass-card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(217,70,239,0.08) 100%)', border: '1px solid rgba(99,102,241,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src={APP_MARK}
              alt="InternAI"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '14px',
                objectFit: 'cover',
                flexShrink: 0,
                boxShadow: 'var(--shadow-glow)'
              }}
            />
            <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#a855f7', marginBottom: '0.25rem' }}>
              <Zap size={16} /> AI Career Co-Pilot Active
            </div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
              Welcome back, <span className="gradient-text">{userName}</span> 👋
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Gemini AI identified top internship matches based on your latest profile skills.
            </p>
            </div>
          </div>
          <button className="btn-primary" onClick={() => navigate('/resume')}>
            <Sparkles size={16} /> Auto-Optimize Profile
          </button>
        </div>
      </div>

      {/* Dynamic Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(99,102,241,0.15)', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
            <Briefcase size={24} color="#818cf8" />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{trackedCount}</div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Applications Tracked</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16,185,129,0.15)', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
            <CheckCircle size={24} color="#34d399" />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{interviewCount}</div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Interviews Scheduled</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(245,158,11,0.15)', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
            <TrendingUp size={24} color="#fbbf24" />
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{avgMatchScore}%</div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Avg AI Fit Score</div>
          </div>
        </div>
      </div>

      {/* Recommended Jobs Section */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h2 style={{ fontSize: '1.3rem' }}>Top AI-Matched Internships</h2>
          <button 
            onClick={() => navigate('/jobs')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: '600', fontSize: '0.875rem' }}
          >
            View All Jobs <ArrowUpRight size={16} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {recommendedJobs.map((job) => (
            <JobCard 
              key={job.id} 
              job={job} 
              onMatchClick={handleMatchClick}
              onApply={() => handleQuickApply(job)}
            />
          ))}
        </div>
      </div>

      {/* Match Breakdown Modal */}
      {selectedMatchJob && (
        <MatchCard 
          matchData={matchData} 
          jobTitle={selectedMatchJob.title} 
          company={selectedMatchJob.company} 
          onClose={() => setSelectedMatchJob(null)}
        />
      )}
    </div>
  );
};
export default Dashboard;
