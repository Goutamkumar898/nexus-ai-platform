import React, { useState, useRef } from 'react'
import toast from 'react-hot-toast'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { StatCard, AIProcessingCard } from '../components/AnimatedCard'

const DOC_TYPES = [
  { name: 'Invoice', value: 38, color: '#a78bfa' },
  { name: 'Contract', value: 24, color: '#38bdf8' },
  { name: 'Resume', value: 21, color: '#34d399' },
  { name: 'Report', value: 17, color: '#fbbf24' },
]

const ENTITY_COLORS = {
  PERSON: '#f472b6', ORG: '#38bdf8', DATE: '#fbbf24',
  MONEY: '#34d399', LOCATION: '#a78bfa', PERCENT: '#fb923c',
}

const RECENT_DOCS = [
  { name: 'invoice_q3_2024.pdf', type: 'Invoice', entities: 12, fraud: 2, status: 'clean' },
  { name: 'contract_vendor_abc.pdf', type: 'Contract', entities: 28, fraud: 0, status: 'clean' },
  { name: 'john_smith_resume.pdf', type: 'Resume', entities: 19, fraud: 0, status: 'clean' },
  { name: 'financial_report_oct.pdf', type: 'Report', entities: 44, fraud: 71, status: 'suspicious' },
  { name: 'nda_agreement.pdf', type: 'Contract', entities: 33, fraud: 0, status: 'clean' },
]

const NER_SAMPLE = [
  { text: 'John Smith', type: 'PERSON' },
  { text: ' signed a contract with ' },
  { text: 'Acme Corp', type: 'ORG' },
  { text: ' on ' },
  { text: 'October 15, 2024', type: 'DATE' },
  { text: ' for ' },
  { text: '$142,500', type: 'MONEY' },
  { text: ' worth of services delivered in ' },
  { text: 'San Francisco', type: 'LOCATION' },
  { text: '. The contract covers ' },
  { text: '18%', type: 'PERCENT' },
  { text: ' revenue sharing for ' },
  { text: 'TechStart Inc', type: 'ORG' },
  { text: '.' },
]

const AI_STEPS = ['Uploading document', 'Running OCR extraction', 'Classifying document type', 'Performing NER analysis', 'Calculating fraud score', 'Generating summary']

const MONTHLY_DOCS = [
  { m: 'Jul', count: 184 }, { m: 'Aug', count: 241 }, { m: 'Sep', count: 312 },
  { m: 'Oct', count: 289 }, { m: 'Nov', count: 378 }, { m: 'Dec', count: 421 },
]

export default function Documents() {
  const [dragging, setDragging] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [result, setResult] = useState(null)
  const [text, setText] = useState('')
  const fileRef = useRef()

  const processDoc = async (file) => {
    setProcessing(true)
    setResult(null)
    await new Promise(r => setTimeout(r, 2800))
    const types = ['Invoice', 'Contract', 'Resume', 'Report', 'Legal']
    setResult({
      type: types[Math.floor(Math.random() * types.length)],
      confidence: (82 + Math.random() * 15).toFixed(1),
      entities: { PERSON: 4, ORG: 3, DATE: 5, MONEY: 2, LOCATION: 1 },
      fraudScore: Math.floor(Math.random() * 30),
      summary: 'This document contains multiple parties involved in a service agreement with defined financial obligations, timelines, and location-based deliverables. Key entities have been extracted and cross-referenced.',
      wordCount: Math.floor(300 + Math.random() * 1200),
    })
    setProcessing(false)
    toast.success('Document analyzed!')
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) processDoc(file)
  }

  const analyzeText = async () => {
    if (text.trim().length < 20) { toast.error('Enter more text to analyze'); return }
    setProcessing(true)
    setResult(null)
    await new Promise(r => setTimeout(r, 2000))
    setResult({
      type: 'Custom Text',
      confidence: (78 + Math.random() * 18).toFixed(1),
      entities: { PERSON: 2, ORG: 1, DATE: 3, MONEY: 1, LOCATION: 0 },
      fraudScore: Math.floor(Math.random() * 20),
      summary: 'Text analyzed. Named entities extracted using OpenNLP NER model. Sentiment classification applied.',
      wordCount: text.split(' ').length,
    })
    setProcessing(false)
    toast.success('Text analyzed!')
  }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="3,291" label="Docs Processed" color="#a78bfa" trend={8} />
        <StatCard value="97.8%" label="OCR Accuracy" color="#38bdf8" trend={0.5} />
        <StatCard value="14" label="Fraud Alerts" color="#f87171" trend={-22} />
        <StatCard value="0.9s" label="Avg Process Time" color="#34d399" trend={-18} />
      </div>

      <div className="grid-2 mb-6">
        {/* Upload */}
        <div className="card animate-in animate-in-delay-1">
          <div className="section-title">Document Analyzer</div>

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragging ? '#a78bfa' : 'var(--border)'}`,
              borderRadius: 10,
              padding: '28px 20px',
              textAlign: 'center',
              cursor: 'pointer',
              marginBottom: 16,
              background: dragging ? 'rgba(167,139,250,0.05)' : 'var(--bg-secondary)',
              transition: 'all 0.2s',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 8 }}>◈</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Drop PDF/DOC here or click to upload</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Supports: PDF, DOCX, TXT, JPG (OCR)</div>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt,.jpg,.png" style={{ display: 'none' }} onChange={e => e.target.files[0] && processDoc(e.target.files[0])} />
          </div>

          <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 12 }}>— OR paste text —</div>
          <textarea className="input" rows={3} placeholder="Paste document text for NER & analysis..." value={text} onChange={e => setText(e.target.value)} style={{ marginBottom: 10 }} />
          <button className="btn btn-primary" onClick={analyzeText} disabled={processing} style={{ width: '100%', justifyContent: 'center' }}>
            {processing ? '⟳ Processing…' : '◈ Analyze Document'}
          </button>

          {result && (
            <div style={{ marginTop: 16, animation: 'fadeInUp 0.4s ease-out' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: '#a78bfa' }}>
                  {result.type}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span className="badge badge-purple">
                    {result.confidence}% confidence
                  </span>
                  <span className={`badge badge-${result.fraudScore < 30 ? 'green' : result.fraudScore < 60 ? 'amber' : 'red'}`}>
                    Fraud: {result.fraudScore}%
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                {Object.entries(result.entities).filter(([, v]) => v > 0).map(([k, v]) => (
                  <span key={k} style={{
                    padding: '3px 8px', borderRadius: 4, fontSize: 11,
                    background: `${ENTITY_COLORS[k]}18`,
                    color: ENTITY_COLORS[k],
                    border: `1px solid ${ENTITY_COLORS[k]}30`,
                  }}>
                    {k}: {v}
                  </span>
                ))}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>{result.summary}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>Word count: {result.wordCount}</div>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {processing && <AIProcessingCard title="AI Document Pipeline" steps={AI_STEPS} color="#a78bfa" />}

          {/* NER visualization */}
          <div className="card animate-in animate-in-delay-2">
            <div className="section-title">NER Visualization Sample</div>
            <div style={{
              padding: 14,
              background: 'var(--bg-secondary)',
              borderRadius: 8,
              fontSize: 13,
              lineHeight: 2.2,
              color: 'var(--text-secondary)',
            }}>
              {NER_SAMPLE.map((t, i) => t.type ? (
                <span key={i} style={{
                  background: `${ENTITY_COLORS[t.type]}20`,
                  border: `1px solid ${ENTITY_COLORS[t.type]}40`,
                  borderRadius: 4,
                  padding: '1px 6px',
                  color: ENTITY_COLORS[t.type],
                  fontSize: 12,
                  fontWeight: 500,
                  position: 'relative',
                }}>
                  {t.text}
                  <sup style={{ fontSize: 9, marginLeft: 2, opacity: 0.7 }}>{t.type}</sup>
                </span>
              ) : (
                <span key={i}>{t.text}</span>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {Object.entries(ENTITY_COLORS).map(([k, c]) => (
                <span key={k} style={{ fontSize: 10, color: c, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, borderRadius: 2, background: c, display: 'inline-block' }} />
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2 mb-6">
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Document Type Distribution</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={DOC_TYPES} cx={75} cy={75} innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                  {DOC_TYPES.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {DOC_TYPES.map((d, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 1 }}>{d.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card animate-in animate-in-delay-3">
          <div className="section-title">Monthly Processing Volume</div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={MONTHLY_DOCS} barCategoryGap="40%">
              <XAxis dataKey="m" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" fill="#a78bfa" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card animate-in animate-in-delay-4">
        <div className="section-title">Recent Documents</div>
        <table className="data-table">
          <thead>
            <tr><th>Filename</th><th>Type</th><th>Entities</th><th>Fraud Score</th><th>Status</th></tr>
          </thead>
          <tbody>
            {RECENT_DOCS.map((d, i) => (
              <tr key={i}>
                <td style={{ color: '#a78bfa', fontFamily: 'monospace', fontSize: 12 }}>{d.name}</td>
                <td>{d.type}</td>
                <td><span style={{ color: '#38bdf8', fontWeight: 600 }}>{d.entities}</span> entities</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{
                        width: `${d.fraud}%`,
                        background: d.fraud > 60 ? '#f87171' : d.fraud > 30 ? '#fbbf24' : '#34d399',
                      }} />
                    </div>
                    <span style={{ fontSize: 11, color: d.fraud > 60 ? '#f87171' : 'var(--text-muted)' }}>{d.fraud}%</span>
                  </div>
                </td>
                <td>
                  <span className={`badge badge-${d.status === 'clean' ? 'green' : 'red'}`}>
                    {d.status === 'clean' ? '✓ Clean' : '⚠ Suspicious'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
