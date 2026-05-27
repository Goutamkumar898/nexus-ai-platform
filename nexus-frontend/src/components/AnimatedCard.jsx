import React, { useState, useEffect } from 'react'

export function StatCard({ value, label, sub, color = '#38bdf8', icon, trend }) {
  const [displayed, setDisplayed] = useState(0)
  const numericValue = parseFloat(String(value).replace(/[^0-9.]/g, ''))
  const suffix = String(value).replace(/[0-9.]/g, '')

  useEffect(() => {
    if (isNaN(numericValue)) return
    let start = 0
    const end = numericValue
    const duration = 1200
    const step = (end / duration) * 16
    const timer = setInterval(() => {
      start += step
      if (start >= end) { setDisplayed(end); clearInterval(timer) }
      else setDisplayed(Math.floor(start))
    }, 16)
    return () => clearInterval(timer)
  }, [numericValue])

  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Glow accent */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 100, height: 100,
        background: `radial-gradient(circle, ${color}15 0%, transparent 70%)`,
        borderRadius: '50%',
        transform: 'translate(20px, -20px)',
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: 8,
          }}>
            {label}
          </div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color,
            lineHeight: 1,
            textShadow: `0 0 20px ${color}40`,
          }}>
            {isNaN(numericValue) ? value : `${displayed}${suffix}`}
          </div>
          {sub && (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>{sub}</div>
          )}
        </div>
        {icon && (
          <div style={{
            width: 44, height: 44,
            background: `${color}12`,
            border: `1px solid ${color}25`,
            borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20,
          }}>
            {icon}
          </div>
        )}
      </div>

      {trend !== undefined && (
        <div style={{
          marginTop: 12,
          fontSize: 12,
          color: trend >= 0 ? 'var(--accent-green)' : 'var(--accent-red)',
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <span>{trend >= 0 ? '↑' : '↓'}</span>
          <span>{Math.abs(trend)}% from last period</span>
        </div>
      )}
    </div>
  )
}

export function AIProcessingCard({ title, steps, color = '#38bdf8' }) {
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setActiveStep(s => (s + 1) % steps.length)
    }, 1500)
    return () => clearInterval(t)
  }, [steps.length])

  return (
    <div className="card">
      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 16 }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {steps.map((step, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            opacity: i <= activeStep ? 1 : 0.3,
            transition: 'opacity 0.4s',
          }}>
            <div style={{
              width: 22, height: 22,
              borderRadius: '50%',
              border: `2px solid ${i < activeStep ? color : i === activeStep ? color : 'var(--text-muted)'}`,
              background: i < activeStep ? color : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, color: i < activeStep ? 'black' : color,
              flexShrink: 0,
              transition: 'all 0.4s',
              boxShadow: i === activeStep ? `0 0 12px ${color}60` : 'none',
            }}>
              {i < activeStep ? '✓' : i + 1}
            </div>
            <span style={{ fontSize: 12, color: i === activeStep ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              {step}
            </span>
            {i === activeStep && (
              <div className="waveform" style={{ marginLeft: 'auto' }}>
                {[1,2,3,4,5].map(j => (
                  <div key={j} className="waveform-bar" style={{
                    animationDelay: `${j * 0.12}s`,
                    background: color,
                    height: `${8 + j * 4}px`,
                  }} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function CircleProgress({ value, max, label, color = '#38bdf8', size = 100 }) {
  const pct = (value / max) * 100
  const r = (size / 2) - 8
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-secondary)" strokeWidth="6" />
          <circle
            cx={size/2} cy={size/2} r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1s ease', filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          fontSize: size > 80 ? 18 : 14,
          fontWeight: 700,
          color,
        }}>
          {Math.round(pct)}%
        </div>
      </div>
      {label && <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>{label}</div>}
    </div>
  )
}
