import { useState, useEffect, useRef } from 'react'
import { ArrowRight, Zap, Shield, Database, Cpu, Globe, CheckCircle, ChevronRight, Activity, Lock, Radio } from 'lucide-react'
import { STATS, formatNumber, DATA_FEEDS } from '../data/mockData'

// Animated counter hook
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

// Floating particles in hero
function FloatingParticles() {
  const particles = useRef(
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981'][Math.floor(Math.random() * 4)],
    }))
  ).current

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
          width: `${p.size}px`, height: `${p.size}px`,
          borderRadius: '50%', background: p.color, opacity: 0.4,
          animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
          boxShadow: `0 0 ${p.size * 3}px ${p.color}60`,
        }} />
      ))}
    </div>
  )
}

// Live network pulse
function LiveProofPulse() {
  const [count, setCount] = useState(48247)
  useEffect(() => {
    const id = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3) + 1)
    }, 1200)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: '10px',
      padding: '8px 18px', borderRadius: 'var(--radius-full)',
      background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)',
      marginBottom: '16px',
    }}>
      <Radio size={13} color="#8b5cf6" style={{ animation: 'pulse-dot 1.5s ease-in-out infinite' }} />
      <span style={{ fontFamily: 'Space Mono', fontSize: '12px', color: '#8b5cf6', fontWeight: 600 }}>
        {count.toLocaleString()} ZK proofs verified today
      </span>
    </div>
  )
}

// Flow animation component
function DataFlowDiagram() {
  const nodes = [
    { id: 'device', label: 'Physical Device', sub: 'IoT Sensor', icon: Cpu, x: 5, color: '#06b6d4' },
    { id: 'ioid', label: 'IoTeX ioID', sub: 'Device Identity', icon: Lock, x: 27, color: '#3b82f6' },
    { id: 'zk', label: 'Quicksilver', sub: 'ZK Proof', icon: Shield, x: 49, color: '#8b5cf6' },
    { id: 'storage', label: '0G Storage', sub: 'Decentralized', icon: Database, x: 71, color: '#a855f7' },
    { id: 'market', label: 'Marketplace', sub: 'AI Consumers', icon: Globe, x: 93, color: '#10b981' },
  ]

  return (
    <div style={{ position: 'relative', width: '100%', padding: '40px 0' }}>
      {/* Connection lines */}
      <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible' }} viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="flowGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="flowGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="flowGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="flowGrad4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        {[
          { url: 'url(#flowGrad1)', x1: 8, x2: 25 },
          { url: 'url(#flowGrad2)', x1: 30, x2: 47 },
          { url: 'url(#flowGrad3)', x1: 52, x2: 69 },
          { url: 'url(#flowGrad4)', x1: 74, x2: 91 },
        ].map((line, i) => (
          <line key={i} x1={`${line.x1}%`} y1="50%" x2={`${line.x2}%`} y2="50%"
            stroke={line.url} strokeWidth="0.5" strokeDasharray="3,2"
            style={{ animation: `flow 2s linear ${i * 0.3}s infinite` }}
          />
        ))}
      </svg>

      {/* Nodes */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        {nodes.map((node, i) => {
          const Icon = node.icon
          return (
            <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', animation: `fadeInUp 0.5s ease ${i * 0.1}s both` }}>
              <div style={{
                width: 64, height: 64, borderRadius: '16px',
                background: `${node.color}15`,
                border: `2px solid ${node.color}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 20px ${node.color}25`,
                transition: 'var(--transition)',
              }}>
                <Icon size={26} color={node.color} />
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>{node.label}</div>
                <div style={{ fontSize: '11px', color: node.color, marginTop: '2px' }}>{node.sub}</div>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        @keyframes flow {
          0%   { stroke-dashoffset: 20; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  )
}

// Stats section
function StatsSection() {
  const ref = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const devices = useCounter(STATS.totalDevices, 2000, visible)
  const payouts = useCounter(STATS.totalPayout, 2000, visible)
  const subscribers = useCounter(STATS.activeSubscribers, 2000, visible)
  const countries = useCounter(STATS.countries, 1500, visible)

  const stats = [
    { value: formatNumber(devices), label: 'Registered Devices', color: '#06b6d4' },
    { value: `$${formatNumber(payouts)}`, label: 'Total Payouts', color: '#10b981' },
    { value: formatNumber(subscribers), label: 'Active Subscribers', color: '#8b5cf6' },
    { value: `${countries}+`, label: 'Countries', color: '#f59e0b' },
  ]

  return (
    <div ref={ref} style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '48px 0',
    }}>
      <div className="container">
        <div className="grid-4">
          {stats.map((stat, i) => (
            <div key={i} style={{ textAlign: 'center', animation: visible ? `fadeInUp 0.5s ease ${i * 0.1}s both` : 'none' }}>
              <div style={{
                fontFamily: 'Space Grotesk', fontSize: '40px', fontWeight: 700,
                color: stat.color, marginBottom: '4px',
                filter: `drop-shadow(0 0 10px ${stat.color}40)`,
              }}>
                {stat.value}
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '14px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// How it works
function HowItWorks() {
  const steps = [
    {
      num: '01',
      icon: Cpu,
      title: 'Register Your Device',
      description: 'Connect any IoT sensor — weather station, camera, air quality monitor — and register it on-chain using IoTeX\'s ioID protocol. Your device gets a permanent, verifiable identity.',
      color: '#06b6d4',
      badge: 'IoTeX ioID',
    },
    {
      num: '02',
      icon: Shield,
      title: 'ZK-Verify Your Data',
      description: 'Every data batch is automatically verified using Quicksilver zero-knowledge proofs. Consumers can cryptographically prove your data is authentic — without exposing the raw source.',
      color: '#8b5cf6',
      badge: 'Quicksilver ZK',
    },
    {
      num: '03',
      icon: Database,
      title: 'Store on 0G Network',
      description: 'Verified data is stored on 0G\'s decentralized, AI-native storage layer with infinitely scalable Data Availability. Your data becomes instantly queryable for AI model training.',
      color: '#a855f7',
      badge: '0G Storage',
    },
    {
      num: '04',
      icon: Zap,
      title: 'Earn NEURAL Tokens',
      description: 'AI developers subscribe to your data feed and pay in USDC. You earn automatically based on data quality, uptime, and subscriber count. No intermediaries, no gatekeepers.',
      color: '#10b981',
      badge: 'Auto-Payout',
    },
  ]

  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="section-label">
            <Activity size={12} />
            How It Works
          </div>
          <h2 style={{ fontSize: '44px', fontFamily: 'Space Grotesk', fontWeight: 700, marginBottom: '16px' }}>
            From Physical World<br />to <span className="text-gradient">AI Training</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '520px', margin: '0 auto' }}>
            Four steps to turn real-world sensor data into a verified, monetizable AI dataset.
          </p>
        </div>
        <div className="grid-2" style={{ gap: '20px' }}>
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={i} className="card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: '14px',
                    background: `${step.color}15`, border: `1px solid ${step.color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={24} color={step.color} />
                  </div>
                  <span style={{
                    fontFamily: 'Space Mono', fontSize: '13px', fontWeight: 700,
                    color: step.color, opacity: 0.6
                  }}>
                    {step.num}
                  </span>
                </div>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '5px',
                  padding: '3px 10px', borderRadius: 'var(--radius-full)',
                  background: `${step.color}12`, border: `1px solid ${step.color}25`,
                  fontSize: '11px', fontWeight: 600, color: step.color, marginBottom: '12px',
                }}>
                  {step.badge}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>{step.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7' }}>{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Tech stack
function TechStack() {
  return (
    <section className="section-sm" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div className="section-label"><Globe size={12} />Powered By</div>
          <h2 style={{ fontSize: '36px', fontWeight: 700 }}>
            Built on the <span className="text-gradient">Best Infrastructure</span>
          </h2>
        </div>

        <div className="grid-2" style={{ gap: '24px' }}>
          {/* IoTeX card */}
          <div className="card" style={{ padding: '36px', borderColor: 'rgba(59,130,246,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '14px',
                background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px', fontWeight: 800, color: '#3b82f6', fontFamily: 'Space Grotesk'
              }}>Io</div>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: 700 }}>IoTeX</h3>
                <div style={{ color: 'var(--accent-blue)', fontSize: '13px' }}>DePIN Layer 1 Blockchain</div>
              </div>
            </div>
            {[
              { label: 'ioID', desc: 'On-chain device identity — register any physical device permanently' },
              { label: 'Quicksilver', desc: 'ZK-proof toolkit for verifying real-world data is authentic' },
              { label: 'IoTeX L1', desc: 'Fast, EVM-compatible chain optimized for machine economies' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <CheckCircle size={16} color="var(--accent-blue)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600 }}>{item.label}</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}> — {item.desc}</span>
                </div>
              </div>
            ))}
            <a href="https://docs.iotex.io" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ textDecoration: 'none', marginTop: '8px' }}
            >
              Read IoTeX Docs <ChevronRight size={14} />
            </a>
          </div>

          {/* 0G card */}
          <div className="card" style={{ padding: '36px', borderColor: 'rgba(139,92,246,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '14px',
                background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '22px', fontWeight: 800, color: '#8b5cf6', fontFamily: 'Space Grotesk'
              }}>0G</div>
              <div>
                <h3 style={{ fontSize: '22px', fontWeight: 700 }}>0G Network</h3>
                <div style={{ color: 'var(--accent-purple)', fontSize: '13px' }}>Modular AI-Native Infrastructure</div>
              </div>
            </div>
            {[
              { label: '0G DA', desc: 'Infinitely scalable Data Availability layer for massive AI datasets' },
              { label: '0G Storage', desc: 'Decentralized, high-throughput storage for real-world data streams' },
              { label: '0G Consensus', desc: 'Trustless verification of data provenance and model outputs' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'flex-start' }}>
                <CheckCircle size={16} color="var(--accent-purple)" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div>
                  <span style={{ color: 'var(--text-primary)', fontSize: '14px', fontWeight: 600 }}>{item.label}</span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '14px' }}> — {item.desc}</span>
                </div>
              </div>
            ))}
            <a href="https://docs.0g.ai" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
              style={{ textDecoration: 'none', marginTop: '8px' }}
            >
              Read 0G Docs <ChevronRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Feed preview
function FeaturedFeeds({ navigate }) {
  const featured = DATA_FEEDS.slice(0, 3)
  return (
    <section className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="section-label"><Database size={12} />Live Data Feeds</div>
            <h2 style={{ fontSize: '36px', fontWeight: 700 }}>
              Featured <span className="text-gradient">Verified Feeds</span>
            </h2>
          </div>
          <button className="btn btn-secondary" onClick={() => navigate('marketplace')}>
            View All Feeds <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid-3">
          {featured.map(feed => (
            <div key={feed.id} className="card" style={{ cursor: 'pointer' }} onClick={() => navigate('marketplace')}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    padding: '3px 10px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
                    fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', marginBottom: '10px',
                  }}>
                    {feed.category.charAt(0).toUpperCase() + feed.category.slice(1).replace('-', ' ')}
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{feed.name}</h3>
                  <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>📍 {feed.location}</div>
                </div>
                {feed.verified && (
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '4px 8px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                    fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)', flexShrink: 0,
                  }}>
                    <Shield size={10} /> ZK Verified
                  </div>
                )}
              </div>

              <p style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px' }}>
                {feed.description.substring(0, 100)}...
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'Space Grotesk', fontSize: '22px', fontWeight: 700, color: 'var(--accent-blue)' }}>
                    ${feed.price}
                    <span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--text-muted)', marginLeft: '4px' }}>/ mo</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {feed.subscribers} subscribers · {feed.frequency} updates
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div className="status-dot active" />
                  <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>Live</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA
function CTASection({ navigate }) {
  return (
    <section style={{ padding: '96px 0' }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.08) 100%)',
          border: '1px solid rgba(59,130,246,0.15)',
          borderRadius: '32px',
          padding: '72px 48px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div className="glow-orb glow-orb-blue" style={{ width: '400px', height: '400px', top: '-150px', left: '-100px', opacity: 0.4 }} />
          <div className="glow-orb glow-orb-purple" style={{ width: '300px', height: '300px', bottom: '-100px', right: '-50px', opacity: 0.3 }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div className="section-label" style={{ display: 'inline-flex', margin: '0 auto 20px' }}>
              <Zap size={12} />
              Get Started Today
            </div>
            <h2 style={{ fontSize: '52px', fontWeight: 800, marginBottom: '20px', lineHeight: '1.15' }}>
              Your Data Is <span className="text-gradient">Worth More</span><br />Than You Think
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px' }}>
              Join 8,000+ device owners earning passive income from verified real-world data. AI companies are waiting.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button id="cta-provide-data" className="btn btn-primary btn-lg" onClick={() => navigate('provider')}>
                Register Your Device <ArrowRight size={18} />
              </button>
              <button id="cta-browse-data" className="btn btn-secondary btn-lg" onClick={() => navigate('marketplace')}>
                Browse Marketplace
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Landing({ navigate }) {
  return (
    <div>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '72px', position: 'relative', overflow: 'hidden' }} className="bg-grid">
        {/* Background orbs */}
        <div className="glow-orb glow-orb-blue" style={{ width: '600px', height: '600px', top: '-100px', left: '-200px' }} />
        <div className="glow-orb glow-orb-purple" style={{ width: '500px', height: '500px', bottom: '-200px', right: '-100px' }} />
        <div className="glow-orb glow-orb-cyan" style={{ width: '300px', height: '300px', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }} />
        <FloatingParticles />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '60px', paddingBottom: '60px' }}>
          {/* Badge */}
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px', borderRadius: 'var(--radius-full)',
              background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
              fontSize: '13px', fontWeight: 600, color: 'var(--accent-green)',
            }}>
              <div className="status-dot active" style={{ width: 6, height: 6 }} />
              Built for Crypto's Got Talent Season 2 · IoTeX + 0G
            </div>
          </div>

          {/* Live pulse */}
          <div style={{ textAlign: 'center', marginBottom: '12px' }}>
            <LiveProofPulse />
          </div>

          {/* Headline */}
          <h1 style={{ fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 800, textAlign: 'center', lineHeight: '1.1', marginBottom: '24px', fontFamily: 'Space Grotesk' }}>
            The Airbnb for<br />
            <span className="text-gradient">Verified Machine Data</span>
          </h1>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 'clamp(16px, 2vw, 20px)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: '1.7' }}>
            Physical devices contribute ZK-verified real-world data for AI training — and get paid for it. Powered by IoTeX ioID and 0G Network.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}>
            <button id="hero-register-device" className="btn btn-primary btn-lg" onClick={() => navigate('provider')}>
              Register a Device <ArrowRight size={18} />
            </button>
            <button id="hero-browse-marketplace" className="btn btn-secondary btn-lg" onClick={() => navigate('marketplace')}>
              Browse Marketplace
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '72px' }}>
            {[
              { label: 'ZK Verified Data', icon: Shield, color: '#10b981' },
              { label: 'IoTeX ioID', icon: Lock, color: '#3b82f6' },
              { label: '0G Storage', icon: Database, color: '#8b5cf6' },
              { label: 'EVM Compatible', icon: Globe, color: '#06b6d4' },
            ].map(badge => {
              const Icon = badge.icon
              return (
                <div key={badge.label} style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 14px', borderRadius: 'var(--radius-full)',
                  background: `${badge.color}0a`, border: `1px solid ${badge.color}25`,
                  fontSize: '13px', fontWeight: 500, color: badge.color,
                }}>
                  <Icon size={13} />
                  {badge.label}
                </div>
              )
            })}
          </div>

          {/* Data flow */}
          <div style={{
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: '24px', padding: '32px 40px',
            maxWidth: '840px', margin: '0 auto',
          }}>
            <div style={{ textAlign: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'Space Mono', letterSpacing: '0.05em' }}>
                DATA FLOW ARCHITECTURE
              </span>
            </div>
            <DataFlowDiagram />
          </div>
        </div>
      </section>

      <StatsSection />
      <HowItWorks />
      <TechStack />

      {/* Hackathon Partners */}
      <section style={{ padding: '48px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '12px' }}>
              HACKATHON PARTNERS & TECHNOLOGY
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '48px', flexWrap: 'wrap', opacity: 0.7 }}>
            {[
              { name: 'IoTeX', color: '#3b82f6', size: '24px' },
              { name: '0G Network', color: '#8b5cf6', size: '22px' },
              { name: 'Quicksilver', color: '#06b6d4', size: '20px' },
              { name: 'ioID', color: '#10b981', size: '20px' },
              { name: 'DePINscan', color: '#f59e0b', size: '20px' },
            ].map(p => (
              <div key={p.name} style={{ fontFamily: 'Space Grotesk', fontSize: p.size, fontWeight: 700, color: p.color, opacity: 0.8, transition: 'var(--transition)' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '1'}
                onMouseLeave={e => e.currentTarget.style.opacity = '0.8'}
              >
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeaturedFeeds navigate={navigate} />
      <CTASection navigate={navigate} />
    </div>
  )
}
