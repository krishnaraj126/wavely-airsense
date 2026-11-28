import { describe, it, expect } from 'vitest';
import { SAMPLE_SCENARIOS, getSampleScenarioData } from '../services/sampleData';

describe('sampleData Evaluator Scenarios Tests', () => {
  it('should provide verified test scenarios for competition evaluation', () => {
    expect(SAMPLE_SCENARIOS.length).toBeGreaterThanOrEqual(3);
    const coastal = SAMPLE_SCENARIOS.find(s => s.id === 'clean_coastal');
    const wildfire = SAMPLE_SCENARIOS.find(s => s.id === 'wildfire_incursion');
    const inversion = SAMPLE_SCENARIOS.find(s => s.id === 'winter_inversion');

    expect(coastal).toBeDefined();
    expect(coastal.usAQI).toBeLessThanOrEqual(50);

    expect(wildfire).toBeDefined();
    expect(wildfire.usAQI).toBeGreaterThan(150);

    expect(inversion).toBeDefined();
    expect(inversion.usAQI).toBeGreaterThan(300);
  });

  it('should return complete structured telemetry object from getSampleScenarioData', () => {
    const data = getSampleScenarioData('clean_coastal');
    expect(data.name).toBe('San Francisco Bay (Clean Coastal)');
    expect(data.usAQI).toBe(32);
    expect(data.aqiCategory.name).toBe('Good');
    expect(data.pollutants.pm2_5.value).toBe(5.4);
    expect(data.hourlyPoints.length).toBe(24);
    expect(data.isSample).toBe(true);
  });

  it('should fallback to first scenario if invalid ID provided', () => {
    const data = getSampleScenarioData('invalid_id');
    expect(data.id).toBe('clean_coastal');
  });
});
