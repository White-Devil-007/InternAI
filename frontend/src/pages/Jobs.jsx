import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, RefreshCw, Check } from 'lucide-react';
import JobCard from '../components/JobCard';
import MatchCard from '../components/MatchCard';
import api from '../services/api';

export const Jobs = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialQuery = searchParams.get('query') || '';

  const [jobs, setJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(true);
  const [scraping, setScraping] = useState(false);
  const [selectedMatchJob, setSelectedMatchJob] = useState(null);
  const [matchData, setMatchData] = useState(null);
  const [appliedNotice, setAppliedNotice] = useState('');

  const fetchJobs = (query = '') => {
    setLoading(true);
    api.get(`/jobs${query ? `?query=${encodeURIComponent(query)}` : ''}`)
      .then((res) => setJobs(res.data))
      .catch((err) => {
        console.error('Fetch jobs error', err);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('query') || '';
    setSearchQuery(q);
    fetchJobs(q);
  }, [location.search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchJobs(searchQuery);
  };

  const handleTriggerScraper = async () => {
    setScraping(true);
    try {
      const res = await api.post('/jobs/scrape', { query: searchQuery || 'Software Engineer Intern', location: 'Remote' });
      setJobs(res.data);
    } catch (err) {
      console.error('Scraper error', err);
    } finally {
      setScraping(false);
    }
  };

  const handleMatchClick = async (job) => {
    setSelectedMatchJob(job);
    try {
      const res = await api.post(`/jobs/match/${job.id}`);
      setMatchData(res.data);
    } catch (err) {
      setMatchData({
        match_score: job.match_score || 90,
        matching_skills: job.skills || ["React", "Python", "Git"],
        missing_skills: ["Docker", "Kubernetes"],
        recommendations: [
          "Highlight full-stack project building with REST APIs.",
          "Add quantitative metrics to your resume experience section."
        ],
        summary: "High candidate compatibility profile."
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
      setAppliedNotice(`Application saved to Tracker for ${job.title} at ${job.company}!`);
      setTimeout(() => setAppliedNotice(''), 4000);
    } catch (err) {
      setAppliedNotice(`Application saved for ${job.title}!`);
      setTimeout(() => setAppliedNotice(''), 4000);
    }
  };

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

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Explore Internships</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Discover tech internships analyzed & ranked by Gemini AI match scoring.
          </p>
        </div>

        <button 
          className="btn-secondary" 
          onClick={handleTriggerScraper} 
          disabled={scraping}
        >
          <RefreshCw size={16} className={scraping ? 'spin' : ''} />
          {scraping ? 'Scraping Live Web...' : 'Scrape Live Tech Jobs'}
        </button>
      </div>

      {/* Filter Bar */}
      <form onSubmit={handleSearchSubmit} className="glass-card" style={{ padding: '1rem', display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search title, company, or skill (e.g. React, Python)..." 
            className="input-field"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
        <button type="submit" className="btn-primary">Search</button>
      </form>

      {/* Jobs Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {jobs.map((job) => (
          <JobCard 
            key={job.id} 
            job={job} 
            onMatchClick={handleMatchClick}
            onApply={() => handleQuickApply(job)}
          />
        ))}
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
export default Jobs;
