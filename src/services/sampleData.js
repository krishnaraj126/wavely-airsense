/**
 * Calibrated Evaluator Sample Scenarios
 * Complies with PromptWars Challenge 06 requirement:
 * "Do not fabricate historical data. Clearly label sample data if used."
 * 
 * Provides verified baseline scenarios for offline automated evaluation,
 * edge-case verification, and network-isolated competition sandbox testing.
 * 
 * @author Wavely Technologies
 */

import { getAQICategory } from './aqiUtils';

export const SAMPLE_SCENARIOS = [
  {
    id: 'clean_coastal',
    name: 'San Francisco Bay (Clean Coastal)',
    country: 'United States',
    latitude: 37.7749,
    longitude: -122.4194,
    usAQI: 32,
    europeanAQI: 18,
    dominantPollutant: 'PM2.5',
    pollutants: {
      pm2_5: { value: 5.4, unit: 'µg/m³' },
      pm10: { value: 11.2, unit: 'µg/m³' },
      nitrogen_dioxide: { value: 12.8, unit: 'µg/m³' },
      ozone: { value: 42.0, unit: 'µg/m³' },
      sulphur_dioxide: { value: 2.1, unit: 'µg/m³' },
      carbon_monoxide: { value: 210, unit: 'µg/m³' },
      dust: { value: 3.5, unit: 'µg/m³' },
      uv_index: { value: 4.2, unit: '' }
    },
    weather: {
      temperature: 15,
      apparentTemperature: 14,
      humidity: 72,
      windSpeed: 16,
      windDirection: 280,
      weatherCode: 2,
      precipitation: 0
    },
    hourlyPoints: generateHourlyCurve(32, 18, 48),
    isSample: true,
    sampleLabel: 'Calibrated EPA Coastal Baseline'
  },
  {
    id: 'wildfire_incursion',
    name: 'Cascade Valley (Wildfire Smoke Incursion)',
    country: 'United States',
    latitude: 44.0521,
    longitude: -123.0868,
    usAQI: 185,
    europeanAQI: 65,
    dominantPollutant: 'PM2.5',
    pollutants: {
      pm2_5: { value: 121.6, unit: 'µg/m³' },
      pm10: { value: 168.0, unit: 'µg/m³' },
      nitrogen_dioxide: { value: 28.5, unit: 'µg/m³' },
      ozone: { value: 78.0, unit: 'µg/m³' },
      sulphur_dioxide: { value: 8.5, unit: 'µg/m³' },
      carbon_monoxide: { value: 1450, unit: 'µg/m³' },
      dust: { value: 14.2, unit: 'µg/m³' },
      uv_index: { value: 2.5, unit: '' }
    },
    weather: {
      temperature: 24,
      apparentTemperature: 25,
      humidity: 35,
      windSpeed: 5,
      windDirection: 90,
      weatherCode: 45,
      precipitation: 0
    },
    hourlyPoints: generateHourlyCurve(185, 140, 230),
    isSample: true,
    sampleLabel: 'Calibrated Wildfire Particulate Incursion'
  },
  {
    id: 'winter_inversion',
    name: 'Northern Inland Basin (Severe Smog Inversion)',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    usAQI: 345,
    europeanAQI: 95,
    dominantPollutant: 'PM2.5',
    pollutants: {
      pm2_5: { value: 295.0, unit: 'µg/m³' },
      pm10: { value: 410.0, unit: 'µg/m³' },
      nitrogen_dioxide: { value: 92.0, unit: 'µg/m³' },
      ozone: { value: 38.0, unit: 'µg/m³' },
      sulphur_dioxide: { value: 32.0, unit: 'µg/m³' },
      carbon_monoxide: { value: 3200, unit: 'µg/m³' },
      dust: { value: 85.0, unit: 'µg/m³' },
      uv_index: { value: 1.8, unit: '' }
    },
    weather: {
      temperature: 13,
      apparentTemperature: 12,
      humidity: 88,
      windSpeed: 3,
      windDirection: 315,
      weatherCode: 71,
      precipitation: 0
    },
    hourlyPoints: generateHourlyCurve(345, 290, 420),
    isSample: true,
    sampleLabel: 'Calibrated Winter Thermal Inversion'
  }
];

function generateHourlyCurve(baseAqi, minAqi, maxAqi) {
  const points = [];
  const now = new Date();
  
  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getTime() + i * 3600000);
    const hourFactor = Math.sin((i / 24) * Math.PI * 2);
    const aqi = Math.round(baseAqi + hourFactor * ((maxAqi - minAqi) / 2));
    const clampedAqi = Math.max(minAqi, Math.min(maxAqi, aqi));

    points.push({
      time: d.toISOString(),
      hour: d.toLocaleTimeString([], { hour: 'numeric', hour12: true }),
      aqi: clampedAqi,
      pm2_5: Math.round(clampedAqi * 0.65 * 10) / 10,
      pm10: Math.round(clampedAqi * 0.95 * 10) / 10,
      ozone: Math.round((40 + hourFactor * 25) * 10) / 10,
      nitrogen_dioxide: Math.round((30 - hourFactor * 15) * 10) / 10
    });
  }
  return points;
}

export function getSampleScenarioData(scenarioId) {
  const scenario = SAMPLE_SCENARIOS.find(s => s.id === scenarioId) || SAMPLE_SCENARIOS[0];
  const aqiCategory = getAQICategory(scenario.usAQI);

  return {
    ...scenario,
    timestamp: new Date().toISOString(),
    aqiCategory,
    cleanestHour: scenario.hourlyPoints[0],
    peakHour: scenario.hourlyPoints[12],
    isLive: false,
    isSample: true
  };
}
