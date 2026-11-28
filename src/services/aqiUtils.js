/**
 * AQI & Pollutant Standards Utility
 * Based on US EPA Air Quality Index & WHO 2021 Global Air Quality Guidelines
 */

export const AQI_LEVELS = {
  GOOD: {
    min: 0,
    max: 50,
    name: 'Good',
    color: '#10B981',
    accentColor: '#34D399',
    badgeBg: 'rgba(16, 185, 129, 0.15)',
    border: 'rgba(16, 185, 129, 0.3)',
    status: 'Optimal',
    description: 'Air quality is satisfactory and poses little or no risk.',
    advisory: 'Air is clean and ideal for all outdoor and indoor activities.',
    outdoorScore: 98,
    outdoorAdvice: 'Perfect conditions for running, cycling, and family outdoor recreation.',
    windowAdvice: 'Ideal time to open windows and thoroughly ventilate your home.',
    maskAdvice: 'No mask required for any demographic.',
    exerciseAdvice: 'All outdoor exercise levels are fully encouraged.'
  },
  MODERATE: {
    min: 51,
    max: 100,
    name: 'Moderate',
    color: '#F59E0B',
    accentColor: '#FBBF24',
    badgeBg: 'rgba(245, 158, 11, 0.15)',
    border: 'rgba(245, 158, 11, 0.3)',
    status: 'Acceptable',
    description: 'Air quality is acceptable; some pollutants may pose a moderate health concern for unusually sensitive individuals.',
    advisory: 'Unusually sensitive individuals should consider reducing prolonged outdoor exertion.',
    outdoorScore: 78,
    outdoorAdvice: 'Generally safe for most people. Sensitive individuals should pace themselves.',
    windowAdvice: 'Safe to ventilate. Consider opening windows during midday when traffic subsides.',
    maskAdvice: 'Generally not needed unless experiencing respiratory allergies.',
    exerciseAdvice: 'Fine for general population; reduce duration if you experience throat irritation.'
  },
  SENSITIVE: {
    min: 101,
    max: 150,
    name: 'Unhealthy for Sensitive Groups',
    shortName: 'Sensitive Groups',
    color: '#F97316',
    accentColor: '#FB923C',
    badgeBg: 'rgba(249, 115, 22, 0.15)',
    border: 'rgba(249, 115, 22, 0.3)',
    status: 'Caution',
    description: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
    advisory: 'Children, older adults, and people with lung or heart disease should reduce prolonged outdoor exertion.',
    outdoorScore: 52,
    outdoorAdvice: 'Vulnerable individuals should avoid heavy outdoor sports. Keep activities light.',
    windowAdvice: 'Ventilate sparingly. Keep windows closed during peak commute hours.',
    maskAdvice: 'Sensitive individuals should wear an N95/KN95 mask near high-traffic corridors.',
    exerciseAdvice: 'Move strenuous cardio sessions indoors or schedule during early morning low-pollution hours.'
  },
  UNHEALTHY: {
    min: 151,
    max: 200,
    name: 'Unhealthy',
    color: '#EF4444',
    accentColor: '#F87171',
    badgeBg: 'rgba(239, 68, 68, 0.15)',
    border: 'rgba(239, 68, 68, 0.3)',
    status: 'Warning',
    description: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
    advisory: 'Everyone should reduce prolonged or heavy outdoor exertion. Run indoor HEPA purifiers.',
    outdoorScore: 30,
    outdoorAdvice: 'Avoid outdoor exercise and intense physical activity. Postpone outdoor sports.',
    windowAdvice: 'Keep windows closed. Recirculate indoor air through certified HEPA filtration.',
    maskAdvice: 'Well-fitted N95 / FFP2 / KN95 mask recommended for anyone stepping outside.',
    exerciseAdvice: 'Indoor workout only. Avoid high-ventilation exercises in unfiltered rooms.'
  },
  VERY_UNHEALTHY: {
    min: 201,
    max: 300,
    name: 'Very Unhealthy',
    color: '#8B5CF6',
    accentColor: '#A78BFA',
    badgeBg: 'rgba(139, 92, 246, 0.15)',
    border: 'rgba(139, 92, 246, 0.3)',
    status: 'Alert',
    description: 'Health alert: the risk of health effects is increased for everyone in the area.',
    advisory: 'Children, seniors, and sensitive individuals should remain indoors. Limit physical activity.',
    outdoorScore: 12,
    outdoorAdvice: 'Remain indoors as much as possible. Keep doors and windows tightly sealed.',
    windowAdvice: 'Keep windows strictly closed. Seal drafts around windows if smoke/smog is penetrating.',
    maskAdvice: 'N95 / FFP2 respirators mandatory when outdoors. Fit tightly to nose bridge.',
    exerciseAdvice: 'Strictly avoid cardiovascular exertion outdoors. Rest indoors.'
  },
  HAZARDOUS: {
    min: 301,
    max: 500,
    name: 'Hazardous',
    color: '#991B1B',
    accentColor: '#DC2626',
    badgeBg: 'rgba(153, 27, 27, 0.25)',
    border: 'rgba(220, 38, 38, 0.4)',
    status: 'Emergency',
    description: 'Health warning of emergency conditions: everyone is more likely to be affected by severe health effects.',
    advisory: 'Emergency health advisory. Entire population is affected. Avoid all outdoor physical activity.',
    outdoorScore: 0,
    outdoorAdvice: 'Do not go outdoors unless strictly necessary. Stay inside a clean air refuge.',
    windowAdvice: 'Keep all openings closed. Run high-efficiency purifiers continuously on maximum setting.',
    maskAdvice: 'N95/P100 respirator essential if forced to venture outside.',
    exerciseAdvice: 'No strenuous activity anywhere. Rest in air-filtered spaces.'
  }
};

/**
 * Get AQI categorization and health recommendations based on numeric AQI
 */
export function getAQICategory(aqi) {
  const value = Math.round(Number(aqi) || 0);

  if (value <= 50) return { ...AQI_LEVELS.GOOD, value };
  if (value <= 100) return { ...AQI_LEVELS.MODERATE, value };
  if (value <= 150) return { ...AQI_LEVELS.SENSITIVE, value };
  if (value <= 200) return { ...AQI_LEVELS.UNHEALTHY, value };
  if (value <= 300) return { ...AQI_LEVELS.VERY_UNHEALTHY, value };
  return { ...AQI_LEVELS.HAZARDOUS, value };
}

/**
 * WHO 2021 Reference Limits & Metadata for Pollutants
 */
export const POLLUTANT_SPECS = {
  pm2_5: {
    key: 'pm2_5',
    name: 'PM2.5',
    fullName: 'Fine Particulate Matter (≤ 2.5 µm)',
    unit: 'µg/m³',
    who24hLimit: 15,
    epa24hLimit: 35,
    description: 'Microscopic inhalable combustion and chemical particles that penetrate deep into lung tissue and enter the bloodstream.',
    sources: 'Vehicle combustion, power plants, wildfire smoke, residential wood burning, agricultural fires.',
    healthRisk: 'Cardiovascular disease, respiratory inflammation, asthma triggers, reduced lung function in children.'
  },
  pm10: {
    key: 'pm10',
    name: 'PM10',
    fullName: 'Coarse Particulate Matter (≤ 10 µm)',
    unit: 'µg/m³',
    who24hLimit: 45,
    epa24hLimit: 150,
    description: 'Inhalable dust, pollen, soot, and mold spores that deposit in the upper respiratory tract.',
    sources: 'Road dust, construction sites, industrial quarries, desert dust storms, mechanical wear.',
    healthRisk: 'Eye, nose and throat irritation, exacerbation of chronic bronchitis, asthma exacerbation.'
  },
  nitrogen_dioxide: {
    key: 'nitrogen_dioxide',
    name: 'NO₂',
    fullName: 'Nitrogen Dioxide',
    unit: 'µg/m³',
    who24hLimit: 25,
    epa24hLimit: 100, // ~53 ppb 1h/annual
    description: 'Pungent reddish-brown gas produced during high-temperature fuel combustion, heavily concentrated along roadway networks.',
    sources: 'Internal combustion car engines, diesel trucks, gas heating appliances, industrial boilers.',
    healthRisk: 'Airway inflammation, bronchospasm, heightened vulnerability to respiratory infections.'
  },
  ozone: {
    key: 'ozone',
    name: 'O₃',
    fullName: 'Ground-Level Ozone',
    unit: 'µg/m³',
    who24hLimit: 100, // 8h standard
    epa24hLimit: 140, // 70 ppb
    description: 'Secondary pollutant formed when sunlight chemically activates vehicular NOx and volatile organic compounds (VOCs).',
    sources: 'Formed photochemically from vehicle emissions, industrial solvents, fuel vapors on hot, sunny afternoons.',
    healthRisk: 'Sharp chest pain, coughing, airway constriction, damage to deep alveolar tissue during exercise.'
  },
  sulphur_dioxide: {
    key: 'sulphur_dioxide',
    name: 'SO₂',
    fullName: 'Sulfur Dioxide',
    unit: 'µg/m³',
    who24hLimit: 40,
    epa24hLimit: 75,
    description: 'Toxic, colorless gas with a pungent, choking smell from sulfur-containing fuels and metal smelting.',
    sources: 'Coal-fired power generation, heavy fuel oil marine shipping, smelters, paper mills.',
    healthRisk: 'Rapid bronchoconstriction, especially debilitating for asthmatics during outdoor activity.'
  },
  carbon_monoxide: {
    key: 'carbon_monoxide',
    name: 'CO',
    fullName: 'Carbon Monoxide',
    unit: 'µg/m³',
    who24hLimit: 4000, // 4 mg/m3
    epa24hLimit: 10000,
    description: 'Colorless, odorless gas that reduces oxygen delivery to bodily organs by binding to hemoglobin.',
    sources: 'Incomplete fuel combustion in idling vehicles, faulty gas boilers, wood stoves, tobacco smoke.',
    healthRisk: 'Fatigue, headaches, dizziness, reduced cardiovascular endurance, critical risk at high indoors.'
  },
  dust: {
    key: 'dust',
    name: 'Dust',
    fullName: 'Atmospheric Mineral Dust',
    unit: 'µg/m³',
    who24hLimit: 50,
    epa24hLimit: 150,
    description: 'Airborne mineral particles transported by high wind patterns and atmospheric pressure cells.',
    sources: 'Arid desert basins, topsoil degradation, unpaved terrain, long-range transboundary transport.',
    healthRisk: 'Mucous membrane irritation, reduced visibility, carries bacterial pathogens.'
  },
  uv_index: {
    key: 'uv_index',
    name: 'UV Index',
    fullName: 'Ultraviolet Radiation Index',
    unit: '',
    who24hLimit: 6,
    epa24hLimit: 8,
    description: 'Measurement of biological skin and eye damage potential from solar ultraviolet rays.',
    sources: 'Solar radiation through stratospheric ozone layer.',
    healthRisk: 'Sunburn, photochemical ocular damage, accelerated skin aging, risk multiplier with ozone.'
  }
};

/**
 * Calculates safety status against WHO guidelines
 */
export function getPollutantStatus(key, value) {
  const spec = POLLUTANT_SPECS[key];
  if (!spec || value === null || value === undefined) return { label: 'Unknown', color: '#64748B', ratio: 0 };
  
  const val = Number(value);
  const ratio = val / (spec.who24hLimit || 50);

  if (ratio <= 1.0) {
    return {
      label: 'Within WHO Limit',
      color: '#10B981',
      badgeBg: 'rgba(16, 185, 129, 0.15)',
      ratio: Math.min(ratio, 1)
    };
  }
  if (ratio <= 2.0) {
    return {
      label: 'Moderately Elevated',
      color: '#F59E0B',
      badgeBg: 'rgba(245, 158, 11, 0.15)',
      ratio: Math.min(ratio, 2)
    };
  }
  return {
    label: 'High (Above WHO Limit)',
    color: '#EF4444',
    badgeBg: 'rgba(239, 68, 68, 0.15)',
    ratio: Math.min(ratio, 3)
  };
}

/**
 * Format timestamp nicely
 */
export function formatTimestamp(isoString) {
  if (!isoString) return 'Just now';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return 'Recently';
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (' + d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ')';
  } catch {
    return 'Recently';
  }
}
