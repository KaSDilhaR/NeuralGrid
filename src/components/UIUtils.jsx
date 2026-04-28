import { useEffect, useRef, useState } from 'react'

// Toast notification system
let toastListeners = []
export function showToast(message, type = 'success') {
  toastListeners.forEach(fn => fn({ message, type, id: Date.now() }))
}

export function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const fn = (toast) => {
      setToasts(prev => [...prev, toast])
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== toast.id)), 3500)
    }
    toastListeners.push(fn)
    return () => { toastListeners = toastListeners.filter(l => l !== fn) }
  }, [])

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      zIndex: 'var(--z-toast)', display: 'flex', flexDirection: 'column', gap: '10px',
    }}>
      {toasts.map(toast => (
        <div key={toast.id} style={{
          background: toast.type === 'success' ? 'rgba(16,185,129,0.1)' : toast.type === 'error' ? 'rgba(239,68,68,0.1)' : 'rgba(59,130,246,0.1)',
          border: `1px solid ${toast.type === 'success' ? 'rgba(16,185,129,0.3)' : toast.type === 'error' ? 'rgba(239,68,68,0.3)' : 'rgba(59,130,246,0.3)'}`,
          borderRadius: 'var(--radius-md)',
          padding: '14px 20px',
          color: toast.type === 'success' ? 'var(--accent-green)' : toast.type === 'error' ? 'var(--accent-red)' : 'var(--accent-blue)',
          fontSize: '14px', fontWeight: 500,
          backdropFilter: 'blur(12px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          animation: 'fadeInUp 0.3s ease',
          display: 'flex', alignItems: 'center', gap: '10px',
          minWidth: '260px', maxWidth: '380px',
        }}>
          <span style={{ fontSize: '16px' }}>{toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'}</span>
          {toast.message}
        </div>
      ))}
    </div>
  )
}

// Animated number counter
export function AnimatedCounter({ value, suffix = '', prefix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [started])

  useEffect(() => {
    if (!started) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * value))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, value, duration])

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>
}

// Scroll reveal hook
export function useScrollReveal(threshold = 0.15) {
  const ref = useRef()
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}

// Ticker item generator
const TICKER_EVENTS = [
  { type: 'subscribe', text: 'anonymous subscribed to Tokyo Urban Climate Array', time: '2s ago', color: '#10b981' },
  { type: 'proof',    text: 'ZK proof verified for Shanghai Port Sensor Grid',    time: '5s ago', color: '#8b5cf6' },
  { type: 'earn',     text: 'MetSense Labs earned $0.14 USDC',                    time: '8s ago', color: '#06b6d4' },
  { type: 'register', text: 'New device registered via IoTeX ioID in Berlin',     time: '12s ago', color: '#3b82f6' },
  { type: 'subscribe', text: 'AI startup subscribed to NYC Traffic Intelligence', time: '15s ago', color: '#10b981' },
  { type: 'proof',    text: 'ZK proof verified for Berlin Air Quality Network',   time: '18s ago', color: '#8b5cf6' },
  { type: 'earn',     text: 'CleanAir DAO earned $0.22 USDC',                     time: '21s ago', color: '#06b6d4' },
  { type: 'register', text: 'New device registered via IoTeX ioID in Houston',    time: '25s ago', color: '#3b82f6' },
  { type: 'data',     text: '4.2M data points stored on 0G Network',              time: '28s ago', color: '#f59e0b' },
  { type: 'subscribe', text: 'Research lab subscribed to Punjab Crop Intelligence', time: '31s ago', color: '#10b981' },
  { type: 'proof',    text: 'ZK proof verified for Texas Wind Farm Telemetry',    time: '35s ago', color: '#8b5cf6' },
  { type: 'data',     text: '120M industrial data points queried this hour',      time: '38s ago', color: '#f59e0b' },
]

const TYPE_ICONS = {
  subscribe: '🔔',
  proof:     '🔐',
  earn:      '💰',
  register:  '📡',
  data:      '🗄️',
}

export function LiveTicker() {
  const [items, setItems] = useState(TICKER_EVENTS)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(() => {
      setItems(prev => {
        const newItem = {
          ...TICKER_EVENTS[Math.floor(Math.random() * TICKER_EVENTS.length)],
          time: 'just now',
        }
        return [newItem, ...prev.slice(0, 11)]
      })
    }, 2500)
    return () => clearInterval(interval)
  }, [isPaused])

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        maxHeight: '280px',
      }}
    >
      <div style={{
        padding: '12px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        <div className="status-dot active" />
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Live Network Activity
        </span>
        <span style={{
          marginLeft: 'auto', fontSize: '11px',
          background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
          color: 'var(--accent-green)', padding: '2px 8px', borderRadius: 'var(--radius-full)',
          fontWeight: 600,
        }}>LIVE</span>
      </div>
      <div style={{ overflowY: 'auto', maxHeight: '240px' }}>
        {items.map((item, i) => (
          <div key={`${item.text}-${i}`} style={{
            display: 'flex', alignItems: 'flex-start', gap: '10px',
            padding: '10px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.03)',
            animation: i === 0 ? 'fadeInUp 0.3s ease' : 'none',
            opacity: Math.max(0.3, 1 - i * 0.07),
            transition: 'opacity 0.3s',
          }}>
            <span style={{ fontSize: '14px', flexShrink: 0 }}>{TYPE_ICONS[item.type]}</span>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)', flex: 1, lineHeight: '1.5' }}>
              <span style={{ color: item.color, fontWeight: 500 }}>
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
              </span>{' '}
              {item.text}
            </span>
            <span style={{ fontSize: '10px', color: 'var(--text-muted)', flexShrink: 0, marginTop: '1px' }}>{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// World map with device dots
export function WorldMap({ feeds }) {
  // Approximate SVG positions from lat/lng (simple Mercator-like mapping)
  const toSVG = (lat, lng, w = 800, h = 400) => {
    const x = ((lng + 180) / 360) * w
    const y = ((90 - lat) / 180) * h
    return { x, y }
  }

  const deviceDots = feeds.map(f => ({ ...toSVG(f.lat, f.lng), feed: f }))

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <svg
        viewBox="0 0 800 400"
        style={{ width: '100%', height: 'auto', opacity: 0.9 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* World map background using simplified continent shapes */}
        <rect width="800" height="400" fill="rgba(13,20,36,0.5)" rx="12" />

        {/* Grid lines */}
        {[0,1,2,3,4].map(i => (
          <line key={`h${i}`} x1="0" y1={i*100} x2="800" y2={i*100} stroke="rgba(59,130,246,0.06)" strokeWidth="0.5" />
        ))}
        {[0,1,2,3,4,5,6,7].map(i => (
          <line key={`v${i}`} x1={i*100} y1="0" x2={i*100} y2="400" stroke="rgba(59,130,246,0.06)" strokeWidth="0.5" />
        ))}

        {/* Equator */}
        <line x1="0" y1="200" x2="800" y2="200" stroke="rgba(59,130,246,0.12)" strokeWidth="1" strokeDasharray="4,6" />

        {/* Simplified continent outlines */}
        {/* North America */}
        <path d="M 80,60 L 220,60 L 240,100 L 220,180 L 180,220 L 140,240 L 100,200 L 60,160 L 70,100 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* South America */}
        <path d="M 160,240 L 210,240 L 230,280 L 210,340 L 180,370 L 155,350 L 145,300 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* Europe */}
        <path d="M 370,60 L 450,60 L 460,100 L 440,130 L 400,140 L 370,120 L 360,90 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* Africa */}
        <path d="M 380,140 L 450,140 L 470,180 L 460,260 L 430,310 L 400,300 L 370,240 L 365,180 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* Asia */}
        <path d="M 450,50 L 680,50 L 700,80 L 720,120 L 680,160 L 600,180 L 520,160 L 460,130 L 445,90 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* India */}
        <path d="M 560,160 L 600,160 L 600,220 L 575,240 L 550,210 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        {/* Australia */}
        <path d="M 620,240 L 720,240 L 740,270 L 720,310 L 660,320 L 620,290 Z"
          fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />

        {/* Connection lines between dots */}
        {deviceDots.map((dot, i) =>
          deviceDots.slice(i + 1, i + 3).map((dot2, j) => (
            <line
              key={`line-${i}-${j}`}
              x1={dot.x} y1={dot.y} x2={dot2.x} y2={dot2.y}
              stroke="rgba(59,130,246,0.12)" strokeWidth="0.5"
              strokeDasharray="3,4"
            />
          ))
        )}

        {/* Device dots */}
        {deviceDots.map((dot, i) => (
          <g key={i}>
            {/* Pulse ring */}
            <circle cx={dot.x} cy={dot.y} r="12" fill="none"
              stroke={dot.feed.verified ? 'rgba(16,185,129,0.3)' : 'rgba(59,130,246,0.3)'}
              strokeWidth="1"
              style={{ animation: `pulse-dot ${1.5 + i * 0.3}s ease-in-out infinite` }}
            />
            {/* Dot */}
            <circle cx={dot.x} cy={dot.y} r="4"
              fill={dot.feed.verified ? '#10b981' : '#3b82f6'}
              style={{ filter: `drop-shadow(0 0 4px ${dot.feed.verified ? '#10b981' : '#3b82f6'})` }}
            />
          </g>
        ))}
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', marginTop: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', boxShadow: '0 0 6px #10b981' }} />
          ZK Verified Device
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3b82f6', boxShadow: '0 0 6px #3b82f6' }} />
          Pending Verification
        </div>
      </div>
    </div>
  )
}
