import { useState, useEffect, useRef } from 'react'
import { Search, Filter, Shield, MapPin, Zap, Activity, Star, Clock, Database, Users, ChevronRight, X } from 'lucide-react'
import { DATA_FEEDS, CATEGORIES, getCategoryColor, getCategoryLabel, formatNumber } from '../data/mockData'
import { showToast } from '../components/UIUtils'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement,
  LineElement, Tooltip, Filler
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler)

function generateSparkline(length = 20, min = 10, max = 100) {
  return Array.from({ length }, () => Math.random() * (max - min) + min)
}

function SparklineChart({ color }) {
  const data = useRef(generateSparkline())
  const chartData = {
    labels: data.current.map((_, i) => i),
    datasets: [{
      data: data.current,
      borderColor: color,
      backgroundColor: `${color}15`,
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
    scales: { x: { display: false }, y: { display: false } },
    animation: false,
  }
  return (
    <div style={{ height: '48px', width: '100%' }}>
      <Line data={chartData} options={options} />
    </div>
  )
}

/* Live animated sparkline for modal */
function LiveSparklineChart({ color, height = 80 }) {
  const [data, setData] = useState(() => generateSparkline(30, 20, 90))
  useEffect(() => {
    const id = setInterval(() => {
      setData(prev => {
        const next = [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.45) * 15]
        next[next.length - 1] = Math.min(95, Math.max(15, next[next.length - 1]))
        return next
      })
    }, 1200)
    return () => clearInterval(id)
  }, [])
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
    scales: { x: { display: false }, y: { display: false } },
    animation: { duration: 600, easing: 'linear' },
  }
  return (
    <div style={{ height: `${height}px`, width: '100%' }}>
      <Line data={chartData} options={options} />
    </div>
  )
}

function FeedCard({ feed, onSelect }) {
  const catColor = getCategoryColor(feed.category)
  return (
    <div className="card" style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '16px' }}
      onClick={() => onSelect(feed)}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              padding: '2px 9px', borderRadius: 'var(--radius-full)',
              background: `${catColor}12`, border: `1px solid ${catColor}25`,
              fontSize: '11px', fontWeight: 600, color: catColor,
            }}>
              {getCategoryLabel(feed.category)}
            </span>
            {feed.verified && (
              <span style={{
                display: 'flex', alignItems: 'center', gap: '3px',
                padding: '2px 8px', borderRadius: 'var(--radius-full)',
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
              }}>
                <Shield size={9} /> ZK Verified
              </span>
            )}
          </div>
          <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '3px' }}>{feed.name}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '12px' }}>
            <MapPin size={11} /> {feed.location}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0, marginLeft: '12px' }}>
          <div className="status-dot active" style={{ width: 6, height: 6 }} />
          <span style={{ fontSize: '11px', color: 'var(--accent-green)' }}>Live</span>
        </div>
      </div>

      {/* Sparkline */}
      <SparklineChart color={catColor} />

      {/* Tags */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        {feed.tags.slice(0, 3).map(tag => (
          <span key={tag} style={{
            padding: '2px 8px', borderRadius: 'var(--radius-full)',
            background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
            fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'Space Mono',
          }}>
            {tag}
          </span>
        ))}
        {feed.tags.length > 3 && (
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', padding: '2px 4px' }}>+{feed.tags.length-3}</span>
        )}
      </div>

      <div className="divider" />

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: 'Space Grotesk', fontSize: '24px', fontWeight: 700, color: 'var(--accent-blue)', lineHeight: 1 }}>
            ${feed.price}
            <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--text-muted)', marginLeft: '3px' }}>/mo</span>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Users size={11} /> {feed.subscribers} · <Clock size={11} /> {feed.frequency}
          </div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); onSelect(feed) }}>
          Subscribe
        </button>
      </div>
    </div>
  )
}

function FeedModal({ feed, onClose }) {
  const [activeTab, setActiveTab] = useState('overview')
  const [subscribeStep, setSubscribeStep] = useState(0) // 0=none, 1=confirm, 2=success

  useEffect(() => {
    if (subscribeStep === 2 && feed) {
      showToast(`Subscribed to ${feed.name}! API key generated.`)
    }
  }, [subscribeStep])

  if (!feed) return null
  const catColor = getCategoryColor(feed.category)

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'schema', label: 'Data Schema' },
    { id: 'proofs', label: 'ZK Proofs' },
  ]

  const schemaFields = {
    'weather': [
      { name: 'temperature', type: 'float64', unit: '°C', desc: 'Ambient temperature reading' },
      { name: 'humidity', type: 'float64', unit: '%', desc: 'Relative humidity percentage' },
      { name: 'pressure', type: 'float64', unit: 'hPa', desc: 'Atmospheric pressure' },
      { name: 'wind_speed', type: 'float64', unit: 'm/s', desc: 'Wind speed from anemometer' },
      { name: 'timestamp', type: 'int64', unit: 'unix_ms', desc: 'UTC millisecond timestamp' },
      { name: 'device_id', type: 'string', unit: 'ioID', desc: 'IoTeX device identity hash' },
      { name: 'zk_proof', type: 'bytes32', unit: '—', desc: 'Quicksilver verification hash' },
    ],
    'air-quality': [
      { name: 'pm25', type: 'float64', unit: 'µg/m³', desc: 'PM2.5 particulate matter' },
      { name: 'pm10', type: 'float64', unit: 'µg/m³', desc: 'PM10 particulate matter' },
      { name: 'no2', type: 'float64', unit: 'ppb', desc: 'Nitrogen dioxide concentration' },
      { name: 'o3', type: 'float64', unit: 'ppb', desc: 'Ozone concentration' },
      { name: 'aqi', type: 'uint16', unit: '—', desc: 'Computed Air Quality Index' },
      { name: 'timestamp', type: 'int64', unit: 'unix_ms', desc: 'UTC millisecond timestamp' },
      { name: 'zk_proof', type: 'bytes32', unit: '—', desc: 'Quicksilver verification hash' },
    ],
    'traffic': [
      { name: 'vehicle_count', type: 'uint32', unit: 'count', desc: 'Vehicles detected in frame' },
      { name: 'avg_speed', type: 'float64', unit: 'km/h', desc: 'Average traffic speed' },
      { name: 'congestion_index', type: 'float32', unit: '0-1', desc: 'Congestion severity score' },
      { name: 'incident_flag', type: 'bool', unit: '—', desc: 'True if incident detected' },
      { name: 'lane_data', type: 'array', unit: 'json', desc: 'Per-lane breakdown array' },
      { name: 'timestamp', type: 'int64', unit: 'unix_ms', desc: 'UTC millisecond timestamp' },
      { name: 'zk_proof', type: 'bytes32', unit: '—', desc: 'Quicksilver verification hash' },
    ],
  }

  const defaultSchema = [
    { name: 'value', type: 'float64', unit: 'varies', desc: 'Primary sensor reading' },
    { name: 'metadata', type: 'json', unit: '—', desc: 'Device metadata object' },
    { name: 'timestamp', type: 'int64', unit: 'unix_ms', desc: 'UTC millisecond timestamp' },
    { name: 'device_id', type: 'string', unit: 'ioID', desc: 'IoTeX device identity hash' },
    { name: 'zk_proof', type: 'bytes32', unit: '—', desc: 'Quicksilver verification hash' },
  ]

  const schema = schemaFields[feed.category] || defaultSchema

  const proofHistory = [
    { hash: '0x4f2a9b...3e1d', block: 9_985_421, time: '12s ago', status: 'verified', gasUsed: '0.0024' },
    { hash: '0x8c3d7f...9a2b', block: 9_985_398, time: '1m ago', status: 'verified', gasUsed: '0.0019' },
    { hash: '0xa1b5c2...7f8e', block: 9_985_374, time: '2m ago', status: 'verified', gasUsed: '0.0022' },
    { hash: '0xd4e6f3...2c1a', block: 9_985_351, time: '3m ago', status: 'verified', gasUsed: '0.0021' },
    { hash: '0xf7a8b9...5d4c', block: 9_985_329, time: '4m ago', status: 'verified', gasUsed: '0.0018' },
    { hash: '0x1e2f3a...8b7c', block: 9_985_306, time: '5m ago', status: 'verified', gasUsed: '0.0023' },
  ]

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-modal)',
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '24px', width: '100%', maxWidth: '720px',
        maxHeight: '92vh', overflowY: 'auto',
        animation: 'fadeInUp 0.25s ease',
        boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
      }} onClick={e => e.stopPropagation()}>

        {/* ── HEADER ── */}
        <div style={{ padding: '28px 28px 0', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{
                  padding: '3px 11px', borderRadius: 'var(--radius-full)',
                  background: `${catColor}15`, border: `1px solid ${catColor}30`,
                  fontSize: '12px', fontWeight: 600, color: catColor,
                }}>
                  {getCategoryLabel(feed.category)}
                </span>
                {feed.verified && (
                  <span style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    padding: '3px 10px', borderRadius: 'var(--radius-full)',
                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                    fontSize: '12px', fontWeight: 600, color: 'var(--accent-green)',
                  }}><Shield size={11} /> ZK Verified</span>
                )}
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '4px',
                  padding: '3px 8px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(16,185,129,0.06)', fontSize: '11px', color: 'var(--accent-green)',
                }}>
                  <div className="status-dot active" style={{ width: 5, height: 5 }} /> Live
                </span>
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>{feed.name}</h2>
              <div style={{ color: 'var(--text-muted)', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={12} /> {feed.location} · by <span style={{ color: 'var(--accent-blue)' }}>{feed.providerName}</span>
              </div>
            </div>
            <button onClick={onClose} style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
              borderRadius: '10px', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px',
              transition: 'var(--transition)',
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              <X size={18} />
            </button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '4px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '10px 20px', borderRadius: '12px 12px 0 0',
                  border: 'none', cursor: 'pointer',
                  fontSize: '13px', fontWeight: 600,
                  color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-muted)',
                  background: activeTab === tab.id ? 'rgba(255,255,255,0.06)' : 'transparent',
                  borderBottom: activeTab === tab.id ? `2px solid ${catColor}` : '2px solid transparent',
                  transition: 'var(--transition)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── TAB CONTENT ── */}
        <div style={{ padding: '24px 28px' }}>

          {/* === OVERVIEW TAB === */}
          {activeTab === 'overview' && (
            <>
              {/* Chart */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'Space Mono', letterSpacing: '0.04em' }}>LIVE DATA STREAM</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Last ping: {feed.lastPing}</span>
                </div>
                <div style={{ background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '16px', border: '1px solid var(--border)' }}>
                  <LiveSparklineChart color={catColor} />
                </div>
              </div>

              {/* Stats grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '24px' }}>
                {[
                  { label: 'Data Points', value: feed.dataPoints, icon: Database, color: '#06b6d4' },
                  { label: 'Subscribers', value: feed.subscribers, icon: Users, color: '#8b5cf6' },
                  { label: 'Uptime', value: `${feed.uptime}%`, icon: Activity, color: '#10b981' },
                  { label: 'Update Freq', value: feed.frequency, icon: Clock, color: '#f59e0b' },
                  { label: 'Rating', value: `⭐ ${feed.rating}/5`, icon: Star, color: '#f59e0b' },
                  { label: 'Last Ping', value: feed.lastPing, icon: Zap, color: '#3b82f6' },
                ].map(stat => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} style={{
                      background: 'var(--bg-secondary)',
                      borderRadius: 'var(--radius-md)', padding: '14px',
                      border: '1px solid var(--border)',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                        <Icon size={12} color={stat.color} />
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{stat.label}</span>
                      </div>
                      <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '17px' }}>{stat.value}</div>
                    </div>
                  )
                })}
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7', marginBottom: '20px' }}>
                {feed.description}
              </p>

              {/* Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '28px' }}>
                {feed.tags.map(tag => (
                  <span key={tag} style={{
                    padding: '4px 12px', borderRadius: 'var(--radius-full)',
                    background: `${catColor}08`, border: `1px solid ${catColor}20`,
                    fontSize: '12px', color: catColor, fontFamily: 'Space Mono',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* === DATA SCHEMA TAB === */}
          {activeTab === 'schema' && (
            <>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>Data Schema</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Each data point follows this schema. All fields are ZK-verified via Quicksilver.
                </p>
              </div>

              {/* Schema table */}
              <div style={{
                borderRadius: 'var(--radius-md)', overflow: 'hidden',
                border: '1px solid var(--border)', marginBottom: '24px',
              }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '1.5fr 1fr 0.8fr 2fr',
                  padding: '10px 16px', fontSize: '11px', fontWeight: 600,
                  color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em',
                  background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)',
                }}>
                  <span>Field</span>
                  <span>Type</span>
                  <span>Unit</span>
                  <span>Description</span>
                </div>
                {schema.map((field, i) => (
                  <div key={field.name} style={{
                    display: 'grid', gridTemplateColumns: '1.5fr 1fr 0.8fr 2fr',
                    padding: '10px 16px', alignItems: 'center',
                    borderBottom: i < schema.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                  }}>
                    <span style={{ fontFamily: 'Space Mono', fontSize: '12px', color: catColor, fontWeight: 600 }}>{field.name}</span>
                    <span style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-secondary)' }}>{field.type}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{field.unit}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{field.desc}</span>
                  </div>
                ))}
              </div>

              {/* Sample API response */}
              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>Sample API Response</div>
                <div style={{
                  background: 'rgba(0,0,0,0.5)', borderRadius: 'var(--radius-md)',
                  padding: '16px', fontFamily: 'Space Mono', fontSize: '11px',
                  color: '#94a3b8', lineHeight: '1.8', overflowX: 'auto',
                  border: '1px solid var(--border)',
                }}>
                  <span style={{ color: '#6b7280' }}>{'// GET /v1/feeds/'}{feed.id}{'/latest'}</span><br />
                  {'{'}<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"feed_id"</span>: <span style={{ color: '#06b6d4' }}>"{feed.id}"</span>,<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"device"</span>: <span style={{ color: '#06b6d4' }}>"{feed.provider}"</span>,<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"timestamp"</span>: <span style={{ color: '#10b981' }}>1712847600000</span>,<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"data"</span>: {'{ '}
                  {schema.slice(0, 3).map((f, i) => (
                    <span key={f.name}>
                      <span style={{ color: '#f59e0b' }}>"{f.name}"</span>: <span style={{ color: '#10b981' }}>{f.type.includes('float') ? '23.4' : f.type === 'bool' ? 'false' : '"..."'}</span>
                      {i < 2 ? ', ' : ''}
                    </span>
                  ))}
                  {' }'},<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"zk_proof"</span>: <span style={{ color: '#06b6d4' }}>"0x4f2a9b8c..."</span>,<br />
                  {'  '}<span style={{ color: '#8b5cf6' }}>"verified"</span>: <span style={{ color: '#10b981' }}>true</span><br />
                  {'}'}
                </div>
              </div>
            </>
          )}

          {/* === ZK PROOFS TAB === */}
          {activeTab === 'proofs' && (
            <>
              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>ZK Proof History</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Every data batch is verified via Quicksilver ZK proofs on IoTeX L1.
                </p>
              </div>

              {/* Proof verification stats */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px',
              }}>
                {[
                  { label: 'Total Proofs', value: feed.dataPoints, color: '#8b5cf6' },
                  { label: 'Verification Rate', value: '100%', color: '#10b981' },
                  { label: 'Avg Gas Used', value: '0.0021 IOTX', color: '#06b6d4' },
                ].map(s => (
                  <div key={s.label} style={{
                    background: `${s.color}08`, border: `1px solid ${s.color}20`,
                    borderRadius: 'var(--radius-md)', padding: '14px', textAlign: 'center',
                  }}>
                    <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '20px', color: s.color, marginBottom: '4px' }}>{s.value}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Proof verification progress */}
              <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                  <span>Proof Validity Chain</span>
                  <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>✓ All proofs valid — unbroken chain</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '100%', background: 'var(--gradient-green)' }} />
                </div>
              </div>

              {/* Proof list */}
              <div style={{
                borderRadius: 'var(--radius-md)', overflow: 'hidden',
                border: '1px solid var(--border)',
              }}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 0.8fr',
                  padding: '10px 16px', fontSize: '11px', fontWeight: 600,
                  color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em',
                  background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)',
                }}>
                  <span>Proof Hash</span>
                  <span>Block</span>
                  <span>Status</span>
                  <span>Time</span>
                </div>
                {proofHistory.map((proof, i) => (
                  <div key={proof.hash} style={{
                    display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 0.8fr',
                    padding: '10px 16px', alignItems: 'center',
                    borderBottom: i < proofHistory.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                  }}>
                    <span style={{ fontFamily: 'Space Mono', fontSize: '12px', color: '#8b5cf6' }}>{proof.hash}</span>
                    <span style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-secondary)' }}>#{proof.block.toLocaleString()}</span>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: '4px',
                      padding: '2px 8px', borderRadius: 'var(--radius-full)', width: 'fit-content',
                      background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                      fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)',
                    }}>
                      <Shield size={9} /> Verified
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{proof.time}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ── SUBSCRIBE CTA ── */}
          <div style={{
            background: 'linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(139,92,246,0.08) 100%)',
            borderRadius: 'var(--radius-md)',
            padding: '20px', marginTop: '28px',
            border: '1px solid rgba(59,130,246,0.15)',
          }}>
            {subscribeStep === 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'Space Grotesk', fontSize: '32px', fontWeight: 800, color: 'var(--accent-blue)' }}>
                    ${feed.price}<span style={{ fontSize: '14px', fontWeight: 400, color: 'var(--text-muted)' }}>/month</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>Pay in USDC · Cancel anytime · Full API access</div>
                </div>
                <button id={`subscribe-${feed.id}`} className="btn btn-primary" style={{ fontSize: '15px', padding: '14px 28px' }}
                  onClick={() => setSubscribeStep(1)}>
                  Subscribe Now <ChevronRight size={16} />
                </button>
              </div>
            )}

            {subscribeStep === 1 && (
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>Confirm Subscription</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px' }}>
                  You will be charged <strong style={{ color: 'var(--accent-blue)' }}>${feed.price} USDC/month</strong> for access to <strong>{feed.name}</strong>.
                </p>
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button className="btn btn-secondary" onClick={() => setSubscribeStep(0)}>Cancel</button>
                  <button className="btn btn-primary" onClick={() => setSubscribeStep(2)}>
                    <Zap size={15} /> Confirm & Pay
                  </button>
                </div>
              </div>
            )}

            {subscribeStep === 2 && (
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'rgba(16,185,129,0.12)', border: '2px solid rgba(16,185,129,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px', animation: 'pulse-glow 2s ease-in-out infinite',
                }}>
                  <Shield size={24} color="var(--accent-green)" />
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-green)', marginBottom: '6px' }}>🎉 Subscribed Successfully!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
                  You now have full API access to this feed. Data is streaming to your dashboard.
                </p>
                <div style={{
                  background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-md)', padding: '12px',
                  fontFamily: 'Space Mono', fontSize: '11px', color: '#06b6d4', marginBottom: '12px',
                }}>
                  API Key: ng_live_{feed.id}_x7a8b9c...
                </div>
                <button className="btn btn-secondary btn-sm" onClick={onClose}>Close</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Marketplace({ navigate }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('subscribers')
  const [selectedFeed, setSelectedFeed] = useState(null)

  const filtered = DATA_FEEDS
    .filter(f => {
      const matchCat = category === 'all' || f.category === category
      const matchSearch = f.name.toLowerCase().includes(search.toLowerCase()) ||
        f.location.toLowerCase().includes(search.toLowerCase()) ||
        f.tags.some(t => t.includes(search.toLowerCase()))
      return matchCat && matchSearch
    })
    .sort((a, b) => {
      if (sort === 'price-asc')  return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'subscribers') return b.subscribers - a.subscribers
      if (sort === 'uptime')     return b.uptime - a.uptime
      return 0
    })

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        padding: '40px 0 32px',
      }}>
        <div className="container">
          <div className="section-label"><Database size={12} />Data Marketplace</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '8px' }}>
                Browse <span className="text-gradient">Verified Feeds</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                {DATA_FEEDS.length} active feeds · All ZK-verified on IoTeX · Stored on 0G Network
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('provider')}>
              <Zap size={15} /> List Your Device
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '32px' }}>
        {/* Filters */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px', alignItems: 'center' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 280px' }}>
            <Search size={15} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              id="marketplace-search"
              className="input"
              placeholder="Search feeds, locations, tags..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: '40px' }}
            />
          </div>

          {/* Sort */}
          <select
            id="marketplace-sort"
            className="input select"
            style={{ width: 'auto', minWidth: '180px' }}
            value={sort}
            onChange={e => setSort(e.target.value)}
          >
            <option value="subscribers">Most Popular</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="uptime">Highest Uptime</option>
          </select>
        </div>

        {/* Category Tabs */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              id={`filter-${cat.id}`}
              onClick={() => setCategory(cat.id)}
              style={{
                padding: '7px 16px', borderRadius: 'var(--radius-full)',
                border: `1px solid ${category === cat.id ? cat.color : 'var(--border)'}`,
                background: category === cat.id ? `${cat.color}15` : 'transparent',
                color: category === cat.id ? cat.color : 'var(--text-muted)',
                fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                transition: 'var(--transition)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div style={{ marginBottom: '20px', color: 'var(--text-muted)', fontSize: '13px' }}>
          Showing <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> feeds
        </div>

        {/* Feed Grid */}
        <div className="grid-3" style={{ gap: '20px' }}>
          {filtered.map(feed => (
            <FeedCard key={feed.id} feed={feed} onSelect={setSelectedFeed} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
            <Database size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
            <p style={{ fontSize: '16px' }}>No feeds match your search.</p>
          </div>
        )}
      </div>

      {/* Feed Detail Modal */}
      {selectedFeed && <FeedModal feed={selectedFeed} onClose={() => setSelectedFeed(null)} />}
    </div>
  )
}
