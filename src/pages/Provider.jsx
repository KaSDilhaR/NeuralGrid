import { useState, useEffect } from 'react'
import { Cpu, Shield, Database, Zap, CheckCircle, Clock, TrendingUp, Activity, Plus, ChevronRight, Lock, Globe, X, DollarSign, Settings, BarChart3 } from 'lucide-react'
import { MY_DEVICES, getCategoryColor, getCategoryLabel } from '../data/mockData'
import { showToast } from '../components/UIUtils'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS, CategoryScale, LinearScale,
  PointElement, LineElement, Tooltip, Filler, Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler, Legend)

/* ──────────────── Live Earnings Ticker ──────────────── */

function useLiveEarnings(base, ratePerSecond = 0.002) {
  const [value, setValue] = useState(base)
  useEffect(() => {
    const id = setInterval(() => {
      setValue(prev => prev + ratePerSecond * (0.5 + Math.random()))
    }, 1000)
    return () => clearInterval(id)
  }, [ratePerSecond])
  return value
}

/* ──────────────── Earnings chart ──────────────── */

function EarningsChart() {
  const labels = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
  const data = {
    labels,
    datasets: [
      {
        label: 'Earnings (USDC)',
        data: [42, 68, 91, 124, 178, 221, 264],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16,185,129,0.08)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#10b981',
        borderWidth: 2,
      }
    ]
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(13,20,36,0.95)',
        borderColor: 'rgba(16,185,129,0.3)',
        borderWidth: 1,
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        callbacks: { label: ctx => ` $${ctx.raw} USDC` }
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', fontSize: 12 } },
      y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#475569', callback: v => `$${v}` } }
    }
  }
  return (
    <div style={{ height: '220px' }}>
      <Line data={data} options={options} />
    </div>
  )
}

/* ──────────────── Withdraw Modal ──────────────── */

function WithdrawModal({ balance, onClose }) {
  const [step, setStep] = useState(1) // 1=enter, 2=confirm, 3=success
  const [amount, setAmount] = useState('')

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-modal)',
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
    }} onClick={onClose}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '24px', width: '100%', maxWidth: '440px',
        animation: 'fadeInUp 0.25s ease',
        boxShadow: '0 24px 80px rgba(0,0,0,0.5)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '28px' }}>
          {step === 1 && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Withdraw USDC</h3>
                <button onClick={onClose} style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
                  borderRadius: '10px', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px',
                }}><X size={16} /></button>
              </div>

              <div style={{
                background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)',
                borderRadius: 'var(--radius-md)', padding: '16px', marginBottom: '20px', textAlign: 'center',
              }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Available Balance</div>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '32px', fontWeight: 800, color: 'var(--accent-green)' }}>
                  ${balance.toFixed(2)}
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Amount (USDC)</label>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <input className="input" type="number" placeholder="0.00" value={amount} onChange={e => setAmount(e.target.value)}
                    style={{ fontFamily: 'Space Grotesk', fontSize: '18px', fontWeight: 700 }} />
                  <button className="btn btn-secondary btn-sm" onClick={() => setAmount(balance.toFixed(2))} style={{ whiteSpace: 'nowrap' }}>Max</button>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Destination Wallet</label>
                <input className="input" placeholder="0x..." defaultValue="0xA3f...7B2c" style={{ fontFamily: 'Space Mono', fontSize: '13px' }} />
              </div>

              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => { if (parseFloat(amount) > 0) setStep(2); else showToast('Enter an amount', 'error') }}>
                <DollarSign size={15} /> Continue to Withdraw
              </button>
            </>
          )}

          {step === 2 && (
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Confirm Withdrawal</h3>
              <div style={{
                background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '20px',
                border: '1px solid var(--border)',
              }}>
                <div style={{ fontFamily: 'Space Grotesk', fontSize: '36px', fontWeight: 800, color: 'var(--accent-green)', marginBottom: '6px' }}>
                  ${parseFloat(amount || 0).toFixed(2)}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>USDC → 0xA3f...7B2c</div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(1)}>Back</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(3)}>
                  <Zap size={14} /> Confirm
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center', padding: '16px 0' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px', animation: 'pulse-glow 2s ease-in-out infinite',
              }}>
                <CheckCircle size={28} color="var(--accent-green)" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-green)', marginBottom: '8px' }}>Withdrawal Submitted!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '8px' }}>
                ${parseFloat(amount || 0).toFixed(2)} USDC sent to 0xA3f...7B2c
              </p>
              <div style={{
                fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-muted)',
                background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', padding: '10px', marginBottom: '20px',
                border: '1px solid var(--border)',
              }}>
                TX: 0x8f3a...d4c2 • Block #9,985,442 • Estimated: ~15s
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => { onClose(); showToast(`$${parseFloat(amount).toFixed(2)} USDC withdrawal submitted!`) }}>
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ──────────────── Device Detail Modal ──────────────── */

function DeviceDetailModal({ device, onClose, type }) {
  if (!device) return null
  const catColor = getCategoryColor(device.category)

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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>
              {type === 'settings' ? '⚙️ Device Settings' : '📊 Device Data'}
            </h3>
            <button onClick={onClose} style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
              borderRadius: '10px', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px',
            }}><X size={16} /></button>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{
                padding: '3px 10px', borderRadius: 'var(--radius-full)',
                background: `${catColor}15`, border: `1px solid ${catColor}30`,
                fontSize: '12px', fontWeight: 600, color: catColor,
              }}>{getCategoryLabel(device.category)}</span>
              {device.verified && (
                <span style={{
                  display: 'flex', alignItems: 'center', gap: '3px',
                  padding: '3px 8px', borderRadius: 'var(--radius-full)',
                  background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                  fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
                }}><Shield size={9} /> ZK Verified</span>
              )}
            </div>
            <h4 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '2px' }}>{device.name}</h4>
            <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-muted)' }}>{device.ioId}</div>
          </div>

          {type === 'settings' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Location', value: device.location },
                { label: 'Update Frequency', value: '60 seconds' },
                { label: 'Data Category', value: getCategoryLabel(device.category) },
                { label: 'Registered', value: new Date(device.registeredAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) },
                { label: 'ZK Proofs Generated', value: device.zkProofsGenerated.toLocaleString() },
                { label: 'Storage Used', value: device.storageUsed },
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{row.label}</span>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>{row.value}</span>
                </div>
              ))}
              <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                onClick={() => { showToast('Settings saved ✓'); onClose() }}>
                Save Settings
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                {[
                  { label: 'Data Points', value: device.dataPoints, color: '#06b6d4' },
                  { label: 'Subscribers', value: device.subscribers, color: '#8b5cf6' },
                  { label: 'Daily Earnings', value: `$${device.dailyEarnings.toFixed(2)}`, color: '#10b981' },
                  { label: 'Uptime', value: device.uptime ? `${device.uptime}%` : '—', color: '#f59e0b' },
                ].map(s => (
                  <div key={s.label} style={{
                    background: `${s.color}08`, border: `1px solid ${s.color}20`,
                    borderRadius: 'var(--radius-md)', padding: '12px', textAlign: 'center',
                  }}>
                    <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '18px', color: s.color }}>{s.value}</div>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div style={{
                background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', padding: '14px',
                border: '1px solid var(--border)', fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-muted)',
              }}>
                <div style={{ marginBottom: '4px', color: 'var(--text-secondary)', fontWeight: 600 }}>Latest Data Point</div>
                {'{'} "temp": 24.3, "humidity": 67.2, "ts": 1712847600, "zk_verified": true {'}'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ──────────────── Register Wizard ──────────────── */

function RegisterWizard({ onClose }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', category: 'weather', location: '', frequency: '60' })

  const steps = ['Device Info', 'IoTeX ioID', 'ZK Verification', 'Done']

  const stepContent = [
    // Step 1
    <div key={1}>
      <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>Device Information</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Tell us about your IoT device and the data it collects.</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Device Name</label>
          <input className="input" placeholder="e.g. Rooftop Weather Station #1" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Data Category</label>
          <select className="input select" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
            {['weather', 'air-quality', 'traffic', 'industrial', 'energy', 'agriculture'].map(c => (
              <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Location</label>
          <input className="input" placeholder="City, Country" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
        </div>
        <div>
          <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Update Frequency (seconds)</label>
          <select className="input select" value={form.frequency} onChange={e => setForm({...form, frequency: e.target.value})}>
            <option value="5">5 seconds (Ultra High Frequency)</option>
            <option value="15">15 seconds</option>
            <option value="30">30 seconds</option>
            <option value="60">60 seconds</option>
            <option value="300">5 minutes</option>
          </select>
        </div>
      </div>
    </div>,

    // Step 2
    <div key={2}>
      <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>IoTeX ioID Registration</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Your device will receive a permanent on-chain identity via IoTeX ioID protocol.</p>
      <div style={{
        background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.2)',
        borderRadius: 'var(--radius-md)', padding: '20px', marginBottom: '20px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: 36, height: 36, borderRadius: '10px', background: 'rgba(59,130,246,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Lock size={18} color="var(--accent-blue)" />
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '14px' }}>Generating ioID...</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Assigning on-chain device identity</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <div className="status-dot active" />
          </div>
        </div>
        <div style={{ fontFamily: 'Space Mono', fontSize: '13px', color: 'var(--accent-blue)', background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: '8px' }}>
          io1x4f2ab8c...9a2b (preview)
        </div>
      </div>
      {[
        { label: 'Device Name', value: form.name || 'My Device' },
        { label: 'Category', value: getCategoryLabel(form.category) },
        { label: 'Network', value: 'IoTeX Mainnet' },
        { label: 'Standard', value: 'ioID v2.0' },
      ].map(row => (
        <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
          <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{row.label}</span>
          <span style={{ color: 'var(--text-primary)', fontSize: '13px', fontWeight: 500 }}>{row.value}</span>
        </div>
      ))}
    </div>,

    // Step 3
    <div key={3}>
      <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>ZK Proof Generation</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Quicksilver is generating your first zero-knowledge proof to verify your device's data authenticity.</p>
      {[
        { label: 'Connecting to Quicksilver', done: true },
        { label: 'Sampling initial data batch', done: true },
        { label: 'Generating ZK proof circuit', done: true },
        { label: 'Submitting proof on-chain', done: false },
        { label: 'Storing data on 0G Network', done: false },
      ].map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          {item.done
            ? <CheckCircle size={16} color="var(--accent-green)" />
            : <div style={{ width: 16, height: 16, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.15)', borderTopColor: 'var(--accent-blue)', animation: 'spin 0.8s linear infinite' }} />
          }
          <span style={{ fontSize: '14px', color: item.done ? 'var(--text-primary)' : 'var(--text-muted)' }}>{item.label}</span>
        </div>
      ))}
      <div style={{
        background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.2)',
        borderRadius: 'var(--radius-md)', padding: '16px', marginTop: '20px',
      }}>
        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px', fontFamily: 'Space Mono' }}>PROOF HASH</div>
        <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--accent-purple)', wordBreak: 'break-all' }}>
          0x4f2a9b8c3e1d5f6a7b2c0d4e8f1a3b5c6d7e2f0a1b3c4d5e6f7a8b9c0d1e2f3a...
        </div>
      </div>
    </div>,

    // Step 4
    <div key={4} style={{ textAlign: 'center', padding: '20px 0' }}>
      <div style={{
        width: 80, height: 80, borderRadius: '50%',
        background: 'rgba(16,185,129,0.1)', border: '2px solid rgba(16,185,129,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 24px',
        animation: 'pulse-glow 2s ease-in-out infinite',
      }}>
        <CheckCircle size={36} color="var(--accent-green)" />
      </div>
      <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Device Registered!</h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '24px' }}>
        Your device is now live on NeuralGrid. Subscribers can find your verified data feed and you'll start earning USDC automatically.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px', textAlign: 'left' }}>
        {[
          { icon: Lock, label: 'ioID Assigned', color: '#3b82f6' },
          { icon: Shield, label: 'ZK Verified', color: '#8b5cf6' },
          { icon: Database, label: 'Data on 0G', color: '#a855f7' },
          { icon: Zap, label: 'Earning Active', color: '#10b981' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: `${item.color}0a`, border: `1px solid ${item.color}25`,
              borderRadius: 'var(--radius-md)', padding: '12px',
            }}>
              <Icon size={16} color={item.color} />
              <span style={{ fontSize: '13px', fontWeight: 600, color: item.color }}>{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  ]

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 'var(--z-modal)',
      background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
    }}>
      <div style={{
        background: 'var(--bg-card)', border: '1px solid var(--border)',
        borderRadius: '24px', width: '100%', maxWidth: '520px',
        animation: 'fadeInUp 0.2s ease',
      }}>
        {/* Progress bar */}
        <div style={{ padding: '24px 28px 0' }}>
          <div style={{ display: 'flex', gap: '6px', marginBottom: '24px' }}>
            {steps.map((s, i) => (
              <div key={s} style={{ flex: 1 }}>
                <div style={{
                  height: '3px', borderRadius: '2px',
                  background: i < step ? 'var(--gradient-brand)' : 'rgba(255,255,255,0.08)',
                  transition: 'background 0.3s',
                }} />
                <div style={{
                  fontSize: '10px', marginTop: '4px',
                  color: i < step ? 'var(--accent-blue)' : 'var(--text-muted)',
                  textAlign: 'center', fontWeight: i + 1 === step ? 600 : 400,
                }}>{s}</div>
              </div>
            ))}
          </div>
          {stepContent[step - 1]}
        </div>

        {/* Actions */}
        <div style={{ padding: '24px 28px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
          {step < 4
            ? <>
                <button className="btn btn-secondary" onClick={step === 1 ? onClose : () => setStep(step - 1)}>
                  {step === 1 ? 'Cancel' : '← Back'}
                </button>
                <button id={`wizard-step-${step}-next`} className="btn btn-primary" onClick={() => setStep(step + 1)}>
                  {step === 3 ? 'Complete Registration' : 'Continue'} →
                </button>
              </>
            : <button className="btn btn-primary w-full" onClick={() => { onClose(); showToast('Device registered successfully! 🎉') }} style={{ justifyContent: 'center', width: '100%' }}>
                Go to Dashboard <ChevronRight size={16} />
              </button>
          }
        </div>
      </div>
    </div>
  )
}

/* ──────────────── Device Card ──────────────── */

function DeviceCard({ device, onAction }) {
  const catColor = getCategoryColor(device.category)
  const statusConfig = {
    active:  { dot: 'active',   text: 'Active',         color: 'var(--accent-green)' },
    pending: { dot: 'pending',  text: 'Pending Verify',  color: 'var(--accent-orange)' },
    inactive:{ dot: 'inactive', text: 'Offline',         color: 'var(--text-muted)' },
  }[device.status]

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              padding: '2px 9px', borderRadius: 'var(--radius-full)',
              background: `${catColor}12`, border: `1px solid ${catColor}25`,
              fontSize: '11px', fontWeight: 600, color: catColor,
            }}>
              {getCategoryLabel(device.category)}
            </span>
            {device.verified && (
              <span style={{
                display: 'flex', alignItems: 'center', gap: '3px',
                padding: '2px 8px', borderRadius: 'var(--radius-full)',
                background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                fontSize: '11px', fontWeight: 600, color: 'var(--accent-green)',
              }}>
                <Shield size={9} /> ZK Proof
              </span>
            )}
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '3px' }}>{device.name}</h3>
          <div style={{ fontFamily: 'Space Mono', fontSize: '11px', color: 'var(--text-muted)' }}>{device.ioId}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div className={`status-dot ${statusConfig.dot}`} />
          <span style={{ fontSize: '12px', color: statusConfig.color }}>{statusConfig.text}</span>
        </div>
      </div>

      <div className="divider" style={{ marginBottom: '16px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px' }}>
        {[
          { label: 'Earnings/Day', value: `$${device.dailyEarnings.toFixed(2)}`, color: 'var(--accent-green)' },
          { label: 'Subscribers',  value: device.subscribers,                     color: 'var(--accent-blue)' },
          { label: 'Uptime',       value: device.uptime ? `${device.uptime}%` : '—', color: 'var(--accent-cyan)' },
        ].map(m => (
          <div key={m.label}>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px' }}>{m.label}</div>
            <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '18px', color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Total Earned</div>
          <div style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>
            ${device.totalEarnings.toFixed(2)} USDC
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button id={`device-settings-${device.id}`} className="btn btn-secondary btn-sm"
            onClick={() => onAction(device, 'settings')}>
            <Settings size={12} /> Settings
          </button>
          <button id={`device-data-${device.id}`} className="btn btn-secondary btn-sm"
            onClick={() => onAction(device, 'data')}>
            <BarChart3 size={12} /> Data
          </button>
        </div>
      </div>
    </div>
  )
}

/* ──────────────── MAIN PAGE ──────────────── */

export default function Provider({ navigate }) {
  const [showWizard, setShowWizard] = useState(false)
  const [showWithdraw, setShowWithdraw] = useState(false)
  const [deviceModal, setDeviceModal] = useState(null) // { device, type }

  const totalEarnings = MY_DEVICES.reduce((acc, d) => acc + d.totalEarnings, 0)
  const liveEarnings = useLiveEarnings(totalEarnings)
  const totalSubscribers = MY_DEVICES.reduce((acc, d) => acc + d.subscribers, 0)
  const activeDevices = MY_DEVICES.filter(d => d.status === 'active').length

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--border)', padding: '40px 0 32px' }}>
        <div className="container">
          <div className="section-label"><Cpu size={12} />Data Provider</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '8px' }}>
                Provider <span className="text-gradient">Dashboard</span>
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Manage your devices, track earnings, and monitor ZK proof status.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-secondary" onClick={() => setShowWithdraw(true)}>
                <DollarSign size={15} /> Withdraw
              </button>
              <button id="register-new-device" className="btn btn-primary" onClick={() => setShowWizard(true)}>
                <Plus size={16} /> Register New Device
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '32px' }}>
        {/* Summary stats */}
        <div className="grid-4" style={{ marginBottom: '32px' }}>
          {[
            { label: 'Total Earned', value: `$${liveEarnings.toFixed(2)}`, icon: Zap, color: '#10b981', live: true },
            { label: 'Active Devices', value: `${activeDevices}/${MY_DEVICES.length}`, icon: Cpu, color: '#3b82f6' },
            { label: 'Total Subscribers', value: totalSubscribers, icon: Activity, color: '#8b5cf6' },
            { label: 'ZK Proofs Today', value: '1,284', icon: Shield, color: '#06b6d4' },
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

        {/* Earnings chart */}
        <div className="card" style={{ marginBottom: '32px', padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Earnings History</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Monthly USDC earnings from all devices</p>
            </div>
            <div style={{
              fontFamily: 'Space Grotesk', fontSize: '28px', fontWeight: 800,
              background: 'var(--gradient-green)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              ${liveEarnings.toFixed(2)}
            </div>
          </div>
          <EarningsChart />
        </div>

        {/* How earning works */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(59,130,246,0.05) 0%, rgba(139,92,246,0.05) 100%)',
          border: '1px solid rgba(59,130,246,0.12)',
          borderRadius: 'var(--radius-lg)', padding: '28px', marginBottom: '32px',
        }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>
            ⚡ How Earnings Work
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {[
              { step: '01', title: 'Device Streams Data', desc: 'Your device sends data at your configured frequency. Every batch is ZK-verified by Quicksilver automatically.', color: '#06b6d4' },
              { step: '02', title: 'Subscribers Access Feed', desc: 'AI developers subscribe monthly. Their USDC is held in escrow and released based on your data uptime.', color: '#8b5cf6' },
              { step: '03', title: 'Automatic Payout', desc: 'Earned USDC is withdrawn to your wallet anytime. No minimum threshold, no intermediaries.', color: '#10b981' },
            ].map(item => (
              <div key={item.step}>
                <div style={{ fontFamily: 'Space Mono', fontSize: '12px', color: item.color, marginBottom: '8px' }}>{item.step}</div>
                <div style={{ fontWeight: 600, marginBottom: '6px', fontSize: '14px' }}>{item.title}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Devices */}
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700 }}>My Devices ({MY_DEVICES.length})</h2>
        </div>
        <div className="grid-3" style={{ gap: '20px' }}>
          {MY_DEVICES.map(device => <DeviceCard key={device.id} device={device} onAction={(d, t) => setDeviceModal({ device: d, type: t })} />)}

          {/* Add device card */}
          <div
            className="card"
            id="add-device-card"
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', borderStyle: 'dashed', borderColor: 'rgba(59,130,246,0.3)',
              minHeight: '220px', gap: '12px',
            }}
            onClick={() => setShowWizard(true)}
          >
            <div style={{ width: 48, height: 48, borderRadius: '12px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={22} color="var(--accent-blue)" />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>Register New Device</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Connect any IoT sensor in minutes</div>
            </div>
          </div>
        </div>
      </div>

      {showWizard && <RegisterWizard onClose={() => setShowWizard(false)} />}
      {showWithdraw && <WithdrawModal balance={liveEarnings} onClose={() => setShowWithdraw(false)} />}
      {deviceModal && <DeviceDetailModal device={deviceModal.device} type={deviceModal.type} onClose={() => setDeviceModal(null)} />}
    </div>
  )
}
