import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  AlertCircle, 
  ShieldCheck, 
  Wind, 
  ArrowUpRight, 
  Calendar, 
  Activity,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import AQIGauge from '../AQIGauge';
import WeatherWidget from '../WeatherWidget';
import PollutantCard from '../PollutantCard';
import TrendChart from '../TrendChart';
import HourlyTimeline from '../HourlyTimeline';

export default function DashboardView({ 
  currentLocation, 
  data, 
  onSelectTab, 
  onOpenLocationModal,
  tempUnit = 'C',
  onToggleTempUnit
}) {
  if (!data) return null;

  const {
    usAQI = 0,
    aqiCategory = {},
    europeanAQI = null,
    dominantPollutant = 'PM2.5',
    pollutants = {},
    weather = {},
    hourlyPoints = [],
    cleanestHour = null,
    peakHour = null
  } = data;

  const pollutantKeys = ['pm2_5', 'pm10', 'nitrogen_dioxide', 'ozone', 'sulphur_dioxide', 'carbon_monoxide', 'dust', 'uv_index'];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Hero Location & Air Summary Card */}
      <div 
        className="glass-panel" 
        style={{
          padding: '1.75rem 2rem',
          position: 'relative',
          overflow: 'hidden',
          background: `linear-gradient(135deg, rgba(18, 30, 54, 0.9) 0%, rgba(13, 21, 39, 0.95) 100%)`,
          border: `1px solid ${aqiCategory.border || 'var(--border-subtle)'}`
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)', border: '1px solid rgba(20, 184, 166, 0.3)' }}>
                <span className="pulse-indicator" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--teal-400)', display: 'inline-block' }} />
                Live Atmospheric Telemetry
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Open-Meteo Air Quality Grid</span>
            </div>

            <h1 style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              {currentLocation ? currentLocation.name : 'Current Location'}
            </h1>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
              {[currentLocation?.admin1, currentLocation?.country].filter(Boolean).join(', ')} 
              {currentLocation?.latitude && ` • Coords: ${currentLocation.latitude.toFixed(2)}°N, ${currentLocation.longitude.toFixed(2)}°E`}
            </p>
          </div>

          {/* Quick Action Badges */}
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onSelectTab('routine')}
              className="btn btn-secondary"
              style={{ fontSize: '0.8rem', padding: '0.5rem 0.9rem' }}
            >
              <Activity size={15} style={{ color: 'var(--teal-400)' }} />
              <span>Daily Routine</span>
            </button>
            <button
              onClick={() => onSelectTab('assistant')}
              className="btn btn-primary"
              style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}
            >
              <Sparkles size={15} />
              <span>Ask AirSense AI</span>
            </button>
          </div>
        </div>

        {/* Dynamic Quick Status Callout */}
        <div style={{
          marginTop: '1.25rem',
          padding: '0.85rem 1.15rem',
          borderRadius: 'var(--radius-md)',
          background: aqiCategory.badgeBg || 'rgba(20, 184, 166, 0.08)',
          border: `1px solid ${aqiCategory.border || 'rgba(20, 184, 166, 0.2)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.4rem' }}>
              {usAQI <= 50 ? '🌿' : usAQI <= 100 ? '🌤️' : usAQI <= 150 ? '⚠️' : '🚨'}
            </span>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: aqiCategory.accentColor || '#34D399' }}>
                {aqiCategory.name} Conditions (AQI {usAQI})
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {aqiCategory.description}
              </div>
            </div>
          </div>

          {cleanestHour && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-primary)', background: 'rgba(0, 0, 0, 0.2)', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
              Cleanest window today: <strong>{cleanestHour.hour}</strong> (AQI ~{cleanestHour.aqi})
            </div>
          )}
        </div>
      </div>

      {/* Row 1: Primary AQI Gauge + Weather Widget */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        <AQIGauge 
          aqi={usAQI} 
          aqiCategory={aqiCategory} 
          europeanAQI={europeanAQI} 
          dominantPollutant={dominantPollutant} 
        />
        <WeatherWidget 
          weather={weather} 
          unit={tempUnit} 
          onToggleUnit={onToggleTempUnit} 
        />
      </div>

      {/* Row 2: 24-Hour Diurnal Timeline Heatmap */}
      <HourlyTimeline 
        hourlyData={hourlyPoints} 
        cleanestHour={cleanestHour} 
        peakHour={peakHour} 
      />

      {/* Row 3: Pollutant Metric Breakdown Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Individual Pollutant Concentrations
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              Compared in real-time against World Health Organization (WHO) 2021 air quality standards
            </p>
          </div>
          <button
            onClick={() => onSelectTab('explorer')}
            className="btn btn-ghost"
            style={{ fontSize: '0.8rem', color: 'var(--teal-400)', padding: '0.4rem 0.6rem' }}
          >
            <span>Explore All Compounds</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem'
        }}>
          {pollutantKeys.map((key) => (
            <PollutantCard 
              key={key} 
              pollutantKey={key} 
              data={pollutants[key]} 
            />
          ))}
        </div>
      </div>

      {/* Row 4: 24-Hour & Multi-Day Interactive Trend Chart */}
      <TrendChart hourlyData={hourlyPoints} />

      {/* Row 5: Actionable Quick Routine Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem'
      }}>
        {/* Card 1: Exercise Advice */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--teal-400)', marginBottom: '0.5rem' }}>
            <Activity size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Outdoor Exercise</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {aqiCategory.exerciseAdvice}
          </p>
          <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Outdoor Suitability Score: <strong style={{ color: aqiCategory.color }}>{aqiCategory.outdoorScore}/100</strong>
          </div>
        </div>

        {/* Card 2: Ventilation Advice */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--mint-400)', marginBottom: '0.5rem' }}>
            <Wind size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Home Ventilation</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {aqiCategory.windowAdvice}
          </p>
          <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Status: <strong style={{ color: 'var(--text-primary)' }}>{usAQI <= 100 ? 'Recommended' : 'Restrict Openings'}</strong>
          </div>
        </div>

        {/* Card 3: Mask Advice */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38BDF8', marginBottom: '0.5rem' }}>
            <ShieldCheck size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>Mask & Commute</h4>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
            {aqiCategory.maskAdvice}
          </p>
          <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Guideline: <strong style={{ color: 'var(--text-primary)' }}>{usAQI <= 100 ? 'Optional' : 'N95 / KN95'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
