import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ComposedChart, Area } from 'recharts'
import { StatCard, CircleProgress } from '../components/AnimatedCard'

const FORECAST_DATA = [
  { month: 'Jan', actual: 42000, forecast: 41000 },
  { month: 'Feb', actual: 48000, forecast: 46000 },
  { month: 'Mar', actual: 51000, forecast: 53000 },
  { month: 'Apr', actual: 56000, forecast: 58000 },
  { month: 'May', actual: 61000, forecast: 62000 },
  { month: 'Jun', actual: null, forecast: 68000 },
  { month: 'Jul', actual: null, forecast: 74000 },
  { month: 'Aug', actual: null, forecast: 79000 },
]

const DEPT_DATA = [
  { dept: 'Engineering', revenue: 84000, cost: 52000 },
  { dept: 'Sales', revenue: 127000, cost: 38000 },
  { dept: 'Marketing', revenue: 63000, cost: 44000 },
  { dept: 'Support', revenue: 31000, cost: 28000 },
  { dept: 'Product', revenue: 56000, cost: 41000 },
]

const NL_EXAMPLES = [
  'Show revenue by department last quarter',
  'Top 5 customers by lifetime value',
  'Monthly active users trend for 2024',
  'Products with highest churn rate',
]

export default function Analytics() {
  const [nlQuery, setNlQuery] = useState('')
  const [generatedSQL, setGeneratedSQL] = useState('')
  const [nlResult, setNlResult] = useState(null)
  const [nlLoading, setNlLoading] = useState(false)

  const handleNLQuery = async () => {
    if (!nlQuery.trim()) { toast.error('Enter a query'); return }
    setNlLoading(true)
    await new Promise(r => setTimeout(r, 1800))
    const q = nlQuery.toLowerCase()
    let sql = ''
    if (q.includes('revenue') || q.includes('department')) {
      sql = `SELECT d.name AS department,\n  SUM(s.amount) AS revenue,\n  COUNT(s.id) AS transactions\nFROM sales s\nJOIN departments d ON s.dept_id = d.id\nWHERE s.created_at >= DATE_SUB(NOW(), INTERVAL 1 QUARTER)\nGROUP BY d.name\nORDER BY revenue DESC\nLIMIT 10;`
    } else if (q.includes('user') || q.includes('active')) {
      sql = `SELECT DATE_FORMAT(created_at, '%Y-%m') AS month,\n  COUNT(DISTINCT user_id) AS active_users\nFROM user_sessions\nWHERE created_at >= DATE_SUB(NOW(), INTERVAL 12 MONTH)\nGROUP BY month\nORDER BY month ASC;`
    } else if (q.includes('customer') || q.includes('value')) {
      sql = `SELECT u.name, u.email,\n  SUM(o.total) AS lifetime_value,\n  COUNT(o.id) AS orders\nFROM users u\nJOIN orders o ON o.user_id = u.id\nGROUP BY u.id\nORDER BY lifetime_value DESC\nLIMIT 5;`
    } else {
      sql = `SELECT *\nFROM analytics_events\nWHERE event_date >= CURRENT_DATE - INTERVAL 30 DAY\nORDER BY event_date DESC\nLIMIT 100;`
    }
    setGeneratedSQL(sql)
    setNlResult({ rows: Math.floor(5 + Math.random() * 50), execTime: (0.02 + Math.random() * 0.15).toFixed(3) })
    setNlLoading(false)
    toast.success('Query generated!')
  }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="98.4%" label="Forecast Accuracy" color="#22d3ee" trend={2} />
        <StatCard value="$284K" label="Predicted Revenue" sub="next month" color="#fbbf24" trend={23} />
        <StatCard value="142" label="NL Queries Today" color="#a78bfa" trend={34} />
        <StatCard value="0.08s" label="SQL Gen Time" color="#34d399" trend={-15} />
      </div>

      {/* Revenue Forecast */}
      <div className="card mb-6 animate-in animate-in-delay-1">
        <div className="flex-between mb-4">
          <div className="section-title" style={{ margin: 0 }}>Revenue Forecast — ARIMA + LSTM Model</div>
          <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 2, background: '#22d3ee', display: 'inline-block' }} /> Actual
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 12, height: 2, borderTop: '2px dashed #fbbf24', display: 'inline-block' }} /> Forecast
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <ComposedChart data={FORECAST_DATA}>
            <defs>
              <linearGradient id="ga2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" strokeDasharray="4 4" />
            <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false}
              tickFormatter={v => `$${(v/1000).toFixed(0)}K`} />
            <Tooltip
              formatter={(v, n) => [`$${v?.toLocaleString() ?? 'N/A'}`, n]}
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
            />
            <Area type="monotone" dataKey="actual" stroke="#22d3ee" fill="url(#ga2)" strokeWidth={2.5} dot={{ fill: '#22d3ee', r: 4 }} connectNulls={false} />
            <Line type="monotone" dataKey="forecast" stroke="#fbbf24" strokeDasharray="6 3" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid-2 mb-6">
        {/* Dept breakdown */}
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Revenue vs Cost by Department</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DEPT_DATA} barGap={2} barCategoryGap="35%">
              <XAxis dataKey="dept" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                formatter={v => `$${(v/1000).toFixed(1)}K`}
                contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
              />
              <Bar dataKey="revenue" name="Revenue" fill="#22d3ee" radius={[3,3,0,0]} opacity={0.85} />
              <Bar dataKey="cost" name="Cost" fill="#f87171" radius={[3,3,0,0]} opacity={0.7} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* KPI circles */}
        <div className="card animate-in animate-in-delay-3">
          <div className="section-title">Key Performance Indicators</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, justifyItems: 'center' }}>
            <CircleProgress value={84} max={100} label="Customer Retention" color="#22d3ee" />
            <CircleProgress value={67} max={100} label="Lead Conversion" color="#fbbf24" />
            <CircleProgress value={92} max={100} label="NPS Score" color="#34d399" />
            <CircleProgress value={43} max={100} label="Churn Rate" color="#f87171" />
          </div>
        </div>
      </div>

      {/* NL to SQL */}
      <div className="card animate-in animate-in-delay-4">
        <div className="section-title">Natural Language → SQL Engine</div>
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            {NL_EXAMPLES.map((ex, i) => (
              <button key={i} onClick={() => setNlQuery(ex)} style={{
                padding: '5px 10px', fontSize: 11, borderRadius: 100,
                border: '1px solid var(--border)', background: 'var(--bg-secondary)',
                color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s',
              }}>
                {ex}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              className="input"
              placeholder="Ask in plain English: e.g. 'Show top customers by revenue this year'"
              value={nlQuery}
              onChange={e => setNlQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleNLQuery()}
              style={{ flex: 1 }}
            />
            <button className="btn btn-primary" onClick={handleNLQuery} disabled={nlLoading}>
              {nlLoading ? '⟳' : '→ Generate SQL'}
            </button>
          </div>
        </div>
        {generatedSQL && (
          <div style={{ animation: 'fadeInUp 0.4s ease-out' }}>
            <div style={{
              background: '#0d1117',
              border: '1px solid var(--border)',
              borderRadius: 8,
              padding: 16,
              fontFamily: 'monospace',
              fontSize: 12,
              color: '#e2e8f0',
              lineHeight: 1.8,
              whiteSpace: 'pre',
            }}>
              <span style={{ color: '#38bdf8' }}>{generatedSQL.replace(/(SELECT|FROM|WHERE|GROUP BY|ORDER BY|JOIN|ON|LIMIT|AND|COUNT|SUM|DATE_FORMAT|DATE_SUB|INTERVAL|AS|DISTINCT)/g, m => `\x1b[0m${m}`)}</span>
            </div>
            {nlResult && (
              <div style={{ display: 'flex', gap: 16, marginTop: 10, fontSize: 12 }}>
                <span className="badge badge-green">✓ {nlResult.rows} rows returned</span>
                <span className="badge badge-blue">⚡ {nlResult.execTime}s execution</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
