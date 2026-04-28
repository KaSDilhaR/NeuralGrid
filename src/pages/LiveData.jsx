import { useState, useEffect, useRef, useCallback } from 'react'
import { Activity, Zap, Shield, Database, Cpu, Globe, Radio, Eye, Clock, TrendingUp, Wifi, ChevronRight } from 'lucide-react'
import { DATA_FEEDS, getCategoryColor, getCategoryLabel, formatNumber, STATS } from '../data/mockData'
import { WorldMap, LiveTicker } from '../components/UIUtils'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Tooltip, Filler
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler)

/* ──────────────── Utility Hooks ──────────────── */

function useRealtimeValue(initial, min, max, interval = 2000) {
  const [value, setValue] = useState(initial)
  useEffect(() => {
    const id = setInterval(() => {
      setValue(prev => {
        const delta = (Math.random() - 0.4) * (max - min) * 0.05
        return Math.min(max, Math.max(min, prev + delta))
      })
    }, interval)
    return () => clearInterval(id)
  }, [min, max, interval])
  return value
}

function useRealtimeChart(length = 30, min = 20, max = 80, interval = 1500) {
  const [data, setData] = useState(() =>
    Array.from({ length }, () => Math.random() * (max - min) + min)
  )
  useEffect(() => {
    const id = setInterval(() => {
      setData(prev => {
        const next = [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.45) * (max - min) * 0.15]
        next[next.length - 1] = Math.min(max, Math.max(min, next[next.length - 1]))
        return next
      })
    }, interval)
    return () => clearInterval(id)
  }, [length, min, max, interval])
  return data
}

/* ──────────────── Live Streaming Chart ──────────────── */

function LiveStreamChart({ title, color = '#06b6d4', unit = '', showLabels = true }) {
  const data = useRealtimeChart(40, 15, 95, 1200)

  const chartData = {
    labels: data.map((_, i) => i),
    datasets: [{
      data,
      borderColor: color,
      backgroundColor: `${color}12`,
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      borderWidth: 2,
    }]
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    scales: {
      x: { display: false },
      y: showLabels
        ? { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', font: { size: 10 }, callback: v => `${v.toFixed(0)}${unit}` } }
        : { display: false }
    },
    animation: { duration: 600, easing: 'linear' },
  }

  return (
    <div>
      {title && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>{title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div className="status-dot active" style={{ width: 5, height: 5 }} />
            <span style={{ fontSize: '11px', color: 'var(--accent-green)', fontWeight: 600 }}>LIVE</span>
          </div>
        </div>
      )}
      <div style={{ height: '120px' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}

/* ──────────────── Live Metric Card ──────────────── */

function LiveMetricCard({ label, value, unit, icon: Icon, color, pulse = false }) {
  return (
    <div className="card" style={{
      padding: '20px',
      borderColor: `${color}20`,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Subtle glow */}
      <div style={{
        position: 'absolute', top: '-20px', right: '-20px',
        width: '80px', height: '80px', borderRadius: '50%',
        background: `${color}08`, filter: 'blur(20px)',
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', position: 'relative' }}>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{label}</span>
        <div style={{
          width: 32, height: 32, borderRadius: '8px',
          background: `${color}12`, border: `1px solid ${color}25`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={15} color={color} />
        </div>
      </div>
      <div style={{
        fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 800,
        color, position: 'relative',
        animation: pulse ? 'pulse-glow 2s ease-in-out infinite' : 'none',
      }}>
        {value}
        {unit && <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '4px' }}>{unit}</span>}
      </div>
    </div>
  )
}

/* ──────────────── Device Status Table ──────────────── */

function DeviceStatusTable() {
  const feeds = DATA_FEEDS.slice(0, 6)
  const [lastPings, setLastPings] = useState(() =>
    feeds.map(() => Math.floor(Math.random() * 30) + 1)
  )

  useEffect(() => {
    const id = setInterval(() => {
      setLastPings(prev => prev.map(p => {
        if (Math.random() > 0.7) return 1
        return Math.min(p + 1, 60)
      }))
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{ overflow: 'hidden' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
        padding: '10px 16px',
        fontSize: '11px',
        fontWeight: 600,
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        borderBottom: '1px solid var(--border)',
      }}>
        <span>Device / Feed</span>
        <span>Category</span>
        <span>Status</span>
        <span>Last Ping</span>
        <span>Throughput</span>
      </div>
      {feeds.map((feed, i) => {
        const catColor = getCategoryColor(feed.category)
        const ping = lastPings[i]
        return (
          <div key={feed.id} style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
            padding: '12px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.03)',
            alignItems: 'center',
            animation: ping === 1 ? 'fadeInUp 0.3s ease' : 'none',
            transition: 'background 0.3s',
          }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '2px' }}>{feed.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'Space Mono' }}>{feed.provider}</div>
            </div>
            <span style={{
              padding: '2px 9px', borderRadius: 'var(--radius-full)',
              background: `${catColor}12`, border: `1px solid ${catColor}25`,
              fontSize: '11px', fontWeight: 600, color: catColor,
              display: 'inline-block', width: 'fit-content',
            }}>
              {getCategoryLabel(feed.category)}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div className="status-dot active" style={{ width: 6, height: 6 }} />
              <span style={{ fontSize: '12px', color: 'var(--accent-green)' }}>Active</span>
            </div>
            <span style={{
              fontSize: '12px',
              color: ping <= 3 ? 'var(--accent-green)' : ping <= 15 ? 'var(--text-secondary)' : 'var(--accent-orange)',
              fontFamily: 'Space Mono',
            }}>
              {ping}s ago
            </span>
            <span style={{
              fontSize: '12px', fontFamily: 'Space Mono',
              color: 'var(--accent-cyan)',
            }}>
              {(Math.random() * 2 + 0.5).toFixed(1)} MB/s
            </span>
          </div>
        )
      })}
    </div>
  )
}

/* ──────────────── ZK Proof Feed ──────────────── */

function ZKProofStream() {
  const [proofs, setProofs] = useState(() => generateProofs(6))

  function generateProofs(n) {
    const types = ['data_batch', 'device_auth', 'integrity', 'timestamp']
    const devices = DATA_FEEDS.map(f => f.name)
    return Array.from({ length: n }, (_, i) => ({
      id: `proof-${Date.now()}-${i}`,
      hash: `0x${Array.from({ length: 12 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`,
      type: types[Math.floor(Math.random() * types.length)],
      device: devices[Math.floor(Math.random() * devices.length)],
      time: `${Math.floor(Math.random() * 30) + 1}s ago`,
      blockNum: Math.floor(Math.random() * 50000) + 9950000,
      gasUsed: (Math.random() * 0.003 + 0.001).toFixed(4),
      status: 'verified',
    }))
  }

  useEffect(() => {
    const id = setInterval(() => {
      setProofs(prev => {
        const newProof = generateProofs(1)[0]
        newProof.time = 'just now'
        return [newProof, ...prev.slice(0, 5)]
      })
    }, 3500)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      {proofs.map((proof, i) => (
        <div key={proof.id} style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          padding: '10px 0',
          borderBottom: '1px solid rgba(255,255,255,0.04)',
          animation: i === 0 ? 'fadeInUp 0.3s ease' : 'none',
          opacity: Math.max(0.4, 1 - i * 0.12),
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: '8px', flexShrink: 0,
            background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={13} color="#8b5cf6" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>{proof.type}</span>
              <span style={{
                padding: '1px 6px', borderRadius: 'var(--radius-full)',
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                fontSize: '9px', fontWeight: 600, color: 'var(--accent-green)',
                textTransform: 'uppercase',
              }}>✓ verified</span>
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'Space Mono', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {proof.hash} · Block #{proof.blockNum.toLocaleString()}
            </div>
          </div>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', flexShrink: 0 }}>{proof.time}</span>
        </div>
      ))}
    </div>
  )
}

/* ──────────────── Network Health Ring ──────────────── */

function NetworkHealthRing({ value = 99.6, label = 'Network Uptime', color = '#10b981' }) {
  const r = 54
  const circ = 2 * Math.PI * r
  const offset = circ * (1 - value / 100)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg width="130" height="130" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="65" cy="65" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle cx="65" cy="65" r={r} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${color}50)` }}
        />
      </svg>
      <div style={{ position: 'relative', marginTop: '-85px', textAlign: 'center' }}>
        <div style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 800, color }}>{value}%</div>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>{label}</div>
      </div>
    </div>
  )
}

/* ──────────────── MAIN PAGE ──────────────── */

export default function LiveData({ navigate }) {
  const activeDevices = useRealtimeValue(STATS.totalDevices, 8100, 8400, 3000)
  const proofsToday = useRealtimeValue(48200, 48100, 48500, 2500)
  const dataStored = useRealtimeValue(2.4, 2.3, 2.6, 4000)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setElapsed(p => p + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const formatTime = (s) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0')
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0')
    const sec = String(s % 60).padStart(2, '0')
    return `${h}:${m}:${sec}`
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '40px 0 32px' }}>
        <div className="container">
          <div className="section-label"><Radio size={12} />Live Network</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '8px' }}>
                Live <span className="text-gradient">Data Explorer</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Real-time view of the NeuralGrid decentralized data network.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 16px', borderRadius: 'var(--radius-full)',
                background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
              }}>
                <div className="status-dot active" />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--accent-green)' }}>Network Online</span>
              </div>
              <div style={{
                fontFamily: 'Space Mono', fontSize: '14px', color: 'var(--accent-cyan)',
                padding: '8px 14px', borderRadius: 'var(--radius-md)',
                background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.15)',
              }}>
                <Clock size={13} style={{ marginRight: '6px', verticalAlign: 'text-bottom' }} />
                {formatTime(elapsed)}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '32px' }}>
        {/* Live metric cards */}
        <div className="grid-4" style={{ marginBottom: '28px' }}>
          <LiveMetricCard label="Active Devices" value={formatNumber(Math.round(activeDevices))} icon={Cpu} color="#3b82f6" pulse />
          <LiveMetricCard label="ZK Proofs / min" value={Math.round(proofsToday / 60).toLocaleString()} icon={Shield} color="#8b5cf6" />
          <LiveMetricCard label="Data Throughput" value={`${dataStored.toFixed(1)}`} unit="TB/hr" icon={Database} color="#06b6d4" />
          <LiveMetricCard label="Active Subscribers" value={formatNumber(STATS.activeSubscribers)} icon={Globe} color="#10b981" />
        </div>

        {/* Main grid: Map + Ticker */}
        <div className="grid-2" style={{ gap: '20px', marginBottom: '28px' }}>
          <div className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Global Device Network</h2>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{DATA_FEEDS.length} active feeds across {STATS.countries} countries</div>
              </div>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '4px 10px', borderRadius: 'var(--radius-full)',
                background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
                fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
              }}>
                <div className="status-dot active" style={{ width: 5, height: 5 }} />
                LIVE
              </div>
            </div>
            <WorldMap feeds={DATA_FEEDS} />
          </div>

          <LiveTicker />
        </div>

        {/* Live streaming charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '28px' }}>
          <div className="card" style={{ padding: '20px' }}>
            <LiveStreamChart title="Temperature (°C)" color="#f59e0b" unit="°" />
          </div>
          <div className="card" style={{ padding: '20px' }}>
            <LiveStreamChart title="Air Quality Index" color="#10b981" unit="" />
          </div>
          <div className="card" style={{ padding: '20px' }}>
            <LiveStreamChart title="Traffic Flow (veh/min)" color="#8b5cf6" unit="" />
          </div>
        </div>

        {/* Bottom grid: Device Table + ZK Proofs + Network Health */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '28px' }}>
          {/* Device Status Table */}
          <div className="card" style={{ padding: '0' }}>
            <div style={{
              padding: '20px 20px 12px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>Device Status Monitor</h2>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Real-time status of registered data feeds</div>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('marketplace')}>
                View All <ChevronRight size={13} />
              </button>
            </div>
            <DeviceStatusTable />
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* ZK Proof Stream */}
            <div className="card" style={{ padding: '20px', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <div>
                  <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '2px' }}>ZK Proof Stream</h2>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Quicksilver verifications</div>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  padding: '3px 8px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
                  fontSize: '10px', fontWeight: 600, color: '#8b5cf6',
                }}>
                  <Shield size={10} /> LIVE
                </div>
              </div>
              <ZKProofStream />
            </div>

            {/* Network Health */}
            <div className="card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '20px', textAlign: 'center' }}>Network Health</h2>
              <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                <NetworkHealthRing value={99.6} label="Uptime" color="#10b981" />
                <NetworkHealthRing value={94.2} label="ZK Valid" color="#8b5cf6" />
              </div>
            </div>
          </div>
        </div>

        {/* Infrastructure banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.06) 100%)',
          border: '1px solid rgba(59,130,246,0.12)',
          borderRadius: 'var(--radius-lg)',
          padding: '28px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '16px',
        }}>
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
            {[
              { icon: '⚡', label: 'IoTeX ioID', desc: 'Device Identity' },
              { icon: '🔐', label: 'Quicksilver', desc: 'ZK Proof Engine' },
              { icon: '🗄️', label: '0G Storage', desc: 'Data Layer' },
              { icon: '🌐', label: '0G DA', desc: 'Data Availability' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '22px' }}>{item.icon}</span>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-primary)' }}>{item.label}</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => navigate('provider')}>
            Register Your Device <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
