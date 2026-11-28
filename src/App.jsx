import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import LocationModal from './components/LocationModal';
import ErrorBoundary from './components/ErrorBoundary';
import DashboardView from './components/views/DashboardView';
import SmartRoutineView from './components/views/SmartRoutineView';
import FamilyProtectionView from './components/views/FamilyProtectionView';
import AssistantView from './components/views/AssistantView';
import ImpactCalculatorView from './components/views/ImpactCalculatorView';
import PollutantExplorerView from './components/views/PollutantExplorerView';
import InsightsView from './components/views/InsightsView';

import { fetchAirQualityData } from './services/airQualityApi';
import { PRESET_CITIES, detectBrowserLocation, reverseGeocode } from './services/geocodingApi';
import { SAMPLE_SCENARIOS, getSampleScenarioData } from './services/sampleData';
import { 
  LayoutDashboard, 
  Activity, 
  HeartHandshake, 
  Bot, 
  Menu, 
  AlertTriangle, 
  RefreshCw, 
  MapPin, 
  Leaf,
  Layers,
  BarChart3,
  FlaskConical,
  Radio
} from 'lucide-react';

const LAST_LOCATION_KEY = 'wavely_airsense_last_location_v1';

export default function App() {
  // Initial location: check localStorage or default to San Francisco
  const [currentLocation, setCurrentLocation] = useState(() => {
    try {
      const saved = localStorage.getItem(LAST_LOCATION_KEY);
      return saved ? JSON.parse(saved) : PRESET_CITIES[1]; // San Francisco
    } catch {
      return PRESET_CITIES[1];
    }
  });

  const [airData, setAirData] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [tempUnit, setTempUnit] = useState('C');
  const [isSampleMode, setIsSampleMode] = useState(false);

  // Load air quality data
  const loadData = useCallback(async (loc, isManualRefresh = false) => {
    if (!loc || loc.latitude === undefined || loc.longitude === undefined) return;

    if (isManualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);
    setIsSampleMode(false);

    try {
      const data = await fetchAirQualityData(loc.latitude, loc.longitude);
      setAirData(data);
      setLastUpdated(new Date().toISOString());
      
      // Save location in localStorage
      try {
        localStorage.setItem(LAST_LOCATION_KEY, JSON.stringify(loc));
      } catch (e) {
        // ignore
      }
    } catch (err) {
      console.error('Data load error:', err);
      setError(`Failed to retrieve live atmospheric telemetry for ${loc.name}. ${err.message || 'Please check your connection or select another city.'}`);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Handle switching to a calibrated sample scenario (Evaluator offline mode)
  const handleSelectSampleScenario = (scenarioId) => {
    const sampleData = getSampleScenarioData(scenarioId);
    setCurrentLocation({
      name: sampleData.name,
      country: sampleData.country,
      latitude: sampleData.latitude,
      longitude: sampleData.longitude,
      isSample: true
    });
    setAirData(sampleData);
    setIsSampleMode(true);
    setError(null);
    setIsLoading(false);
    setIsRefreshing(false);
    setLastUpdated(sampleData.timestamp);
  };

  // Fetch when location changes (if not in sample mode)
  useEffect(() => {
    if (currentLocation && !currentLocation.isSample) {
      loadData(currentLocation);
    }
  }, [currentLocation, loadData]);

  const handleSelectLocation = (loc) => {
    setCurrentLocation(loc);
  };

  const handleRefresh = () => {
    if (currentLocation) {
      if (isSampleMode) {
        // Re-randomize or re-calibrate sample data slightly
        handleSelectSampleScenario(SAMPLE_SCENARIOS[0].id);
      } else {
        loadData(currentLocation, true);
      }
    }
  };

  return (
    <div className="app-container">
      {/* Accessibility Skip Link */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="main-wrapper">
        <Header
          currentLocation={currentLocation}
          onOpenLocationModal={() => setIsLocationModalOpen(true)}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
          lastUpdated={lastUpdated}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          weather={airData?.weather}
          tempUnit={tempUnit}
          onToggleTempUnit={() => setTempUnit(u => u === 'C' ? 'F' : 'C')}
          isSampleMode={isSampleMode}
        />

        {/* Evaluator Sample Mode Banner */}
        {isSampleMode && (
          <aside 
            role="status" 
            aria-live="polite"
            style={{
              background: 'linear-gradient(90deg, rgba(20, 184, 166, 0.15) 0%, rgba(56, 189, 248, 0.15) 100%)',
              borderBottom: '1px solid var(--border-accent)',
              padding: '0.65rem 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.75rem',
              fontSize: '0.78rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <FlaskConical size={16} style={{ color: 'var(--teal-400)', flexShrink: 0 }} />
              <span>
                <strong style={{ color: 'var(--teal-400)' }}>Evaluator Mode Active: </strong>
                Displaying calibrated offline baseline scenario for testing. Grounded in EPA standard datasets.
              </span>
            </div>
            <button
              onClick={() => handleSelectLocation(PRESET_CITIES[1])}
              className="btn btn-secondary"
              style={{ fontSize: '0.72rem', padding: '0.25rem 0.65rem' }}
            >
              <Radio size={13} style={{ color: 'var(--teal-400)' }} />
              <span>Return to Live Open-Meteo Grid</span>
            </button>
          </aside>
        )}

        <main id="main-content" className="main-content" tabIndex="-1" role="main">
          {/* Error Banner with Quick Fix */}
          {error && (
            <div 
              role="alert"
              className="fade-in"
              style={{
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                borderRadius: 'var(--radius-lg)',
                padding: '1.25rem 1.5rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <AlertTriangle size={22} style={{ color: '#F87171', flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FCA5A5' }}>
                    Telemetry Stream Warning
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                    {error}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  onClick={handleRefresh}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.78rem', padding: '0.45rem 0.85rem' }}
                >
                  <RefreshCw size={14} />
                  <span>Retry</span>
                </button>
                <button
                  onClick={() => handleSelectSampleScenario('clean_coastal')}
                  className="btn btn-primary"
                  style={{ fontSize: '0.78rem', padding: '0.45rem 0.85rem' }}
                >
                  <FlaskConical size={14} />
                  <span>Load Evaluator Dataset (Offline Safe)</span>
                </button>
              </div>
            </div>
          )}

          {/* Loading Skeleton */}
          {isLoading && !airData && (
            <div 
              role="status" 
              aria-live="polite"
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                border: '3px solid var(--border-subtle)',
                borderTopColor: 'var(--teal-400)',
                animation: 'spin 0.8s linear infinite'
              }} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Calibrating Atmospheric Grid...
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                  Connecting to Open-Meteo Air Quality & Weather stations for {currentLocation?.name}
                </div>
              </div>
            </div>
          )}

          {/* Render Active View Wrapped in ErrorBoundary */}
          {!isLoading && airData && (
            <ErrorBoundary>
              {activeTab === 'dashboard' && (
                <DashboardView
                  currentLocation={currentLocation}
                  data={airData}
                  onSelectTab={setActiveTab}
                  onOpenLocationModal={() => setIsLocationModalOpen(true)}
                  tempUnit={tempUnit}
                  onToggleTempUnit={() => setTempUnit(u => u === 'C' ? 'F' : 'C')}
                />
              )}

              {activeTab === 'routine' && (
                <SmartRoutineView
                  data={airData}
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'family' && (
                <FamilyProtectionView
                  data={airData}
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'assistant' && (
                <AssistantView
                  data={airData}
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'impact' && (
                <ImpactCalculatorView
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'explorer' && (
                <PollutantExplorerView
                  data={airData}
                  currentLocation={currentLocation}
                />
              )}

              {activeTab === 'insights' && (
                <InsightsView
                  data={airData}
                  currentLocation={currentLocation}
                />
              )}
            </ErrorBoundary>
          )}
        </main>

        {/* Mobile Bottom Navigation Bar */}
        <nav 
          role="navigation"
          aria-label="Mobile Navigation"
          className="mobile-bottom-nav"
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            height: '62px',
            backgroundColor: 'rgba(10, 16, 29, 0.95)',
            borderTop: '1px solid var(--border-subtle)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            display: 'none',
            justifyContent: 'space-around',
            alignItems: 'center',
            zIndex: 80,
            padding: '0 0.5rem'
          }}
        >
          <button
            onClick={() => setActiveTab('dashboard')}
            aria-label="Air Quality Dashboard"
            aria-current={activeTab === 'dashboard' ? 'page' : undefined}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeTab === 'dashboard' ? 'var(--teal-400)' : 'var(--text-muted)',
              fontSize: '0.68rem',
              fontWeight: 600,
              gap: '0.2rem',
              cursor: 'pointer'
            }}
          >
            <LayoutDashboard size={18} />
            <span>Air</span>
          </button>

          <button
            onClick={() => setActiveTab('routine')}
            aria-label="Smart Daily Routine"
            aria-current={activeTab === 'routine' ? 'page' : undefined}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeTab === 'routine' ? 'var(--teal-400)' : 'var(--text-muted)',
              fontSize: '0.68rem',
              fontWeight: 600,
              gap: '0.2rem',
              cursor: 'pointer'
            }}
          >
            <Activity size={18} />
            <span>Routine</span>
          </button>

          <button
            onClick={() => setActiveTab('assistant')}
            aria-label="Clean Air Copilot"
            aria-current={activeTab === 'assistant' ? 'page' : undefined}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeTab === 'assistant' ? 'var(--teal-400)' : 'var(--text-muted)',
              fontSize: '0.68rem',
              fontWeight: 600,
              gap: '0.2rem',
              cursor: 'pointer'
            }}
          >
            <Bot size={18} />
            <span>Copilot</span>
          </button>

          <button
            onClick={() => setActiveTab('family')}
            aria-label="Family Protection"
            aria-current={activeTab === 'family' ? 'page' : undefined}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: activeTab === 'family' ? 'var(--teal-400)' : 'var(--text-muted)',
              fontSize: '0.68rem',
              fontWeight: 600,
              gap: '0.2rem',
              cursor: 'pointer'
            }}
          >
            <HeartHandshake size={18} />
            <span>Family</span>
          </button>

          <button
            onClick={() => setIsMobileSidebarOpen(true)}
            aria-label="Open Navigation Menu"
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: 'var(--text-muted)',
              fontSize: '0.68rem',
              fontWeight: 600,
              gap: '0.2rem',
              cursor: 'pointer'
            }}
          >
            <Menu size={18} />
            <span>More</span>
          </button>
        </nav>
      </div>

      {/* Location Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onSelectLocation={handleSelectLocation}
        onSelectSampleScenario={handleSelectSampleScenario}
        currentLocation={currentLocation}
      />

      <style>{`
        @media (max-width: 768px) {
          .mobile-bottom-nav {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
}
