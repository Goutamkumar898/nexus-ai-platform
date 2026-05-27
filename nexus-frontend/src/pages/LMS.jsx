import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from 'recharts'
import { StatCard, CircleProgress, AIProcessingCard } from '../components/AnimatedCard'

const COURSES = [
  { id: 1, title: 'Machine Learning Fundamentals', progress: 68, risk: 'LOW', topics: 12, icon: '◈' },
  { id: 2, title: 'Data Structures & Algorithms', progress: 42, risk: 'MEDIUM', topics: 18, icon: '◉' },
  { id: 3, title: 'Cloud Architecture', progress: 91, risk: 'LOW', topics: 10, icon: '◎' },
  { id: 4, title: 'Deep Learning with PyTorch', progress: 15, risk: 'HIGH', topics: 22, icon: '⊕' },
]

const KNOWLEDGE_GAPS = [
  { topic: 'Neural Networks', mastery: 82 },
  { topic: 'Backpropagation', mastery: 54 },
  { topic: 'CNNs', mastery: 71 },
  { topic: 'RNNs', mastery: 38 },
  { topic: 'Transformers', mastery: 29 },
  { topic: 'Optimization', mastery: 65 },
]

const QUIZ_QUESTIONS = [
  {
    q: 'Which activation function is most commonly used in hidden layers of deep neural networks?',
    options: ['Sigmoid', 'Tanh', 'ReLU', 'Softmax'],
    correct: 2,
    explanation: 'ReLU (Rectified Linear Unit) is preferred because it avoids the vanishing gradient problem and is computationally efficient.',
  },
  {
    q: 'What does "backpropagation" compute in neural network training?',
    options: ['Forward pass outputs', 'Loss function values', 'Gradients of the loss', 'Activation functions'],
    correct: 2,
    explanation: 'Backpropagation computes gradients of the loss function with respect to each weight using the chain rule.',
  },
  {
    q: 'Which layer type is primarily used in Convolutional Neural Networks for image recognition?',
    options: ['Dense layers', 'Convolutional layers', 'Recurrent layers', 'Attention layers'],
    correct: 1,
    explanation: 'Convolutional layers detect local spatial patterns using learned filters, making them ideal for image data.',
  },
]

const LEARNER_PROGRESS = [
  { week: 'W1', score: 45 }, { week: 'W2', score: 52 },
  { week: 'W3', score: 61 }, { week: 'W4', score: 58 },
  { week: 'W5', score: 69 }, { week: 'W6', score: 74 },
  { week: 'W7', score: 82 },
]

const AI_STEPS = ['Analyzing knowledge gaps', 'Mapping learning graph', 'Generating quiz questions', 'Computing difficulty level', 'Personalizing path']

export default function LMS() {
  const [quizIdx, setQuizIdx] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answered, setAnswered] = useState(false)
  const [quizScore, setQuizScore] = useState(0)
  const [quizDone, setQuizDone] = useState(false)
  const [generatingPath, setGeneratingPath] = useState(false)
  const [pathGenerated, setPathGenerated] = useState(false)

  const handleAnswer = (idx) => {
    if (answered) return
    setSelected(idx)
    setAnswered(true)
    if (idx === QUIZ_QUESTIONS[quizIdx].correct) {
      setQuizScore(s => s + 1)
      toast.success('Correct! +1 point')
    } else {
      toast.error('Incorrect. Check the explanation.')
    }
  }

  const nextQ = () => {
    if (quizIdx >= QUIZ_QUESTIONS.length - 1) {
      setQuizDone(true)
    } else {
      setQuizIdx(q => q + 1)
      setSelected(null)
      setAnswered(false)
    }
  }

  const resetQuiz = () => {
    setQuizIdx(0); setSelected(null); setAnswered(false)
    setQuizScore(0); setQuizDone(false)
  }

  const generatePath = async () => {
    setGeneratingPath(true)
    await new Promise(r => setTimeout(r, 2500))
    setGeneratingPath(false)
    setPathGenerated(true)
    toast.success('Learning path personalized!')
  }

  const riskColor = { LOW: '#34d399', MEDIUM: '#fbbf24', HIGH: '#f87171' }

  return (
    <div>
      <div className="grid-4 mb-6 animate-in">
        <StatCard value="4,201" label="Active Learners" color="#fb923c" trend={31} />
        <StatCard value="76.8%" label="Avg Completion" color="#38bdf8" trend={8} />
        <StatCard value="142" label="Courses Active" color="#34d399" trend={12} />
        <StatCard value="3.4%" label="Dropout Rate" color="#f87171" trend={-22} />
      </div>

      <div className="grid-2 mb-6">
        {/* My Courses */}
        <div className="card animate-in animate-in-delay-1">
          <div className="flex-between mb-4">
            <div className="section-title" style={{ margin: 0 }}>My Learning Paths</div>
            <button className="btn btn-outline" onClick={generatePath} disabled={generatingPath} style={{ fontSize: 11, padding: '5px 12px' }}>
              {generatingPath ? '⟳ Generating…' : '⊕ AI Personalize'}
            </button>
          </div>
          {generatingPath && <AIProcessingCard title="Personalizing your path" steps={AI_STEPS} color="#fb923c" />}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {COURSES.map((c, i) => (
              <div key={i} style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: 'var(--bg-secondary)',
                border: `1px solid ${pathGenerated && c.risk === 'HIGH' ? 'rgba(248,113,113,0.3)' : 'var(--border)'}`,
                transition: 'all 0.3s',
                animation: `fadeInLeft 0.3s ease-out ${i * 0.08}s both`,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 16, color: riskColor[c.risk] }}>{c.icon}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>{c.title}</span>
                  </div>
                  <span className={`badge badge-${c.risk === 'LOW' ? 'green' : c.risk === 'MEDIUM' ? 'amber' : 'red'}`} style={{ fontSize: 10 }}>
                    {c.risk}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="progress-bar" style={{ flex: 1 }}>
                    <div className="progress-fill" style={{
                      width: `${c.progress}%`,
                      background: `linear-gradient(90deg, #fb923c, #fbbf24)`,
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: '#fb923c', minWidth: 32 }}>{c.progress}%</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.topics} topics</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Gap Radar */}
        <div className="card animate-in animate-in-delay-2">
          <div className="section-title">Knowledge Gap Analysis</div>
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={KNOWLEDGE_GAPS}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="topic" tick={{ fill: '#475569', fontSize: 10 }} />
              <Radar dataKey="mastery" stroke="#fb923c" fill="#fb923c" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
          <div style={{ marginTop: 12 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Weakest Topics → Focus Here</div>
            {KNOWLEDGE_GAPS.filter(g => g.mastery < 50).map((g, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6,
                padding: '6px 10px', borderRadius: 6, background: 'rgba(248,113,113,0.06)',
                border: '1px solid rgba(248,113,113,0.15)',
              }}>
                <span style={{ fontSize: 12, color: '#f87171', flex: 1 }}>⚠ {g.topic}</span>
                <span style={{ fontSize: 11, color: '#f87171', fontWeight: 600 }}>{g.mastery}% mastery</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Adaptive Quiz */}
      <div className="card mb-6 animate-in animate-in-delay-3">
        <div className="flex-between mb-4">
          <div className="section-title" style={{ margin: 0 }}>AI-Generated Adaptive Quiz</div>
          <span className="badge badge-amber">⚡ Difficulty: Adaptive</span>
        </div>

        {quizDone ? (
          <div style={{ textAlign: 'center', padding: '24px 0', animation: 'fadeInUp 0.4s ease-out' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 64, fontWeight: 800,
              color: quizScore === 3 ? '#34d399' : quizScore >= 2 ? '#fbbf24' : '#f87171',
            }}>
              {quizScore}/{QUIZ_QUESTIONS.length}
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 20 }}>
              {quizScore === 3 ? '🎉 Perfect score!' : quizScore >= 2 ? '👍 Good job!' : '📚 Keep practicing!'}
            </div>
            <button className="btn btn-outline" onClick={resetQuiz}>⟳ Retake Quiz</button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: 12, color: 'var(--text-muted)' }}>
              <span>Question {quizIdx + 1} of {QUIZ_QUESTIONS.length}</span>
              <span>Score: {quizScore}</span>
            </div>
            <div className="progress-bar mb-4">
              <div className="progress-fill" style={{
                width: `${(quizIdx / QUIZ_QUESTIONS.length) * 100}%`,
                background: 'linear-gradient(90deg, #fb923c, #fbbf24)',
              }} />
            </div>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600,
              color: 'var(--text-primary)', marginBottom: 16, lineHeight: 1.5,
            }}>
              {QUIZ_QUESTIONS[quizIdx].q}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              {QUIZ_QUESTIONS[quizIdx].options.map((opt, i) => {
                let bg = 'var(--bg-secondary)', border = 'var(--border)', color = 'var(--text-secondary)'
                if (answered) {
                  if (i === QUIZ_QUESTIONS[quizIdx].correct) { bg = 'rgba(52,211,153,0.1)'; border = 'rgba(52,211,153,0.4)'; color = '#34d399' }
                  else if (i === selected) { bg = 'rgba(248,113,113,0.1)'; border = 'rgba(248,113,113,0.4)'; color = '#f87171' }
                } else if (selected === i) {
                  bg = 'rgba(251,191,36,0.08)'; border = 'rgba(251,191,36,0.3)'
                }
                return (
                  <button key={i} onClick={() => handleAnswer(i)} style={{
                    padding: '12px 16px', borderRadius: 8, textAlign: 'left',
                    background: bg, border: `1px solid ${border}`, color,
                    fontSize: 13, cursor: answered ? 'default' : 'pointer',
                    transition: 'all 0.2s', fontFamily: 'var(--font-body)',
                  }}>
                    <span style={{ fontWeight: 600, marginRight: 8 }}>{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </button>
                )
              })}
            </div>
            {answered && (
              <div style={{
                padding: '10px 14px', borderRadius: 8,
                background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.2)',
                fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12,
                animation: 'fadeInUp 0.3s ease-out',
              }}>
                💡 <strong style={{ color: '#38bdf8' }}>Explanation: </strong>
                {QUIZ_QUESTIONS[quizIdx].explanation}
              </div>
            )}
            {answered && (
              <button className="btn btn-primary" onClick={nextQ}>
                {quizIdx >= QUIZ_QUESTIONS.length - 1 ? '✓ See Results' : 'Next Question →'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="grid-2 mb-6">
        <div className="card animate-in animate-in-delay-4">
          <div className="section-title">Weekly Score Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={LEARNER_PROGRESS}>
              <XAxis dataKey="week" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[30, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="#fb923c" strokeWidth={2.5} dot={{ fill: '#fb923c', r: 5, strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card animate-in animate-in-delay-4">
          <div className="section-title">Topic Mastery</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={KNOWLEDGE_GAPS} layout="vertical" barCategoryGap="20%">
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <YAxis type="category" dataKey="topic" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} width={80} />
              <Tooltip formatter={v => [`${v}%`, 'Mastery']} contentStyle={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="mastery" radius={[0, 4, 4, 0]}
                fill="#fb923c"
                opacity={0.85}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
