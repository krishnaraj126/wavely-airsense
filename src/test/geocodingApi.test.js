import { describe, it, expect, beforeEach } from 'vitest';
import { 
  PRESET_CITIES, 
  getSavedFavorites, 
  saveFavorite, 
  removeFavorite, 
  searchCities, 
  reverseGeocode 
} from '../services/geocodingApi';

describe('geocodingApi Service Tests', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('PRESET_CITIES', () => {
    it('should include major global metropolises with valid coordinates', () => {
      expect(PRESET_CITIES.length).toBeGreaterThanOrEqual(8);
      PRESET_CITIES.forEach(city => {
        expect(city.name).toBeTruthy();
        expect(city.country).toBeTruthy();
        expect(typeof city.latitude).toBe('number');
        expect(typeof city.longitude).toBe('number');
      });
    });
  });

  describe('Favorites Storage', () => {
    it('should return initial preset favorites if storage is empty', () => {
      const favs = getSavedFavorites();
      expect(Array.isArray(favs)).toBe(true);
      expect(favs.length).toBeGreaterThan(0);
    });

    it('should save a new favorite city and retrieve it', () => {
      const newCity = {
        id: 'test_city_1',
        name: 'Kyoto',
        country: 'Japan',
        latitude: 35.0116,
        longitude: 135.7681
      };
      const updated = saveFavorite(newCity);
      expect(updated[0].name).toBe('Kyoto');

      const retrieved = getSavedFavorites();
      expect(retrieved.some(c => c.name === 'Kyoto')).toBe(true);
    });

    it('should remove a favorite city by ID', () => {
      const city = {
        id: 'to_delete',
        name: 'DeleteMe',
        country: 'Nowhere',
        latitude: 10,
        longitude: 10
      };
      saveFavorite(city);
      const afterRemove = removeFavorite('to_delete');
      expect(afterRemove.some(c => c.id === 'to_delete')).toBe(false);
    });
  });

  describe('searchCities query validation', () => {
    it('should return empty array for queries shorter than 2 characters', async () => {
      const res = await searchCities('a');
      expect(res).toEqual([]);

      const resEmpty = await searchCities('');
      expect(resEmpty).toEqual([]);
    });
  });

  describe('reverseGeocode fallback', () => {
    it('should return a formatted coordinate label when offline or network fails', async () => {
      const fallback = await reverseGeocode(37.7749, -122.4194);
      expect(fallback.name).toBeTruthy();
      expect(fallback.latitude).toBe(37.7749);
      expect(fallback.longitude).toBe(-122.4194);
    });
  });
});
