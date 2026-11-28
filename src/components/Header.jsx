import React from 'react';
import { MapPin, RefreshCw, Navigation, Menu, Shield, Clock } from 'lucide-react';
import { formatTimestamp } from '../services/aqiUtils';

export default function Header({ 
  currentLocation, 
  onOpenLocationModal, 
  onRefresh, 
  isRefreshing, 
  lastUpdated, 
  onToggleMobileSidebar,
  weather,
  tempUnit = 'C',
  onToggleTempUnit,
  isSampleMode = false
}) {
  const displayTemp = weather && weather.temperature !== null
    ? (tempUnit === 'F' ? `${Math.round((weather.temperature * 9/5) + 32)}°F` : `${weather.temperature}°C`)
    : null;

  return (
    <header 
      role="banner"
      style={{
        height: 'var(--header-height)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(7, 11, 20, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        position: 'sticky',
        top: 0,
        zIndex: 40,
        padding: '0 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}
    >
      {/* Left: Mobile hamburger & Location trigger */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleMobileSidebar}
          className="btn btn-ghost"
          style={{ display: 'none', padding: '0.4rem' }}
          id="mobile-sidebar-toggle"
          aria-label="Toggle Navigation"
        >
          <Menu size={20} />
        </button>

        {/* Location selector button */}
        <button
          onClick={onOpenLocationModal}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            padding: '0.45rem 0.9rem',
            borderRadius: 'var(--radius-full)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            color: 'var(--text-primary)'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal-400)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-light)'; }}
        >
          <div style={{
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            background: 'rgba(20, 184, 166, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--teal-400)'
          }}>
            <MapPin size={15} />
          </div>

          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              {currentLocation ? currentLocation.name : 'Select City'}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.1 }}>
              {currentLocation ? [currentLocation.admin1, currentLocation.country].filter(Boolean).join(', ') : 'Change location'}
            </div>
          </div>
        </button>
      </div>

      {/* Right Actions: Weather Pill, Data freshness, Refresh */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        {/* Weather Quick Pill */}
        {weather && weather.temperature !== null && (
          <button 
            onClick={onToggleTempUnit}
            className="badge"
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              padding: '0.4rem 0.75rem',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: 'pointer',
              transition: 'border-color 0.2s ease'
            }}
            title="Click to toggle °C / °F"
          >
            <span style={{ color: '#F87171', fontWeight: 700 }}>{displayTemp}</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span style={{ color: 'var(--text-secondary)' }}>{weather.humidity}% Humidity</span>
          </button>
        )}

        {/* Live sync timestamp / sample mode badge */}
        <div 
          role="status" 
          aria-live="polite" 
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: isSampleMode ? 'var(--teal-400)' : 'var(--text-muted)', fontSize: '0.75rem' }} 
          className="timestamp-wrapper"
        >
          <Clock size={13} />
          <span>{isSampleMode ? 'Dataset: Calibrated Sample' : `Updated: ${formatTimestamp(lastUpdated)}`}</span>
        </div>

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="btn btn-secondary"
          style={{ padding: '0.5rem 0.85rem' }}
          title="Refresh live air telemetry"
        >
          <RefreshCw size={15} className={isRefreshing ? 'animate-spin' : ''} style={{ color: 'var(--teal-400)' }} />
          <span style={{ fontSize: '0.8rem' }}>{isRefreshing ? 'Syncing...' : 'Refresh'}</span>
        </button>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #mobile-sidebar-toggle {
            display: inline-flex !important;
          }
          .timestamp-wrapper {
            display: none !important;
          }
          header {
            padding: 0 1rem !important;
          }
        }
      `}</style>
    </header>
  );
}
