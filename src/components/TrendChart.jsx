import React, { useState } from 'react';
import { Calendar, TrendingUp } from 'lucide-react';
import { getAQICategory } from '../services/aqiUtils';

export default function TrendChart({ hourlyData = [] }) {
  const [selectedMetric, setSelectedMetric] = useState('aqi');
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Take first 24-30 points for a concise, legible view
  const points = hourlyData.slice(0, 24);

  if (!points || points.length === 0) {
    return (
      <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No hourly trend forecast available for this location.
      </div>
    );
  }

  const metricConfig = {
    aqi: { name: 'US AQI', key: 'aqi', unit: 'AQI', color: '#14B8A6' },
    pm2_5: { name: 'PM2.5', key: 'pm2_5', unit: 'µg/m³', color: '#38BDF8' },
    pm10: { name: 'PM10', key: 'pm10', unit: 'µg/m³', color: '#FBBF24' },
    ozone: { name: 'Ozone (O₃)', key: 'ozone', unit: 'µg/m³', color: '#A78BFA' },
    nitrogen_dioxide: { name: 'NO₂', key: 'nitrogen_dioxide', unit: 'µg/m³', color: '#F87171' }
  };

  const activeConf = metricConfig[selectedMetric] || metricConfig.aqi;

  // Compute SVG dimensions and scale
  const width = 800;
  const height = 220;
  const paddingLeft = 45;
  const paddingRight = 25;
  const paddingTop = 25;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const values = points.map(p => p[activeConf.key] || 0);
  const minVal = 0;
  let maxVal = Math.max(...values, 10);
  // Add 15% headroom
  maxVal = Math.ceil(maxVal * 1.15);

  const getX = (index) => paddingLeft + (index / (points.length - 1)) * chartWidth;
  const getY = (val) => paddingTop + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;

  // Build SVG path
  let pathD = '';
  let areaD = '';
  points.forEach((pt, idx) => {
    const x = getX(idx);
    const y = getY(pt[activeConf.key] || 0);
    if (idx === 0) {
      pathD += `M ${x} ${y}`;
      areaD += `M ${x} ${paddingTop + chartHeight} L ${x} ${y}`;
    } else {
      // Smooth cubic bezier
      const prevX = getX(idx - 1);
      const prevY = getY(points[idx - 1][activeConf.key] || 0);
      const cpX1 = prevX + (x - prevX) / 2;
      const cpY1 = prevY;
      const cpX2 = prevX + (x - prevX) / 2;
      const cpY2 = y;
      pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
      areaD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
    }
  });

  const lastX = getX(points.length - 1);
  areaD += ` L ${lastX} ${paddingTop + chartHeight} Z`;

  // Horizontal guide lines
  const gridLines = [0, 0.25, 0.5, 0.75, 1.0].map(ratio => {
    const val = Math.round(minVal + ratio * (maxVal - minVal));
    const y = getY(val);
    return { val, y };
  });

  return (
    <div className="glass-panel" style={{ padding: '1.75rem', position: 'relative' }}>
      {/* Header & Metric Picker */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} style={{ color: 'var(--teal-400)' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              24-Hour Forecast & Trend Analysis
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
            Atmospheric dispersion trajectory modeled from Open-Meteo hourly projections
          </p>
        </div>

        {/* Tab Pills */}
        <div style={{
          display: 'flex',
          background: 'var(--bg-secondary)',
          padding: '0.25rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          overflowX: 'auto',
          maxWidth: '100%'
        }}>
          {Object.keys(metricConfig).map(k => (
            <button
              key={k}
              onClick={() => { setSelectedMetric(k); setHoveredPoint(null); }}
              style={{
                background: selectedMetric === k ? 'var(--bg-card)' : 'transparent',
                color: selectedMetric === k ? 'var(--teal-400)' : 'var(--text-secondary)',
                border: selectedMetric === k ? '1px solid rgba(20, 184, 166, 0.3)' : '1px solid transparent',
                borderRadius: 'var(--radius-sm)',
                padding: '0.35rem 0.75rem',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
                whiteSpace: 'nowrap'
              }}
            >
              {metricConfig[k].name}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive SVG Chart */}
      <div style={{ width: '100%', position: 'relative' }}>
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          style={{ width: '100%', height: 'auto', overflow: 'visible', display: 'block' }}
        >
          <defs>
            <linearGradient id={`gradient-${selectedMetric}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={activeConf.color} stopOpacity="0.35" />
              <stop offset="90%" stopColor={activeConf.color} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {gridLines.map((gl, i) => (
            <g key={i}>
              <line 
                x1={paddingLeft} 
                y1={gl.y} 
                x2={width - paddingRight} 
                y2={gl.y} 
                stroke="rgba(255, 255, 255, 0.05)" 
                strokeDasharray="4 4" 
              />
              <text 
                x={paddingLeft - 8} 
                y={gl.y + 4} 
                fill="#64748B" 
                fontSize="10" 
                textAnchor="end"
                fontFamily="var(--font-mono)"
              >
                {gl.val}
              </text>
            </g>
          ))}

          {/* Area Fill */}
          <path d={areaD} fill={`url(#gradient-${selectedMetric})`} />

          {/* Smooth Line */}
          <path 
            d={pathD} 
            fill="none" 
            stroke={activeConf.color} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />

          {/* Interactive Points and X Axis Labels */}
          {points.map((pt, idx) => {
            const x = getX(idx);
            const y = getY(pt[activeConf.key] || 0);
            const showLabel = idx % 3 === 0 || idx === points.length - 1;

            return (
              <g key={idx}>
                {/* X axis tick & hour label */}
                {showLabel && (
                  <text 
                    x={x} 
                    y={height - 12} 
                    fill="#94A3B8" 
                    fontSize="10" 
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    {pt.hour}
                  </text>
                )}

                {/* Point on hover */}
                <circle
                  cx={x}
                  cy={y}
                  r={hoveredPoint === idx ? 6 : 3}
                  fill={hoveredPoint === idx ? '#FFFFFF' : activeConf.color}
                  stroke={activeConf.color}
                  strokeWidth={hoveredPoint === idx ? 3 : 1}
                  style={{ cursor: 'pointer', transition: 'r 0.15s ease' }}
                  onMouseEnter={() => setHoveredPoint(idx)}
                />

                {/* Vertical hover capture band */}
                <rect
                  x={x - (chartWidth / points.length) / 2}
                  y={paddingTop}
                  width={chartWidth / points.length}
                  height={chartHeight}
                  fill="transparent"
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredPoint(idx)}
                />
              </g>
            );
          })}

          {/* Hover Crosshair & Tooltip */}
          {hoveredPoint !== null && points[hoveredPoint] && (
            <g>
              <line
                x1={getX(hoveredPoint)}
                y1={paddingTop}
                x2={getX(hoveredPoint)}
                y2={paddingTop + chartHeight}
                stroke="rgba(255, 255, 255, 0.25)"
                strokeDasharray="2 2"
              />
            </g>
          )}
        </svg>

        {/* Hover Floating Card */}
        {hoveredPoint !== null && points[hoveredPoint] && (
          <div 
            style={{
              position: 'absolute',
              top: '0px',
              left: `${(getX(hoveredPoint) / width) * 100}%`,
              transform: 'translate(-50%, -100%)',
              marginTop: '-6px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.4rem 0.75rem',
              boxShadow: 'var(--shadow-md)',
              pointerEvents: 'none',
              zIndex: 10,
              whiteSpace: 'nowrap',
              fontSize: '0.75rem'
            }}
          >
            <div style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
              {points[hoveredPoint].hour}
            </div>
            <div style={{ color: activeConf.color, fontWeight: 700, fontSize: '0.9rem' }}>
              {points[hoveredPoint][activeConf.key]} {activeConf.unit}
            </div>
            {selectedMetric === 'aqi' && (
              <div style={{ color: getAQICategory(points[hoveredPoint].aqi).color, fontSize: '0.7rem' }}>
                {getAQICategory(points[hoveredPoint].aqi).name}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
