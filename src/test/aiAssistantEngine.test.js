import { describe, it, expect } from 'vitest';
import { generateAssistantResponse } from '../services/aiAssistantEngine';

describe('Aria Clean Air Copilot Engine Tests', () => {
  const sampleCleanContext = {
    locationName: 'San Francisco',
    country: 'United States',
    usAQI: 35,
    categoryName: 'Good',
    dominantPollutant: 'PM2.5',
    pollutants: {
      pm2_5: { value: 6.2, unit: 'µg/m³' },
      pm10: { value: 12.0, unit: 'µg/m³' },
      nitrogen_dioxide: { value: 14.5, unit: 'µg/m³' },
      ozone: { value: 45.0, unit: 'µg/m³' }
    },
    weather: { temperature: 16, windSpeed: 12, humidity: 65 },
    cleanestHour: { hour: '10 AM', aqi: 28 },
    peakHour: { hour: '6 PM', aqi: 45 }
  };

  const samplePollutedContext = {
    locationName: 'Delhi',
    country: 'India',
    usAQI: 185,
    categoryName: 'Unhealthy',
    dominantPollutant: 'PM2.5',
    pollutants: {
      pm2_5: { value: 110.5, unit: 'µg/m³' },
      pm10: { value: 210.0, unit: 'µg/m³' },
      nitrogen_dioxide: { value: 65.0, unit: 'µg/m³' },
      ozone: { value: 80.0, unit: 'µg/m³' }
    },
    weather: { temperature: 24, windSpeed: 4, humidity: 45 },
    cleanestHour: { hour: '3 PM', aqi: 155 },
    peakHour: { hour: '8 AM', aqi: 220 }
  };

  it('should generate an active air status summary grounded in location context', () => {
    const res = generateAssistantResponse('What is the current air status?', sampleCleanContext);
    expect(res.intent).toBe('air_status');
    expect(res.text).toContain('San Francisco');
    expect(res.text).toContain('Good');
    expect(res.text).toContain('35');
    expect(res.badge).toBe('AIR IS CLEAN');
  });

  it('should recommend outdoor running when air is Good', () => {
    const res = generateAssistantResponse('Can I go for a 5k run right now?', sampleCleanContext);
    expect(res.intent).toBe('exercise');
    expect(res.badge).toBe('EXCELLENT FOR EXERCISE');
    expect(res.text).toContain('Completely Safe');
  });

  it('should advise moving exercise indoors when air is Unhealthy', () => {
    const res = generateAssistantResponse('Is it safe to go for a run?', samplePollutedContext);
    expect(res.intent).toBe('exercise');
    expect(res.badge).toBe('POSTPONE OUTDOOR WORKOUT');
    expect(res.text).toContain('Outdoor Exercise Not Recommended');
  });

  it('should encourage window ventilation in clean conditions', () => {
    const res = generateAssistantResponse('Should I open windows today?', sampleCleanContext);
    expect(res.intent).toBe('ventilation');
    expect(res.badge).toBe('VENTILATE FREELY');
    expect(res.text).toContain('Cross-ventilation');
  });

  it('should strictly advise sealing windows in polluted conditions', () => {
    const res = generateAssistantResponse('Can I ventilate my room?', samplePollutedContext);
    expect(res.intent).toBe('ventilation');
    expect(res.badge).toBe('KEEP WINDOWS CLOSED');
    expect(res.text).toContain('Keep Windows Firmly Sealed');
  });

  it('should provide certified mask guidance (N95/FFP2 vs cloth)', () => {
    const res = generateAssistantResponse('What mask should I wear?', samplePollutedContext);
    expect(res.intent).toBe('masks');
    expect(res.badge).toBe('N95 RECOMMENDED');
    expect(res.text).toContain('N95');
    expect(res.text).toContain('FFP2');
  });

  it('should provide ethical family protection guidance with medical disclaimer', () => {
    const res = generateAssistantResponse('How to protect my child with asthma?', samplePollutedContext);
    expect(res.intent).toBe('family_health');
    expect(res.text).toContain('Medical Disclaimer');
    expect(res.badge).toBe('PROTECT SENSITIVE GROUPS');
  });

  it('should explain commute exposure reduction and recirculation', () => {
    const res = generateAssistantResponse('How do I reduce pollution during commute?', sampleCleanContext);
    expect(res.intent).toBe('commute');
    expect(res.text).toContain('Recirculation');
    expect(res.badge).toBe('TRAVEL SMART');
  });

  it('should explain microscopic pollutant science in plain English', () => {
    const res = generateAssistantResponse('What is the difference between PM2.5 and PM10?', sampleCleanContext);
    expect(res.intent).toBe('pollutant_explainer');
    expect(res.text).toContain('PM2.5');
    expect(res.text).toContain('PM10');
    expect(res.badge).toBe('SCIENCE EXPLAINER');
  });

  it('should answer questions on HEPA air purifiers and houseplant effectiveness', () => {
    const res = generateAssistantResponse('Do snake plants remove PM2.5?', sampleCleanContext);
    expect(res.intent).toBe('purifiers');
    expect(res.text).toContain('HEPA');
    expect(res.badge).toBe('INDOOR CLEAN AIR');
  });
});
