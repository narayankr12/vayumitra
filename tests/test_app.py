"""Automated unit and integration tests for VayuMitra Urban Air Quality Assistant."""

from __future__ import annotations

from unittest.mock import patch

from fastapi.testclient import TestClient

from src.app import app
from src.gemini_service import clear_cache, generate_air_quality_plan
from src.impact_calculator import calculate_impact, get_city_air_profile

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_cities_endpoint_returns_presets() -> None:
    response = client.get("/api/cities")
    assert response.status_code == 200
    cities = response.json()["cities"]
    assert any(c["city"] == "Kolkata" for c in cities)


def test_impact_calculator_known_city_and_swaps() -> None:
    result = calculate_impact("Delhi", ["metro_transit", "induction_cooking"])
    assert result["city_profile"]["city"] == "Delhi"
    assert result["total_co2_saved_kg_week"] == 28.0
    assert result["combined_pm25_reduction_pct"] > 35.0
    assert result["projected_personal_pm25"] < result["city_profile"]["pm25"]


def test_impact_calculator_custom_city_fallback() -> None:
    profile = get_city_air_profile("Bhubaneswar")
    assert profile.city == "Bhubaneswar"
    assert profile.aqi > 0


def test_validation_rejects_empty_city() -> None:
    response = client.post(
        "/api/recommendations",
        json={
            "city": "   ",
            "household_type": "Family",
            "commute_mode": "Car",
            "housing_type": "Apartment",
        },
    )
    assert response.status_code == 422


def test_validation_rejects_script_injection() -> None:
    response = client.post(
        "/api/recommendations",
        json={
            "city": "<script>alert(1)</script>",
            "household_type": "Family",
            "commute_mode": "Car",
            "housing_type": "Apartment",
        },
    )
    assert response.status_code == 422


def test_recommendations_fallback_without_api_key(monkeypatch) -> None:
    clear_cache()
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    response = client.post(
        "/api/recommendations",
        json={
            "city": "Kolkata",
            "household_type": "Family with Kids",
            "commute_mode": "Solo Car",
            "housing_type": "Apartment",
        },
    )
    assert response.status_code == 200
    body = response.json()
    assert body["plan"]["source"] == "deterministic_fallback"
    assert len(body["plan"]["low_emission_routines"]) == 3
    assert len(body["plan"]["indoor_air_quality_hacks"]) == 3


def test_cache_hit_avoids_duplicate_generation(monkeypatch) -> None:
    clear_cache()
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    with patch("src.gemini_service._build_fallback_plan") as mock_fallback:
        mock_fallback.return_value = {
            "source": "deterministic_fallback",
            "smog_risk_summary": "Summary",
            "low_emission_routines": [],
            "indoor_air_quality_hacks": [],
            "sustainable_alternatives": [],
        }
        first = generate_air_quality_plan("Patna", "Family", "Bus", "Flat")
        second = generate_air_quality_plan("Patna", "Family", "Bus", "Flat")
        assert first["cached"] is False
        assert second["cached"] is True
        assert mock_fallback.call_count == 1
