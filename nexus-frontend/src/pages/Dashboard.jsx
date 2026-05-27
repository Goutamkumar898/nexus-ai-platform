import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { StatCard } from '../components/AnimatedCard'

const ACTIVITY_DATA = [
  { t: '00:00', medical: 12, docs: 8, security: 3 },
  { t: '04:00', medical: 5, docs: 3, security: 7 },
  { t: '08:00', medical: 28, docs: 22, security: 5 },
  { t: '12:00', medical: 45, docs: 38, security: 9 },
  { t: '16:00', medical: 52, docs: 44, security: 12 },
  { t: '20:00', medical: 38, docs: 29, security: 6 },
  { t: '23:59', medical: 22, docs: 14, security: 4 },
]

const MODULE_STATS = [
  { path: '/medical', label: 'Medical AI', icon: '⊕', color: '#34d399', value: '1,847', sub: 'diagnoses today', trend: 12 },
  { path: '/documents', label: 'Documents', icon: '◈', color: '#a78bfa', value: '3,291', sub: 'files processed', trend: 8 },
  { path: '/ecommerce', label: 'E-Commerce', icon: '◎', color: '#fbbf24', value: '$284K', sub: 'AI-driven revenue', trend: 23 },
  { path: '/interview', label: 'Interviews', icon: '◉', color: '#f472b6', value: '512', sub: 'sessions today', trend: 5 },
  { path: '/analytics', label: 'BI Analytics', icon: '◐', color: '#22d3ee', value: '98.4%', sub: 'forecast accuracy', trend: 2 },
  { path: '/security', label: 'Security', icon: '◑', color: '#f87171', value: '7', sub: 'threats blocked', trend: -18 },
  { path: '/lms', label: 'LMS', icon: '◒', color: '#fb923c', value: '4,201', sub: 'active learners', trend: 31 },
]

const PIE_DATA = [
  { name: 'Medical', value: 28, color: '#34d399' },
  { name: 'Documents', value: 22, color: '#a78bfa' },
  { name: 'E-Commerce', value: 20, color: '#fbbf24' },
  { name: 'LMS', value: 15, color: '#fb923c' },
  { name: 'Interview', value: 10, color: '#f472b6' },
  { name: 'Security', value: 5, color: '#f87171' },
]

const RECENT_EVENTS = [
  { time: '2s ago', event: 'X-Ray analysis completed', module: 'Medical', status: 'success' },
  { time: '12s ago', event: 'Anomaly detected in API logs', module: 'Security', status: 'warning' },
  { time: '28s ago', event: 'Resume classified: Senior Dev', module: 'Documents', status: 'success' },
  { time: '1m ago', event: 'Interview session scored 87/100', module: 'Interview', status: 'success' },
  { time: '2m ago', event: 'Churn risk: 3 users flagged', module: 'E-Commerce', status: 'warning' },
  { time: '3m ago', event: 'Revenue forecast updated', module: 'Analytics', status: 'success' },
  { time: '4m ago', event: 'New course path generated', module: 'LMS', status: 'success' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 8, padding: '10px 14px', fontSize: 12,
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: 6 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, display: 'flex', gap: 8 }}>
          <span>{p.name}:</span><span style={{ fontWeight: 600 }}>{p.value}</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTick(x => x + 1), 3000)
    return () => clearInterval(t)
  }, [])

  const totalRequests = 12847 + tick * 3

  return (
    <div>
      {/* Top stats */}
      <div className="grid-4 mb-6 animate-in">
        <StatCard value={`${(totalRequests).toLocaleString()}`} label="Total AI Requests" sub="since midnight" color="#38bdf8" trend={18} />
        <StatCard value="99.7%" label="Model Accuracy" sub="across all modules" color="#34d399" trend={0.3} />
        <StatCard value="142ms" label="Avg Response" sub="AI inference time" color="#a78bfa" trend={-8} />
        <StatCard value="7" label="Active Modules" sub="all systems nominal" color="#fbbf24" />
      </div>

      {/* Activity chart */}
      <div className="grid-2 mb-6">
        <div className="card animate-in animate-in-delay-1" style={{ gridColumn: '1 / -1' }}>
          <div className="flex-between mb-4">
            <div className="section-title" style={{ margin: 0 }}>Platform Activity — 24h</div>
            <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-muted)' }}>
              {[['Medical', '#34d399'], ['Documents', '#a78bfa'], ['Security', '#f87171']].map(([n, c]) => (
                <span key={n} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: c, display: 'inline-block' }} />
                  {n}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={ACTIVITY_DATA}>
              <defs>
                {[['medical', '#34d399'], ['docs', '#a78bfa'], ['security', '#f87171']].map(([key, color]) => (
                  <linearGradient key={key} id={`g-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="t" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="medical" stroke="#34d399" fill="url(#g-medical)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="docs" stroke="#a78bfa" fill="url(#g-docs)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="security" stroke="#f87171" fill="url(#g-security)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2 mb-6">
        {/* Module distribution */}
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Module Load Distribution</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={PIE_DATA} cx={75} cy={75} innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                  {PIE_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} opacity={0.85} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {PIE_DATA.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1 }}>{d.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live events */}
        <div className="card animate-in animate-in-delay-3">
          <div className="flex-between mb-4">
            <div className="section-title" style={{ margin: 0 }}>Live Event Stream</div>
            <span className="badge badge-green">
              <span className="status-dot active" style={{ width: 6, height: 6 }} /> Live
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {RECENT_EVENTS.map((ev, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '8px 10px',
                borderRadius: 8,
                background: 'var(--bg-secondary)',
                fontSize: 12,
                animation: `fadeInLeft 0.3s ease-out ${i * 0.05}s both`,
              }}>
                <span className={`status-dot ${ev.status === 'success' ? 'active' : 'warning'}`} />
                <span style={{ flex: 1, color: 'var(--text-secondary)' }}>{ev.event}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 11, whiteSpace: 'nowrap' }}>{ev.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Module cards */}
      <div className="section-title animate-in animate-in-delay-4">All Modules</div>
      <div className="grid-4 animate-in animate-in-delay-4">
        {MODULE_STATS.map((m, i) => (
          <div
            key={m.path}
            className="card"
            onClick={() => navigate(m.path)}
            style={{
              cursor: 'pointer',
              animation: `fadeInUp 0.4s ease-out ${i * 0.07}s both`,
            }}
          >
            <div style={{
              width: 40, height: 40,
              background: `${m.color}15`,
              border: `1px solid ${m.color}25`,
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, marginBottom: 12,
            }}>
              {m.icon}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>
              {m.label}
            </div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 800,
              color: m.color, letterSpacing: '-0.02em',
            }}>
              {m.value}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{m.sub}</div>
            <div style={{
              marginTop: 10, fontSize: 11,
              color: m.trend >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
            }}>
              {m.trend >= 0 ? '↑' : '↓'} {Math.abs(m.trend)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
