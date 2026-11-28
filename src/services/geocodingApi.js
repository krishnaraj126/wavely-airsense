/**
 * Geocoding & Location Services
 * Powered by Open-Meteo Geocoding API and free client reverse geocoding
 */

export const PRESET_CITIES = [
  { id: 2643743, name: 'London', country: 'United Kingdom', admin1: 'England', latitude: 51.5085, longitude: -0.1257 },
  { id: 5391959, name: 'San Francisco', country: 'United States', admin1: 'California', latitude: 37.7749, longitude: -122.4194 },
  { id: 5128581, name: 'New York', country: 'United States', admin1: 'New York', latitude: 40.7128, longitude: -74.0060 },
  { id: 1850147, name: 'Tokyo', country: 'Japan', admin1: 'Tokyo', latitude: 35.6895, longitude: 139.6917 },
  { id: 2988507, name: 'Paris', country: 'France', admin1: 'Île-de-France', latitude: 48.8566, longitude: 2.3522 },
  { id: 1273294, name: 'Delhi', country: 'India', admin1: 'Delhi', latitude: 28.6519, longitude: 77.2315 },
  { id: 1880252, name: 'Singapore', country: 'Singapore', admin1: 'Singapore', latitude: 1.2897, longitude: 103.8501 },
  { id: 2147714, name: 'Sydney', country: 'Australia', admin1: 'New South Wales', latitude: -33.8688, longitude: 151.2093 },
  { id: 2950159, name: 'Berlin', country: 'Germany', admin1: 'Berlin', latitude: 52.5244, longitude: 13.4105 },
  { id: 292223, name: 'Dubai', country: 'United Arab Emirates', admin1: 'Dubai', latitude: 25.2048, longitude: 55.2708 },
  { id: 3451190, name: 'Rio de Janeiro', country: 'Brazil', admin1: 'Rio de Janeiro', latitude: -22.9068, longitude: -43.1729 }
];

const FAVORITES_KEY = 'wavely_airsense_favorites_v1';
const RECENT_KEY = 'wavely_airsense_recent_v1';

/**
 * Search locations using Open-Meteo Geocoding API
 */
export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query.trim())}&count=10&language=en&format=json`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Geocoding server error: ${res.status}`);
    }
    const data = await res.json();
    if (!data.results || !Array.isArray(data.results)) {
      return [];
    }

    return data.results.map(item => ({
      id: item.id || `${item.latitude}_${item.longitude}`,
      name: item.name,
      admin1: item.admin1 || '',
      country: item.country || '',
      country_code: item.country_code || '',
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone || 'UTC',
      population: item.population || 0
    }));
  } catch (err) {
    console.error('Error fetching geocoding results:', err);
    throw err;
  }
}

/**
 * Reverse geocode latitude and longitude to obtain friendly city name
 */
export async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
    if (res.ok) {
      const data = await res.json();
      const city = data.city || data.locality || data.principalSubdivision || 'Detected Location';
      const country = data.countryName || '';
      const admin1 = data.principalSubdivision || '';
      return {
        id: `geo_${lat.toFixed(4)}_${lon.toFixed(4)}`,
        name: city,
        admin1: admin1,
        country: country,
        latitude: lat,
        longitude: lon
      };
    }
  } catch (e) {
    console.warn('Reverse geocode fallback:', e);
  }

  // Fallback to formatted coords
  const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
  const lonStr = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
  return {
    id: `geo_${lat.toFixed(4)}_${lon.toFixed(4)}`,
    name: `Local Air Basin (${latStr}, ${lonStr})`,
    admin1: '',
    country: 'Current Location',
    latitude: lat,
    longitude: lon
  };
}

/**
 * Browser Geolocation with permission
 */
export function detectBrowserLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser.'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        let message = 'Unable to retrieve location.';
        if (error.code === error.PERMISSION_DENIED) {
          message = 'Location access permission was denied. You can still search for any city manually.';
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          message = 'Location information is currently unavailable.';
        } else if (error.code === error.TIMEOUT) {
          message = 'Location request timed out.';
        }
        reject(new Error(message));
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  });
}

/**
 * Favorites persistence
 */
export function getSavedFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    return raw ? JSON.parse(raw) : PRESET_CITIES.slice(0, 4);
  } catch {
    return PRESET_CITIES.slice(0, 4);
  }
}

export function saveFavorite(location) {
  try {
    const existing = getSavedFavorites();
    const filtered = existing.filter(l => l.name !== location.name || Math.abs(l.latitude - location.latitude) > 0.05);
    const updated = [location, ...filtered].slice(0, 8);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}

export function removeFavorite(locationId) {
  try {
    const existing = getSavedFavorites();
    const updated = existing.filter(l => (l.id !== locationId && `${l.latitude}_${l.longitude}` !== locationId));
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    return updated;
  } catch {
    return [];
  }
}
