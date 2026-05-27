import React, { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  { path: '/dashboard', icon: '⬡', label: 'Dashboard', color: '#38bdf8' },
  { path: '/medical', icon: '⊕', label: 'Medical AI', color: '#34d399' },
  { path: '/documents', icon: '◈', label: 'Documents', color: '#a78bfa' },
  { path: '/ecommerce', icon: '◎', label: 'E-Commerce', color: '#fbbf24' },
  { path: '/interview', icon: '◉', label: 'Interview Coach', color: '#f472b6' },
  { path: '/analytics', icon: '◐', label: 'BI Analytics', color: '#22d3ee' },
  { path: '/security', icon: '◑', label: 'Security', color: '#f87171' },
  { path: '/lms', icon: '◒', label: 'LMS', color: '#fb923c' },
]

const styles = {
  sidebar: {
    position: 'fixed',
    top: 0, left: 0, bottom: 0,
    width: 'var(--sidebar-width)',
    background: 'rgba(13, 17, 23, 0.95)',
    borderRight: '1px solid var(--border)',
    backdropFilter: 'blur(20px)',
    display: 'flex',
    flexDirection: 'column',
    zIndex: 100,
    animation: 'fadeInLeft 0.4s ease-out',
  },
  logo: {
    padding: '28px 24px 20px',
    borderBottom: '1px solid var(--border)',
  },
  logoMark: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  logoIcon: {
    width: 36, height: 36,
    background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontWeight: 800,
    color: 'white',
    fontFamily: 'var(--font-display)',
    boxShadow: '0 0 20px rgba(56,189,248,0.3)',
    animation: 'pulse-glow 3s infinite',
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: '-0.02em',
    background: 'linear-gradient(135deg, #38bdf8, #a78bfa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  logoSub: {
    fontSize: 10,
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    marginTop: 2,
  },
  nav: {
    flex: 1,
    padding: '16px 12px',
    overflowY: 'auto',
  },
  navSection: {
    fontSize: 10,
    fontWeight: 600,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--text-muted)',
    padding: '8px 12px 4px',
    marginTop: 8,
  },
  footer: {
    padding: '16px 20px',
    borderTop: '1px solid var(--border)',
  },
  statusRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    color: 'var(--text-muted)',
  },
  versionBadge: {
    marginLeft: 'auto',
    background: 'rgba(56,189,248,0.1)',
    color: 'var(--accent-blue)',
    border: '1px solid rgba(56,189,248,0.2)',
    borderRadius: 100,
    padding: '2px 8px',
    fontSize: 10,
    fontWeight: 600,
  }
}

export default function Sidebar({ open }) {
  const location = useLocation()
  const [hoveredPath, setHoveredPath] = useState(null)

  return (
    <aside style={{ ...styles.sidebar, transform: open ? 'none' : 'translateX(-100%)' }}>
      {/* Logo */}
      <div style={styles.logo}>
        <div style={styles.logoMark}>
          <div style={styles.logoIcon}>N</div>
          <div>
            <div style={styles.logoText}>NEXUS</div>
            <div style={styles.logoSub}>AI Platform</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={styles.nav}>
        <div style={styles.navSection}>Main Modules</div>
        {NAV_ITEMS.map((item, i) => {
          const isActive = location.pathname === item.path
          const isHovered = hoveredPath === item.path
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onMouseEnter={() => setHoveredPath(item.path)}
              onMouseLeave={() => setHoveredPath(null)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                borderRadius: 10,
                textDecoration: 'none',
                marginBottom: 2,
                transition: 'all 0.2s ease',
                background: isActive
                  ? `linear-gradient(135deg, ${item.color}15, ${item.color}08)`
                  : isHovered ? 'rgba(255,255,255,0.04)' : 'transparent',
                borderLeft: isActive ? `3px solid ${item.color}` : '3px solid transparent',
                animation: `fadeInLeft 0.4s ease-out ${i * 0.05}s both`,
              }}
            >
              <span style={{
                fontSize: 18,
                color: isActive ? item.color : 'var(--text-muted)',
                transition: 'color 0.2s',
                transform: isActive ? 'scale(1.2)' : 'scale(1)',
                display: 'inline-block',
                transition: 'all 0.2s',
              }}>
                {item.icon}
              </span>
              <span style={{
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? item.color : 'var(--text-secondary)',
                letterSpacing: '0.01em',
                transition: 'color 0.2s',
              }}>
                {item.label}
              </span>
              {isActive && (
                <span style={{
                  marginLeft: 'auto',
                  width: 6, height: 6,
                  borderRadius: '50%',
                  background: item.color,
                  boxShadow: `0 0 8px ${item.color}`,
                  animation: 'blink 2s infinite',
                }} />
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.statusRow}>
          <span className="status-dot active" />
          <span>All services online</span>
          <span style={styles.versionBadge}>v1.0</span>
        </div>
        <div style={{ marginTop: 10, fontSize: 11, color: 'var(--text-muted)' }}>
          MySQL • Kafka • Redis
        </div>
      </div>
    </aside>
  )
}
