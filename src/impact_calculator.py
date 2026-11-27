"""Deterministic PM2.5 and CO2 impact calculator for urban winter smog mitigation.

Provides baseline winter AQI profiles for major Indian cities and calculates
quantified weekly CO2 savings (kg/week) and indoor/personal PM2.5 exposure
reductions (µg/m³ and %) for sustainable lifestyle swaps.
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, List


@dataclass(frozen=True)
class CityAirProfile:
    """Baseline winter air quality metrics for an urban area."""

    city: str
    aqi: int
    pm25: float
    pm10: float
    category: str
    peak_smog_window: str
    safer_window: str


@dataclass(frozen=True)
class LifestyleSwap:
    """Quantified environmental and health impact of a single sustainable choice."""

    id: str
    title: str
    category: str
    co2_saved_kg_week: float
    pm25_reduction_pct: float
    pm25_reduction_ugm3: float
    direct_impact_summary: str


CITY_PROFILES: Dict[str, CityAirProfile] = {
    "kolkata": CityAirProfile(
        city="Kolkata",
        aqi=284,
        pm25=128.0,
        pm10=215.0,
        category="Poor",
        peak_smog_window="06:00 AM – 10:00 AM & 07:00 PM – 11:00 PM",
        safer_window="12:30 PM – 04:00 PM",
    ),
    "delhi": CityAirProfile(
        city="Delhi",
        aqi=412,
        pm25=246.0,
        pm10=380.0,
        category="Severe",
        peak_smog_window="05:30 AM – 11:00 AM & 06:30 PM – 11:30 PM",
        safer_window="01:00 PM – 03:30 PM",
    ),
    "mumbai": CityAirProfile(
        city="Mumbai",
        aqi=176,
        pm25=74.0,
        pm10=148.0,
        category="Moderate",
        peak_smog_window="07:00 AM – 10:00 AM & 08:00 PM – 10:30 PM",
        safer_window="11:30 AM – 04:30 PM",
    ),
    "bengaluru": CityAirProfile(
        city="Bengaluru",
        aqi=132,
        pm25=48.0,
        pm10=96.0,
        category="Moderate",
        peak_smog_window="07:30 AM – 10:00 AM & 06:30 PM – 09:00 PM",
        safer_window="11:00 AM – 04:00 PM",
    ),
    "patna": CityAirProfile(
        city="Patna",
        aqi=348,
        pm25=182.0,
        pm10=294.0,
        category="Very Poor",
        peak_smog_window="05:30 AM – 10:30 AM & 06:30 PM – 11:00 PM",
        safer_window="12:30 PM – 03:30 PM",
    ),
}


LIFESTYLE_SWAPS: List[LifestyleSwap] = [
    LifestyleSwap(
        id="metro_transit",
        title="Switch Solo Car/Cab Commute to Metro or Public Transit",
        category="Commute",
        co2_saved_kg_week=18.4,
        pm25_reduction_pct=14.0,
        pm25_reduction_ugm3=18.0,
        direct_impact_summary="Cuts ~18.4 kg CO2/week and lowers personal roadside exhaust exposure by ~14%.",
    ),
    LifestyleSwap(
        id="induction_cooking",
        title="Use Electric Induction + Exhaust Hood Instead of Biomass/Open Flame",
        category="Indoor Air",
        co2_saved_kg_week=9.6,
        pm25_reduction_pct=28.0,
        pm25_reduction_ugm3=36.0,
        direct_impact_summary="Eliminates indoor combustion spikes, cutting kitchen PM2.5 by up to 28%.",
    ),
    LifestyleSwap(
        id="diy_hepa_filter",
        title="Run a DIY Box-Fan MERV-13 / HEPA Filter in Bedrooms",
        category="Indoor Air",
        co2_saved_kg_week=1.2,
        pm25_reduction_pct=35.0,
        pm25_reduction_ugm3=45.0,
        direct_impact_summary="Captures fine winter smog indoors, reducing bedroom PM2.5 by ~35%.",
    ),
    LifestyleSwap(
        id="afternoon_exercise",
        title="Shift Outdoor Walks/Exercise from 7 AM Smog Peak to 2 PM Window",
        category="Daily Routine",
        co2_saved_kg_week=0.0,
        pm25_reduction_pct=22.0,
        pm25_reduction_ugm3=28.0,
        direct_impact_summary="Avoids morning thermal inversion, lowering inhaled PM2.5 dose by ~22%.",
    ),
    LifestyleSwap(
        id="wet_mopping_plants",
        title="Wet-Mop Floors Daily + Cluster Areca Palm & Snake Plants",
        category="Indoor Air",
        co2_saved_kg_week=0.8,
        pm25_reduction_pct=12.0,
        pm25_reduction_ugm3=15.0,
        direct_impact_summary="Prevents settled dust resuspension and supports indoor humidity balance.",
    ),
]


def get_city_air_profile(city_name: str) -> CityAirProfile:
    """Return a known winter air profile or a conservative urban fallback."""
    cleaned = city_name.strip().lower()
    if cleaned in CITY_PROFILES:
        return CITY_PROFILES[cleaned]
    display_name = city_name.strip().title() or "Urban Area"
    return CityAirProfile(
        city=display_name,
        aqi=225,
        pm25=98.0,
        pm10=172.0,
        category="Poor",
        peak_smog_window="06:00 AM – 10:00 AM & 07:00 PM – 10:30 PM",
        safer_window="12:30 PM – 04:00 PM",
    )


def calculate_impact(
    city_name: str,
    selected_swap_ids: List[str] | None = None,
) -> Dict[str, object]:
    """Calculate combined weekly CO2 savings and personal PM2.5 exposure reduction.

    Uses diminishing-returns compounding for PM2.5 percentage reduction so total
    reduction remains physically realistic (capped below 85%).
    """
    profile = get_city_air_profile(city_name)
    active_ids = set(selected_swap_ids) if selected_swap_ids else {s.id for s in LIFESTYLE_SWAPS[:3]}
    chosen = [swap for swap in LIFESTYLE_SWAPS if swap.id in active_ids]

    total_co2 = round(sum(s.co2_saved_kg_week for s in chosen), 2)

    remaining_exposure = 1.0
    for swap in chosen:
        remaining_exposure *= 1.0 - (swap.pm25_reduction_pct / 100.0)
    combined_pm25_pct = round(min((1.0 - remaining_exposure) * 100.0, 85.0), 1)
    pm25_saved_ugm3 = round(profile.pm25 * (combined_pm25_pct / 100.0), 1)
    projected_pm25 = round(max(profile.pm25 - pm25_saved_ugm3, 12.0), 1)

    return {
        "city_profile": {
            "city": profile.city,
            "aqi": profile.aqi,
            "pm25": profile.pm25,
            "pm10": profile.pm10,
            "category": profile.category,
            "peak_smog_window": profile.peak_smog_window,
            "safer_window": profile.safer_window,
        },
        "total_co2_saved_kg_week": total_co2,
        "combined_pm25_reduction_pct": combined_pm25_pct,
        "pm25_saved_ugm3": pm25_saved_ugm3,
        "projected_personal_pm25": projected_pm25,
        "available_swaps": [
            {
                "id": s.id,
                "title": s.title,
                "category": s.category,
                "co2_saved_kg_week": s.co2_saved_kg_week,
                "pm25_reduction_pct": s.pm25_reduction_pct,
                "direct_impact_summary": s.direct_impact_summary,
                "selected": s.id in active_ids,
            }
            for s in LIFESTYLE_SWAPS
        ],
    }
