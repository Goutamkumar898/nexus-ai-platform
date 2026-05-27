import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from 'recharts'
import { StatCard, CircleProgress } from '../components/AnimatedCard'

const PRODUCTS = [
  { id: 'P001', name: 'Wireless Earbuds Pro', basePrice: 89.99, aiPrice: 94.99, stock: 142, score: 94 },
  { id: 'P002', name: 'Smart Watch Ultra', basePrice: 249.99, aiPrice: 239.99, stock: 58, score: 87 },
  { id: 'P003', name: 'USB-C Hub 7-in-1', basePrice: 49.99, aiPrice: 54.99, stock: 321, score: 76 },
  { id: 'P004', name: 'Mechanical Keyboard', basePrice: 129.99, aiPrice: 119.99, stock: 87, score: 91 },
  { id: 'P005', name: 'Laptop Stand Aluminium', basePrice: 39.99, aiPrice: 44.99, stock: 203, score: 68 },
]

const RECS_FOR = [
  { name: 'Alice M.', recs: ['Wireless Earbuds Pro', 'Smart Watch Ultra', 'USB-C Hub 7-in-1'], method: 'Collaborative' },
  { name: 'Bob K.', recs: ['Mechanical Keyboard', 'Laptop Stand Aluminium', 'USB-C Hub 7-in-1'], method: 'Content-Based' },
  { name: 'Carol S.', recs: ['Smart Watch Ultra', 'Wireless Earbuds Pro', 'Mechanical Keyboard'], method: 'Hybrid' },
]

const REVENUE_TREND = [
  { d: 'Mon', ai: 12400, base: 10200 },
  { d: 'Tue', ai: 14100, base: 11800 },
  { d: 'Wed', ai: 13600, base: 11200 },
  { d: 'Thu', ai: 15800, base: 12400 },
  { d: 'Fri', ai: 18200, base: 14100 },
  { d: 'Sat', ai: 22400, base: 16800 },
  { d: 'Sun', ai: 19700, base: 15200 },
]

const CHURN_USERS = [
  { name: 'David L.', risk: 89, days: 42, spend: '$1,240' },
  { name: 'Emma W.', risk: 76, days: 31, spend: '$890' },
  { name: 'Frank B.', risk: 71, days: 28, spend: '$2,100' },
  { name: 'Grace H.', risk: 65, days: 21, spend: '$540' },
]

export default function ECommerce() {
  const [selectedUser, setSelectedUser] = useState(0)
  const [pricingMode, setPricingMode] = useState('ai')
  const [products, setProducts] = useState(PRODUCTS)

  const recalcPrices = () => {
    setProducts(prev => prev.map(p => ({
      ...p,
      aiPrice: +(p.basePrice * (0.9 + Math.random() * 0.25)).toFixed(2),
    })))
    toast.success('AI pricing recalculated!')
  }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="$284K" label="AI Revenue" sub="this week" color="#fbbf24" trend={23} />
        <StatCard value="38.4%" label="Rec Click-Through" color="#38bdf8" trend={9} />
        <StatCard value="$127" label="Avg Order Value" color="#34d399" trend={14} />
        <StatCard value="4" label="Churn Risks" color="#f87171" trend={-5} />
      </div>

      {/* Revenue comparison */}
      <div className="card mb-6 animate-in animate-in-delay-1">
        <div className="flex-between mb-4">
          <div className="section-title" style={{ margin: 0 }}>AI Pricing vs Baseline Revenue</div>
          <button className="btn btn-outline" onClick={recalcPrices} style={{ fontSize: 12, padding: '6px 14px' }}>
            ⟳ Recalculate AI Prices
          </button>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={REVENUE_TREND} barGap={4} barCategoryGap="30%">
            <XAxis dataKey="d" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis hide />
            <Tooltip
              formatter={v => `$${v.toLocaleString()}`}
              contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }}
            />
            <Bar dataKey="ai" name="AI Pricing" fill="#fbbf24" radius={[4, 4, 0, 0]} opacity={0.9} />
            <Bar dataKey="base" name="Baseline" fill="#475569" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid-2 mb-6">
        {/* Dynamic Pricing */}
        <div className="card animate-in animate-in-delay-2">
          <div className="flex-between mb-4">
            <div className="section-title" style={{ margin: 0 }}>Dynamic AI Pricing Engine</div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['base', 'ai'].map(m => (
                <button key={m} onClick={() => setPricingMode(m)} style={{
                  padding: '4px 10px', fontSize: 11, borderRadius: 100,
                  border: `1px solid ${pricingMode === m ? '#fbbf24' : 'var(--border)'}`,
                  background: pricingMode === m ? 'rgba(251,191,36,0.12)' : 'transparent',
                  color: pricingMode === m ? '#fbbf24' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                  {m === 'ai' ? '⚡ AI Price' : '📌 Base'}
                </button>
              ))}
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr><th>Product</th><th>Price</th><th>Stock</th><th>AI Score</th></tr>
            </thead>
            <tbody>
              {products.map((p, i) => {
                const diff = p.aiPrice - p.basePrice
                const price = pricingMode === 'ai' ? p.aiPrice : p.basePrice
                return (
                  <tr key={i}>
                    <td style={{ fontSize: 12 }}>{p.name}</td>
                    <td>
                      <span style={{ fontFamily: 'var(--font-display)', color: '#fbbf24', fontWeight: 600 }}>
                        ${price.toFixed(2)}
                      </span>
                      {pricingMode === 'ai' && (
                        <span style={{ fontSize: 10, marginLeft: 6, color: diff > 0 ? '#34d399' : '#f87171' }}>
                          {diff > 0 ? '+' : ''}{diff.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td style={{ color: p.stock < 100 ? '#fbbf24' : 'var(--text-muted)' }}>{p.stock}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className="progress-bar" style={{ width: 50 }}>
                          <div className="progress-fill" style={{ width: `${p.score}%`, background: '#fbbf24' }} />
                        </div>
                        <span style={{ fontSize: 11, color: '#fbbf24' }}>{p.score}</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Recommendations */}
        <div className="card animate-in animate-in-delay-3">
          <div className="section-title">Personalized Recommendations</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {RECS_FOR.map((u, i) => (
              <button key={i} onClick={() => setSelectedUser(i)} style={{
                padding: '5px 12px', fontSize: 11, borderRadius: 100,
                border: `1px solid ${selectedUser === i ? '#38bdf8' : 'var(--border)'}`,
                background: selectedUser === i ? 'rgba(56,189,248,0.1)' : 'transparent',
                color: selectedUser === i ? '#38bdf8' : 'var(--text-muted)',
                cursor: 'pointer', transition: 'all 0.2s',
              }}>
                {u.name}
              </button>
            ))}
          </div>
          <div style={{
            display: 'flex', justifyContent: 'space-between', marginBottom: 12,
            padding: '8px 12px', borderRadius: 8,
            background: 'var(--bg-secondary)',
          }}>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Algorithm</span>
            <span className="badge badge-blue">{RECS_FOR[selectedUser].method}</span>
          </div>
          {RECS_FOR[selectedUser].recs.map((r, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '10px 12px', borderRadius: 8,
              background: 'var(--bg-secondary)',
              marginBottom: 8,
              animation: `fadeInLeft 0.3s ease-out ${i * 0.1}s both`,
              border: '1px solid var(--border)',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: `hsl(${i * 80 + 200}, 70%, 20%)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, flexShrink: 0,
              }}>
                {['🎧', '⌚', '🔌', '⌨️', '💻'][i % 5]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{r}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Match score: {92 - i * 4}%
                </div>
              </div>
              <div style={{ fontSize: 11, color: '#fbbf24', fontWeight: 600 }}>
                ${products[i]?.aiPrice?.toFixed(2) ?? '—'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Churn prediction */}
      <div className="card animate-in animate-in-delay-4">
        <div className="flex-between mb-4">
          <div className="section-title" style={{ margin: 0 }}>Churn Risk Prediction</div>
          <span className="badge badge-red">⚠ {CHURN_USERS.length} At Risk</span>
        </div>
        <div className="grid-4">
          {CHURN_USERS.map((u, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 10,
              background: 'var(--bg-secondary)',
              border: `1px solid ${u.risk > 80 ? 'rgba(248,113,113,0.25)' : 'var(--border)'}`,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>{u.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 10 }}>
                Inactive: {u.days}d · LTV: {u.spend}
              </div>
              <CircleProgress value={u.risk} max={100} label="Churn Risk" color={u.risk > 80 ? '#f87171' : '#fbbf24'} size={80} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
