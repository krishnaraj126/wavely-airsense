import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  HeartHandshake, 
  Bot, 
  Sparkles, 
  Layers, 
  BarChart3, 
  Wind, 
  ShieldCheck, 
  X,
  Leaf
} from 'lucide-react';

export default function Sidebar({ activeTab, onSelectTab, isMobileOpen, onCloseMobile }) {
  const navItems = [
    { id: 'dashboard', label: 'Air Dashboard', icon: LayoutDashboard, badge: 'Live' },
    { id: 'routine', label: 'Smart Routine', icon: Activity, badge: null },
    { id: 'family', label: 'Family Protection', icon: HeartHandshake, badge: null },
    { id: 'assistant', label: 'Clean Air Copilot', icon: Bot, badge: 'Context AI' },
    { id: 'impact', label: 'Impact Calculator', icon: Leaf, badge: null },
    { id: 'explorer', label: 'Pollutant Explorer', icon: Layers, badge: null },
    { id: 'insights', label: 'Atmospheric Insights', icon: BarChart3, badge: null }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(4px)',
            zIndex: 90
          }}
        />
      )}

      {/* Sidebar Container */}
      <aside 
        className="sidebar-wrapper"
        role="navigation"
        aria-label="Primary Navigation"
        style={{
          width: 'var(--sidebar-width)',
          backgroundColor: '#0A101D',
          borderRight: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 100,
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          flexShrink: 0
        }}
      >
        <div>
          {/* Brand Header */}
          <div style={{
            padding: '1.5rem 1.5rem 1.25rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #0D9488 0%, #14B8A6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(20, 184, 166, 0.4)'
              }}>
                <Wind size={22} style={{ color: '#FFFFFF' }} />
              </div>

              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  Wavely AirSense
                </div>
                <div style={{ fontSize: '0.68rem', color: 'var(--teal-400)', fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: '0.15rem' }}>
                  Wavely Technologies
                </div>
              </div>
            </div>

            {/* Close button on mobile */}
            <button
              onClick={onCloseMobile}
              className="btn btn-ghost"
              style={{ display: 'none', padding: '0.3rem' }}
              id="sidebar-close-mobile"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Tagline pill */}
          <div style={{ padding: '0.75rem 1.5rem 0.25rem' }}>
            <div style={{
              fontSize: '0.72rem',
              color: 'var(--text-secondary)',
              fontStyle: 'italic',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.4rem 0.65rem',
              textAlign: 'center'
            }}>
              "Breathe smarter. Live better."
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ padding: '0.75rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid',
                    borderColor: isActive ? 'rgba(20, 184, 166, 0.35)' : 'transparent',
                    backgroundColor: isActive ? 'rgba(20, 184, 166, 0.12)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.86rem',
                    fontWeight: isActive ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'var(--text-secondary)';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <Icon size={18} style={{ color: isActive ? 'var(--teal-400)' : 'var(--text-muted)' }} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span 
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        padding: '0.15rem 0.45rem',
                        borderRadius: 'var(--radius-full)',
                        background: isActive ? 'var(--teal-500)' : 'rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#070B14' : 'var(--text-muted)'
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Trust & Verification Box */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '0.85rem',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            lineHeight: 1.45
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.25rem' }}>
              <ShieldCheck size={14} style={{ color: 'var(--teal-400)' }} />
              <span>Verified Telemetry</span>
            </div>
            <p style={{ margin: 0 }}>
              Live Open-Meteo Air Quality & Weather streams. Calibrated with US EPA AirNow standard breakpoints.
            </p>
          </div>
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .sidebar-wrapper {
            position: fixed !important;
            top: 0 !important;
            bottom: 0 !important;
            left: 0 !important;
            transform: ${isMobileOpen ? 'translateX(0)' : 'translateX(-100%)'};
          }
          #sidebar-close-mobile {
            display: inline-flex !important;
          }
        }
      `}</style>
    </>
  );
}
