import React from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, Flame } from 'lucide-react';

export default function AQIGauge({ aqi = 0, aqiCategory = {}, europeanAQI = null, dominantPollutant = 'PM2.5' }) {
  // Clamped value 0-500
  const clampedAQI = Math.max(0, Math.min(500, Number(aqi) || 0));

  // Gauge angle calculation (-180 to 0 degrees, or 0 to 180 semi-circle)
  // Map 0 -> 0%, 500 -> 100%
  // EPA scale non-linear visualization gives better resolution in 0-150 range:
  // 0-50: 25% of gauge
  // 50-100: 20%
  // 100-150: 20%
  // 150-200: 15%
  // 200-300: 10%
  // 300-500: 10%
  let percentage = 0;
  if (clampedAQI <= 50) {
    percentage = (clampedAQI / 50) * 0.25;
  } else if (clampedAQI <= 100) {
    percentage = 0.25 + ((clampedAQI - 50) / 50) * 0.20;
  } else if (clampedAQI <= 150) {
    percentage = 0.45 + ((clampedAQI - 100) / 50) * 0.20;
  } else if (clampedAQI <= 200) {
    percentage = 0.65 + ((clampedAQI - 150) / 50) * 0.15;
  } else if (clampedAQI <= 300) {
    percentage = 0.80 + ((clampedAQI - 200) / 100) * 0.10;
  } else {
    percentage = 0.90 + ((clampedAQI - 300) / 200) * 0.10;
  }
  percentage = Math.max(0, Math.min(1, percentage));

  // Angle in radians (-PI to 0)
  const angleRad = Math.PI - percentage * Math.PI;
  // Needle coordinates on r=110, center=(150, 150)
  const radius = 110;
  const cx = 150;
  const cy = 150;
  const needleX = cx + radius * Math.cos(angleRad);
  const needleY = cy - radius * Math.sin(angleRad);

  const getStatusIcon = () => {
    if (clampedAQI <= 50) return <ShieldCheck size={20} className="text-emerald-400" />;
    if (clampedAQI <= 100) return <ShieldCheck size={20} className="text-amber-400" />;
    if (clampedAQI <= 150) return <AlertTriangle size={20} className="text-orange-400" />;
    if (clampedAQI <= 200) return <AlertCircle size={20} className="text-red-400" />;
    return <Flame size={20} className="text-purple-400" />;
  };

  return (
    <div 
      className="glass-panel" 
      style={{ padding: '1.75rem', position: 'relative', overflow: 'hidden' }}
      role="meter"
      aria-valuenow={clampedAQI}
      aria-valuemin="0"
      aria-valuemax="500"
      aria-valuetext={`${clampedAQI} US AQI, ${aqiCategory.name || 'Good'} condition`}
      aria-label="US Air Quality Index Gauge"
    >
      {/* Background ambient glow based on AQI category color */}
      <div 
        style={{
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '260px',
          height: '260px',
          background: aqiCategory.color || '#10B981',
          filter: 'blur(90px)',
          opacity: 0.18,
          pointerEvents: 'none',
          borderRadius: '50%'
        }} 
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700 }}>
            Real-Time Metric
          </span>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
            Air Quality Index (US AQI)
          </h3>
        </div>
        <div 
          className="badge" 
          style={{ 
            background: aqiCategory.badgeBg || 'rgba(16, 185, 129, 0.15)', 
            color: aqiCategory.accentColor || '#34D399', 
            border: `1px solid ${aqiCategory.border || 'rgba(16, 185, 129, 0.3)'}` 
          }}
        >
          {getStatusIcon()}
          <span>{aqiCategory.status || 'Active'}</span>
        </div>
      </div>

      {/* SVG Semi-Circle Meter */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', height: '170px' }}>
        <svg viewBox="0 0 300 170" style={{ width: '100%', maxWidth: '320px', overflow: 'visible' }}>
          <defs>
            <linearGradient id="aqiArcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="25%" stopColor="#34D399" />
              <stop offset="45%" stopColor="#F59E0B" />
              <stop offset="65%" stopColor="#F97316" />
              <stop offset="85%" stopColor="#EF4444" />
              <stop offset="95%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Track */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="#16233B"
            strokeWidth="18"
            strokeLinecap="round"
          />

          {/* Color Gradient Track */}
          <path
            d="M 30 150 A 120 120 0 0 1 270 150"
            fill="none"
            stroke="url(#aqiArcGradient)"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.85"
          />

          {/* Needle Indicator */}
          <circle cx="150" cy="150" r="10" fill="#0D1527" stroke={aqiCategory.color || '#10B981'} strokeWidth="3" />
          <line
            x1="150"
            y1="150"
            x2={needleX}
            y2={needleY}
            stroke={aqiCategory.color || '#10B981'}
            strokeWidth="4"
            strokeLinecap="round"
            filter="url(#glow)"
            style={{ transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          />
          <circle
            cx={needleX}
            cy={needleY}
            r="6"
            fill="#FFFFFF"
            stroke={aqiCategory.color || '#10B981'}
            strokeWidth="2"
            filter="url(#glow)"
            style={{ transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          />

          {/* Scale Labels */}
          <text x="25" y="166" fill="#64748B" fontSize="11" fontWeight="600">0</text>
          <text x="80" y="70" fill="#64748B" fontSize="10">50</text>
          <text x="145" y="42" fill="#64748B" fontSize="10">100</text>
          <text x="210" y="70" fill="#64748B" fontSize="10">200</text>
          <text x="270" y="166" fill="#64748B" fontSize="11" fontWeight="600">500</text>
        </svg>

        {/* Center Numbers */}
        <div style={{
          position: 'absolute',
          bottom: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          pointerEvents: 'none'
        }}>
          <div style={{ 
            fontSize: '3rem', 
            fontWeight: 800, 
            letterSpacing: '-0.03em', 
            lineHeight: 1, 
            color: aqiCategory.color || '#10B981',
            fontFamily: 'var(--font-sans)',
            textShadow: `0 0 20px ${aqiCategory.color}40`
          }}>
            {clampedAQI}
          </div>
          <div style={{
            fontSize: '1rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginTop: '0.2rem'
          }}>
            {aqiCategory.name || 'Good'}
          </div>
        </div>
      </div>

      {/* Advisory & Details Card */}
      <div style={{
        marginTop: '1.25rem',
        padding: '0.85rem 1rem',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid var(--border-subtle)',
        fontSize: '0.85rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.5
      }}>
        <p style={{ margin: 0 }}>
          <strong style={{ color: 'var(--text-primary)' }}>Impact: </strong>
          {aqiCategory.advisory}
        </p>
      </div>

      {/* Secondary Indicators: European AQI & Dominant Pollutant */}
      <div style={{
        marginTop: '1rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '0.75rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--border-subtle)'
      }}>
        <div style={{ background: 'var(--bg-secondary)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Dominant Driver
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--teal-400)', marginTop: '0.15rem' }}>
            {dominantPollutant}
          </div>
        </div>

        <div style={{ background: 'var(--bg-secondary)', padding: '0.6rem 0.8rem', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            European AQI
          </div>
          <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
            {europeanAQI !== null ? `${europeanAQI} EAQI` : 'N/A'}
          </div>
        </div>
      </div>
    </div>
  );
}
