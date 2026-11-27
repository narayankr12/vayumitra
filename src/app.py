"""FastAPI web server for the Urban Air Quality Assistant.

Serves the accessible frontend and exposes validated, sanitized REST endpoints
combining deterministic PM2.5/CO2 impact math with Gemini recommendations.
"""

from __future__ import annotations

import html
import re
from pathlib import Path
from typing import List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

try:
    from pydantic import field_validator as _field_validator
except ImportError:  # Pydantic v1 fallback
    from pydantic import validator as _v1_validator

    def _field_validator(field_name: str, **kwargs):
        return _v1_validator(field_name, allow_reuse=True)

from src.gemini_service import generate_air_quality_plan
from src.impact_calculator import CITY_PROFILES, calculate_impact

CONTROL_CHAR_RE = re.compile(r"[\x00-\x1f\x7f]")
FORBIDDEN_INJECTION_RE = re.compile(
    r"(<script|javascript:|ignore previous instructions|system prompt)",
    re.IGNORECASE,
)


def sanitize_text(value: str, field_name: str, max_len: int = 80) -> str:
    """Strip control characters, escape HTML, and reject unsafe prompt payloads."""
    cleaned = CONTROL_CHAR_RE.sub("", value).strip()
    if not cleaned:
        raise ValueError(f"{field_name} cannot be empty.")
    if len(cleaned) > max_len:
        raise ValueError(f"{field_name} must be {max_len} characters or fewer.")
    if FORBIDDEN_INJECTION_RE.search(cleaned):
        raise ValueError(f"{field_name} contains disallowed characters or patterns.")
    return html.escape(cleaned, quote=True)


class RecommendationRequest(BaseModel):
    """Validated user request for personalized winter smog guidance."""

    city: str = Field(..., min_length=2, max_length=60)
    household_type: str = Field(..., min_length=2, max_length=80)
    commute_mode: str = Field(..., min_length=2, max_length=80)
    housing_type: str = Field(..., min_length=2, max_length=80)
    language: str = Field(default="en", max_length=10)
    selected_swaps: Optional[List[str]] = Field(default=None)

    @_field_validator("city")
    @classmethod
    def validate_city(cls, v: str) -> str:
        return sanitize_text(v, "city", max_len=60)

    @_field_validator("household_type")
    @classmethod
    def validate_household(cls, v: str) -> str:
        return sanitize_text(v, "household_type", max_len=80)

    @_field_validator("commute_mode")
    @classmethod
    def validate_commute(cls, v: str) -> str:
        return sanitize_text(v, "commute_mode", max_len=80)

    @_field_validator("housing_type")
    @classmethod
    def validate_housing(cls, v: str) -> str:
        return sanitize_text(v, "housing_type", max_len=80)


app = FastAPI(
    title="VayuMitra — Urban Air Quality Assistant",
    description="GenAI-powered assistant helping families navigate severe winter smog and urban air pollution.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

STATIC_DIR = Path(__file__).parent / "static"
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/", include_in_schema=False)
def serve_index() -> FileResponse:
    """Serve the single-page accessible frontend."""
    return FileResponse(STATIC_DIR / "index.html")


@app.get("/api/health")
def health_check() -> dict:
    """Health check endpoint for Cloud Run and automated tests."""
    return {"status": "ok", "service": "urban-air-quality-assistant"}


@app.get("/api/cities")
def list_cities() -> dict:
    """Return preset Indian winter AQI city profiles."""
    return {
        "cities": [
            {
                "key": key,
                "city": p.city,
                "aqi": p.aqi,
                "pm25": p.pm25,
                "category": p.category,
            }
            for key, p in CITY_PROFILES.items()
        ]
    }


@app.post("/api/recommendations")
def get_recommendations(payload: RecommendationRequest) -> dict:
    """Generate personalized smog routines, IAQ hacks, and quantified impact."""
    try:
        impact = calculate_impact(payload.city, payload.selected_swaps)
        ai_plan = generate_air_quality_plan(
            city=payload.city,
            household_type=payload.household_type,
            commute_mode=payload.commute_mode,
            housing_type=payload.housing_type,
            language=payload.language,
        )
        return {
            "impact": impact,
            "plan": ai_plan,
        }
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:  # pragma: no cover
        raise HTTPException(
            status_code=500, detail="Unable to generate recommendations right now."
        ) from exc
