import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Medical from './pages/Medical'
import Documents from './pages/Documents'
import ECommerce from './pages/ECommerce'
import Interview from './pages/Interview'
import Analytics from './pages/Analytics'
import Security from './pages/Security'
import LMS from './pages/LMS'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <Router>
      <div className="noise-overlay" />
      <div className="grid-bg" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="app-layout">
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
        <div className="main-content">
          <Header onMenuClick={() => setSidebarOpen(o => !o)} />
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/medical" element={<Medical />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/ecommerce" element={<ECommerce />} />
            <Route path="/interview" element={<Interview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/security" element={<Security />} />
            <Route path="/lms" element={<LMS />} />
          </Routes>
        </div>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          className: 'toast',
          style: {
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-glow)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '13px'
          }
        }}
      />
    </Router>
  )
}
