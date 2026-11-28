import React, { useState } from 'react';
import { 
  Layers, 
  HelpCircle, 
  ShieldCheck, 
  AlertTriangle, 
  Flame, 
  Search, 
  ExternalLink,
  ChevronRight,
  Filter
} from 'lucide-react';
import { POLLUTANT_SPECS, getPollutantStatus } from '../../services/aqiUtils';

export default function PollutantExplorerView({ data, currentLocation }) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const pollutants = data?.pollutants || {};

  const categories = [
    { id: 'all', label: 'All Compounds' },
    { id: 'particulate', label: 'Particulate Matter (PM)' },
    { id: 'gases', label: 'Combustion Gases' },
    { id: 'other', label: 'Atmospheric & Solar' }
  ];

  const explorerItems = [
    {
      ...POLLUTANT_SPECS.pm2_5,
      category: 'particulate',
      sizeComparison: '1/30th the diameter of a single strand of human hair; invisible to the naked eye.',
      protectiveAction: 'Use True HEPA filtration indoors; wear tightly sealed N95/FFP2 masks outdoors.'
    },
    {
      ...POLLUTANT_SPECS.pm10,
      category: 'particulate',
      sizeComparison: 'Roughly 1/5th diameter of a human hair. Includes visible road dust, pollen grains, and mold spores.',
      protectiveAction: 'Wipe indoor surfaces with microfiber cloths; keep windows closed during high-wind dust events.'
    },
    {
      ...POLLUTANT_SPECS.nitrogen_dioxide,
      category: 'gases',
      sizeComparison: 'Molecular gas compound (NO₂).',
      protectiveAction: 'Switch vehicle ventilation to recirculation when stuck in heavy traffic; use kitchen exhaust range hoods.'
    },
    {
      ...POLLUTANT_SPECS.ozone,
      category: 'gases',
      sizeComparison: 'Secondary triatomic gas molecule (O₃) formed photochemically by sun and vehicular VOCs.',
      protectiveAction: 'Schedule outdoor cardio exercise before 11:00 AM before afternoon photochemical ozone peaks.'
    },
    {
      ...POLLUTANT_SPECS.sulphur_dioxide,
      category: 'gases',
      sizeComparison: 'Molecular gas compound (SO₂) with pungent match-like odor.',
      protectiveAction: 'Asthmatics should stay indoors in filtered environments downwind of heavy industrial complexes.'
    },
    {
      ...POLLUTANT_SPECS.carbon_monoxide,
      category: 'gases',
      sizeComparison: 'Diatomic gas molecule (CO) that binds irreversibly to blood hemoglobin.',
      protectiveAction: 'Install certified CO detectors on every level of your home; never idle vehicles in enclosed garages.'
    },
    {
      ...POLLUTANT_SPECS.dust,
      category: 'particulate',
      sizeComparison: 'Coarse to fine mineral silicates transported across transboundary air basins.',
      protectiveAction: 'Rinse nasal passages with saline mist; seal window gaskets during dust storm alerts.'
    },
    {
      ...POLLUTANT_SPECS.uv_index,
      category: 'other',
      sizeComparison: 'Non-particulate electromagnetic solar radiation (UVA and UVB bands).',
      protectiveAction: 'Apply broad-spectrum SPF 30+ sunscreen; wear UV-blocking sunglasses during midday hours.'
    }
  ];

  const filteredItems = explorerItems.filter(item => {
    const matchesCat = filterCategory === 'all' || item.category === filterCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Banner */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '1.75rem 2rem',
          background: 'linear-gradient(135deg, rgba(18, 30, 54, 0.9) 0%, rgba(13, 21, 39, 0.95) 100%)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)', border: '1px solid rgba(20, 184, 166, 0.3)' }}>
            Atmospheric Science Encyclopedia
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>WHO 2021 Reference Benchmarks</span>
        </div>

        <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
          Pollutant Explorer & Diagnostics
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem', maxWidth: '650px' }}>
          Demystifying urban air pollution. Understand how micro-particles and toxic gases form, how they harm the human body, and how to shield yourself.
        </p>

        {/* Filters and Search Bar */}
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Category Tabs */}
          <div style={{ display: 'flex', background: 'var(--bg-secondary)', padding: '0.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)', overflowX: 'auto' }}>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilterCategory(c.id)}
                style={{
                  background: filterCategory === c.id ? 'var(--bg-card)' : 'transparent',
                  color: filterCategory === c.id ? 'var(--teal-400)' : 'var(--text-secondary)',
                  border: filterCategory === c.id ? '1px solid rgba(20, 184, 166, 0.3)' : '1px solid transparent',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.4rem 0.8rem',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div style={{ position: 'relative', minWidth: '220px' }}>
            <Search size={15} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Filter pollutants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.45rem 1rem 0.45rem 2.25rem',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                outline: 'none'
              }}
            />
          </div>
        </div>
      </div>

      {/* Explorer Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {filteredItems.map((item) => {
          const liveVal = pollutants[item.key]?.value ?? null;
          const status = getPollutantStatus(item.key, liveVal);

          return (
            <div 
              key={item.key} 
              className="glass-panel"
              style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
            >
              <div>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                        {item.name}
                      </span>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                        {item.fullName}
                      </span>
                    </div>
                  </div>

                  <span 
                    className="badge" 
                    style={{ 
                      background: status.badgeBg, 
                      color: status.color,
                      fontSize: '0.72rem',
                      padding: '0.2rem 0.6rem'
                    }}
                  >
                    {liveVal !== null ? `${liveVal} ${item.unit}` : 'No Live Telemetry'}
                  </span>
                </div>

                {/* Plain english description */}
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  {item.description}
                </p>

                {/* Benchmark Comparison */}
                <div style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 0.9rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '1rem',
                  fontSize: '0.75rem'
                }}>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>WHO 24h Threshold: </span>
                    <strong style={{ color: '#10B981' }}>≤ {item.who24hLimit} {item.unit}</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-muted)' }}>EPA Standard: </span>
                    <strong style={{ color: '#38BDF8' }}>≤ {item.epa24hLimit} {item.unit}</strong>
                  </div>
                </div>

                {/* Deep Dive Metadata */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.8rem' }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>🔬 Physical Dimensions: </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.sizeComparison}</span>
                  </div>

                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>🏭 Emission Sources: </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.sources}</span>
                  </div>

                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>🫁 Health Risks: </strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{item.healthRisk}</span>
                  </div>
                </div>
              </div>

              {/* Protective Action Recommendation Footer */}
              <div style={{
                marginTop: '1.25rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '0.78rem',
                color: 'var(--teal-400)',
                lineHeight: 1.45
              }}>
                <strong style={{ color: 'var(--text-primary)' }}>🛡️ Protective Strategy: </strong>
                {item.protectiveAction}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
