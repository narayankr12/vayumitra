# Code Quality & Engineering Standards — VayuMitra

## 1. Modular Architecture
VayuMitra follows a strict separation of concerns across backend and frontend layers:
- `src/app.py`: FastAPI routing, Pydantic request/response schemas, input sanitization, and HTTP error handling.
- `src/gemini_service.py`: Isolated Gemini 2.5 Flash client, structured JSON prompt orchestration, 10-minute TTL caching, and deterministic offline fallback.
- `src/impact_calculator.py`: Pure, deterministic domain logic for city AQI baselines, 24-hour thermal inversion curves, weekly CO2 savings, and compounded PM2.5 exposure reduction.
- `src/static/`: Decoupled HTML5 semantic markup, formatted CSS3 theme tokens, and modular vanilla JavaScript UI controllers.

## 2. Type Safety & Validation
- All API payloads are strictly validated using **Pydantic** models with explicit field constraints.
- Server-side input sanitization strips control characters, rejects script/prompt-injection patterns, and escapes unsafe markup.

## 3. Formatting, Linting & CI
- **Ruff** (`pyproject.toml`) enforces PEP 8 style, import sorting, and bug-prevention rules.
- **EditorConfig** (`.editorconfig`) guarantees consistent UTF-8 encoding, LF line endings, and indentation across editors.
- **GitHub Actions** (`.github/workflows/ci.yml`) automatically validates linting and runs the full `pytest` suite on every push to `main`.

## 4. Resilience & Maintainability
- Zero hardcoded secrets: `GEMINI_API_KEY` is loaded exclusively via environment variables (documented in `.env.example`).
- Graceful degradation: If the external LLM API is unavailable or unconfigured, the deterministic Offline Engine serves complete, schema-identical guidance.
