import React, { useState } from 'react';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';
import { POLLUTANT_SPECS, getPollutantStatus } from '../services/aqiUtils';

export default function PollutantCard({ pollutantKey, data }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const spec = POLLUTANT_SPECS[pollutantKey] || {
    name: pollutantKey,
    fullName: pollutantKey,
    unit: 'µg/m³',
    who24hLimit: 25,
    description: 'Atmospheric pollutant compound.',
    sources: 'Combustion, transport, industry',
    healthRisk: 'Respiratory tract irritation.'
  };

  const val = data?.value !== null && data?.value !== undefined ? Number(data.value) : null;
  const status = getPollutantStatus(pollutantKey, val);

  // Calculate percentage of WHO limit for the bar (clamped 0 to 100)
  const whoLimit = spec.who24hLimit || 25;
  const rawRatio = val !== null ? (val / whoLimit) * 100 : 0;
  const barWidth = Math.min(100, Math.max(4, rawRatio));

  return (
    <div 
      className="glass-panel glass-panel-hover" 
      role="button"
      tabIndex="0"
      aria-expanded={isExpanded}
      aria-label={`Pollutant ${spec.fullName}: ${val !== null ? val : 'no data'} ${spec.unit}. Press Enter or Space to toggle details.`}
      style={{ 
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        transition: 'all 0.2s ease'
      }}
      onClick={() => setIsExpanded(!isExpanded)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsExpanded(!isExpanded);
        }
      }}
    >
      <div>
        {/* Top Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                {spec.name}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                {spec.fullName}
              </span>
            </div>
          </div>
          
          <span 
            className="badge" 
            style={{ 
              background: status.badgeBg, 
              color: status.color, 
              fontSize: '0.7rem',
              padding: '0.15rem 0.5rem',
              whiteSpace: 'nowrap'
            }}
          >
            {val === null ? 'No Data' : status.label}
          </span>
        </div>

        {/* Current Reading */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.4rem', margin: '0.5rem 0' }}>
          <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', lineHeight: 1 }}>
            {val !== null ? (val % 1 === 0 ? val : val.toFixed(1)) : '--'}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
            {spec.unit}
          </span>
        </div>

        {/* WHO Guideline Comparison Bar */}
        <div style={{ marginTop: '0.65rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
            <span>WHO Safe Benchmark</span>
            <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
              ≤ {whoLimit} {spec.unit}
            </span>
          </div>

          <div style={{ 
            width: '100%', 
            height: '6px', 
            background: 'var(--bg-secondary)', 
            borderRadius: '999px', 
            overflow: 'hidden',
            position: 'relative'
          }}>
            <div 
              style={{ 
                width: `${barWidth}%`, 
                height: '100%', 
                background: status.color,
                borderRadius: '999px',
                transition: 'width 0.6s ease'
              }} 
            />
          </div>
        </div>
      </div>

      {/* Accordion / Details Drawer */}
      {isExpanded && (
        <div 
          className="fade-in" 
          style={{ 
            marginTop: '1rem', 
            paddingTop: '0.85rem', 
            borderTop: '1px solid var(--border-subtle)',
            fontSize: '0.78rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.45
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <p style={{ marginBottom: '0.4rem' }}>{spec.description}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', marginTop: '0.5rem' }}>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Sources: </strong> 
              {spec.sources}
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>Health Impact: </strong> 
              {spec.healthRisk}
            </div>
          </div>
        </div>
      )}

      {/* Micro expand prompt */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between', 
        marginTop: '0.75rem', 
        paddingTop: '0.5rem', 
        borderTop: '1px solid rgba(255, 255, 255, 0.04)',
        fontSize: '0.72rem',
        color: 'var(--text-muted)'
      }}>
        <span>{isExpanded ? 'Hide details' : 'Learn more & sources'}</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </div>
    </div>
  );
}
