import React, { useState } from 'react';
import { Thermometer, Droplets, Wind, Compass, CloudRain } from 'lucide-react';

export default function WeatherWidget({ weather = {}, unit = 'C', onToggleUnit }) {
  const tempC = weather.temperature;
  const tempF = tempC !== null && tempC !== undefined ? Math.round((tempC * 9/5) + 32) : null;
  const apparentC = weather.apparentTemperature;
  const apparentF = apparentC !== null && apparentC !== undefined ? Math.round((apparentC * 9/5) + 32) : null;

  const currentTemp = unit === 'C' ? `${tempC}°C` : `${tempF}°F`;
  const currentApparent = unit === 'C' ? `${apparentC}°C` : `${apparentF}°F`;

  const windSpeed = weather.windSpeed; // km/h
  const humidity = weather.humidity;

  // Determine environmental dispersion impact
  let dispersionNote = 'Atmospheric conditions are stable.';
  let dispersionColor = 'var(--teal-400)';
  if (windSpeed !== null) {
    if (windSpeed < 6) {
      dispersionNote = 'Low wind speed (< 6 km/h) creates stagnation, trapping vehicle exhaust near ground level.';
      dispersionColor = '#F59E0B';
    } else if (windSpeed < 18) {
      dispersionNote = 'Moderate breeze promotes healthy horizontal ventilation and steady particle dispersion.';
      dispersionColor = '#10B981';
    } else {
      dispersionNote = 'Brisk wind (> 18 km/h) provides rapid atmospheric flushing, but may kick up mineral dust.';
      dispersionColor = '#38BDF8';
    }
  }

  // Get wind direction cardinal
  const getCardinal = (deg) => {
    if (deg === null || deg === undefined) return 'N/A';
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const idx = Math.round(deg / 22.5) % 16;
    return directions[idx];
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700 }}>
              Meteorological Link
            </span>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '0.15rem' }}>
              Surface Weather Telemetry
            </h3>
          </div>

          {/* Unit Toggle */}
          <button
            onClick={onToggleUnit}
            className="btn btn-secondary"
            style={{ padding: '0.2rem 0.55rem', fontSize: '0.72rem', borderRadius: 'var(--radius-sm)' }}
            title="Toggle Temperature Unit (°C / °F)"
          >
            °C / °F
          </button>
        </div>

        {/* Temperature & Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem' }}>
          {/* Temperature */}
          <div style={{ background: 'var(--bg-secondary)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              <Thermometer size={15} style={{ color: '#F87171' }} />
              <span>Ambient Temp</span>
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {tempC !== null ? currentTemp : '--'}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              Feels like {apparentC !== null ? currentApparent : '--'}
            </div>
          </div>

          {/* Humidity */}
          <div style={{ background: 'var(--bg-secondary)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              <Droplets size={15} style={{ color: '#38BDF8' }} />
              <span>Rel. Humidity</span>
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {humidity !== null ? `${humidity}%` : '--'}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              {humidity > 70 ? 'High moisture' : humidity < 35 ? 'Dry air' : 'Optimal'}
            </div>
          </div>

          {/* Wind Speed */}
          <div style={{ background: 'var(--bg-secondary)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              <Wind size={15} style={{ color: '#34D399' }} />
              <span>Wind Speed</span>
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {windSpeed !== null ? `${windSpeed}` : '--'}
              <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)', marginLeft: '0.3rem' }}>km/h</span>
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              Velocity gradient
            </div>
          </div>

          {/* Wind Direction */}
          <div style={{ background: 'var(--bg-secondary)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
              <Compass size={15} style={{ color: '#A78BFA' }} />
              <span>Direction</span>
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              {getCardinal(weather.windDirection)}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
              {weather.windDirection !== null ? `${weather.windDirection}° Azimuth` : 'Calm'}
            </div>
          </div>
        </div>
      </div>

      {/* Dispersion Narrative Footnote */}
      <div style={{
        marginTop: '1rem',
        padding: '0.75rem 0.9rem',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border-subtle)',
        fontSize: '0.75rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.4
      }}>
        <strong style={{ color: dispersionColor }}>Dispersion Insight: </strong>
        {dispersionNote}
      </div>
    </div>
  );
}
