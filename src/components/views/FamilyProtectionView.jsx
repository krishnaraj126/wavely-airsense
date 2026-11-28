import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Baby, 
  UserCheck, 
  ShieldAlert, 
  PawPrint, 
  CheckSquare, 
  Square, 
  AlertTriangle, 
  Info, 
  Sparkles,
  HeartPulse
} from 'lucide-react';

export default function FamilyProtectionView({ data, currentLocation }) {
  const [activePersona, setActivePersona] = useState('children');
  const [checklist, setChecklist] = useState({
    item1: false,
    item2: true,
    item3: false,
    item4: false,
    item5: false
  });

  if (!data) return null;

  const {
    usAQI = 45,
    aqiCategory = {},
    pollutants = {},
    dominantPollutant = 'PM2.5'
  } = data;

  const toggleCheck = (id) => {
    setChecklist(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const personas = {
    children: {
      id: 'children',
      title: 'Children & Infants',
      icon: Baby,
      tag: 'High Respiration Rate',
      riskScore: usAQI <= 50 ? 'Low Risk' : usAQI <= 100 ? 'Moderate Alert' : 'High Risk',
      riskColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#F59E0B' : '#EF4444',
      vulnerabilityReason: 'Children breathe approximately 50% more air per pound of body weight than adults, and their bronchial alveoli continue developing through age eight. Ultrafine particles easily reach deep lung tissues.',
      actionItems: [
        {
          title: 'Recess & Playground Pacing',
          detail: usAQI <= 50 
            ? 'Unlimited outdoor physical recreation and school playground activities.' 
            : usAQI <= 100 
            ? 'Encourage frequent water breaks. Restrict continuous running if child coughs.' 
            : 'Move gym class and recess indoors. Limit vigorous cardiovascular games.'
        },
        {
          title: 'Stroller & Roadway Height Safety',
          detail: 'Infant strollers sit 50-80cm above street pavement—the exact elevation where heavy vehicle exhaust and brake dust concentrate. Avoid walking strollers along standstill traffic.'
        },
        {
          title: 'Nursery Air Purification',
          detail: 'Keep bedroom doors closed and operate a certified HEPA air cleaner at whisper-quiet speed throughout the night.'
        }
      ],
      checklistTasks: [
        { id: 'c1', label: 'Check bedroom HEPA purifier filter status' },
        { id: 'c2', label: "Verify school/daycare outdoor play policy for today's AQI" },
        { id: 'c3', label: "Wash child's face and hands after returning from outdoors" }
      ]
    },
    seniors: {
      id: 'seniors',
      title: 'Older Adults (65+)',
      icon: UserCheck,
      tag: 'Cardiovascular Protection',
      riskScore: usAQI <= 50 ? 'Low Risk' : usAQI <= 100 ? 'Caution Advised' : 'High Risk',
      riskColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#F59E0B' : '#EF4444',
      vulnerabilityReason: 'Inhaled microscopic combustion particles (PM2.5) enter alveolar capillaries and trigger systemic inflammation, increasing microvascular arterial resistance and placing extra load on the heart.',
      actionItems: [
        {
          title: 'Daily Walking & Gardening Advice',
          detail: usAQI <= 100 
            ? 'Safe for gentle morning strolls and garden upkeep. Stay hydrated.' 
            : 'Postpone heavy yard work or brisk uphill walking. Substitute with light indoor stretching.'
        },
        {
          title: 'Blood Pressure & Heart Vigilance',
          detail: 'Particulate spikes correlate with slight increases in blood pressure. Keep scheduled medication routines steady and monitor any unusual shortness of breath.'
        },
        {
          title: 'Climate & Air-Conditioned Comfort',
          detail: 'Ensure living quarters maintain comfortable temperatures and low humidity to prevent respiratory fatigue.'
        }
      ],
      checklistTasks: [
        { id: 's1', label: "Schedule outdoor walks during the day's cleanest air window" },
        { id: 's2', label: 'Keep blood pressure monitor handy if feeling unusually tired' },
        { id: 's3', label: 'Close street-facing windows during peak morning traffic' }
      ]
    },
    asthma: {
      id: 'asthma',
      title: 'Respiratory Sensitivities (Asthma & COPD)',
      icon: ShieldAlert,
      tag: 'Airway Hyperreactivity',
      riskScore: usAQI <= 50 ? 'Low Risk' : usAQI <= 100 ? 'Moderate Alert' : 'Severe Warning',
      riskColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#F59E0B' : '#EF4444',
      vulnerabilityReason: `Elevated ${dominantPollutant} and ozone cause acute bronchial mucosal constriction, triggering wheezing, chest tightness, and rapid bronchospasms.`,
      actionItems: [
        {
          title: 'Rescue Inhaler Preparedness',
          detail: 'Always carry a certified rescue bronchodilator (albuterol/salbutamol) and verify canister is not empty before leaving the house.'
        },
        {
          title: 'Pre-Ventilation Warning',
          detail: usAQI > 100 
            ? 'Do not open windows during high pollution. Run indoor filtration continuously.' 
            : 'Safe to ventilate briefly; turn on indoor HEPA afterwards to clear ambient pollen and dust.'
        },
        {
          title: 'N95 Respirator Fitting',
          detail: 'When traveling outdoors on elevated days, a tight-fitting N95/FFP2 prevents 95% of particulate triggers from irritating your bronchial passages.'
        }
      ],
      checklistTasks: [
        { id: 'a1', label: 'Verify rescue inhaler is in your bag and within expiry date' },
        { id: 'a2', label: 'Check peak flow meter reading if feeling airway tightness' },
        { id: 'a3', label: 'Pack an N95 respirator for essential travel' }
      ]
    },
    pets: {
      id: 'pets',
      title: 'Household & Pets',
      icon: PawPrint,
      tag: 'Ground-Level Exposure',
      riskScore: usAQI <= 50 ? 'Safe' : usAQI <= 100 ? 'Good' : 'Limit Walks',
      riskColor: usAQI <= 50 ? '#10B981' : usAQI <= 100 ? '#10B981' : '#F97316',
      vulnerabilityReason: 'Dogs and cats have rapid panting respiratory patterns and walk directly in street-level dust and pavement settling layers. Flat-faced (brachycephalic) breeds are especially prone to airway collapse.',
      actionItems: [
        {
          title: 'Dog Walking Duration',
          detail: usAQI <= 100 
            ? 'Normal walks and park play are completely safe.' 
            : 'Keep potty walks under 10-15 minutes. Avoid intense games of fetch in smoky or smoggy air.'
        },
        {
          title: 'Paw & Fur Wiping Protocol',
          detail: "Wipe your dog's paws and coat with a damp towel after walks to remove heavy metal road dust before they groom themselves."
        },
        {
          title: 'Indoor Air Quality for Birds & Small Pets',
          detail: 'Pet birds have ultra-sensitive avian air sacs; never use aerosol sprays, non-stick cookware fumes, or harsh disinfectants near them.'
        }
      ],
      checklistTasks: [
        { id: 'p1', label: "Wipe dog's paws with a damp cloth after returning indoors" },
        { id: 'p2', label: 'Provide fresh drinking water in multiple accessible bowls' },
        { id: 'p3', label: 'Monitor for rapid open-mouth panting or eye watering' }
      ]
    }
  };

  const currentPersona = personas[activePersona];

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
            Vulnerable Population Safeguards
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>•</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Live AQI {usAQI} ({aqiCategory.name})</span>
        </div>

        <h1 style={{ fontSize: '1.9rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
          Family Air Protection Hub
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.25rem', maxWidth: '650px' }}>
          Targeted protection protocols for children, older adults, respiratory sensitivities, and pets based on real-time environmental exposure.
        </p>

        {/* Clear Medical Disclaimer Notice */}
        <div style={{
          marginTop: '1.25rem',
          padding: '0.75rem 1rem',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.25)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.65rem'
        }}>
          <Info size={17} style={{ color: '#FBBF24', flexShrink: 0, marginTop: '0.15rem' }} />
          <p style={{ fontSize: '0.76rem', color: '#FDE68A', margin: 0, lineHeight: 1.45 }}>
            <strong>Informational Health Disclaimer:</strong> Wavely AirSense offers preventive environmental exposure guidance based on US EPA AirNow and WHO standards. It is not medical software and does not diagnose conditions. If anyone experiences persistent coughing, wheezing, or chest tightness, contact a qualified healthcare professional immediately.
          </p>
        </div>
      </div>

      {/* Persona Tabs Switcher */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '0.85rem'
      }}>
        {Object.values(personas).map((p) => {
          const Icon = p.icon;
          const isSel = activePersona === p.id;

          return (
            <button
              key={p.id}
              onClick={() => setActivePersona(p.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: isSel ? 'rgba(20, 184, 166, 0.15)' : 'var(--bg-card)',
                border: isSel ? '1px solid var(--teal-500)' : '1px solid var(--border-subtle)',
                color: isSel ? 'var(--text-primary)' : 'var(--text-secondary)',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease'
              }}
            >
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: isSel ? 'var(--teal-500)' : 'var(--bg-secondary)',
                color: isSel ? '#FFFFFF' : 'var(--teal-400)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Icon size={20} />
              </div>

              <div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: isSel ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                  {p.title}
                </div>
                <div style={{ fontSize: '0.72rem', color: p.riskColor, fontWeight: 600, marginTop: '0.15rem' }}>
                  {p.riskScore}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Persona Deep Dive Card */}
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '10px',
              background: 'rgba(20, 184, 166, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--teal-400)'
            }}>
              {React.createElement(currentPersona.icon, { size: 22 })}
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                {currentPersona.title} Protection Guide
              </h3>
              <span className="tag-pill" style={{ marginTop: '0.2rem', display: 'inline-block' }}>
                {currentPersona.tag}
              </span>
            </div>
          </div>

          <div 
            className="badge" 
            style={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              color: currentPersona.riskColor, 
              border: `1px solid ${currentPersona.riskColor}40`,
              padding: '0.4rem 0.85rem',
              fontSize: '0.8rem'
            }}
          >
            <span>Current Exposure Level: <strong>{currentPersona.riskScore}</strong></span>
          </div>
        </div>

        {/* Biological Mechanism Box */}
        <div style={{
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          fontSize: '0.84rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: '1.5rem'
        }}>
          <strong style={{ color: 'var(--text-primary)' }}>Why This Group Is Sensitive: </strong>
          {currentPersona.vulnerabilityReason}
        </div>

        {/* Action Items Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.75rem' }}>
          {currentPersona.actionItems.map((action, idx) => (
            <div 
              key={idx}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem'
              }}
            >
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.45rem' }}>
                {action.title}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {action.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Actionable Checklist */}
        <div style={{
          background: 'rgba(20, 184, 166, 0.04)',
          border: '1px solid rgba(20, 184, 166, 0.2)',
          borderRadius: 'var(--radius-lg)',
          padding: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <HeartPulse size={18} style={{ color: 'var(--teal-400)' }} />
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Interactive Family Air Action Checklist
            </h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {currentPersona.checklistTasks.map((task) => {
              const checked = !!checklist[task.id];
              return (
                <div
                  key={task.id}
                  onClick={() => toggleCheck(task.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.7rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: checked ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-secondary)',
                    border: checked ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {checked ? (
                    <CheckSquare size={18} style={{ color: '#10B981', flexShrink: 0 }} />
                  ) : (
                    <Square size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                  )}
                  <span style={{
                    fontSize: '0.85rem',
                    color: checked ? 'var(--text-primary)' : 'var(--text-secondary)',
                    textDecoration: checked ? 'line-through' : 'none'
                  }}>
                    {task.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
