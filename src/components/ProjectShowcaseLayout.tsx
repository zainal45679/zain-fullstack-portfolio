'use client';

import Link from 'next/link';
import ProjectVideoPlayer from './ProjectVideoPlayer';

export interface ProjectHighlight {
  label: string;
  text: string;
}

interface ProjectShowcaseLayoutProps {
  titlePrimary: string;
  titleAccent: string;
  summary: string;
  techStack: string[];
  highlights: ProjectHighlight[];
  videoSrc: string;
  liveCardDesc: string;
  liveUrl?: string;
}

export default function ProjectShowcaseLayout({
  titlePrimary,
  titleAccent,
  summary,
  techStack,
  highlights,
  videoSrc,
  liveCardDesc,
  liveUrl,
}: ProjectShowcaseLayoutProps) {

  return (
    <div className="project-page-wrapper">
      {/* Header Row */}
      <div style={{ marginBottom: '24px' }}>
        <Link
          href="/#projects"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--accent-orange)',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '0.9rem',
            marginBottom: '16px',
          }}
        >
          ← Back to Portfolio
        </Link>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, margin: 0, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
          {titlePrimary} <span style={{ color: 'var(--accent-orange)' }}>{titleAccent}</span>
        </h1>
      </div>

      <div className="project-page-grid">
        {/* Left Column (Content) */}
        <div className="project-left-col">
          <div>
            <p style={{ fontSize: '0.95rem', color: '#aaa', margin: 0, lineHeight: 1.6 }}>{summary}</p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#161616',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '999px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#ddd',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            style={{
              padding: '20px 24px',
              backgroundColor: '#111',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <h3 style={{ fontSize: '1.1rem', margin: 0 }}>Key Architecture & Features</h3>
            <ul
              style={{
                margin: 0,
                paddingLeft: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                color: '#aaa',
                fontSize: '0.88rem',
                lineHeight: 1.55,
              }}
            >
              {highlights.map((item) => (
                <li key={item.label}>
                  <strong style={{ color: '#eee' }}>{item.label}:</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              padding: '24px',
              backgroundColor: '#111',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <h3 style={{ fontSize: '1.2rem', margin: 0, marginBottom: '8px' }}>Live Project</h3>
            <p style={{ color: '#aaa', fontSize: '0.9rem', margin: '0 0 16px 0' }}>{liveCardDesc}</p>
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  backgroundColor: 'var(--accent-orange)',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                }}
              >
                Visit Live Site →
              </a>
            ) : (
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  backgroundColor: 'var(--accent-orange)',
                  color: '#fff',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontWeight: 'bold',
                  fontSize: '0.85rem',
                  opacity: 0.6,
                  cursor: 'not-allowed',
                }}
              >
                Coming Soon
              </a>
            )}
          </div>
        </div>

        {/* Right Column (Video) */}
        <ProjectVideoPlayer videoSrc={videoSrc} />
      </div>
    </div>
  );
}
