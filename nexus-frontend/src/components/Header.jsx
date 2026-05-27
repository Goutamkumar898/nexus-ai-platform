import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const TITLES = {
  '/dashboard': { title: 'Command Center', sub: 'Real-time AI platform overview' },
  '/medical': { title: 'Medical AI', sub: 'Diagnosis & imaging analysis' },
  '/documents': { title: 'Document Intelligence', sub: 'OCR, NER & classification' },
  '/ecommerce': { title: 'E-Commerce AI', sub: 'Recommendations & dynamic pricing' },
  '/interview': { title: 'Interview Coach', sub: 'Real-time NLP feedback' },
  '/analytics': { title: 'BI & Analytics', sub: 'Forecasting & NL queries' },
  '/security': { title: 'Security Monitor', sub: 'Anomaly detection & threat analysis' },
  '/lms': { title: 'Learning Platform', sub: 'Adaptive AI-powered education' },
}

export default function Header({ onMenuClick }) {
  const location = useLocation()
  const [time, setTime] = useState(new Date())
  const info = TITLES[location.pathname] || TITLES['/dashboard']

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 32,
      animation: 'fadeInUp 0.4s ease-out',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <button
          onClick={onMenuClick}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            width: 36, height: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--text-secondary)',
            fontSize: 16,
            transition: 'all 0.2s',
          }}
        >
          ☰
        </button>
        <div>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            lineHeight: 1,
          }}>
            {info.title}
          </h1>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>
            {info.sub}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Live clock */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '6px 14px',
          fontSize: 12,
          color: 'var(--text-muted)',
          fontVariantNumeric: 'tabular-nums',
          letterSpacing: '0.05em',
        }}>
          {time.toLocaleTimeString()}
        </div>

        {/* AI Status */}
        <div style={{
          background: 'rgba(52,211,153,0.08)',
          border: '1px solid rgba(52,211,153,0.2)',
          borderRadius: 8,
          padding: '6px 12px',
          fontSize: 12,
          color: 'var(--accent-green)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
        }}>
          <span className="status-dot active" />
          AI Models Active
        </div>

        {/* Avatar */}
        <div style={{
          width: 36, height: 36,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontWeight: 700, color: 'white',
          cursor: 'pointer',
          boxShadow: '0 0 16px rgba(56,189,248,0.3)',
        }}>
          A
        </div>
      </div>
    </header>
  )
}
