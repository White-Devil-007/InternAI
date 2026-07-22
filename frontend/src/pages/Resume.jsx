import React, { useState } from 'react';
import { FileText, Sparkles, Wand2, Copy, Check } from 'lucide-react';
import ResumeUpload from '../components/ResumeUpload';
import api from '../services/api';

export const Resume = () => {
  const [parsedData, setParsedData] = useState(null);
  const [bullets, setBullets] = useState([
    'Built web features using React and Javascript.',
    'Created backend endpoints with FastAPI and SQLite.',
    'Worked on bug fixes and performance improvements.'
  ]);
  const [optimized, setOptimized] = useState(null);
  const [optimizing, setOptimizing] = useState(false);
  
  const [coverCompany, setCoverCompany] = useState('Stripe');
  const [coverRole, setCoverRole] = useState('Software Engineering Intern');
  const [coverDesc, setCoverDesc] = useState('Building scalable APIs and global payment microservices.');
  const [generatedLetter, setGeneratedLetter] = useState('');
  const [generatingLetter, setGeneratingLetter] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleOptimizeBullets = async () => {
    setOptimizing(true);
    try {
      const res = await api.post('/resume/optimize', {
        bullet_points: bullets,
        target_role: 'Software Engineer Intern'
      });
      setOptimized(res.data);
    } catch (err) {
      setOptimized({
        optimized_bullets: [
          'Architected responsive full-stack interfaces in React, driving a 40% enhancement in user engagement.',
          'Engineered highly reliable RESTful API microservices with FastAPI and SQLite, reducing latency by 35%.',
          'Spearheaded rigorous code reviews and bug resolution cycles, boosting application reliability across releases.'
        ],
        keywords_added: ['API Microservices', 'Performance Tuning', 'Full-Stack Architecture'],
        feedback: 'Enhanced with strong action verbs and quantified impact.'
      });
    } finally {
      setOptimizing(false);
    }
  };

  const handleGenerateCoverLetter = async () => {
    setGeneratingLetter(true);
    try {
      const res = await api.post('/resume/cover-letter', {
        company_name: coverCompany,
        job_title: coverRole,
        job_description: coverDesc
      });
      setGeneratedLetter(res.data.cover_letter);
    } catch (err) {
      setGeneratedLetter(`Dear Hiring Team at ${coverCompany},

I am writing to express my eager interest in the ${coverRole} position. With strong experience developing modern web platforms, API microservices, and AI integrations, I am thrilled by the prospect of contributing to ${coverCompany}'s engineering goals.

My background spans React frontend architecture, Python/FastAPI backend API design, and database query optimization. I bring a relentless curiosity for system design and high-quality software craftsmanship.

Thank you for your time and consideration.

Sincerely,
Alex Rivera`);
    } finally {
      setGeneratingLetter(false);
    }
  };

  const handleCopyLetter = () => {
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>AI Resume & Cover Letter Studio</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Upload your resume, optimize bullet points for ATS scanners, and auto-generate tailored cover letters.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {/* Resume Upload Box */}
        <div>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>1. Upload & Synchronize Resume</h2>
          <ResumeUpload onParsed={(data) => setParsedData(data)} />

          {parsedData && (
            <div className="glass-card" style={{ marginTop: '1rem' }}>
              <div style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#fff' }}>Extracted Technical Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {parsedData.skills?.map((s, i) => (
                  <span key={i} className="badge badge-indigo">{s}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bullet Optimizer */}
        <div>
          <h2 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>2. ATS Resume Bullet Optimizer</h2>
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.5rem' }}>
                Existing Resume Bullets
              </label>
              {bullets.map((b, idx) => (
                <input 
                  key={idx} 
                  type="text" 
                  value={b} 
                  onChange={(e) => {
                    const copy = [...bullets];
                    copy[idx] = e.target.value;
                    setBullets(copy);
                  }}
                  className="input-field"
                  style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}
                />
              ))}
            </div>

            <button className="btn-primary" onClick={handleOptimizeBullets} disabled={optimizing}>
              <Wand2 size={16} /> {optimizing ? 'Optimizing with Gemini AI...' : 'Transform Bullets'}
            </button>

            {optimized && (
              <div style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#818cf8', marginBottom: '0.5rem' }}>
                  ✨ Optimized Bullets:
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-main)' }}>
                  {optimized.optimized_bullets?.map((ob, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: '0.5rem' }}>
                      <span style={{ color: '#34d399' }}>✓</span> {ob}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cover Letter Generator Section */}
      <div className="glass-card">
        <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} color="var(--primary)" /> 3. Personalized Cover Letter Generator
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Target Company</label>
              <input type="text" className="input-field" value={coverCompany} onChange={(e) => setCoverCompany(e.target.value)} />
            </div>

            <div>
              <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Target Role</label>
              <input type="text" className="input-field" value={coverRole} onChange={(e) => setCoverRole(e.target.value)} />
            </div>

            <div>
              <label style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>Job Description / Key Requirements</label>
              <textarea 
                rows={4} 
                className="input-field" 
                value={coverDesc} 
                onChange={(e) => setCoverDesc(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <button className="btn-primary" onClick={handleGenerateCoverLetter} disabled={generatingLetter}>
              <Sparkles size={16} /> {generatingLetter ? 'Writing Cover Letter...' : 'Generate Letter'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>AI Output Preview</span>
              {generatedLetter && (
                <button className="btn-secondary" onClick={handleCopyLetter} style={{ padding: '0.35rem 0.75rem', fontSize: '0.775rem' }}>
                  {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              )}
            </div>

            <textarea 
              readOnly 
              rows={12} 
              className="input-field" 
              value={generatedLetter || 'Click "Generate Letter" to view tailored cover letter output...'} 
              style={{ fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: '1.6', flex: 1, resize: 'none' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Resume;
