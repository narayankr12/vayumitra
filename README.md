# VayuMitra — Urban Air Quality Assistant

VayuMitra is a bilingual (**English / हिन्दी**) GenAI-powered assistant that helps urban families navigate severe winter smog and urban air pollution by translating air-quality data into localized routines, indoor air quality (IAQ) hacks, and measurable daily swaps.

## Chosen Vertical

**Urban Air Quality & Winter Smog Management (Challenge 6)** — Designed for families, commuters, children, elderly residents, and respiratory-sensitive individuals living in high-pollution urban environments.

## Approach and Logic

VayuMitra uses a **hybrid AI + deterministic modeling architecture** so advice is both context-aware and mathematically grounded:

1. **Contextual Personalization (Gemini 2.5 Flash):** Evaluates four user parameters—**City/Neighborhood**, **Household Profile** (e.g., Asthma/Respiratory Sensitive, Children/Elderly, Outdoor Worker), **Primary Commute**, and **Home Setup**—to generate tailored smog risk summaries, time-slotted routines, and budget-tiered IAQ actions in English or Hindi.
2. **Deterministic Impact Engine (`impact_calculator.py`):** Computes hourly thermal-inversion PM2.5 curves, weekly **CO₂ saved (kg)**, and compounded **PM2.5 exposure reduction (%)** using verified emission and filtration multipliers rather than relying on LLM math.
3. **Resilience & Efficiency:** Uses an in-memory TTL cache (`600s`) for repeated queries and a rule-based **Offline Fallback Engine** so the assistant works reliably even without an active API key or network connectivity.

## How the Solution Works

- **Interactive 24-Hour Smog Curve:** Plots morning (`07:00–10:30`) and evening (`19:30–23:00`) thermal inversion peaks alongside safer midday ventilation windows (`11:30–16:30`) with zone-level adjustments (Main Road, Residential, Industrial).
- **Personalised Smog Action Engine:** Delivers a localized risk advisory, 3 time-slotted low-emission routines, 3 budget-tiered indoor air quality hacks (**Zero-Cost**, **Low-Cost DIY**, **Home Setup**), and 3 sustainable lifestyle alternatives with direct impact explanations.
- **Live Direct Impact Simulator:** Lets users toggle real-world interventions (Metro/Public Transit switch, Induction cooking, DIY MERV-13/HEPA box-fan purifier, off-peak outdoor scheduling) to see live weekly CO₂ and PM2.5 reductions.
- **Bilingual & Accessible UI:** Instant **EN / हिं** language toggle, Dark/Light themes, pollution-reactive color cues, and full ARIA/keyboard support.

## Assumptions Made

- **Baseline City Profiles:** Pre-calibrated winter AQI and PM2.5 baselines are provided for major Indian metros (Kolkata, Delhi, Patna, Mumbai, Bengaluru), while custom city inputs fall back to a representative urban winter profile (`AQI 220`, `PM2.5 96 µg/m³`).
- **Diurnal Smog Pattern:** Hourly PM2.5 estimates follow a standard winter boundary-layer thermal inversion curve peaking during morning and late-evening rush hours.
- **Impact Multipliers:** Weekly CO₂ savings assume 5–6 active commute/household days per week; multiple indoor/outdoor PM2.5 interventions combine multiplicatively (`1 - ∏(1 - r_i)`) to avoid overestimating total exposure reduction above 100%.

## Tech Stack

- **Backend:** Python 3.12, FastAPI, Pydantic, Google GenAI SDK (`gemini-2.5-flash`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, HTML5 Canvas
- **Testing:** `pytest`, `httpx`

## Project Structure

```text
vayumitra/
├── src/
│   ├── app.py                  # FastAPI routes, validation & input sanitization
│   ├── gemini_service.py       # Gemini 2.5 Flash integration, TTL cache & fallback
│   ├── impact_calculator.py    # Deterministic AQI profiles, CO2 & PM2.5 math
│   └── static/
│       ├── index.html          # Bilingual single-page UI
│       ├── styles.css          # Pollution-reactive Dark/Light theme styling
│       └── app.js              # Interactive 24h curve, simulator & state logic
├── tests/
│   └── test_app.py             # Automated API & calculator tests
├── pytest.ini
└── requirements.txt
