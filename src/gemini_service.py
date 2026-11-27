"""Gemini API integration with TTL caching, structured JSON schema, and fallback.

Loads GEMINI_API_KEY strictly from environment variables and returns validated
winter smog recommendations tailored to the user's location and lifestyle.
"""

from __future__ import annotations

import json
import os
import time
from typing import Dict, List, Tuple

from pydantic import BaseModel, Field

from src.impact_calculator import CityAirProfile, get_city_air_profile

try:
    from google import genai
    from google.genai import types
except ImportError:  # pragma: no cover - handled gracefully if SDK not installed
    genai = None
    types = None


class RoutineItem(BaseModel):
    """A time-slotted low-emission daily routine adjustment."""

    time_slot: str = Field(..., description="Recommended time window")
    action: str = Field(..., description="Specific low-emission routine step")
    benefit: str = Field(..., description="Direct health or emission benefit")


class IndoorHackItem(BaseModel):
    """A budget-tiered indoor air quality intervention."""

    tier: str = Field(..., description="Zero-Cost, Low-Cost DIY, or Setup")
    title: str = Field(..., description="Short hack title")
    steps: str = Field(..., description="Practical implementation steps")


class SustainableSwapItem(BaseModel):
    """A sustainable lifestyle alternative with a clear direct impact."""

    swap: str = Field(..., description="Actionable lifestyle swap")
    direct_impact: str = Field(..., description="Quantified or direct impact explanation")


class AirQualityPlan(BaseModel):
    """Structured GenAI response schema for Challenge 6."""

    smog_risk_summary: str
    low_emission_routines: List[RoutineItem]
    indoor_air_quality_hacks: List[IndoorHackItem]
    sustainable_alternatives: List[SustainableSwapItem]


CACHE_TTL_SECONDS = 600
_RESPONSE_CACHE: Dict[Tuple[str, str, str, str, str], Tuple[float, Dict[str, object]]] = {}


def clear_cache() -> None:
    """Clear the in-memory recommendation cache (useful for testing)."""
    _RESPONSE_CACHE.clear()


def _build_fallback_plan(
    profile: CityAirProfile,
    household_type: str,
    commute_mode: str,
    housing_type: str,
    language: str = "en",
) -> Dict[str, object]:
    """Generate a high-signal deterministic plan when GEMINI_API_KEY is unset."""
    if language == "hi":
        return {
            "source": "deterministic_fallback",
            "smog_risk_summary": (
                f"{profile.city} में इस समय सर्दी की हवा {profile.category} श्रेणी में है "
                f"(AQI {profile.aqi}, PM2.5 {profile.pm25} µg/m³)। {household_type} परिवार के लिए "
                f"{profile.peak_smog_window} के दौरान बाहर भारी मेहनत से बचें और ज़रूरी काम "
                f"{profile.safer_window} की सुरक्षित विंडो में निपटाएं।"
            ),
            "low_emission_routines": [
                {
                    "time_slot": "06:30 AM – 10:00 AM (पीक इनवर्जन)",
                    "action": "खिड़कियां बंद रखें और सुबह की सैर घर के अंदर करें; बाहर निकलें तो N95 मास्क पहनें।",
                    "benefit": "सर्दी के थर्मल इनवर्जन में ज़मीन के पास फंसे PM2.5 कणों से बचाव होता है।",
                },
                {
                    "time_slot": f"{profile.safer_window} (वेंटिलेशन विंडो)",
                    "action": "15–20 मिनट के लिए क्रॉस-वेंटिलेशन करें और बाज़ार/स्कूल के काम एक ही ट्रिप में निपटाएं।",
                    "benefit": "घर की CO2 बाहर निकलती है और बार-बार गाड़ी चलाने से होने वाला धुआं घटता है।",
                },
                {
                    "time_slot": "06:30 PM – 10:30 PM (शाम का स्मॉग)",
                    "action": f"{commute_mode} की अकेली यात्रा की जगह मेट्रो/कारपूल अपनाएं और कम धुएं वाली कुकिंग करें।",
                    "benefit": "मोहल्ले में वाहनों का धुआं और शाम को घर के अंदर का धुआं कम होता है।",
                },
            ],
            "indoor_air_quality_hacks": [
                {
                    "tier": "Zero-Cost",
                    "title": "समयबद्ध वेंटिलेशन और गीला पोछा",
                    "steps": f"अपने {housing_type} में सूखी झाड़ू की जगह गीला पोछा लगाएं और शाम के स्मॉग में दरवाज़ों के नीचे गीला तौलिया रखें।",
                },
                {
                    "tier": "Low-Cost DIY",
                    "title": "कोर्सी-रोसेंथल बॉक्स फैन फ़िल्टर",
                    "steps": "सामान्य बॉक्स फैन के पीछे MERV-13 फ़िल्टर टेप से चिपकाएं — बेडरूम का PM2.5 ~35% तक घट जाता है।",
                },
                {
                    "tier": "Home Setup",
                    "title": "एग्ज़ॉस्ट हुड + इनडोर पौधे",
                    "steps": "खाना बनाते समय हमेशा चिमनी/एग्ज़ॉस्ट चलाएं और सोने के कमरे के पास एरेका पाम व स्नेक प्लांट रखें।",
                },
            ],
            "sustainable_alternatives": [
                {
                    "swap": f"हफ़्ते में 3 दिन {commute_mode} की जगह मेट्रो, इलेक्ट्रिक बस या कारपूल अपनाएं",
                    "direct_impact": "हर हफ़्ते ~18.4 kg CO2 बचता है और सड़क किनारे PM2.5 एक्सपोज़र ~14% घटता है।",
                },
                {
                    "swap": "खुली आंच की जगह इलेक्ट्रिक इंडक्शन या प्रेशर कुकिंग का उपयोग करें",
                    "direct_impact": "घर के अंदर धुएं के कण रुकते हैं और किचन PM2.5 ~28% तक कम होता है।",
                },
                {
                    "swap": "सूखे पत्ते या कचरा न जलाएं और मोहल्ले में कम्पोस्टिंग शुरू करें",
                    "direct_impact": "आस-पास के परिवारों को जहरीले स्मॉग स्पाइक्स से बचाता है।",
                },
            ],
        }

    return {
        "source": "deterministic_fallback",
        "smog_risk_summary": (
            f"{profile.city} is experiencing {profile.category} winter air quality "
            f"(AQI {profile.aqi}, PM2.5 {profile.pm25} µg/m³). For a {household_type} "
            f"household, avoid outdoor exertion during {profile.peak_smog_window} and "
            f"schedule essential errands inside the {profile.safer_window} window."
        ),
        "low_emission_routines": [
            {
                "time_slot": "06:30 AM – 10:00 AM (Peak Inversion)",
                "action": "Keep windows sealed and shift morning walks indoors; wear an N95 mask if commuting.",
                "benefit": "Prevents inhaling peak morning PM2.5 trapped by winter thermal inversion.",
            },
            {
                "time_slot": f"{profile.safer_window} (Ventilation Window)",
                "action": "Cross-ventilate rooms for 15–20 minutes and batch grocery/school errands into one trip.",
                "benefit": "Flushes indoor CO2 while minimizing cold-start vehicle emissions.",
            },
            {
                "time_slot": "06:30 PM – 10:30 PM (Evening Smog)",
                "action": f"Replace {commute_mode} solo trips with Metro/carpool and switch to low-smoke cooking.",
                "benefit": "Reduces neighborhood tailpipe pollution and evening indoor smoke buildup.",
            },
        ],
        "indoor_air_quality_hacks": [
            {
                "tier": "Zero-Cost",
                "title": "Timed Cross-Ventilation & Wet Mopping",
                "steps": f"In your {housing_type}, wet-mop floors instead of dry-sweeping and seal door gaps with damp towels during evening smog.",
            },
            {
                "tier": "Low-Cost DIY",
                "title": "Corsi-Rosenthal Box Fan Filter",
                "steps": "Tape a MERV-13 filter tightly to the intake side of a standard box fan to cut bedroom PM2.5 by ~35%.",
            },
            {
                "tier": "Home Setup",
                "title": "Exhaust Hood + Indoor Plant Cluster",
                "steps": "Always run kitchen exhaust while cooking and place Areca Palm and Snake Plants near sleeping zones.",
            },
        ],
        "sustainable_alternatives": [
            {
                "swap": f"Shift {commute_mode} trips to Metro, electric bus, or shared carpool 3x/week",
                "direct_impact": "Saves ~18.4 kg CO2/week and cuts personal roadside PM2.5 exposure by ~14%.",
            },
            {
                "swap": "Use electric induction or pressure cooking instead of open-flame/biomass",
                "direct_impact": "Eliminates indoor combustion particulates, lowering kitchen PM2.5 by up to 28%.",
            },
            {
                "swap": "Avoid open leaf/waste burning and coordinate community composting",
                "direct_impact": "Prevents localized hyper-toxic smoke spikes that worsen winter smog for nearby families.",
            },
        ],
    }


def generate_air_quality_plan(
    city: str,
    household_type: str,
    commute_mode: str,
    housing_type: str,
    language: str = "en",
) -> Dict[str, object]:
    """Fetch a structured winter smog action plan using Gemini with TTL caching."""
    lang = "hi" if str(language).strip().lower() == "hi" else "en"
    cache_key = (
        city.strip().lower(),
        household_type.strip().lower(),
        commute_mode.strip().lower(),
        housing_type.strip().lower(),
        lang,
    )
    now = time.time()
    cached = _RESPONSE_CACHE.get(cache_key)
    if cached and (now - cached[0]) < CACHE_TTL_SECONDS:
        return {**cached[1], "cached": True}

    profile = get_city_air_profile(city)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()

    if not api_key or genai is None or types is None:
        result = _build_fallback_plan(profile, household_type, commute_mode, housing_type, lang)
        _RESPONSE_CACHE[cache_key] = (now, result)
        return {**result, "cached": False}

    lang_instruction = (
        "Respond in natural, easy-to-read Hindi (Devanagari script) while keeping technical units like AQI, PM2.5, CO2, N95, and MERV-13 clear."
        if lang == "hi"
        else "Respond in clear, concise English."
    )
    prompt = (
        f"You are an Urban Air Quality Assistant helping families and communities navigate "
        f"severe winter smog and urban air pollution in {profile.city} "
        f"(Winter AQI: {profile.aqi}, PM2.5: {profile.pm25} µg/m³, Category: {profile.category}). "
        f"User Profile: Household={household_type}, Commute={commute_mode}, Home={housing_type}. "
        f"Language: {lang_instruction} "
        f"Provide concise, practical, localized advice with: "
        f"1. smog_risk_summary tailored to this household. "
        f"2. 3 time-slotted low_emission_routines. "
        f"3. 3 budget-tiered indoor_air_quality_hacks (Zero-Cost, Low-Cost DIY, Home Setup). "
        f"4. 3 sustainable_alternatives clearly explaining the direct impact of each choice."
    )
    try:
        client = genai.Client(api_key=api_key)
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=AirQualityPlan,
                temperature=0.4,
            ),
        )
        parsed = json.loads(response.text)
        validated = AirQualityPlan.model_validate(parsed).model_dump()
        result = {"source": "gemini-2.5-flash", **validated}
    except Exception:
        result = _build_fallback_plan(profile, household_type, commute_mode, housing_type, lang)

    _RESPONSE_CACHE[cache_key] = (now, result)
    return {**result, "cached": False}
