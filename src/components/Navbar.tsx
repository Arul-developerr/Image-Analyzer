import React from 'react';
import type { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const NAV_ITEMS: { view: AppView; label: string; icon: string }[] = [
  { view: 'home',        label: 'Home',        icon: '🏠' },
  { view: 'game',        label: 'Play',        icon: '🎮' },
  { view: 'gallery',    label: 'Gallery',     icon: '🖼️' },
  { view: 'leaderboard',label: 'Scores',      icon: '🏆' },
  { view: 'settings',   label: 'Settings',    icon: '⚙️' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(42,42,61,0.7)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 24px', height: 60,
      }}>
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => onNavigate('home')}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}
        >
          <span style={{ fontSize: '1.4rem' }}>🧠</span>
          <span className="gradient-text" style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'Space Grotesk' }}>
            MemoryVault
          </span>
        </button>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hide-mobile">
          {NAV_ITEMS.map(item => (
            <button
              key={item.view}
              id={`nav-${item.view}`}
              onClick={() => onNavigate(item.view)}
              style={{
                background: currentView === item.view ? 'rgba(124,58,237,0.2)' : 'transparent',
                border: currentView === item.view ? '1px solid rgba(124,58,237,0.4)' : '1px solid transparent',
                borderRadius: 10, padding: '7px 16px', cursor: 'pointer',
                color: currentView === item.view ? '#c4b5fd' : '#94a3b8',
                fontWeight: currentView === item.view ? 700 : 500,
                fontSize: '0.85rem', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 6,
              }}
              aria-current={currentView === item.view ? 'page' : undefined}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <button
          id="nav-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: '1.4rem', display: 'none' }}
          className="show-mobile"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 60, left: 0, right: 0, zIndex: 49,
          background: 'rgba(10,10,15,0.97)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(42,42,61,0.7)',
          display: 'flex', flexDirection: 'column', padding: '12px 16px', gap: 4,
        }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.view}
              onClick={() => { onNavigate(item.view); setMenuOpen(false); }}
              style={{
                background: currentView === item.view ? 'rgba(124,58,237,0.2)' : 'transparent',
                border: currentView === item.view ? '1px solid rgba(124,58,237,0.4)' : '1px solid transparent',
                borderRadius: 10, padding: '12px 16px', cursor: 'pointer',
                color: currentView === item.view ? '#c4b5fd' : '#94a3b8',
                fontWeight: 600, fontSize: '0.9rem', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 10,
              }}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </>
  );
};
