import React, { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'
import { StatCard } from '../components/AnimatedCard'

const QUESTIONS = [
  'Tell me about yourself and your background.',
  'What are your greatest strengths and weaknesses?',
  'Describe a challenging project you led and how you handled it.',
  'Where do you see yourself in 5 years?',
  'Why are you interested in this position?',
]

const SKILL_DATA = [
  { subject: 'Communication', A: 82 },
  { subject: 'Confidence', A: 71 },
  { subject: 'Clarity', A: 88 },
  { subject: 'Relevance', A: 76 },
  { subject: 'Depth', A: 65 },
  { subject: 'Pacing', A: 79 },
]

const SCORE_HISTORY = [
  { session: 'S1', score: 62 }, { session: 'S2', score: 68 },
  { session: 'S3', score: 71 }, { session: 'S4', score: 75 },
  { session: 'S5', score: 79 }, { session: 'S6', score: 82 },
  { session: 'S7', score: 87 },
]

export default function Interview() {
  const [activeSession, setActiveSession] = useState(false)
  const [currentQ, setCurrentQ] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [sessionScore, setSessionScore] = useState(null)
  const [timer, setTimer] = useState(0)
  const timerRef = useRef(null)

  useEffect(() => {
    if (activeSession) {
      timerRef.current = setInterval(() => setTimer(t => t + 1), 1000)
    } else {
      clearInterval(timerRef.current)
      setTimer(0)
    }
    return () => clearInterval(timerRef.current)
  }, [activeSession])

  const startSession = () => {
    setActiveSession(true)
    setCurrentQ(0)
    setAnswer('')
    setFeedback(null)
    setSessionScore(null)
    toast.success('Session started! Answer each question below.')
  }

  const analyzeAnswer = async () => {
    if (answer.trim().length < 20) { toast.error('Please provide a more detailed answer.'); return }
    setAnalyzing(true)
    await new Promise(r => setTimeout(r, 2000))
    const fillerWords = ['um', 'uh', 'like', 'you know', 'basically']
    const found = fillerWords.filter(w => answer.toLowerCase().includes(w))
    const score = Math.floor(60 + Math.random() * 35)
    setFeedback({
      score,
      sentiment: score > 80 ? 'Positive' : score > 65 ? 'Neutral' : 'Needs improvement',
      fillerWords: found,
      suggestions: [
        found.length > 0 && `Avoid filler words: "${found.join('", "')}"`,
        answer.split(' ').length < 50 && 'Expand your answer with specific examples.',
        score < 80 && 'Use the STAR method: Situation, Task, Action, Result.',
      ].filter(Boolean),
      strengths: [
        'Clear introduction',
        score > 75 ? 'Good use of concrete details' : 'Showed self-awareness',
      ],
    })
    setAnalyzing(false)
    toast.success(`Answer scored: ${score}/100`)
  }

  const nextQuestion = () => {
    if (currentQ >= QUESTIONS.length - 1) {
      setActiveSession(false)
      setSessionScore(Math.floor(72 + Math.random() * 20))
      toast.success('Session complete!')
    } else {
      setCurrentQ(q => q + 1)
      setAnswer('')
      setFeedback(null)
    }
  }

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="512" label="Sessions Today" color="#f472b6" trend={5} />
        <StatCard value="83.4" label="Avg Score" sub="out of 100" color="#38bdf8" trend={4} />
        <StatCard value="2.4x" label="Improvement Rate" color="#34d399" trend={12} />
        <StatCard value="1,204" label="Users Coached" color="#a78bfa" trend={18} />
      </div>

      <div className="grid-2 mb-6">
        {/* Session */}
        <div className="card animate-in animate-in-delay-1" style={{ gridColumn: '1 / -1' }}>
          {!activeSession && !sessionScore ? (
            <div style={{ textAlign: 'center', padding: '32px 0' }}>
              <div style={{
                width: 80, height: 80,
                borderRadius: '50%',
                background: 'rgba(244,114,182,0.12)',
                border: '2px solid rgba(244,114,182,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 32, margin: '0 auto 20px',
                animation: 'float 3s ease-in-out infinite',
              }}>◉</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
                AI Interview Coach
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
                Answer questions with real-time sentiment, filler word & scoring analysis
              </div>
              <button className="btn btn-primary" onClick={startSession} style={{ margin: '0 auto' }}>
                ◉ Start Interview Session
              </button>
            </div>
          ) : sessionScore ? (
            <div style={{ textAlign: 'center', padding: '32px 0', animation: 'fadeInUp 0.5s ease-out' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 72, fontWeight: 800,
                color: sessionScore > 80 ? '#34d399' : sessionScore > 65 ? '#fbbf24' : '#f87171',
                textShadow: `0 0 40px ${sessionScore > 80 ? '#34d39980' : '#fbbf2480'}`,
                lineHeight: 1,
              }}>{sessionScore}</div>
              <div style={{ fontSize: 16, color: 'var(--text-secondary)', margin: '8px 0 4px' }}>Session Score</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>
                {sessionScore > 80 ? '🎉 Excellent performance!' : sessionScore > 65 ? '👍 Good — keep practicing!' : '📚 Review feedback and retry'}
              </div>
              <button className="btn btn-outline" onClick={startSession}>⟳ New Session</button>
            </div>
          ) : (
            <div>
              <div className="flex-between mb-4">
                <div>
                  <span className="badge badge-purple" style={{ marginBottom: 8 }}>
                    Q {currentQ + 1} of {QUESTIONS.length}
                  </span>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                    {QUESTIONS[currentQ]}
                  </div>
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700,
                  color: timer > 120 ? '#f87171' : '#38bdf8',
                  minWidth: 70, textAlign: 'right',
                }}>
                  {fmt(timer)}
                </div>
              </div>

              <div className="progress-bar mb-4">
                <div className="progress-fill" style={{
                  width: `${((currentQ) / QUESTIONS.length) * 100}%`,
                  background: 'linear-gradient(90deg, #f472b6, #a78bfa)',
                }} />
              </div>

              <textarea
                className="input"
                placeholder="Type your answer here… (minimum 20 words)"
                value={answer}
                onChange={e => setAnswer(e.target.value)}
                style={{ marginBottom: 12 }}
                rows={4}
              />

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-primary" onClick={analyzeAnswer} disabled={analyzing}>
                  {analyzing ? '⟳ Analyzing…' : '⊕ Analyze Answer'}
                </button>
                {feedback && (
                  <button className="btn btn-outline" onClick={nextQuestion}>
                    {currentQ >= QUESTIONS.length - 1 ? '✓ Finish Session' : 'Next Question →'}
                  </button>
                )}
              </div>

              {feedback && (
                <div style={{ marginTop: 16, animation: 'fadeInUp 0.4s ease-out' }}>
                  <div className="grid-2 gap-4">
                    <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Score</div>
                      <div style={{
                        fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 800,
                        color: feedback.score > 80 ? '#34d399' : feedback.score > 65 ? '#fbbf24' : '#f87171',
                      }}>
                        {feedback.score}<span style={{ fontSize: 16 }}>/100</span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{feedback.sentiment}</div>
                    </div>
                    <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-secondary)', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Suggestions</div>
                      {feedback.suggestions.length === 0
                        ? <div style={{ fontSize: 12, color: '#34d399' }}>✓ Excellent answer!</div>
                        : feedback.suggestions.map((s, i) => (
                          <div key={i} style={{ fontSize: 11, color: '#fbbf24', marginBottom: 4 }}>• {s}</div>
                        ))}
                      {feedback.strengths.map((s, i) => (
                        <div key={i} style={{ fontSize: 11, color: '#34d399', marginBottom: 4 }}>✓ {s}</div>
                      ))}
                      {feedback.fillerWords.length > 0 && (
                        <div style={{ fontSize: 11, color: '#f87171', marginTop: 4 }}>
                          ⚠ Fillers: {feedback.fillerWords.join(', ')}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid-2 mb-6">
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Communication Skills Radar</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={SKILL_DATA}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11 }} />
              <Radar dataKey="A" stroke="#f472b6" fill="#f472b6" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        <div className="card animate-in animate-in-delay-3">
          <div className="section-title">Score Progression</div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={SCORE_HISTORY}>
              <XAxis dataKey="session" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#f472b6" strokeWidth={2.5} dot={{ fill: '#f472b6', r: 5, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
