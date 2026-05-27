import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts'
import { StatCard } from '../components/AnimatedCard'

const genThreatData = () => Array.from({ length: 24 }, (_, i) => ({
  h: `${i}:00`,
  normal: Math.floor(80 + Math.random() * 40),
  anomaly: Math.random() > 0.8 ? Math.floor(5 + Math.random() * 20) : 0,
}))

const THREAT_TYPES = [
  { type: 'SQL Injection', count: 14, severity: 'HIGH', blocked: true },
  { type: 'Brute Force', count: 47, severity: 'MEDIUM', blocked: true },
  { type: 'DDoS Attempt', count: 3, severity: 'HIGH', blocked: true },
  { type: 'Data Exfil', count: 1, severity: 'CRITICAL', blocked: false },
  { type: 'XSS Attack', count: 8, severity: 'MEDIUM', blocked: true },
  { type: 'Port Scan', count: 22, severity: 'LOW', blocked: true },
]

const LIVE_EVENTS = [
  { ip: '192.168.1.44', action: 'Failed login x5', score: 87, ts: '00:02s' },
  { ip: '10.0.0.203', action: 'Unusual file access', score: 72, ts: '00:08s' },
  { ip: '185.220.101.3', action: 'SQL injection attempt', score: 98, ts: '00:15s' },
  { ip: '172.16.0.8', action: 'Port scan detected', score: 55, ts: '00:31s' },
  { ip: '203.0.113.7', action: 'API rate limit breach', score: 63, ts: '01:02s' },
]

export default function Security() {
  const [threatData, setThreatData] = useState(genThreatData())
  const [liveEvents, setLiveEvents] = useState(LIVE_EVENTS)
  const [scanning, setScanning] = useState(false)

  useEffect(() => {
    const t = setInterval(() => {
      const newEvent = {
        ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
        action: ['Login attempt','API call spike','File access','Config change'][Math.floor(Math.random()*4)],
        score: Math.floor(20 + Math.random() * 80),
        ts: '00:00s',
      }
      setLiveEvents(prev => [newEvent, ...prev.slice(0, 7)])
    }, 4000)
    return () => clearInterval(t)
  }, [])

  const runScan = async () => {
    setScanning(true)
    toast('🔍 Deep scan initiated…', { icon: '🛡️' })
    await new Promise(r => setTimeout(r, 3000))
    setThreatData(genThreatData())
    setScanning(false)
    toast.success('Scan complete. 7 threats blocked.')
  }

  const sevColor = { LOW: '#34d399', MEDIUM: '#fbbf24', HIGH: '#f87171', CRITICAL: '#a78bfa' }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="7" label="Threats Blocked" color="#f87171" sub="last 24h" trend={-18} />
        <StatCard value="98.2%" label="Detection Rate" color="#34d399" trend={0.5} />
        <StatCard value="1,204" label="Events Analyzed" color="#38bdf8" trend={8} />
        <StatCard value="2ms" label="Avg Detection Time" color="#a78bfa" trend={-12} />
      </div>

      {/* Anomaly chart */}
      <div className="card mb-6 animate-in animate-in-delay-1">
        <div className="flex-between mb-4">
          <div className="section-title" style={{ margin: 0 }}>Network Traffic Anomaly Detection</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {scanning && <span className="badge badge-blue">Scanning…</span>}
            <button className="btn btn-outline" onClick={runScan} disabled={scanning} style={{ fontSize: 12, padding: '6px 14px' }}>
              {scanning ? '⟳ Scanning' : '⟳ Run Deep Scan'}
            </button>
          </div>
        </div>
        <div className="scan-container">
          {scanning && <div className="scan-line" />}
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={threatData}>
              <defs>
                <linearGradient id="gn" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f87171" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#f87171" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="h" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="normal" name="Normal" stroke="#38bdf8" fill="url(#gn)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="anomaly" name="Anomaly" stroke="#f87171" fill="url(#ga)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2 mb-6">
        {/* Threat Types */}
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Threat Classification</div>
          <table className="data-table">
            <thead>
              <tr><th>Type</th><th>Count</th><th>Severity</th><th>Status</th></tr>
            </thead>
            <tbody>
              {THREAT_TYPES.map((t, i) => (
                <tr key={i}>
                  <td>{t.type}</td>
                  <td style={{ fontFamily: 'var(--font-display)', color: '#f87171' }}>{t.count}</td>
                  <td>
                    <span style={{
                      color: sevColor[t.severity],
                      fontSize: 11, fontWeight: 600,
                    }}>{t.severity}</span>
                  </td>
                  <td>
                    {t.blocked
                      ? <span className="badge badge-green">Blocked</span>
                      : <span className="badge badge-red">⚠ Alert</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Live events */}
        <div className="card animate-in animate-in-delay-3">
          <div className="flex-between mb-4">
            <div className="section-title" style={{ margin: 0 }}>Live Threat Feed</div>
            <span className="badge badge-red">
              <span className="status-dot danger" style={{ width: 6, height: 6 }} /> Live
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {liveEvents.map((e, i) => (
              <div key={i} style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: 'var(--bg-secondary)',
                border: `1px solid ${e.score > 80 ? 'rgba(248,113,113,0.2)' : 'var(--border)'}`,
                animation: 'fadeInLeft 0.3s ease-out',
                transition: 'all 0.3s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-display)', color: '#38bdf8' }}>{e.ip}</span>
                  <span style={{
                    fontSize: 11, fontWeight: 700,
                    color: e.score > 80 ? '#f87171' : e.score > 60 ? '#fbbf24' : '#34d399',
                  }}>
                    Score: {e.score}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{e.action}</span>
                  <span>{e.ts}</span>
                </div>
                <div className="progress-bar" style={{ marginTop: 6 }}>
                  <div className="progress-fill" style={{
                    width: `${e.score}%`,
                    background: e.score > 80 ? '#f87171' : e.score > 60 ? '#fbbf24' : '#34d399',
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User Behavior Analytics */}
      <div className="card animate-in animate-in-delay-4">
        <div className="section-title">User Behavior Analytics (UEBA)</div>
        <div className="grid-3">
          {['Alice Johnson', 'Bob Smith', 'Carol Dev', 'Dave Ops', 'Eve Admin', 'Frank User'].map((name, i) => {
            const score = Math.floor(10 + Math.random() * 90)
            const risk = score > 70 ? 'HIGH' : score > 40 ? 'MEDIUM' : 'LOW'
            return (
              <div key={i} style={{
                padding: '12px',
                borderRadius: 8,
                background: 'var(--bg-secondary)',
                border: `1px solid ${score > 70 ? 'rgba(248,113,113,0.2)' : 'var(--border)'}`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</span>
                  <span className={`badge badge-${risk === 'LOW' ? 'green' : risk === 'MEDIUM' ? 'amber' : 'red'}`} style={{ fontSize: 10 }}>
                    {risk}
                  </span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{
                    width: `${score}%`,
                    background: score > 70 ? '#f87171' : score > 40 ? '#fbbf24' : '#34d399',
                  }} />
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>Risk score: {score}/100</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
