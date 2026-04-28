import { useState, useEffect } from 'react'
import { Zap, Menu, X } from 'lucide-react'

export default function Navbar({ currentPage, navigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'live',        label: 'Live Data' },
    { id: 'provider',    label: 'Provide Data' },
    { id: 'consumer',    label: 'Buy Data' },
  ]

  return (
    <nav className="navbar" style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 'var(--z-nav)',
      height: '72px',
      display: 'flex',
      alignItems: 'center',
      transition: 'var(--transition-slow)',
      background: scrolled
        ? 'rgba(5,8,17,0.85)'
        : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => navigate('landing')}
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'none', border: 'none', cursor: 'pointer'
          }}
        >
          <div style={{
            width: 36, height: 36, borderRadius: '10px',
            background: 'var(--gradient-brand)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(59,130,246,0.4)'
          }}>
            <Zap size={18} color="white" fill="white" />
          </div>
          <span style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700, fontSize: '20px',
            color: 'var(--text-primary)'
          }}>
            Neural<span className="text-gradient">Grid</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {navLinks.map(link => (
            <button
              key={link.id}
              id={`nav-${link.id}`}
              onClick={() => navigate(link.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '8px 16px', borderRadius: 'var(--radius-full)',
                fontSize: '14px', fontWeight: 500,
                color: currentPage === link.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: currentPage === link.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                transition: 'var(--transition)',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
              onMouseLeave={e => {
                if (currentPage !== link.id) e.target.style.color = 'var(--text-secondary)'
              }}
            >
              {link.label}
            </button>
          ))}

          <div style={{ width: '1px', height: '20px', background: 'var(--border)', margin: '0 8px' }} />

          <button
            id="nav-launch-app"
            className="btn btn-primary btn-sm"
            onClick={() => navigate('marketplace')}
          >
            <Zap size={14} />
            Launch App
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px',
            color: 'var(--text-primary)',
          }}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '72px', left: 0, right: 0,
          background: 'rgba(5,8,17,0.98)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 24px 24px',
          display: 'flex', flexDirection: 'column', gap: '8px'
        }}>
          {navLinks.map(link => (
            <button
              key={link.id}
              onClick={() => { navigate(link.id); setMenuOpen(false) }}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '12px 16px', borderRadius: 'var(--radius-md)',
                fontSize: '15px', fontWeight: 500, textAlign: 'left',
                color: currentPage === link.id ? 'var(--accent-blue)' : 'var(--text-secondary)',
              }}
            >
              {link.label}
            </button>
          ))}
          <button className="btn btn-primary mt-2" onClick={() => { navigate('marketplace'); setMenuOpen(false) }}>
            <Zap size={15} /> Launch App
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
