import React from 'react';
import { Clock, Sparkles, AlertOctagon } from 'lucide-react';
import { getAQICategory } from '../services/aqiUtils';

export default function HourlyTimeline({ hourlyData = [], cleanestHour = null, peakHour = null }) {
  const points = (hourlyData || []).slice(0, 24);

  if (!points || points.length === 0) return null;

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Clock size={18} style={{ color: 'var(--teal-400)' }} />
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            24-Hour Diurnal Cleanliness Matrix
          </h3>
        </div>

        {/* Cleanest vs Peak Callouts */}
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {cleanestHour && (
            <div className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              <Sparkles size={13} />
              <span>Cleanest Air: {cleanestHour.hour} (AQI {cleanestHour.aqi})</span>
            </div>
          )}
          {peakHour && peakHour.aqi > 50 && (
            <div className="badge" style={{ background: 'rgba(239, 68, 68, 0.15)', color: '#F87171', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
              <AlertOctagon size={13} />
              <span>Peak Smog: {peakHour.hour} (AQI {peakHour.aqi})</span>
            </div>
          )}
        </div>
      </div>

      {/* Grid of hourly blocks */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(36px, 1fr))',
        gap: '0.35rem',
        marginTop: '0.75rem'
      }}>
        {points.map((pt, i) => {
          const cat = getAQICategory(pt.aqi);
          const isCleanest = cleanestHour && cleanestHour.time === pt.time;
          const isPeak = peakHour && peakHour.time === pt.time && peakHour.aqi > 50;

          return (
            <div 
              key={i} 
              title={`${pt.hour}: AQI ${pt.aqi} (${cat.name})`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '0.5rem 0.2rem',
                borderRadius: 'var(--radius-sm)',
                background: cat.badgeBg,
                border: isCleanest ? '2px solid #10B981' : isPeak ? '2px solid #EF4444' : `1px solid ${cat.border}`,
                transition: 'transform 0.15s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                {pt.hour.replace(' AM', 'a').replace(' PM', 'p')}
              </span>
              <div 
                style={{ 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  background: cat.color,
                  margin: '0.3rem 0'
                }} 
              />
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: cat.color }}>
                {pt.aqi}
              </span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.25rem',
        marginTop: '1rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--border-subtle)',
        flexWrap: 'wrap',
        fontSize: '0.72rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }}></span>
          <span>0-50 Good</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B' }}></span>
          <span>51-100 Moderate</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F97316' }}></span>
          <span>101-150 Sensitive</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444' }}></span>
          <span>151+ Unhealthy</span>
        </div>
      </div>
    </div>
  );
}
