import React, { useState } from 'react';
import { 
  Activity, 
  Wind, 
  Car, 
  Home, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ShieldCheck, 
  Flame, 
  Bike, 
  Footprints, 
  Dumbbell,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { getAQICategory } from '../../services/aqiUtils';

export default function SmartRoutineView({ data, currentLocation }) {
  const [selectedActivity, setSelectedActivity] = useState('jogging');

  if (!data) return null;

  const {
    usAQI = 45,
    aqiCategory = {},
    pollutants = {},
    weather = {},
    hourlyPoints = [],
    cleanestHour = null,
    peakHour = null
  } = data;

  // Compute routine scores based on actual data
  const outdoorScore = aqiCategory.outdoorScore || 85;
  const pm25 = pollutants.pm2_5?.value || 0;
  const o3 = pollutants.ozone?.value || 0;
  const no2 = pollutants.nitrogen_dioxide?.value || 0;

  // Activities definitions
  const activities = [
    {
      id: 'jogging',
      name: 'Running & Jogging',
      icon: Activity,
      intensity: 'High Aerobic (8-10x ventilation)',
      status: usAQI <= 50 ? 'Optimal' : usAQI <= 100 ? 'Caution for Sensitive' : 'Move Indoors',
      statusColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#F59E0B' : '#EF4444',
      advice: usAQI <= 50 
        ? 'Deep pulmonary respiration is safe. Excellent conditions for 5K-10K outdoor runs.' 
        : usAQI <= 100 
        ? 'Safe for healthy adults. Keep tempo moderate; asthmatics should take preventive puffs.' 
        : 'High particulate intake will trigger alveolar inflammation. Move workout to an indoor treadmill.'
    },
    {
      id: 'cycling',
      name: 'Cycling & Biking',
      icon: Bike,
      intensity: 'Moderate-High Aerobic',
      status: usAQI <= 50 ? 'Optimal' : usAQI <= 100 ? 'Good' : 'Avoid Busy Roads',
      statusColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#10B981' : '#F97316',
      advice: usAQI <= 50 
        ? 'Ideal cycling conditions across greenways and park corridors.' 
        : usAQI <= 100 
        ? 'Safe to cycle. Choose protected bikeways away from diesel freight routes.' 
        : 'Cyclists inhale 3x more roadside NO₂ and black carbon. Wear a filtered respirator mask if commuting.'
    },
    {
      id: 'walking',
      name: 'Walking & Strolling',
      icon: Footprints,
      intensity: 'Low Aerobic',
      status: usAQI <= 150 ? 'Safe' : 'Limit Duration',
      statusColor: usAQI <= 150 ? '#10B981' : '#EF4444',
      advice: usAQI <= 100 
        ? 'Safe for all age groups. Great time for a brisk neighborhood walk or dog walking.' 
        : usAQI <= 150 
        ? 'Generally fine for healthy individuals; seniors and young toddlers should take frequent breaks.' 
        : 'Wear an N95 mask for essential walks. Avoid prolonged wandering outside.'
    },
    {
      id: 'sports',
      name: 'Outdoor Team Sports',
      icon: Dumbbell,
      intensity: 'High Intermittent Exertion',
      status: usAQI <= 100 ? 'Safe' : 'Move to Gymnasium',
      statusColor: usAQI <= 100 ? '#10B981' : '#EF4444',
      advice: usAQI <= 50 
        ? 'Soccer, basketball, tennis, and field sports fully recommended.' 
        : usAQI <= 100 
        ? 'Hydrate frequently. Have children take breaks if breathing feels heavy.' 
        : 'Postpone intense matches. Microscopic particles aggravate airway hyperreactivity in players.'
    }
  ];

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Banner */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '1.75rem 2rem',
          background: 'linear-gradient(135deg, rgba(18, 30, 54, 0.9) 0%, rgba(13, 21, 39, 0.95) 100%)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
            <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)', border: '1px solid rgba(20, 184, 166, 0.3)' }}>
              Tailored Daily Guidance
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Based on {currentLocation?.name} Live Data</span>
          </div>

          <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            Smart Daily Air Routine
          </h1>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem', maxWidth: '650px' }}>
            Optimize your daily decisions—exercise safely, ventilate your home at the cleanest hour, and minimize roadway exposure during your commute.
          </p>
        </div>

        {/* Big Routine Score Pill */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: `1px solid ${aqiCategory.border || 'var(--border-subtle)'}`,
          borderRadius: 'var(--radius-lg)',
          padding: '1rem 1.5rem',
          textAlign: 'center',
          minWidth: '150px'
        }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
            Outdoor Suitability
          </div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, color: aqiCategory.color, lineHeight: 1.1, marginTop: '0.2rem' }}>
            {outdoorScore}<span style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>/100</span>
          </div>
          <div style={{ fontSize: '0.75rem', fontWeight: 600, color: aqiCategory.accentColor, marginTop: '0.2rem' }}>
            {aqiCategory.name}
          </div>
        </div>
      </div>

      {/* Section 1: Outdoor Activity & Exercise Guidance */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={20} style={{ color: 'var(--teal-400)' }} />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                1. Exercise & Physical Activity Suitability
              </h3>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Select an activity to review physiological exposure and personalized pacing advice
            </p>
          </div>

          {cleanestHour && (
            <div className="badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
              <Sparkles size={14} />
              <span>Recommended Workout Window: {cleanestHour.hour} (AQI ~{cleanestHour.aqi})</span>
            </div>
          )}
        </div>

        {/* Activity Selector Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          {activities.map((act) => {
            const Icon = act.icon;
            const isSel = selectedActivity === act.id;

            return (
              <div
                key={act.id}
                onClick={() => setSelectedActivity(act.id)}
                style={{
                  background: isSel ? 'rgba(20, 184, 166, 0.12)' : 'var(--bg-secondary)',
                  border: isSel ? '1px solid rgba(20, 184, 166, 0.4)' : '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.15rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: isSel ? 'var(--teal-500)' : 'var(--bg-card)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isSel ? '#FFFFFF' : 'var(--teal-400)'
                  }}>
                    <Icon size={18} />
                  </div>

                  <span 
                    className="badge" 
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.05)', 
                      color: act.statusColor,
                      fontSize: '0.7rem' 
                    }}
                  >
                    {act.status}
                  </span>
                </div>

                <div style={{ marginTop: '0.85rem' }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {act.name}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {act.intensity}
                  </div>
                </div>

                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.65rem', lineHeight: 1.4 }}>
                  {act.advice}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Home Ventilation & Window-Opening Guidance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* Card A: Window-Opening Scheduler */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Wind size={20} style={{ color: 'var(--mint-400)' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              2. Window & Natural Ventilation
            </h3>
          </div>

          <div style={{
            background: usAQI <= 100 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${usAQI <= 100 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            marginBottom: '1rem'
          }}>
            <div style={{ fontSize: '0.92rem', fontWeight: 700, color: usAQI <= 100 ? '#34D399' : '#F87171' }}>
              {usAQI <= 50 
                ? '🟢 Windows Open: Strongly Encouraged' 
                : usAQI <= 100 
                ? '🟡 Timed Opening Recommended' 
                : '🔴 Windows Closed: Keep Sealed'}
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.35rem', lineHeight: 1.45 }}>
              {aqiCategory.windowAdvice}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--teal-400)', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Best Window Slot: </strong> 
                {cleanestHour ? `${cleanestHour.hour} provides lowest particulate concentration.` : 'Early morning (06:00-08:00)'}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--teal-400)', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>15-Minute Flush Rule: </strong>
                Open windows on opposing facades for 15 minutes to replace stagnant CO₂ without allowing soot deposition.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: 'var(--teal-400)', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Post-Ventilation Purge: </strong>
                Run your HEPA air filter for 20 minutes after closing windows to capture ingress dust.
              </div>
            </div>
          </div>
        </div>

        {/* Card B: Commute & Travel Exposure Reduction */}
        <div className="glass-panel" style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Car size={20} style={{ color: '#38BDF8' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              3. Commute & Transit Optimization
            </h3>
          </div>

          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Mask Recommendation</span>
              <span className="badge" style={{ background: usAQI > 100 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)', color: usAQI > 100 ? '#F87171' : '#34D399' }}>
                {usAQI <= 50 ? 'No Mask Needed' : usAQI <= 100 ? 'Optional' : 'N95 Respirator'}
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem', lineHeight: 1.45 }}>
              {aqiCategory.maskAdvice}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: '#38BDF8', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Vehicle Recirculation (🔂): </strong>
                Switch air intake to cabin recirculation mode in tunnels or stop-and-go traffic to block NO₂ from exhausts.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: '#38BDF8', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Parallel Road Strategy: </strong>
                Walking or biking one street parallel to an arterial boulevard reduces direct diesel soot exposure by 40%.
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
              <CheckCircle2 size={16} style={{ color: '#38BDF8', marginTop: '0.2rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--text-primary)' }}>Avoid Idling Queues: </strong>
                Turn off engine during railway crossings or pickup lines; idling concentrates toxic benzene around your vehicle.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Household Air Quality Best Practices */}
      <div className="glass-panel" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <Home size={20} style={{ color: '#FBBF24' }} />
          <div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              4. Household Air Management Protocol
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              Indoor pollutant levels can frequently exceed outdoor concentrations due to combustion and volatile chemicals
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
          {/* Tip 1 */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.15rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              🍳 Kitchen Range Exhaust
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Gas ranges emit significant NO₂ and ultrafine aerosols. Always run the overhead extractor fan on high whenever cooking or frying.
            </p>
          </div>

          {/* Tip 2 */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.15rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              🌀 True HEPA Filtration
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Position your HEPA purifier in the bedroom where you spend 7-8 continuous hours. Keep Bedroom doors closed for maximum Clean Air Delivery.
            </p>
          </div>

          {/* Tip 3 */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.15rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              💧 Humidity Equilibrium (40-50%)
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Current outdoor relative humidity is {weather.humidity || 50}%. Aim for 40-50% RH indoors to suppress dust mite growth and prevent dry airway membranes.
            </p>
          </div>

          {/* Tip 4 */}
          <div style={{ background: 'var(--bg-secondary)', padding: '1.15rem', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
              🕯️ Minimize Synthetic Scents
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              Paraffin candles and aerosol fresheners emit VOCs and soot. Avoid burning scented candles when outdoor air prevents fresh ventilation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
