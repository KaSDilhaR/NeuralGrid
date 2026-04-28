import { Zap, Globe } from 'lucide-react'

const GithubIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
)

const TwitterIcon = ({ size = 16 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export default function Footer({ navigate }) {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border)',
      padding: '60px 0 32px',
    }}>
      <div className="container">
        <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px', marginBottom: '48px' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 32, height: 32, borderRadius: '9px',
                background: 'var(--gradient-brand)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Zap size={16} color="white" fill="white" />
              </div>
              <span style={{ fontFamily: 'Space Grotesk', fontWeight: 700, fontSize: '18px' }}>
                Neural<span className="text-gradient">Grid</span>
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.7', maxWidth: '280px' }}>
              The first decentralized marketplace for ZK-verified real-world AI training data. Powered by IoTeX and 0G Network.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              {[
                { icon: <TwitterIcon size={16} />, href: '#', label: 'Twitter' },
                { icon: <GithubIcon size={16} />, href: 'https://github.com/iotexproject', label: 'GitHub' },
                { icon: <Globe size={16} />, href: 'https://iotex.io', label: 'Website' },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{
                    width: 36, height: 36, borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-muted)', transition: 'var(--transition)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
              Product
            </h4>
            {['Marketplace', 'Provide Data', 'Buy Data', 'Analytics'].map((link, i) => (
              <div key={link} style={{ marginBottom: '10px' }}>
                <button
                  onClick={() => navigate(['marketplace', 'provider', 'consumer', 'marketplace'][i])}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--text-muted)', fontSize: '14px', padding: 0,
                    transition: 'var(--transition)',
                  }}
                  onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  {link}
                </button>
              </div>
            ))}
          </div>

          {/* Built With */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
              Built With
            </h4>
            {[
              { name: 'IoTeX', href: 'https://iotex.io' },
              { name: '0G Network', href: 'https://0g.ai' },
              { name: 'IoTeX ioID', href: 'https://docs.iotex.io' },
              { name: 'Quicksilver', href: 'https://docs.iotex.io' },
              { name: '0G Storage', href: 'https://docs.0g.ai' },
            ].map(item => (
              <div key={item.name} style={{ marginBottom: '10px' }}>
                <a href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', fontSize: '14px', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent-blue)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  {item.name}
                </a>
              </div>
            ))}
          </div>

          {/* Community */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '16px' }}>
              Community
            </h4>
            {[
              { name: 'Discord', href: '#' },
              { name: 'Telegram', href: '#' },
              { name: 'DePINscan', href: '#' },
              { name: 'CGT Season 2', href: 'https://app.akindo.io/wave-hacks/eae4X6p1MS46aBzA' },
            ].map(item => (
              <div key={item.name} style={{ marginBottom: '10px' }}>
                <a href={item.href} target="_blank" rel="noopener noreferrer"
                  style={{ color: 'var(--text-muted)', fontSize: '14px', transition: 'var(--transition)' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent-purple)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
                >
                  {item.name}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="divider" style={{ marginBottom: '24px' }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
            © 2026 NeuralGrid. Built for Crypto's Got Talent Season 2 · Powered by IoTeX + 0G
          </p>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '4px 10px', borderRadius: 'var(--radius-full)',
              background: 'rgba(59,130,246,0.08)',
              border: '1px solid rgba(59,130,246,0.2)',
            }}>
              <img src="https://iotex.io/favicon.ico" alt="IoTeX" style={{ width: 14, height: 14, borderRadius: '3px' }} onError={e => e.target.style.display='none'} />
              <span style={{ color: 'var(--accent-blue)', fontSize: '12px', fontWeight: 600 }}>IoTeX</span>
            </div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '4px 10px', borderRadius: 'var(--radius-full)',
              background: 'rgba(139,92,246,0.08)',
              border: '1px solid rgba(139,92,246,0.2)',
            }}>
              <span style={{ color: 'var(--accent-purple)', fontSize: '12px', fontWeight: 600 }}>0G Network</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  )
}
