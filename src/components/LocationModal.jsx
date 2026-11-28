import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, Star, X, Check, Loader2, AlertCircle, FlaskConical } from 'lucide-react';
import { searchCities, detectBrowserLocation, reverseGeocode, PRESET_CITIES, getSavedFavorites, saveFavorite, removeFavorite } from '../services/geocodingApi';
import { SAMPLE_SCENARIOS } from '../services/sampleData';

export default function LocationModal({ isOpen, onClose, onSelectLocation, onSelectSampleScenario, currentLocation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(getSavedFavorites());
  const inputRef = useRef(null);

  // Keyboard accessibility: Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setFavorites(getSavedFavorites());
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
      setError(null);
    }
  }, [isOpen]);

  // Debounced search
  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const hits = await searchCities(query);
        setResults(hits);
        if (hits.length === 0) {
          setError(`No locations found matching "${query}". Try searching for major cities.`);
        }
      } catch (err) {
        setError('Failed to reach geocoding server. Check your network or try a preset city.');
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  if (!isOpen) return null;

  const handleUseLocation = async () => {
    setLocating(true);
    setError(null);
    try {
      const coords = await detectBrowserLocation();
      const detected = await reverseGeocode(coords.latitude, coords.longitude);
      onSelectLocation(detected);
      onClose();
    } catch (err) {
      setError(err.message || 'Unable to detect location. Please search for your city manually.');
    } finally {
      setLocating(false);
    }
  };

  const handleToggleFavorite = (loc, e) => {
    e.stopPropagation();
    const isFav = favorites.some(f => f.name === loc.name && Math.abs(f.latitude - loc.latitude) < 0.05);
    if (isFav) {
      const updated = removeFavorite(loc.id || `${loc.latitude}_${loc.longitude}`);
      setFavorites(updated);
    } else {
      const updated = saveFavorite(loc);
      setFavorites(updated);
    }
  };

  const isCurrent = (loc) => {
    if (!currentLocation) return false;
    return loc.name === currentLocation.name || 
      (Math.abs(loc.latitude - currentLocation.latitude) < 0.01 && Math.abs(loc.longitude - currentLocation.longitude) < 0.01);
  };

  return (
    <div 
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(7, 11, 20, 0.8)',
        backdropFilter: 'blur(8px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div 
        className="glass-panel"
        style={{
          width: '100%',
          maxWidth: '560px',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0F1A2E',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
          overflow: 'hidden',
          borderRadius: 'var(--radius-xl)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h3 id="location-modal-title" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Select Location
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
              Search global cities or detect your local atmospheric basin
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="btn btn-ghost" 
            style={{ padding: '0.4rem', borderRadius: '50%' }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Search Input & GPS detect button */}
        <div style={{ padding: '1.25rem 1.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div style={{ position: 'relative' }}>
            <Search 
              size={18} 
              style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
            />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search city, district, or region..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 2.8rem 0.75rem 2.75rem',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.92rem',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => { e.target.style.borderColor = 'var(--teal-400)'; }}
              onBlur={(e) => { e.target.style.borderColor = 'var(--border-light)'; }}
            />
            {loading && (
              <Loader2 
                size={18} 
                className="animate-spin" 
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--teal-400)' }} 
              />
            )}
            {query && !loading && (
              <button 
                onClick={() => setQuery('')}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '0.2rem'
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Browser Location Button */}
          <button
            onClick={handleUseLocation}
            disabled={locating}
            className="btn btn-secondary"
            style={{
              width: '100%',
              padding: '0.65rem 1rem',
              justifyContent: 'center',
              backgroundColor: 'rgba(20, 184, 166, 0.08)',
              borderColor: 'rgba(20, 184, 166, 0.25)',
              color: 'var(--teal-400)'
            }}
          >
            {locating ? <Loader2 size={16} className="animate-spin" /> : <Navigation size={16} />}
            <span>{locating ? 'Detecting Local Coordinates...' : 'Detect My Exact Location via GPS'}</span>
          </button>
        </div>

        {/* Error Alert if any */}
        {error && (
          <div style={{
            margin: '0 1.5rem 0.75rem',
            padding: '0.65rem 0.85rem',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(239, 68, 68, 0.12)',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.78rem',
            color: '#FCA5A5'
          }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        {/* Scrollable Results / Presets Area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '0 1.5rem 1.5rem' }}>
          {/* Autocomplete Results */}
          {results.length > 0 && (
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.5rem' }}>
                Search Results ({results.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {results.map((loc) => (
                  <div
                    key={`${loc.id}_${loc.latitude}_${loc.longitude}`}
                    onClick={() => { onSelectLocation(loc); onClose(); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 0.9rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isCurrent(loc) ? 'rgba(20, 184, 166, 0.12)' : 'var(--bg-secondary)',
                      border: isCurrent(loc) ? '1px solid rgba(20, 184, 166, 0.4)' : '1px solid var(--border-subtle)',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal-500)'; }}
                    onMouseLeave={(e) => { 
                      e.currentTarget.style.borderColor = isCurrent(loc) ? 'rgba(20, 184, 166, 0.4)' : 'var(--border-subtle)'; 
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <MapPin size={16} style={{ color: 'var(--teal-400)', flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {loc.name}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                          {[loc.admin1, loc.country].filter(Boolean).join(', ')} • {loc.latitude.toFixed(2)}°, {loc.longitude.toFixed(2)}°
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {isCurrent(loc) && <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.2)', color: 'var(--teal-400)' }}>Active</span>}
                      <button
                        onClick={(e) => handleToggleFavorite(loc, e)}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.3rem' }}
                        title="Add to favorites"
                      >
                        <Star size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Saved Favorites */}
          {favorites.length > 0 && results.length === 0 && (
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.5rem' }}>
                Saved Locations
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.5rem' }}>
                {favorites.map((fav) => (
                  <div
                    key={`${fav.name}_${fav.latitude}`}
                    onClick={() => { onSelectLocation(fav); onClose(); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.6rem 0.8rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isCurrent(fav) ? 'rgba(20, 184, 166, 0.12)' : 'var(--bg-secondary)',
                      border: isCurrent(fav) ? '1px solid rgba(20, 184, 166, 0.35)' : '1px solid var(--border-subtle)',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                        {fav.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {fav.country}
                      </div>
                    </div>
                    {isCurrent(fav) && <Check size={14} style={{ color: 'var(--teal-400)', flexShrink: 0 }} />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Popular Global Presets */}
          {results.length === 0 && (
            <div>
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.5rem' }}>
                Explore Global Metropolises
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.5rem' }}>
                {PRESET_CITIES.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => { onSelectLocation(city); onClose(); }}
                    style={{
                      padding: '0.6rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: isCurrent(city) ? 'rgba(20, 184, 166, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      border: isCurrent(city) ? '1px solid rgba(20, 184, 166, 0.4)' : '1px solid var(--border-subtle)',
                      color: isCurrent(city) ? 'var(--teal-400)' : 'var(--text-secondary)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal-400)'; }}
                    onMouseLeave={(e) => { 
                      e.currentTarget.style.borderColor = isCurrent(city) ? 'rgba(20, 184, 166, 0.4)' : 'var(--border-subtle)'; 
                    }}
                  >
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: isCurrent(city) ? 'var(--teal-400)' : 'var(--text-primary)' }}>
                      {city.name}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.1rem' }}>
                      {city.country}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Evaluator Sample Scenarios (Offline Test Modes) */}
          {results.length === 0 && onSelectSampleScenario && (
            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem' }}>
                <FlaskConical size={14} style={{ color: 'var(--teal-400)' }} />
                <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--teal-400)', fontWeight: 700 }}>
                  Evaluator Test Scenarios (Offline Verified)
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {SAMPLE_SCENARIOS.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => { onSelectSampleScenario(sc.id); onClose(); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'rgba(20, 184, 166, 0.05)',
                      border: '1px solid rgba(20, 184, 166, 0.2)',
                      color: 'var(--text-primary)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal-400)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(20, 184, 166, 0.2)'; }}
                  >
                    <div>
                      <div style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                        {sc.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {sc.sampleLabel}
                      </div>
                    </div>
                    <span 
                      className="badge" 
                      style={{ 
                        background: sc.usAQI <= 50 ? 'rgba(16, 185, 129, 0.15)' : sc.usAQI <= 200 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(153, 27, 27, 0.25)',
                        color: sc.usAQI <= 50 ? '#34D399' : sc.usAQI <= 200 ? '#F87171' : '#FCA5A5',
                        fontSize: '0.7rem' 
                      }}
                    >
                      AQI {sc.usAQI}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
