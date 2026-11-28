import { describe, it, expect } from 'vitest';
import { getAQICategory, POLLUTANT_SPECS, getPollutantStatus, formatTimestamp } from '../services/aqiUtils';

describe('aqiUtils Service Tests', () => {
  describe('getAQICategory - US EPA Air Quality Index Standards', () => {
    it('should classify 0 to 50 as Good', () => {
      const cat0 = getAQICategory(0);
      expect(cat0.name).toBe('Good');
      expect(cat0.color).toBe('#10B981');
      expect(cat0.outdoorScore).toBe(98);

      const cat45 = getAQICategory(45);
      expect(cat45.name).toBe('Good');

      const cat50 = getAQICategory(50);
      expect(cat50.name).toBe('Good');
    });

    it('should classify 51 to 100 as Moderate', () => {
      const cat51 = getAQICategory(51);
      expect(cat51.name).toBe('Moderate');
      expect(cat51.color).toBe('#F59E0B');

      const cat100 = getAQICategory(100);
      expect(cat100.name).toBe('Moderate');
    });

    it('should classify 101 to 150 as Unhealthy for Sensitive Groups', () => {
      const cat101 = getAQICategory(101);
      expect(cat101.name).toBe('Unhealthy for Sensitive Groups');
      expect(cat101.color).toBe('#F97316');

      const cat150 = getAQICategory(150);
      expect(cat150.name).toBe('Unhealthy for Sensitive Groups');
    });

    it('should classify 151 to 200 as Unhealthy', () => {
      const cat151 = getAQICategory(151);
      expect(cat151.name).toBe('Unhealthy');
      expect(cat151.color).toBe('#EF4444');

      const cat200 = getAQICategory(200);
      expect(cat200.name).toBe('Unhealthy');
    });

    it('should classify 201 to 300 as Very Unhealthy', () => {
      const cat201 = getAQICategory(201);
      expect(cat201.name).toBe('Very Unhealthy');
      expect(cat201.color).toBe('#8B5CF6');

      const cat300 = getAQICategory(300);
      expect(cat300.name).toBe('Very Unhealthy');
    });

    it('should classify 301 and above as Hazardous', () => {
      const cat301 = getAQICategory(301);
      expect(cat301.name).toBe('Hazardous');
      expect(cat301.color).toBe('#991B1B');

      const cat500 = getAQICategory(500);
      expect(cat500.name).toBe('Hazardous');
    });

    it('should handle edge cases, null, undefined, strings gracefully', () => {
      expect(getAQICategory(null).name).toBe('Good');
      expect(getAQICategory(undefined).name).toBe('Good');
      expect(getAQICategory('75').name).toBe('Moderate');
      expect(getAQICategory(NaN).name).toBe('Good');
    });
  });

  describe('POLLUTANT_SPECS - WHO 2021 & EPA NAAQS Specifications', () => {
    it('should define all 8 required urban air quality compounds', () => {
      const requiredKeys = [
        'pm2_5',
        'pm10',
        'nitrogen_dioxide',
        'ozone',
        'sulphur_dioxide',
        'carbon_monoxide',
        'dust',
        'uv_index'
      ];
      requiredKeys.forEach(key => {
        expect(POLLUTANT_SPECS[key]).toBeDefined();
        expect(POLLUTANT_SPECS[key].name).toBeTruthy();
        expect(POLLUTANT_SPECS[key].fullName).toBeTruthy();
        expect(POLLUTANT_SPECS[key].description).toBeTruthy();
        expect(POLLUTANT_SPECS[key].sources).toBeTruthy();
        expect(POLLUTANT_SPECS[key].healthRisk).toBeTruthy();
      });
    });

    it('should specify WHO 2021 safe reference limits', () => {
      expect(POLLUTANT_SPECS.pm2_5.who24hLimit).toBe(15);
      expect(POLLUTANT_SPECS.pm10.who24hLimit).toBe(45);
      expect(POLLUTANT_SPECS.nitrogen_dioxide.who24hLimit).toBe(25);
      expect(POLLUTANT_SPECS.ozone.who24hLimit).toBe(100);
      expect(POLLUTANT_SPECS.sulphur_dioxide.who24hLimit).toBe(40);
      expect(POLLUTANT_SPECS.carbon_monoxide.who24hLimit).toBe(4000);
    });
  });

  describe('getPollutantStatus - Real-time WHO benchmark calculations', () => {
    it('should return Within WHO Limit when concentration is below benchmark', () => {
      const status = getPollutantStatus('pm2_5', 10);
      expect(status.label).toBe('Within WHO Limit');
      expect(status.color).toBe('#10B981');
    });

    it('should return Moderately Elevated when between 1x and 2x WHO benchmark', () => {
      const status = getPollutantStatus('pm2_5', 25);
      expect(status.label).toBe('Moderately Elevated');
      expect(status.color).toBe('#F59E0B');
    });

    it('should return High when above 2x WHO benchmark', () => {
      const status = getPollutantStatus('pm2_5', 55);
      expect(status.label).toBe('High (Above WHO Limit)');
      expect(status.color).toBe('#EF4444');
    });

    it('should handle null and invalid compounds gracefully', () => {
      const statusNull = getPollutantStatus('pm2_5', null);
      expect(statusNull.label).toBe('Unknown');

      const statusInvalid = getPollutantStatus('nonexistent', 10);
      expect(statusInvalid.label).toBe('Unknown');
    });
  });

  describe('formatTimestamp', () => {
    it('should return Just now for empty or null timestamps', () => {
      expect(formatTimestamp(null)).toBe('Just now');
      expect(formatTimestamp('')).toBe('Just now');
    });

    it('should format valid ISO dates correctly', () => {
      const formatted = formatTimestamp('2026-11-28T12:00:00Z');
      expect(formatted).not.toBe('Just now');
      expect(formatted).not.toBe('Recently');
    });

    it('should return Recently for invalid dates', () => {
      expect(formatTimestamp('invalid-date-string')).toBe('Recently');
    });
  });
});
