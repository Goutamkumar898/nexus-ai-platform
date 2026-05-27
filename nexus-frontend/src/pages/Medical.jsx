import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts'
import { StatCard, AIProcessingCard, CircleProgress } from '../components/AnimatedCard'
import axios from 'axios'

const SYMPTOMS = ['Fever','Cough','Headache','Fatigue','Nausea','Chest Pain','Shortness of Breath','Dizziness','Sore Throat','Rash']
const DISEASE_DATA = [
  { name: 'Flu', cases: 142 }, { name: 'COVID', cases: 98 },
  { name: 'Pneumonia', cases: 67 }, { name: 'Bronchitis', cases: 54 },
  { name: 'Sinusitis', cases: 43 }, { name: 'Anxiety', cases: 38 },
]
const RISK_RADAR = [
  { subject: 'Cardiac', A: 72 }, { subject: 'Respiratory', A: 58 },
  { subject: 'Neurological', A: 30 }, { subject: 'Metabolic', A: 45 },
  { subject: 'Infectious', A: 88 }, { subject: 'Autoimmune', A: 22 },
]
const RECENT_DIAGNOSES = [
  { id: 'P-1042', disease: 'Influenza A', confidence: 94, risk: 'LOW', time: '2m ago' },
  { id: 'P-1041', disease: 'Pneumonia', confidence: 87, risk: 'HIGH', time: '5m ago' },
  { id: 'P-1040', disease: 'COVID-19', confidence: 91, risk: 'MEDIUM', time: '8m ago' },
  { id: 'P-1039', disease: 'Bronchitis', confidence: 78, risk: 'LOW', time: '14m ago' },
  { id: 'P-1038', disease: 'Sinusitis', confidence: 83, risk: 'LOW', time: '21m ago' },
]

const AI_STEPS = ['Loading patient history','Extracting symptom vectors','Running CNN classifier','Calculating risk scores','Generating report']

export default function Medical() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('male')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const toggleSymptom = (s) => {
    setSelectedSymptoms(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  }

  const analyze = async () => {
    if (selectedSymptoms.length === 0) { toast.error('Select at least one symptom'); return }
    setLoading(true)
    setResult(null)
    try {
      // Simulate AI response (replace with real API call)
      await new Promise(r => setTimeout(r, 2500))
      const diseases = ['Influenza', 'Viral Fever', 'COVID-19', 'Common Cold', 'Bronchitis']
      setResult({
        disease: diseases[Math.floor(Math.random() * diseases.length)],
        confidence: (75 + Math.random() * 20).toFixed(1),
        risk: ['LOW','MEDIUM','HIGH'][Math.floor(Math.random() * 3)],
        drugs: ['Paracetamol 500mg', 'Cetirizine 10mg', 'Amoxicillin 250mg'],
        advice: 'Rest, hydration, and follow-up in 3 days if symptoms persist.',
      })
      toast.success('Analysis complete!')
    } catch {
      toast.error('Service unavailable')
    } finally { setLoading(false) }
  }

  const riskColor = { LOW: '#34d399', MEDIUM: '#fbbf24', HIGH: '#f87171' }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="1,847" label="Diagnoses Today" color="#34d399" trend={12} />
        <StatCard value="94.2%" label="Avg Confidence" color="#38bdf8" trend={1.4} />
        <StatCard value="23" label="High Risk Cases" color="#f87171" trend={-5} />
        <StatCard value="312" label="X-Ray Analyses" color="#a78bfa" trend={18} />
      </div>

      <div className="grid-2 mb-6">
        {/* Symptom Checker */}
        <div className="card animate-in animate-in-delay-1">
          <div className="section-title">AI Symptom Analyzer</div>

          <div className="grid-2 mb-4">
            <div>
              <label className="label">Patient Age</label>
              <input className="input" type="number" placeholder="e.g. 35" value={age} onChange={e => setAge(e.target.value)} />
            </div>
            <div>
              <label className="label">Gender</label>
              <select className="input" value={gender} onChange={e => setGender(e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <label className="label">Symptoms (select all that apply)</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            {SYMPTOMS.map(s => (
              <button key={s} onClick={() => toggleSymptom(s)} style={{
                padding: '6px 12px',
                borderRadius: 100,
                fontSize: 12,
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: `1px solid ${selectedSymptoms.includes(s) ? '#34d399' : 'var(--border)'}`,
                background: selectedSymptoms.includes(s) ? 'rgba(52,211,153,0.12)' : 'var(--bg-secondary)',
                color: selectedSymptoms.includes(s) ? '#34d399' : 'var(--text-secondary)',
              }}>
                {s}
              </button>
            ))}
          </div>

          <button className="btn btn-primary" onClick={analyze} disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? '🔄 Analyzing...' : '⊕ Run AI Diagnosis'}
          </button>

          {/* Result */}
          {result && (
            <div style={{
              marginTop: 16,
              padding: 16,
              borderRadius: 10,
              background: 'var(--bg-secondary)',
              border: `1px solid ${riskColor[result.risk]}40`,
              animation: 'fadeInUp 0.4s ease-out',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: '#34d399' }}>
                  {result.disease}
                </div>
                <span className={`badge badge-${result.risk === 'LOW' ? 'green' : result.risk === 'MEDIUM' ? 'amber' : 'red'}`}>
                  {result.risk} RISK
                </span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
                Confidence: <span style={{ color: '#38bdf8', fontWeight: 600 }}>{result.confidence}%</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 8 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Recommended:</strong> {result.drugs.join(' • ')}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{result.advice}</div>
            </div>
          )}
        </div>

        {/* AI Processing */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {loading && <AIProcessingCard title="AI Processing Pipeline" steps={AI_STEPS} color="#34d399" />}
          <div className="card animate-in animate-in-delay-2">
            <div className="section-title">Risk Distribution</div>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              <CircleProgress value={73} max={100} label="Low Risk" color="#34d399" />
              <CircleProgress value={18} max={100} label="Medium" color="#fbbf24" />
              <CircleProgress value={9} max={100} label="High Risk" color="#f87171" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2 mb-6">
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Disease Frequency Today</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={DISEASE_DATA} barCategoryGap="40%">
              <XAxis dataKey="name" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="cases" fill="#34d399" radius={[4,4,0,0]} opacity={0.8} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card animate-in animate-in-delay-3">
          <div className="section-title">System Risk Radar</div>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={RISK_RADAR}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
              <Radar dataKey="A" stroke="#34d399" fill="#34d399" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent diagnoses */}
      <div className="card animate-in animate-in-delay-4">
        <div className="section-title">Recent Diagnoses</div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient ID</th><th>Diagnosis</th><th>Confidence</th><th>Risk Level</th><th>Time</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_DIAGNOSES.map((d, i) => (
              <tr key={i}>
                <td style={{ fontFamily: 'var(--font-display)', color: '#38bdf8' }}>{d.id}</td>
                <td>{d.disease}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${d.confidence}%`, background: '#34d399' }} />
                    </div>
                    <span style={{ fontSize: 11, color: '#34d399' }}>{d.confidence}%</span>
                  </div>
                </td>
                <td>
                  <span className={`badge badge-${d.risk === 'LOW' ? 'green' : d.risk === 'MEDIUM' ? 'amber' : 'red'}`}>
                    {d.risk}
                  </span>
                </td>
                <td>{d.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
