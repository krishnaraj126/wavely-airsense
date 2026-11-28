/**
 * Wavely Clean Air AI Assistant Engine ("Aria")
 * Contextual rule-based NLP and environmental reasoning engine.
 * Computes deep, tailored answers directly grounded on current live air quality data.
 * Does not falsely claim to call external proprietary LLMs; explicitly documented as local intelligence.
 */

export function generateAssistantResponse(query, context) {
  const q = (query || '').toLowerCase().trim();
  const {
    locationName = 'your area',
    country = '',
    usAQI = 45,
    categoryName = 'Good',
    dominantPollutant = 'PM2.5',
    pollutants = {},
    weather = {},
    cleanestHour = null,
    peakHour = null
  } = context || {};

  const pm25Val = pollutants.pm2_5?.value !== null && pollutants.pm2_5?.value !== undefined 
    ? `${pollutants.pm2_5.value} µg/m³` : 'normal';
  const pm10Val = pollutants.pm10?.value !== null && pollutants.pm10?.value !== undefined 
    ? `${pollutants.pm10.value} µg/m³` : 'normal';
  const no2Val = pollutants.nitrogen_dioxide?.value !== null && pollutants.nitrogen_dioxide?.value !== undefined 
    ? `${pollutants.nitrogen_dioxide.value} µg/m³` : 'normal';
  const o3Val = pollutants.ozone?.value !== null && pollutants.ozone?.value !== undefined 
    ? `${pollutants.ozone.value} µg/m³` : 'normal';
  const tempVal = weather.temperature !== null && weather.temperature !== undefined 
    ? `${weather.temperature}°C` : 'mild';
  const windVal = weather.windSpeed !== null && weather.windSpeed !== undefined 
    ? `${weather.windSpeed} km/h` : 'light breeze';

  const bestWindow = cleanestHour 
    ? `${cleanestHour.hour} (projected AQI ~${cleanestHour.aqi})` 
    : 'early morning or late evening';

  // 1. Running, Jogging, Cycling & Exercise
  if (
    q.includes('run') || 
    q.includes('jog') || 
    q.includes('cycling') || 
    q.includes('exercise') || 
    q.includes('workout') || 
    q.includes('walk') || 
    q.includes('outdoor activity') ||
    q.includes('sports')
  ) {
    if (usAQI <= 50) {
      return {
        text: `### Verdict: ✅ Completely Safe for Outdoor Training\n\n` +
          `With an AQI of **${usAQI}** in **${locationName}**, current conditions are optimal for endurance training, interval runs, and cycling.\n\n` +
          `**Pro-Tips for Your Session:**\n` +
          `- **Ventilation intake:** Deep breathing during intense aerobic workouts draws 8-10x more air into the alveoli; clean air ensures maximum oxygen transfer without inflammatory stress.\n` +
          `- **Cleanest hours:** Best time to train is now or around **${bestWindow}**.\n` +
          `- **Route selection:** Stay 50-100 meters away from arterial truck routes where localized ultrafine particles linger.`,
        intent: 'exercise',
        badge: 'EXCELLENT FOR EXERCISE'
      };
    } else if (usAQI <= 100) {
      return {
        text: `### Verdict: ⚠️ Safe for Most, Caution for Sensitive Runners\n\n` +
          `The current AQI is **${usAQI} (Moderate)** in **${locationName}** (PM2.5: ${pm25Val}).\n\n` +
          `**Exercise Recommendations:**\n` +
          `- **Healthy adults:** Safe to run or cycle outdoors. If you feel any tickle in your throat or eye dryness, lower intensity.\n` +
          `- **Asthmatics / Allergies:** Keep short or move indoors. Carry rescue inhalers.\n` +
          `- **Recommended timing:** Aim for **${bestWindow}** when pollutant concentration dips.`,
        intent: 'exercise',
        badge: 'MODERATE SAFETY'
      };
    } else {
      return {
        text: `### Verdict: 🚫 Outdoor Exercise Not Recommended\n\n` +
          `With an AQI of **${usAQI} (${categoryName})** and PM2.5 at **${pm25Val}**, heavy cardiovascular exercise will drive toxic microscopic combustion particles deep into your pulmonary capillaries.\n\n` +
          `**Safer Alternatives Today:**\n` +
          `- Move your run to an indoor treadmill with air filtration.\n` +
          `- Substitute with indoor bodyweight circuits or mobility work.\n` +
          `- If you must be outside, avoid aerobic exertion and wear a certified N95/FFP2 mask.`,
        intent: 'exercise',
        badge: 'POSTPONE OUTDOOR WORKOUT'
      };
    }
  }

  // 2. Current air status inquiry
  if (
    q.includes('current') || 
    q.includes('how is the air') || 
    q.includes('status') || 
    q.includes('right now') || 
    (q.includes('today') && !q.includes('window'))
  ) {
    let summaryText = '';
    if (usAQI <= 50) {
      summaryText = `Air quality in **${locationName}** is currently **Good (AQI ${usAQI})**. Particulate matter is low (${pm25Val} PM2.5). Breathing conditions are clean and pose negligible risk to the general public.`;
    } else if (usAQI <= 100) {
      summaryText = `Air quality in **${locationName}** is currently **Moderate (AQI ${usAQI})**. Primary driver is **${dominantPollutant}** at ${dominantPollutant === 'PM2.5' ? pm25Val : pm10Val}. While safe for most, unusually sensitive individuals may notice mild throat or eye irritation during heavy exertion.`;
    } else if (usAQI <= 150) {
      summaryText = `Air quality in **${locationName}** is **Unhealthy for Sensitive Groups (AQI ${usAQI})**. Dominant pollutant is **${dominantPollutant}**. Children, older adults, and those with asthma or COPD should limit heavy prolonged exertion outdoors.`;
    } else if (usAQI <= 200) {
      summaryText = `Air quality in **${locationName}** is **Unhealthy (AQI ${usAQI})**. Particulates are elevated (${pm25Val} PM2.5). The general population may experience symptoms, and vulnerable groups face heightened risks. Active outdoor activities should be avoided.`;
    } else {
      summaryText = `**Health Alert:** Air quality in **${locationName}** has reached **${categoryName} (AQI ${usAQI})**. High concentration of toxic particulates (${pm25Val} PM2.5). Everyone should stay indoors with filtered air.`;
    }

    return {
      text: `${summaryText}\n\n` +
        `### Key Atmospheric Telemetry:\n` +
        `- **Dominant Factor:** ${dominantPollutant}\n` +
        `- **PM2.5:** ${pm25Val} | **PM10:** ${pm10Val}\n` +
        `- **Ozone (O₃):** ${o3Val} | **NO₂:** ${no2Val}\n` +
        `- **Surface Meteorology:** ${tempVal}, wind speed ${windVal}\n\n` +
        `**Optimal Window:** The cleanest air window today is projected around **${bestWindow}**.`,
      intent: 'air_status',
      badge: usAQI <= 50 ? 'AIR IS CLEAN' : usAQI <= 100 ? 'ACCEPTABLE' : 'ELEVATED POLLUTION'
    };
  }

  // 3. Window opening & Ventilation
  if (
    q.includes('window') || 
    q.includes('ventilate') || 
    q.includes('air out') || 
    q.includes('fresh air') || 
    q.includes('ventilation')
  ) {
    if (usAQI <= 50) {
      return {
        text: `### Verdict: 🪟 Yes! Excellent Time to Air Out Your Home\n\n` +
          `Outdoor air quality in **${locationName}** is clean (**AQI ${usAQI}**). Opening windows will purge indoor CO₂, VOCs from furniture/cooking, and stale humidity without introducing pollution.\n\n` +
          `**Best Practices:**\n` +
          `- **Cross-ventilation:** Open windows on opposite sides of your home for 15-20 minutes to achieve a 100% air exchange.\n` +
          `- **Optimal hour:** Current readings are great, and **${bestWindow}** will also provide clean ventilation.`,
        intent: 'ventilation',
        badge: 'VENTILATE FREELY'
      };
    } else if (usAQI <= 100) {
      return {
        text: `### Verdict: 🪟 Moderate Window Opening Window\n\n` +
          `With an AQI of **${usAQI}**, you can open windows for a short burst (10-15 minutes) if indoor CO₂ is elevated, but avoid leaving windows open all day.\n\n` +
          `**Strategic Guidance:**\n` +
          `- Avoid opening windows during rush-hour traffic (07:30–09:30 AM & 05:00–07:00 PM).\n` +
          `- Target **${bestWindow}** when regional dispersion is highest.\n` +
          `- Turn on your HEPA purifier immediately after closing windows to filter out any ingress particles.`,
        intent: 'ventilation',
        badge: 'TIMED VENTILATION'
      };
    } else {
      return {
        text: `### Verdict: 🔒 Keep Windows Firmly Sealed\n\n` +
          `Outside air has an AQI of **${usAQI} (${categoryName})** with PM2.5 at **${pm25Val}**. Opening windows will rapidly contaminate your indoor living spaces.\n\n` +
          `**Indoor Air Preservation Protocol:**\n` +
          `- Keep all external doors and windows closed.\n` +
          `- Run your HEPA air purifier on continuous medium or auto mode.\n` +
          `- Use extractor fans when cooking on gas stoves or frying.\n` +
          `- If your home gets stuffy, run an HVAC system on recirculate mode with a MERV 13 filter.`,
        intent: 'ventilation',
        badge: 'KEEP WINDOWS CLOSED'
      };
    }
  }

  // 4. Masks & Personal Protective Equipment
  if (
    q.includes('mask') || 
    q.includes('n95') || 
    q.includes('kn95') || 
    q.includes('respirator') || 
    q.includes('cloth mask') || 
    q.includes('surgical mask')
  ) {
    return {
      text: `### Mask Guidance for Current Conditions (AQI ${usAQI} — ${categoryName})\n\n` +
        `**Current Recommendation for ${locationName}:**\n` +
        (usAQI <= 50 
          ? `No mask is needed under current clean conditions.` 
          : usAQI <= 100 
          ? `Masks are generally optional, but sensitive individuals cycling near highway corridors benefit from an N95.`
          : `**N95 / KN95 / FFP2 respirators are strongly recommended** whenever outdoors.`) +
        `\n\n` +
        `### Comparison of Protection Levels:\n` +
        `- **N95 / FFP2 / KN95:** Filters ≥ 95% of airborne particles down to 0.3 microns. Essential for PM2.5, wildfire smoke, and diesel exhaust. Must form an airtight seal on your face.\n` +
        `- **Surgical Masks:** Designed for large droplets; loose side gaps allow up to 60-80% of fine PM2.5 particles to bypass the filter.\n` +
        `- **Cloth Bandanas / Fabric:** Ineffective for combustion soot (less than 15-20% filtration efficiency). Avoid relying on them during high pollution.`,
      intent: 'masks',
      badge: usAQI > 100 ? 'N95 RECOMMENDED' : 'MASK OPTIONAL'
    };
  }

  // 5. Family, Children, Seniors & Asthma
  if (
    q.includes('child') || 
    q.includes('kid') || 
    q.includes('baby') || 
    q.includes('infant') || 
    q.includes('school') || 
    q.includes('older') || 
    q.includes('senior') || 
    q.includes('asthma') || 
    q.includes('copd') || 
    q.includes('respiratory') || 
    q.includes('pregnant') || 
    q.includes('family')
  ) {
    return {
      text: `### Family & Vulnerable Health Advisory (AQI ${usAQI} in ${locationName})\n\n` +
        `**Why Sensitive Groups Are More Vulnerable:**\n` +
        `- **Children:** Breathe 50% more air per pound of body weight than adults, and their respiratory epithelium is still developing.\n` +
        `- **Older Adults:** Elevated risk of cardiovascular strain and ischemic events when particulate matter enters the bloodstream.\n` +
        `- **Asthmatics / Allergies:** Elevated ${dominantPollutant} (${dominantPollutant === 'PM2.5' ? pm25Val : pm10Val}) can trigger bronchospasms and airway hyperresponsiveness.\n\n` +
        `**Actionable Family Checklist:**\n` +
        (usAQI <= 50 
          ? `- 🟢 Children can play outdoors freely without restriction.\n- 🟢 Seniors can enjoy outdoor walks and gardening.\n- 🟢 Asthmatics can follow standard maintenance routines.`
          : usAQI <= 100 
          ? `- 🟡 Normal outdoor playtime for children is fine; watch for any unusual coughing.\n- 🟡 Keep asthma quick-relief inhalers easily accessible.\n- 🟡 Choose shaded, green park environments over roadside playgrounds.`
          : `- 🔴 Cancel or move intense outdoor recess and sports practices indoors.\n- 🔴 Seniors should stay in climate-controlled, air-purified rooms.\n- 🔴 Asthmatics should strictly follow action plans and limit exposure outdoors.`) +
        `\n\n*Medical Disclaimer: This guidance provides environmental exposure mitigation recommendations only. Always consult licensed medical providers for diagnosis and prescriptions.*`,
      intent: 'family_health',
      badge: usAQI > 100 ? 'PROTECT SENSITIVE GROUPS' : 'SAFE FOR FAMILIES'
    };
  }

  // 6. Commute, Travel & Driving
  if (
    q.includes('commute') || 
    q.includes('car') || 
    q.includes('drive') || 
    q.includes('subway') || 
    q.includes('transit') || 
    q.includes('traffic') || 
    q.includes('travel')
  ) {
    return {
      text: `### Low-Exposure Commute Strategy for ${locationName}\n\n` +
        `Pollution exposure is often 3-5x higher in traffic corridors due to direct exhaust plume concentrations of **NO₂** (${no2Val}) and ultrafine particles.\n\n` +
        `**In-Vehicle Optimization:**\n` +
        `- **Recirculation Button (🔂):** Always activate cabin air recirculation when driving in tunnels, behind diesel trucks, or in congested traffic. This drops internal PM2.5 levels by up to 80% within 3 minutes.\n` +
        `- **Cabin Air Filter:** Replace your vehicle's cabin filter with an activated carbon HEPA filter every 12,000 miles.\n\n` +
        `**Walking / Cycling Commuters:**\n` +
        `- Choose secondary residential streets parallel to main thoroughfares; stepping just 1 block away from main traffic cuts pollutant intake by 30-50%.\n` +
        `- Best commute window today: around **${bestWindow}**.`,
      intent: 'commute',
      badge: 'TRAVEL SMART'
    };
  }

  // 7. Air Purifiers & Plants
  if (
    q.includes('purifier') || 
    q.includes('hepa') || 
    q.includes('filter') || 
    q.includes('plants') || 
    q.includes('plant') ||
    q.includes('clean indoor')
  ) {
    return {
      text: `### Maximizing Indoor Air Cleanliness\n\n` +
        `**HEPA Purifier Guide:**\n` +
        `- **True HEPA (H13/H14):** Traps 99.97% of particles down to 0.3 microns. Essential for PM2.5.\n` +
        `- **CADR (Clean Air Delivery Rate):** Ensure your purifier's CADR matches or exceeds your room volume. Rule of thumb: CADR in cfm should be at least 2/3 of room square footage.\n` +
        `- **Placement:** Elevate 1-2 feet off the floor in the center of the room or near sleeping areas. Keep away from curtains.\n\n` +
        `**What About Houseplants?**\n` +
        `- While popular NASA study plants (Snake Plant, Spider Plant, Peace Lily) improve psychological well-being and absorb tiny amounts of VOCs, peer-reviewed research shows they **do not filter microscopic PM2.5 particles** in realistic household volumes.\n` +
        `- Always rely on mechanical HEPA filtration for particulate protection.`,
      intent: 'purifiers',
      badge: 'INDOOR CLEAN AIR'
    };
  }

  // 8. Explaining PM2.5, PM10, Ozone, NO2
  if (
    q.includes('pm2.5') || 
    q.includes('pm25') || 
    q.includes('pm10') || 
    q.includes('ozone') || 
    q.includes('no2') || 
    q.includes('pollutant') || 
    q.includes('what is')
  ) {
    return {
      text: `### Understanding the Pollutants in Your Air\n\n` +
        `Here is the science behind what is currently being measured in **${locationName}**:\n\n` +
        `1. **PM2.5 (Fine Particles):** Currently **${pm25Val}**.\n` +
        `   - Particles less than 2.5 microns (1/30th the width of a human hair).\n` +
        `   - Primary source: combustion from vehicles, power plants, and smoke.\n` +
        `   - Health danger: travels past nasal cilia directly into alveoli and capillary blood vessels.\n\n` +
        `2. **PM10 (Coarse Dust):** Currently **${pm10Val}**.\n` +
        `   - Road dust, construction debris, mechanical wear, and pollen.\n` +
        `   - Trapped in upper airways, causing coughing, phlegm, and conjunctivitis.\n\n` +
        `3. **Nitrogen Dioxide (NO₂):** Currently **${no2Val}**.\n` +
        `   - Reddish gas emitted directly by automobile exhausts.\n` +
        `   - Irritates bronchial linings and triggers asthma exacerbations.\n\n` +
        `4. **Ground-Level Ozone (O₃):** Currently **${o3Val}**.\n` +
        `   - 'Bad' ozone formed when sunlight heats vehicle fumes. Peeks on sunny afternoons.`,
      intent: 'pollutant_explainer',
      badge: 'SCIENCE EXPLAINER'
    };
  }

  // 9. Environmental impact & climate choices
  if (
    q.includes('impact') || 
    q.includes('footprint') || 
    q.includes('co2') || 
    q.includes('emission') || 
    q.includes('environment') || 
    q.includes('help the air') || 
    q.includes('save air')
  ) {
    return {
      text: `### How Your Daily Choices Clean the Air Basin\n\n` +
        `Individual actions create immediate, compounding reductions in neighborhood air pollution:\n\n` +
        `- **Replacing 5 km of Driving with Walking or Cycling:** Prevents approximately **850g of CO₂**, **0.2g of direct PM2.5**, and **1.8g of NOx** from being released into your community's breathing zone.\n` +
        `- **Avoiding Vehicle Idling:** Idling for just 10 minutes burns up to 0.3 liters of fuel and emits toxic VOCs right at pedestrian height.\n` +
        `- **Switching to Public Transit:** Cuts your travel emission footprint by up to 76% per passenger-kilometer compared to solo driving.\n\n` +
        `Explore our interactive **Impact Calculator** in the navigation menu to model your personal clean-air savings!`,
      intent: 'environmental_impact',
      badge: 'ECO INTELLIGENCE'
    };
  }

  // 10. General fallback context-rich response
  return {
    text: `### Environmental Analysis for ${locationName}\n\n` +
      `Here is what you need to know about current conditions:\n\n` +
      `- **Current US AQI:** **${usAQI} (${categoryName})**\n` +
      `- **Dominant Factor:** ${dominantPollutant}\n` +
      `- **Particulates:** PM2.5 is **${pm25Val}** (WHO 24h safe target is 15 µg/m³).\n` +
      `- **Local Weather:** ${tempVal}, winds at ${windVal}.\n\n` +
      (usAQI <= 50
        ? `Air is exceptionally clean today! Enjoy outdoor workouts and ventilate your home freely.`
        : usAQI <= 100
        ? `Air quality is acceptable for everyday activities. Sensitive groups should keep strenuous exertion light.`
        : `Air pollution is elevated. Limit prolonged outdoor exposure, use HEPA filtration indoors, and consider an N95 mask outdoors.`) +
      `\n\nFeel free to ask me questions like: *"Can I go for a jog?"*, *"Should I open windows today?"*, *"What mask works best?"*, or *"Explain PM2.5 vs PM10"*!`,
    intent: 'general',
    badge: `AQI ${usAQI}`
  };
}
