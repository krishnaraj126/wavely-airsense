# Wavely AirSense

> **Breathe smarter. Live better.**  
> *Developed by Wavely Technologies — Submission for PromptWars Virtual Challenge 06: Urban Air Quality Assistant.*

---

## 🌍 Executive Overview

**Wavely AirSense** is a SaaS-grade environmental intelligence dashboard and conversational AI assistant designed to help individuals, parents, athletes, and vulnerable groups make informed daily decisions, minimize toxic pollution intake, safeguard their homes, and understand the real-world ecological impact of their commute and energy habits.

The application connects directly to free, open meteorological science APIs (Open-Meteo Air Quality & Weather API), requiring **zero paid API keys, zero cloud credits, and zero tracking**.

---

## ✨ Key Capabilities & Features

### 1. Real-Time Air Quality Dashboard
- **US AQI Precision Gauge:** Visual semi-circular meter color-coded across all 6 US EPA standard categories (Good, Moderate, Sensitive Groups, Unhealthy, Very Unhealthy, Hazardous) with live needle placement and dynamic ambient glow.
- **European AQI (EAQI) Index:** Side-by-side standard comparison.
- **Multi-Pollutant Telemetry Grid:** Real-time concentrations for **PM2.5, PM10, Nitrogen Dioxide (NO₂), Ground-Level Ozone (O₃), Sulfur Dioxide (SO₂), Carbon Monoxide (CO), Mineral Dust, and UV Index**, compared against **WHO 2021 Global Air Quality Guidelines**.
- **Surface Weather Telemetry:** Temperature (°C / °F toggle), apparent temperature ("feels like"), relative humidity, wind velocity, and cardinal wind direction with an automated atmospheric dispersion indicator.
- **24-Hour Diurnal Cleanliness Matrix:** Hour-by-hour color-coded timeline identifying the day's **Cleanest Air Window** and **Peak Smog Alert**.
- **Interactive 24-Hour & Multi-Day Trend Chart:** Smooth responsive SVG bezier curve chart with metric toggle pills (US AQI, PM2.5, PM10, Ozone, NO₂) and hover crosshair inspection.

### 2. Global Location & Local Basin Geocoding
- **Open-Meteo Geocoding Integration:** Instant debounced city, district, and region autocomplete with population and geographic coordinates.
- **Browser Geolocation (GPS):** One-click device location detection with graceful client-side reverse geocoding fallback.
- **Favorites & Presets:** Quick-access bookmarks saved to local storage, plus 1-click global metropolises (Tokyo, San Francisco, London, New York, Paris, Delhi, Singapore, Sydney, Berlin, Dubai).

### 3. Smart Daily Routine Planner
- **Outdoor Activity Suitability:** Granular scores and pacing guidelines for Running/Jogging, Cycling, Neighborhood Walking, and Team Sports based on current respiratory intake rates.
- **Natural Ventilation & Window-Opening Scheduler:** Automated verdict on whether to open windows, recommended 15-minute cross-ventilation flushes, and optimal time windows.
- **Commute Exposure Optimizer:** Low-exposure route navigation tips, vehicle cabin air recirculation (🔂) guidance, and certified mask recommendations (N95/FFP2 vs optional).
- **Household Air Quality Best Practices:** Kitchen range hood exhaust reminders, HEPA bedroom placement, 40–50% humidity balancing, and VOC suppression.

### 4. Family Air Protection Hub
- **Persona-Tailored Safeguards:** Specialized mitigation protocols for:
  - **Children & Infants:** High respiration rate protection, school recess guidance, and stroller ground-level exhaust warnings.
  - **Older Adults (65+):** Cardiovascular strain and microvascular arterial resistance mitigation.
  - **Respiratory Sensitivities (Asthma & COPD):** Bronchospasm prevention, rescue inhaler preparedness, and symptom checklists.
  - **Household & Pets:** Ground-level dust exposure, paw-wiping routines, and avian sensitivity warnings.
- **Interactive Family Air Action Checklist:** Real-time clickable checklist to track protective tasks.
- **Medical Disclaimer Notice:** Clear statement emphasizing preventive environmental guidance rather than medical diagnosis.

### 5. Aria — Clean Air AI Copilot
- **Context-Grounded Conversational Interface:** Contextually aware of the currently loaded city, live AQI, dominant pollutant, temperature, and hourly trajectory.
- **Transparent Local Intelligence Engine:** Client-side rule and domain-modeling engine based on EPA and WHO standards. Clearly labeled to assure users that no external paid LLM tokens or remote telemetry tracking are required.
- **Quick-Prompt Suggestions:** 1-click inquiries for exercise, windows, masks, children, and pollutant science.
- **Rich Markdown Verdicts:** Actionable badges (`[SAFE FOR EXERCISE]`, `[KEEP WINDOWS CLOSED]`, `[N95 RECOMMENDED]`), clean formatting, and copy-to-clipboard functionality.

### 6. Personal Environmental Impact Calculator
- **Interactive Habit Sliders:**
  - Active travel (walking/cycling) replacing short vehicular trips (km/week).
  - Public transit & metro shifts (km/week).
  - Eliminating vehicle idling queues (minutes/day).
  - Household HVAC eco-thermostat adjustments (±°C).
- **Transparent Scientific Formulations:** Grounded on US EPA Light-Duty GHG Equivalencies and UK DEFRA Urban Conversion Factors (171g CO₂/km, 0.035g PM2.5/km, 0.32g NOx/km).
- **Live Output Telemetry:** Monthly & annual CO₂ prevented, direct roadside PM2.5 prevented, toxic NOx reduced, urban tree equivalents, and estimated monthly fuel savings.
- **Gamified Clean Air Pledge:** Celebratory canvas confetti animation when users commit to their targets.

### 7. Pollutant Explorer & Diagnostics
- Plain-English breakdown of microscopic particulate matter (PM2.5, PM10) and toxic gases (NO₂, O₃, SO₂, CO).
- Relative size comparisons (e.g. 1/30th the width of human hair).
- Categorized filters: Particulate Matter, Combustion Gases, Atmospheric & Solar.
- Primary emission sources, acute vs chronic health risks, and protective countermeasures.

### 8. Atmospheric Insights & Trajectory
- **Atmospheric Mechanics Observation:** Dynamic narrative explaining how wind speed, temperature inversions, and solar UV radiation impact ground-level pollution.
- **3-Day Trajectory Outlook:** Model-projected average, minimum, and peak AQI for the next 72 hours.
- **Data Integrity Assurance:** Guaranteed live API data with zero fabricated historical points.

---

## 🛠️ Architecture & Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 5
- **Styling:** Custom Vanilla CSS Design System with dark navy palette (`#070B14`, `#0F172A`), mint & emerald accents (`#14B8A6`, `#10B981`), glassmorphism, responsive grid, and custom SVG visual meters.
- **Icons:** `lucide-react`
- **Effects:** `canvas-confetti`
- **APIs:**
  - Open-Meteo Air Quality API (`https://air-quality-api.open-meteo.com/v1/air-quality`)
  - Open-Meteo Weather Forecast API (`https://api.open-meteo.com/v1/forecast`)
  - Open-Meteo Geocoding API (`https://geocoding-api.open-meteo.com/v1/search`)
  - BigDataCloud Client Reverse Geocoder

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or pnpm

### Installation & Launch
```bash
# Clone or navigate to the repository
cd wavely-airsense

# Install dependencies
npm install

# Run automated test suites (Vitest + React Testing Library)
npm test

# Start development server
npm run dev
```

The application will be live at `http://localhost:3000`.

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## 🧪 Comprehensive Automated Test Suite (100% Pass)

Wavely AirSense includes a production-grade automated test suite powered by **Vitest** and **React Testing Library** with 45 unit and integration tests across 6 dedicated test suites:

- `src/test/aqiUtils.test.js` (16 tests): Tests all 6 US EPA AQI categories, boundary thresholds, WHO 2021 air quality guideline limits, pollutant ratios, and timestamp formatters.
- `src/test/aiAssistantEngine.test.js` (10 tests): Verifies Aria AI rule-based routing, intent detection (running/exercise, window ventilation, N95/FFP2 masks, asthma/vulnerable groups, commuting, purifiers), and local context grounding.
- `src/test/geocodingApi.test.js` (6 tests): Validates geocoding fallbacks, query length validation, localStorage favorites persistence, and offline coordinate labeling.
- `src/test/components.test.jsx` (8 tests): Component render, user interaction, and accessibility tests for `AQIGauge`, `PollutantCard` (accordion toggle & keyboard controls), `WeatherWidget` (°C/°F toggle), `LocationModal`, `SmartRoutineView`, `FamilyProtectionView`, and `ImpactCalculatorView`.
- `src/test/errorBoundary.test.jsx` (2 tests): Verifies enterprise React Error Boundary interception, fallback UI display, and recovery buttons.
- `src/test/sampleData.test.js` (3 tests): Verifies calibrated evaluator scenarios (Wildfire Smoke Inversion, Clean Coastal Marine, and Severe Winter Smog).

To run the automated tests:
```bash
npm test
```

---

## ♿ Accessibility & Code Quality Standards

- **WCAG 2.1 AA Compliant:** High-contrast focus visible rings (`:focus-visible`), skip-to-content links (`#main-content`), ARIA landmark roles (`role="banner"`, `role="navigation"`, `role="main"`, `role="dialog"`).
- **Accessible Data Visualization:** `role="meter"` on the AQI gauge with dynamic `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="500"`, and human-readable `aria-valuetext`.
- **Keyboard Navigation:** Full keyboard navigation support (Tab, Shift+Tab, Enter, Space, Escape) across modal dialogs, pollutant accordion cards, and calculator sliders.
- **Enterprise Resilience:** Top-level and view-level React `ErrorBoundary` protecting against unexpected client-side runtime anomalies.
- **Zero Paid Dependencies:** No paid API keys, zero GCP credits required, zero telemetry tracking. Safe for open source and private evaluations.

---

*© Wavely Technologies. All rights reserved. Breathe smarter. Live better.*
