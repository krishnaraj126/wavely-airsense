import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

vi.mock('canvas-confetti', () => ({
  default: vi.fn()
}));

import AQIGauge from '../components/AQIGauge';
import PollutantCard from '../components/PollutantCard';
import WeatherWidget from '../components/WeatherWidget';
import LocationModal from '../components/LocationModal';
import SmartRoutineView from '../components/views/SmartRoutineView';
import FamilyProtectionView from '../components/views/FamilyProtectionView';
import ImpactCalculatorView from '../components/views/ImpactCalculatorView';
import { getAQICategory } from '../services/aqiUtils';

describe('React Component Unit & Integration Tests', () => {
  describe('AQIGauge Component', () => {
    it('should render US AQI value, status category, and dominant driver', () => {
      const aqiCat = getAQICategory(48);
      render(
        <AQIGauge 
          aqi={48} 
          aqiCategory={aqiCat} 
          europeanAQI={22} 
          dominantPollutant="PM2.5" 
        />
      );

      expect(screen.getByText('48')).toBeInTheDocument();
      expect(screen.getByText('Good')).toBeInTheDocument();
      expect(screen.getByText('PM2.5')).toBeInTheDocument();
      expect(screen.getByText('22 EAQI')).toBeInTheDocument();
    });
  });

  describe('PollutantCard Component', () => {
    it('should render pollutant name, concentration, and expand details on click', () => {
      render(
        <PollutantCard 
          pollutantKey="pm2_5" 
          data={{ value: 12.4, unit: 'µg/m³' }} 
        />
      );

      expect(screen.getByText('PM2.5')).toBeInTheDocument();
      expect(screen.getByText('12.4')).toBeInTheDocument();
      expect(screen.getByText('Within WHO Limit')).toBeInTheDocument();

      // Click to expand accordion
      const expandPrompt = screen.getByText('Learn more & sources');
      fireEvent.click(expandPrompt);

      expect(screen.getByText(/Microscopic inhalable combustion/i)).toBeInTheDocument();
      expect(screen.getByText('Hide details')).toBeInTheDocument();
    });
  });

  describe('WeatherWidget Component', () => {
    it('should render meteorological values and toggle temperature units', () => {
      const weatherData = {
        temperature: 20,
        apparentTemperature: 19,
        humidity: 60,
        windSpeed: 14,
        windDirection: 180
      };
      const onToggle = vi.fn();

      render(
        <WeatherWidget 
          weather={weatherData} 
          unit="C" 
          onToggleUnit={onToggle} 
        />
      );

      expect(screen.getByText('20°C')).toBeInTheDocument();
      expect(screen.getByText('60%')).toBeInTheDocument();
      expect(screen.getByText('14')).toBeInTheDocument();

      const toggleBtn = screen.getByTitle(/Toggle Temperature Unit/i);
      fireEvent.click(toggleBtn);
      expect(onToggle).toHaveBeenCalled();
    });
  });

  describe('LocationModal Component', () => {
    it('should render search box and global city presets when open', () => {
      const onClose = vi.fn();
      const onSelect = vi.fn();

      render(
        <LocationModal 
          isOpen={true} 
          onClose={onClose} 
          onSelectLocation={onSelect} 
          currentLocation={{ name: 'San Francisco' }} 
        />
      );

      expect(screen.getByPlaceholderText(/Search city, district, or region/i)).toBeInTheDocument();
      expect(screen.getByText('Explore Global Metropolises')).toBeInTheDocument();

      // Click a preset city
      const tokyoBtn = screen.getByRole('button', { name: /Tokyo/i });
      fireEvent.click(tokyoBtn);
      expect(onSelect).toHaveBeenCalled();
      expect(onClose).toHaveBeenCalled();
    });

    it('should not render anything when isOpen is false', () => {
      const { container } = render(
        <LocationModal 
          isOpen={false} 
          onClose={() => {}} 
          onSelectLocation={() => {}} 
          currentLocation={null} 
        />
      );
      expect(container.firstChild).toBeNull();
    });
  });

  describe('SmartRoutineView Component', () => {
    it('should display outdoor score and allow switching activities', () => {
      const mockData = {
        usAQI: 42,
        aqiCategory: getAQICategory(42),
        pollutants: { pm2_5: { value: 6 } },
        weather: { humidity: 55 },
        hourlyPoints: []
      };

      render(
        <SmartRoutineView 
          data={mockData} 
          currentLocation={{ name: 'London' }} 
        />
      );

      expect(screen.getByText(/Smart Daily Air Routine/i)).toBeInTheDocument();
      expect(screen.getByText('98')).toBeInTheDocument(); // Outdoor suitability

      // Click Cycling activity
      const cyclingCard = screen.getByText('Cycling & Biking');
      fireEvent.click(cyclingCard);
      expect(screen.getByText(/Ideal cycling conditions/i)).toBeInTheDocument();
    });
  });

  describe('FamilyProtectionView Component', () => {
    it('should display medical disclaimer, switch personas, and toggle checklists', () => {
      const mockData = {
        usAQI: 55,
        aqiCategory: getAQICategory(55),
        pollutants: { pm2_5: { value: 16 } },
        dominantPollutant: 'PM2.5'
      };

      render(
        <FamilyProtectionView 
          data={mockData} 
          currentLocation={{ name: 'Paris' }} 
        />
      );

      // Verify medical disclaimer presence
      expect(screen.getByText(/Informational Health Disclaimer/i)).toBeInTheDocument();

      // Switch to Asthma persona
      const asthmaPersonaBtn = screen.getByText('Respiratory Sensitivities (Asthma & COPD)');
      fireEvent.click(asthmaPersonaBtn);
      expect(screen.getByText(/Rescue Inhaler Preparedness/i)).toBeInTheDocument();

      // Toggle checklist item
      const task = screen.getByText(/Verify rescue inhaler is in your bag/i);
      fireEvent.click(task);
      expect(task).toHaveStyle({ textDecoration: 'line-through' });
    });
  });

  describe('ImpactCalculatorView Component', () => {
    it('should render interactive sliders and calculate emissions reductions', () => {
      render(
        <ImpactCalculatorView 
          currentLocation={{ name: 'Sydney' }} 
        />
      );

      expect(screen.getByText(/Personal Environmental Impact Calculator/i)).toBeInTheDocument();
      expect(screen.getByText(/kg CO₂e/i)).toBeInTheDocument();

      // Click methodology toggle
      const methodBtn = screen.getByText(/View Transparent Calculation Formulas/i);
      fireEvent.click(methodBtn);
      expect(screen.getByText(/Transparent Scientific Reference Standards/i)).toBeInTheDocument();

      // Click pledge button
      const pledgeBtn = screen.getByText(/I Pledge to Breathe Smarter/i);
      fireEvent.click(pledgeBtn);
      expect(screen.getByText(/Clean Air Commitment Confirmed/i)).toBeInTheDocument();
    });
  });
});
