import React, { useState } from 'react';
import { 
  Leaf, 
  Car, 
  Bike, 
  Train, 
  Hourglass, 
  Thermometer, 
  DollarSign, 
  Sparkles, 
  Info, 
  CheckCircle,
  HelpCircle,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ImpactCalculatorView({ currentLocation }) {
  // Slider states
  const [activeWalkKm, setActiveWalkKm] = useState(15); // km/week walked or cycled
  const [transitKm, setTransitKm] = useState(30);       // km/week public transit instead of solo car
  const [idlingMins, setIdlingMins] = useState(10);     // minutes of vehicle idling avoided per day
  const [tempAdjust, setTempAdjust] = useState(1.5);    // thermostat adjustment in °C
  const [pledged, setPledged] = useState(false);
  const [showMethodology, setShowMethodology] = useState(false);

  // Environmental Calculations based on EPA & DEFRA standards:
  // 1. Driving displacement:
  // Average ICE passenger vehicle emits 171g CO2/km, 0.035g PM2.5/km, 0.32g NOx/km
  const kmWalkPerMonth = activeWalkKm * 4.33;
  const kmTransitPerMonth = transitKm * 4.33;

  // Transit emits ~48g CO2/km per passenger vs 171g for car = net savings of 123g CO2/km
  const co2FromWalking = kmWalkPerMonth * 0.171; // kg
  const co2FromTransit = kmTransitPerMonth * 0.123; // kg

  // Idling: 10 mins idling = 0.2 liters fuel = 480g CO2/day = 14.4 kg CO2/month
  const idlingDaysPerMonth = 24;
  const co2FromIdling = (idlingMins * 0.048) * idlingDaysPerMonth; // kg

  // Thermostat: 1.5°C adjustment saves ~18 kg CO2/month
  const co2FromEnergy = tempAdjust * 12.0; // kg

  const totalCo2Monthly = Math.round((co2FromWalking + co2FromTransit + co2FromIdling + co2FromEnergy) * 10) / 10;
  const totalCo2Annual = Math.round(totalCo2Monthly * 12);

  // Particulates & Roadside Toxins:
  // Direct PM2.5 saved (exhaust + brake wear: ~0.035g/km)
  const pm25SavedGrams = Math.round(((kmWalkPerMonth * 0.035) + (kmTransitPerMonth * 0.025) + (idlingMins * idlingDaysPerMonth * 0.01)) * 10) / 10;

  // NOx saved (roadside gas that causes asthma: ~0.32g/km)
  const noxSavedGrams = Math.round(((kmWalkPerMonth * 0.32) + (kmTransitPerMonth * 0.22) + (idlingMins * idlingDaysPerMonth * 0.08)) * 10) / 10;

  // Tree equivalent: 1 mature tree absorbs ~22kg CO2 per year (~1.83kg / month)
  const treesEquivalent = Math.max(1, Math.round((totalCo2Monthly / 1.83) * 10) / 10);

  // Fuel cost savings estimate ($0.16 per km fuel + maintenance)
  const moneySaved = Math.round((kmWalkPerMonth * 0.16) + (kmTransitPerMonth * 0.08) + (idlingMins * idlingDaysPerMonth * 0.03));

  const triggerPledge = () => {
    setPledged(true);
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#10B981', '#14B8A6', '#34D399', '#38BDF8', '#F59E0B']
      });
    } catch {
      // fallback
    }
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Top Banner */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '1.75rem 2rem',
          background: 'linear-gradient(135deg, rgba(18, 30, 54, 0.9) 0%, rgba(13, 21, 39, 0.95) 100%)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)', border: '1px solid rgba(20, 184, 166, 0.3)' }}>
            Neighborhood Air Basin Stewardship
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>EPA & DEFRA Emissions Factors</span>
        </div>

        <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
          Personal Environmental Impact Calculator
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem', maxWidth: '650px' }}>
          Explore how modest routine adjustments in {currentLocation?.name || 'your community'} measurably reduce fine particulates and greenhouse gases in your immediate breathing zone.
        </p>

        {/* Methodology Toggle */}
        <div style={{ marginTop: '1rem' }}>
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="btn btn-secondary"
            style={{ fontSize: '0.76rem', padding: '0.35rem 0.75rem' }}
          >
            <Info size={14} style={{ color: 'var(--teal-400)' }} />
            <span>{showMethodology ? 'Hide Calculation Methodology' : 'View Transparent Calculation Formulas'}</span>
          </button>
        </div>

        {/* Methodology Card */}
        {showMethodology && (
          <div 
            className="fade-in" 
            style={{
              marginTop: '1rem',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5
            }}
          >
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              Transparent Scientific Reference Standards:
            </h4>
            <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <li><strong>Passenger Car Emission Baseline:</strong> 171 g CO₂ / km, 0.035 g PM2.5 / km (direct exhaust & brake dust), 0.32 g NOx / km (Source: US EPA Light-Duty GHG Equivalencies & UK DEFRA Conversion Factors).</li>
              <li><strong>Public Transit Factor:</strong> Rail/metro achieves ~48 g CO₂ / passenger-km, preventing ~72% emissions relative to solo automobile driving.</li>
              <li><strong>Vehicle Idling:</strong> Internal combustion engines consume ~1.2 liters of gasoline per hour when idling, releasing ~48 g CO₂ per minute alongside toxic unburned volatile organics.</li>
              <li><strong>Tree Carbon Sequestration:</strong> An average urban tree absorbs approximately 22 kg CO₂ annually (~1.83 kg / month).</li>
            </ul>
          </div>
        )}
      </div>

      {/* Main Grid: Interactive Sliders (Left) & Real-time Metrics (Right) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {/* Left Column: Interactive Scenario Sliders */}
        <div className="glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            Explore Daily Routine Shifts
          </h3>

          {/* Slider 1: Active Walking / Cycling */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bike size={18} style={{ color: 'var(--teal-400)' }} />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Walk / Cycle for Short Trips
                </span>
              </div>
              <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)' }}>
                {activeWalkKm} km / week
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="60" 
              step="1"
              value={activeWalkKm} 
              aria-label="Kilometers walked or cycled per week instead of driving"
              aria-valuemin="0"
              aria-valuemax="60"
              aria-valuenow={activeWalkKm}
              aria-valuetext={`${activeWalkKm} kilometers per week`}
              onChange={(e) => setActiveWalkKm(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--teal-500)', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0 km</span>
              <span>Replaces ~{(activeWalkKm * 4.33).toFixed(0)} km of driving / month</span>
              <span>60 km</span>
            </div>
          </div>

          {/* Slider 2: Public Transit */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Train size={18} style={{ color: '#38BDF8' }} />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Public Transit / Metro Shift
                </span>
              </div>
              <span className="badge" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8' }}>
                {transitKm} km / week
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="120" 
              step="5"
              value={transitKm} 
              aria-label="Public transit or metro shift in kilometers per week"
              aria-valuemin="0"
              aria-valuemax="120"
              aria-valuenow={transitKm}
              aria-valuetext={`${transitKm} kilometers per week`}
              onChange={(e) => setTransitKm(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#38BDF8', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0 km</span>
              <span>Replaces solo vehicular commuting</span>
              <span>120 km</span>
            </div>
          </div>

          {/* Slider 3: Avoiding Vehicle Idling */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Hourglass size={18} style={{ color: '#FBBF24' }} />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Eliminate Vehicle Idling
                </span>
              </div>
              <span className="badge" style={{ background: 'rgba(251, 191, 36, 0.15)', color: '#FBBF24' }}>
                {idlingMins} mins / day
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="25" 
              step="1"
              value={idlingMins} 
              aria-label="Minutes of vehicle idling eliminated per day"
              aria-valuemin="0"
              aria-valuemax="25"
              aria-valuenow={idlingMins}
              aria-valuetext={`${idlingMins} minutes per day`}
              onChange={(e) => setIdlingMins(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#FBBF24', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0 min</span>
              <span>Turning engine off while waiting</span>
              <span>25 mins</span>
            </div>
          </div>

          {/* Slider 4: Thermostat Adjustment */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Thermometer size={18} style={{ color: '#F87171' }} />
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Home HVAC Eco Adjustment
                </span>
              </div>
              <span className="badge" style={{ background: 'rgba(248, 113, 113, 0.15)', color: '#F87171' }}>
                ±{tempAdjust}°C
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="3" 
              step="0.5"
              value={tempAdjust} 
              aria-label="Thermostat eco adjustment in degrees Celsius"
              aria-valuemin="0"
              aria-valuemax="3"
              aria-valuenow={tempAdjust}
              aria-valuetext={`plus or minus ${tempAdjust} degrees Celsius`}
              onChange={(e) => setTempAdjust(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#F87171', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              <span>0°C</span>
              <span>Lowering winter heat / raising summer AC</span>
              <span>3°C</span>
            </div>
          </div>
        </div>

        {/* Right Column: Real-Time Results & Impact Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Main Card: CO2 Prevented */}
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'radial-gradient(circle at top right, rgba(20, 184, 166, 0.12), transparent 70%), var(--bg-card)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700 }}>
                Greenhouse Gas Mitigation
              </span>
              <span className="tag-pill">Estimated Monthly</span>
            </div>

            <div style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--teal-400)', lineHeight: 1.1, margin: '0.4rem 0' }}>
              {totalCo2Monthly} <span style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>kg CO₂e</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Prevents approximately <strong>{totalCo2Annual} kg CO₂</strong> per year from heating the global atmosphere.
            </div>
          </div>

          {/* Sub Grid: PM2.5, NOx, Trees, Cash */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            {/* PM2.5 Avoided */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Direct PM2.5 Avoided
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#38BDF8', marginTop: '0.2rem' }}>
                {pm25SavedGrams} <span style={{ fontSize: '0.85rem' }}>grams</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Fine toxic soot prevented from neighborhood street air.
              </div>
            </div>

            {/* Roadside NOx Avoided */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Toxic NO₂ Avoided
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#A78BFA', marginTop: '0.2rem' }}>
                {noxSavedGrams} <span style={{ fontSize: '0.85rem' }}>grams</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Cuts smog precursor at pedestrian eye level.
              </div>
            </div>

            {/* Tree Equivalency */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Urban Tree Equivalent
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#10B981', marginTop: '0.2rem' }}>
                {treesEquivalent} <span style={{ fontSize: '0.85rem' }}>trees</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Monthly absorption equivalent of mature urban trees.
              </div>
            </div>

            {/* Money Saved */}
            <div className="glass-panel" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                Fuel / Running Cost Saved
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FBBF24', marginTop: '0.2rem' }}>
                ${moneySaved} <span style={{ fontSize: '0.85rem' }}>/mo</span>
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Estimated gasoline and vehicle wear saved.
              </div>
            </div>
          </div>

          {/* Clean Air Pledge Action Button */}
          <div 
            className="glass-panel" 
            style={{ 
              padding: '1.25rem', 
              background: pledged ? 'rgba(16, 185, 129, 0.12)' : 'var(--bg-secondary)',
              border: pledged ? '1px solid #10B981' : '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {pledged ? '🎉 Clean Air Commitment Confirmed!' : 'Take the Wavely Clean Air Pledge'}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {pledged 
                  ? `You have pledged to eliminate ~${totalCo2Monthly} kg of emissions this month!`
                  : 'Commit to your chosen weekly travel and idling reduction targets.'}
              </div>
            </div>

            <button
              onClick={triggerPledge}
              className="btn btn-primary"
              style={{ padding: '0.55rem 1.15rem' }}
            >
              <Award size={16} />
              <span>{pledged ? 'Re-commit & Celebrate' : 'I Pledge to Breathe Smarter'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
