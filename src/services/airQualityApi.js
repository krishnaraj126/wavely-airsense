/**
 * Air Quality & Weather API Service
 * Integrates Open-Meteo Air Quality API and Open-Meteo Weather API
 */

import { getAQICategory } from './aqiUtils';

/**
 * Fetch combined air quality & meteorological readings for given coordinates
 */
export async function fetchAirQualityData(latitude, longitude) {
  if (latitude === undefined || longitude === undefined) {
    throw new Error('Valid latitude and longitude coordinates are required.');
  }

  const lat = Number(latitude).toFixed(4);
  const lon = Number(longitude).toFixed(4);

  // 1. Air Quality URL
  const aqUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=us_aqi,european_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone,dust,uv_index&hourly=us_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,dust&forecast_days=3`;

  // 2. Weather Forecast URL (for temperature, humidity, wind)
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&forecast_days=1`;

  try {
    const [aqRes, weatherRes] = await Promise.all([
      fetch(aqUrl),
      fetch(weatherUrl).catch(err => {
        console.warn('Weather fetch warning (proceeding with AQ only):', err);
        return null;
      })
    ]);

    if (!aqRes.ok) {
      throw new Error(`Air Quality API error: ${aqRes.status} ${aqRes.statusText}`);
    }

    const aqData = await aqRes.json();
    let weatherData = null;
    if (weatherRes && weatherRes.ok) {
      weatherData = await weatherRes.json();
    }

    return parseAirQualityPayload(aqData, weatherData);
  } catch (err) {
    console.error('Failed to load live air quality data:', err);
    throw err;
  }
}

/**
 * Parse and normalize the raw Open-Meteo payload into structured state
 */
function parseAirQualityPayload(aqData, weatherData) {
  const current = aqData.current || {};
  const currentUnits = aqData.current_units || {};
  const hourly = aqData.hourly || {};

  // Extract US AQI
  const usAQI = current.us_aqi !== undefined && current.us_aqi !== null ? Math.round(current.us_aqi) : 0;
  const aqiInfo = getAQICategory(usAQI);

  // European AQI
  const europeanAQI = current.european_aqi !== undefined ? Math.round(current.european_aqi) : null;

  // Pollutant concentrations
  const pollutants = {
    pm2_5: {
      value: current.pm2_5 !== undefined ? current.pm2_5 : null,
      unit: currentUnits.pm2_5 || 'µg/m³'
    },
    pm10: {
      value: current.pm10 !== undefined ? current.pm10 : null,
      unit: currentUnits.pm10 || 'µg/m³'
    },
    nitrogen_dioxide: {
      value: current.nitrogen_dioxide !== undefined ? current.nitrogen_dioxide : null,
      unit: currentUnits.nitrogen_dioxide || 'µg/m³'
    },
    ozone: {
      value: current.ozone !== undefined ? current.ozone : null,
      unit: currentUnits.ozone || 'µg/m³'
    },
    sulphur_dioxide: {
      value: current.sulphur_dioxide !== undefined ? current.sulphur_dioxide : null,
      unit: currentUnits.sulphur_dioxide || 'µg/m³'
    },
    carbon_monoxide: {
      value: current.carbon_monoxide !== undefined ? current.carbon_monoxide : null,
      unit: currentUnits.carbon_monoxide || 'µg/m³'
    },
    dust: {
      value: current.dust !== undefined ? current.dust : null,
      unit: currentUnits.dust || 'µg/m³'
    },
    uv_index: {
      value: current.uv_index !== undefined ? current.uv_index : null,
      unit: ''
    }
  };

  // Determine dominant pollutant
  let dominantPollutant = 'PM2.5';
  let highestRatio = 0;
  const limits = { pm2_5: 15, pm10: 45, nitrogen_dioxide: 25, ozone: 100, sulphur_dioxide: 40 };
  for (const [key, limit] of Object.entries(limits)) {
    if (pollutants[key] && pollutants[key].value !== null) {
      const ratio = pollutants[key].value / limit;
      if (ratio > highestRatio) {
        highestRatio = ratio;
        dominantPollutant = key === 'pm2_5' ? 'PM2.5' : key === 'pm10' ? 'PM10' : key === 'nitrogen_dioxide' ? 'NO₂' : key === 'ozone' ? 'O₃' : 'SO₂';
      }
    }
  }

  // Weather data
  const weatherCurrent = weatherData ? weatherData.current || {} : {};
  const weather = {
    temperature: weatherCurrent.temperature_2m !== undefined ? Math.round(weatherCurrent.temperature_2m) : null,
    apparentTemperature: weatherCurrent.apparent_temperature !== undefined ? Math.round(weatherCurrent.apparent_temperature) : null,
    humidity: weatherCurrent.relative_humidity_2m !== undefined ? Math.round(weatherCurrent.relative_humidity_2m) : null,
    windSpeed: weatherCurrent.wind_speed_10m !== undefined ? Math.round(weatherCurrent.wind_speed_10m) : null,
    windDirection: weatherCurrent.wind_direction_10m !== undefined ? weatherCurrent.wind_direction_10m : null,
    weatherCode: weatherCurrent.weather_code !== undefined ? weatherCurrent.weather_code : 0,
    precipitation: weatherCurrent.precipitation || 0
  };

  // Hourly timeline & forecast (next 24 hours + full range)
  const hourlyPoints = [];
  let cleanestHour = null;
  let peakHour = null;
  let minAQI = Infinity;
  let maxAQI = -1;

  if (hourly.time && Array.isArray(hourly.time)) {
    const nowIso = new Date().toISOString();
    
    // Find index closest to current hour
    let startIdx = 0;
    if (current.time) {
      const found = hourly.time.indexOf(current.time);
      if (found !== -1) startIdx = found;
    }

    // Grab next 48 hours of forecast
    const sliceCount = 48;
    for (let i = startIdx; i < Math.min(hourly.time.length, startIdx + sliceCount); i++) {
      const timeStr = hourly.time[i];
      const aqi = hourly.us_aqi ? hourly.us_aqi[i] : null;
      const pm25 = hourly.pm2_5 ? hourly.pm2_5[i] : null;
      const pm10 = hourly.pm10 ? hourly.pm10[i] : null;
      const o3 = hourly.ozone ? hourly.ozone[i] : null;
      const no2 = hourly.nitrogen_dioxide ? hourly.nitrogen_dioxide[i] : null;

      const pt = {
        time: timeStr,
        hour: formatHourLabel(timeStr),
        aqi: aqi !== null ? Math.round(aqi) : 0,
        pm2_5: pm25 !== null ? Math.round(pm25 * 10) / 10 : 0,
        pm10: pm10 !== null ? Math.round(pm10 * 10) / 10 : 0,
        ozone: o3 !== null ? Math.round(o3 * 10) / 10 : 0,
        nitrogen_dioxide: no2 !== null ? Math.round(no2 * 10) / 10 : 0
      };
      hourlyPoints.push(pt);

      // Analyze next 24 hours for best/worst windows
      if (hourlyPoints.length <= 24 && pt.aqi > 0) {
        if (pt.aqi < minAQI) {
          minAQI = pt.aqi;
          cleanestHour = pt;
        }
        if (pt.aqi > maxAQI) {
          maxAQI = pt.aqi;
          peakHour = pt;
        }
      }
    }
  }

  return {
    timestamp: current.time || new Date().toISOString(),
    elevation: aqData.elevation || 0,
    usAQI,
    aqiCategory: aqiInfo,
    europeanAQI,
    dominantPollutant,
    pollutants,
    weather,
    hourlyPoints,
    cleanestHour,
    peakHour,
    isLive: true
  };
}

function formatHourLabel(isoString) {
  try {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: 'numeric', hour12: true });
  } catch {
    return isoString.slice(11, 16);
  }
}
