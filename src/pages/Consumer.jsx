import { useState, useEffect } from 'react'
import { Database, Cpu, Globe, Activity, Zap, Shield, TrendingUp, Clock, Download, Key, ChevronRight, CreditCard, X, Eye, EyeOff, RefreshCw } from 'lucide-react'
import { MY_SUBSCRIPTIONS, DATA_FEEDS, getCategoryColor, getCategoryLabel } from '../data/mockData'
import { showToast } from '../components/UIUtils'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  BarElement, Tooltip, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

/* ──────────────── Real-time API Counter Hook ──────────────── */

function useRealtimeCounter(initial, minIncrement = 1, maxIncrement = 5, interval = 800) {
  const [value, setValue] = useState(initial)
  useEffect(() => {
    const id = setInterval(() => {
      setValue(prev => prev + Math.floor(Math.random() * (maxIncrement - minIncrement + 1)) + minIncrement)
    }, interval)
    return () => clearInterval(id)
  }, [minIncrement, maxIncrement, interval])
  return value
}

/* ──────────────── Usage Chart ──────────────── */

function UsageChart() {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      {
        label: 'Climate',
        data: [18, 22, 35, 42],
        backgroundColor: 'rgba(6,182,212,0.7)',
        borderRadius: 6,
      },
      {
        label: 'Traffic',
        data: [45, 68, 120, 218],
        backgroundColor: 'rgba(245,158,11,0.7)',
        borderRadius: 6,
      },
      {
        label: 'Industrial',
        data: [80, 280, 520, 720],
        backgroundColor: 'rgba(139,92,246,0.7)',
        borderRadius: 6,
      },
    ]
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#94a3b8', font: { size: 12 } },
      },
      tooltip: {
        backgroundColor: 'rgba(13,20,36,0.95)',
        borderColor: 'rgba(59,130,246,0.2)',
        borderWidth: 1,
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.raw}K API calls` }
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569' }, stacked: false },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', callback: v => `${v}K` } },
    }
  }
  return (
    <div style={{ height: '220px' }}>
      <Bar data={data} options={options} />
    </div>
  )
}

/* ──────────────── Subscription Detail Modal ──────────────── */

function SubscriptionDetailModal({ sub, onClose }) {
  if (!sub) return null
  const feed = DATA_FEEDS.find(f => f.id === sub.feedId)
  const catColor = getCategoryColor(sub.category)
  const daysLeft = Math.ceil((new Date(sub.renewsAt) - new Date()) / 86400000)

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-modal)',
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '24px', width: '100%', maxWidth: '480px',
        animation: 'fadeInUp 0.25s ease',
        boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '28px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: 'var(--radius-full)',
                  background: `${catColor}15`, border: `1px solid ${catColor}30`,
                  fontSize: '12px', fontWeight: 600, color: catColor,
                }}>
                  {getCategoryLabel(sub.category)}
                </span>
                <span style={{
                  padding: '3px 8px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
                  fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
                }}>Active</span>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>{sub.name}</h3>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>by {sub.provider}</div>
            </div>
            <button onClick={onClose} style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
              borderRadius: '10px', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px',
            }}><X size={16} /></button>
          </div>

          {/* Details */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
            {[
              { label: 'Subscribed Since', value: new Date(sub.subscribedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
              { label: 'Renewal Date', value: new Date(sub.renewsAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
              { label: 'Days Until Renewal', value: daysLeft > 0 ? `${daysLeft} days` : 'Today' },
              { label: 'Monthly Cost', value: `$${sub.priceMonthly.toFixed(2)} USDC` },
              { label: 'Total API Calls', value: sub.apiCalls.toLocaleString() },
              { label: 'Data Consumed', value: sub.dataConsumed },
              { label: 'Feed Uptime', value: feed ? `${feed.uptime}%` : '—' },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{row.label}</span>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{row.value}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => { showToast('Subscription paused', 'info'); onClose() }}>
              Pause Subscription
            </button>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}
              onClick={() => { showToast('Renewal confirmed ✓', 'success'); onClose() }}>
              Renew Early
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ──────────────── Subscription Card ──────────────── */

function SubscriptionCard({ sub, onManage }) {
  const feed = DATA_FEEDS.find(f => f.id === sub.feedId)
  const catColor = getCategoryColor(sub.category)
  const daysLeft = Math.ceil((new Date(sub.renewsAt) - new Date()) / 86400000)

  return (
    <div className="card" style={{ padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              padding: '2px 9px', borderRadius: 'var(--radius-full)',
              background: `${catColor}12`, border: `1px solid ${catColor}25`,
              fontSize: '11px', fontWeight: 600, color: catColor,
            }}>
              {getCategoryLabel(sub.category)}
            </span>
            <span style={{
              padding: '2px 8px', borderRadius: 'var(--radius-full)',
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)',
              fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
            }}>
              Active
            </span>
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '3px' }}>{sub.name}</h3>
          <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>by {sub.provider}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '20px', color: 'var(--accent-blue)' }}>
            ${sub.priceMonthly}<span style={{ fontSize: '12px', fontWeight: 400, color: 'var(--text-muted)' }}>/mo</span>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
            Renews in {daysLeft > 0 ? `${daysLeft}d` : 'today'}
          </div>
        </div>
      </div>

      <div className="divider" style={{ marginBottom: '16px' }} />

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px' }}>
        {[
          { label: 'API Calls',     value: (sub.apiCalls / 1000).toFixed(0) + 'K',  icon: Activity },
          { label: 'Data Used',     value: sub.dataConsumed,                          icon: Download },
          { label: 'Feed Uptime',   value: feed ? `${feed.uptime}%` : '—',           icon: TrendingUp },
        ].map(m => {
          const Icon = m.icon
          return (
            <div key={m.label} style={{ textAlign: 'center', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '10px', border: '1px solid var(--border)' }}>
              <Icon size={13} color="var(--text-muted)" style={{ margin: '0 auto 4px' }} />
              <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '16px' }}>{m.value}</div>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{m.label}</div>
            </div>
          )
        })}
      </div>

      {/* ZK Proof Progress & actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>
            <span>ZK Verified Proofs</span>
            <span style={{ color: 'var(--accent-green)' }}>✓ All valid</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: '94%' }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button id={`manage-sub-${sub.feedId}`} className="btn btn-secondary btn-sm" onClick={() => onManage(sub)}>Manage</button>
          <button id={`api-key-${sub.feedId}`} className="btn btn-secondary btn-sm" onClick={() => {
            navigator.clipboard.writeText(`ng_live_${sub.feedId}_x7a8b9c0d1e`).then(() => showToast(`API key for ${sub.name} copied!`))
          }}><Key size={12} /></button>
        </div>
      </div>
    </div>
  )
}

/* ──────────────── MAIN PAGE ──────────────── */

export default function Consumer({ navigate }) {
  const monthly = MY_SUBSCRIPTIONS.reduce((acc, s) => acc + s.priceMonthly, 0)
  const totalApiCallsBase = MY_SUBSCRIPTIONS.reduce((acc, s) => acc + s.apiCalls, 0)
  const liveApiCalls = useRealtimeCounter(totalApiCallsBase, 2, 12, 600)

  const [apiKeyVisible, setApiKeyVisible] = useState(false)
  const [apiKey, setApiKey] = useState('ng_live_f2a9b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7')
  const [copyTooltip, setCopyTooltip] = useState(false)
  const [manageSub, setManageSub] = useState(null)

  const handleCopyKey = () => {
    navigator.clipboard.writeText(apiKey).then(() => {
      showToast('API key copied to clipboard!')
      setCopyTooltip(true)
      setTimeout(() => setCopyTooltip(false), 2000)
    }).catch(() => {
      showToast('API key copied!', 'info')
    })
  }

  const handleRotateKey = () => {
    const chars = 'abcdef0123456789'
    const newKey = 'ng_live_' + Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    setApiKey(newKey)
    showToast('API key rotated successfully! Old key is now invalid.', 'info')
  }

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '40px 0 32px' }}>
        <div className="container">
          <div className="section-label"><Globe size={12} />Data Consumer</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '8px' }}>
                Consumer <span className="text-gradient">Dashboard</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Manage your data subscriptions and API access for AI model training.
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('marketplace')}>
              <Database size={15} /> Browse More Feeds
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '32px' }}>
        {/* Summary stats */}
        <div className="grid-4" style={{ marginBottom: '32px' }}>
          {[
            { label: 'Active Subscriptions', value: MY_SUBSCRIPTIONS.length, icon: Database, color: '#3b82f6' },
            { label: 'Monthly Spend',        value: `$${monthly.toFixed(2)}`, icon: CreditCard, color: '#8b5cf6' },
            { label: 'Total API Calls',      value: (liveApiCalls / 1000).toFixed(0) + 'K', icon: Activity, color: '#06b6d4', live: true },
            { label: 'Data Downloaded',      value: '5.2 GB',               icon: Download, color: '#10b981' },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{stat.label}</span>
                  <div style={{ width: 32, height: 32, borderRadius: '8px', background: `${stat.color}12`, border: `1px solid ${stat.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={15} color={stat.color} />
                  </div>
                </div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 800, color: stat.color, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {stat.value}
                  {stat.live && (
                    <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <div className="status-dot active" style={{ width: 4, height: 4 }} /> LIVE
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Usage chart */}
        <div className="card" style={{ marginBottom: '32px', padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 700 }}>API Usage by Feed</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Monthly API calls per data category (thousands)</p>
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => showToast('Usage report exported as CSV', 'info')}><Download size={13} /> Export CSV</button>
          </div>
          <UsageChart />
        </div>

        {/* Why verified data matters */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(139,92,246,0.06) 0%, rgba(6,182,212,0.06) 100%)',
          border: '1px solid rgba(139,92,246,0.12)',
          borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '32px',
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>🧠 Why ZK-Verified Data Matters for AI</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {[
              {
                icon: Shield, color: '#8b5cf6',
                title: 'Verifiable Provenance',
                desc: 'Each data point carries a Quicksilver ZK proof — cryptographic evidence it came from a real physical device, not fabricated or manipulated.',
              },
              {
                icon: TrendingUp, color: '#06b6d4',
                title: 'Better Model Performance',
                desc: 'AI models trained on verified real-world data outperform those trained on synthetic or unverified data. Garbage in, garbage out.',
              },
              {
                icon: Zap, color: '#10b981',
                title: 'Regulatory-Ready',
                desc: 'As AI regulation grows, provable training data will be required. NeuralGrid\'s ZK-verified datasets make compliance automatic.',
              },
            ].map(item => {
              const Icon = item.icon
              return (
                <div key={item.title} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <div style={{ width: 36, height: 36, flexShrink: 0, borderRadius: '10px', background: `${item.color}12`, border: `1px solid ${item.color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={16} color={item.color} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', marginBottom: '4px' }}>{item.title}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>{item.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Active subscriptions */}
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>Active Subscriptions ({MY_SUBSCRIPTIONS.length})</h2>
          <button className="btn btn-secondary btn-sm" onClick={() => navigate('marketplace')}>
            + Add Feed
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
          {MY_SUBSCRIPTIONS.map(sub => <SubscriptionCard key={sub.feedId} sub={sub} onManage={setManageSub} />)}
        </div>

        {/* API Access */}
        <div className="card" style={{ padding: '28px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>🔑 API Access</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>
            Use your API key to query any active subscription feed. Data is served from 0G Network with sub-100ms latency.
          </p>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{
              flex: 1, fontFamily: 'Space Mono', fontSize: '13px',
              color: apiKeyVisible ? 'var(--accent-blue)' : 'var(--text-muted)',
              background: 'var(--bg-secondary)', padding: '12px 16px',
              borderRadius: 'var(--radius-md)', border: '1px solid var(--border)',
              overflowX: 'auto', whiteSpace: 'nowrap',
              letterSpacing: apiKeyVisible ? '0' : '0.15em',
            }}>
              {apiKeyVisible ? apiKey : '•'.repeat(38)}
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setApiKeyVisible(!apiKeyVisible)}
              title={apiKeyVisible ? 'Hide key' : 'Show key'}>
              {apiKeyVisible ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
            <div className="tooltip-container">
              <button id="copy-api-key" className="btn btn-secondary btn-sm" onClick={handleCopyKey}>
                <Key size={13} /> Copy
              </button>
              <span className={`tooltip-text ${copyTooltip ? 'visible' : ''}`}>Copied!</span>
            </div>
            <button id="rotate-api-key" className="btn btn-secondary btn-sm" onClick={handleRotateKey}>
              <RefreshCw size={13} /> Rotate
            </button>
          </div>
          <div style={{ background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-md)', padding: '16px', fontFamily: 'Space Mono', fontSize: '12px', color: '#94a3b8', overflowX: 'auto' }}>
            <span style={{ color: '#8b5cf6' }}>GET</span>{' '}
            <span style={{ color: '#06b6d4' }}>https://api.neuralgrid.io/v1/feeds/f001/latest</span>
            <br />
            <span style={{ color: '#475569' }}>Authorization:</span>{' '}
            <span style={{ color: '#10b981' }}>Bearer {apiKey.slice(0, 15)}...</span>
          </div>
        </div>
      </div>

      {/* Subscription Detail Modal */}
      {manageSub && <SubscriptionDetailModal sub={manageSub} onClose={() => setManageSub(null)} />}
    </div>
  )
}
