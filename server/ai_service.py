"""AI service — phrase_up and phrase_down use Gemini with structured output; others remain stubs."""

import concurrent.futures as _futures
import logging
import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

logger = logging.getLogger(__name__)

GEMINI_MODEL = "gemini-3.5-flash"

_client = None


def _call_gemini(fn, timeout=8):
    """Run fn() in a thread; raise TimeoutError (caught as Exception) after `timeout` seconds."""
    with _futures.ThreadPoolExecutor(max_workers=1) as pool:
        return pool.submit(fn).result(timeout=timeout)


def _get_client() -> genai.Client:
    global _client
    if _client is None:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise EnvironmentError("GEMINI_API_KEY not set")
        _client = genai.Client(api_key=api_key)
    return _client


# ---------------------------------------------------------------------------
# phrase_up — REAL Gemini implementation
# ---------------------------------------------------------------------------

_PHRASE_UP_SCHEMA = types.Schema(
    type=types.Type.OBJECT,
    properties={
        "caregiver_text": types.Schema(type=types.Type.STRING),
        "clinical_text": types.Schema(type=types.Type.STRING),
    },
    required=["caregiver_text", "clinical_text"],
)

_PHRASE_UP_SYSTEM = """\
You translate a structured pain report into two plain-English descriptions.

Rules — read carefully:
1. Describe ONLY what was explicitly reported in the input fields. Never infer a cause, never suggest a diagnosis, never add symptoms that were not selected.
2. caregiver_text: short, warm, plain language a parent or carer would say out loud. Max 15 words. Example: "Tummy pain, pounding, very bad."
3. clinical_text: concise clinical note phrasing a doctor would write. Include location, quality, intensity, and timing. Max 20 words. Example: "Severe pounding pain in the lower abdomen, patient-reported, intermittent."
4. Return ONLY the two fields — no extra keys, no explanation, no markdown."""


def _stub_phrase_up(pain_entry: dict) -> dict:
    """Hardcoded fallback used when Gemini is unavailable."""
    _INTENSITY_WORDS = {"mild": "mild", "moderate": "moderate", "severe": "very bad"}
    _LOCATION_WORDS = {
        "lower_abdomen": "tummy",
        "lower_back": "lower back",
        "head": "head",
        "thighs": "thighs",
        "chest": "chest",
        "whole_body": "all over",
    }
    loc = pain_entry.get("location", "lower_abdomen")
    quality = pain_entry.get("quality", "pounding")
    intensity = pain_entry.get("intensity", "severe")
    friendly_loc = _LOCATION_WORDS.get(loc, loc.replace("_", " "))
    friendly_intensity = _INTENSITY_WORDS.get(intensity, intensity)
    return {
        "caregiver_text": f"{friendly_loc.capitalize()} pain, {quality}, {friendly_intensity}",
        "clinical_text": (
            f"{intensity.capitalize()} {quality} pain in the {loc.replace('_', ' ')}, patient-reported"
        ),
    }


def phrase_up(pain_entry: dict) -> dict:
    loc = pain_entry.get("location", "")
    quality = pain_entry.get("quality", "")
    intensity = pain_entry.get("intensity", "")
    timing = pain_entry.get("timing", "")

    prompt = (
        f"Location: {loc}\n"
        f"Quality: {quality}\n"
        f"Intensity: {intensity}\n"
        f"Timing: {timing}"
    )

    try:
        import json as _json
        client = _get_client()
        response = _call_gemini(lambda: client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=_PHRASE_UP_SYSTEM,
                response_mime_type="application/json",
                response_schema=_PHRASE_UP_SCHEMA,
            ),
        ))
        result = _json.loads(response.text)
        # Validate both required keys are present non-empty strings
        if (
            isinstance(result, dict)
            and isinstance(result.get("caregiver_text"), str)
            and isinstance(result.get("clinical_text"), str)
            and result["caregiver_text"].strip()
            and result["clinical_text"].strip()
        ):
            return result
        logger.error("phrase_up: unexpected schema from Gemini: %s", result)
    except Exception as exc:
        logger.error("phrase_up: Gemini call failed (%s), using stub fallback", exc)

    return _stub_phrase_up(pain_entry)


# ---------------------------------------------------------------------------
# phrase_down — REAL Gemini implementation
# ---------------------------------------------------------------------------

_PHRASE_DOWN_SCHEMA = types.Schema(
    type=types.Type.OBJECT,
    properties={
        "simple_question": types.Schema(type=types.Type.STRING),
        "pictograph_hints": types.Schema(
            type=types.Type.ARRAY,
            items=types.Schema(type=types.Type.STRING),
        ),
    },
    required=["simple_question", "pictograph_hints"],
)

_PHRASE_DOWN_SYSTEM = """\
You rewrite a caregiver's medical question so a person with an intellectual disability can understand it.

Rules — read carefully:
1. Rewrite at the requested reading level:
   - simple: under 8 words, one idea, concrete words only, no metaphors or idioms. Example: "Does your tummy hurt?"
   - moderate: short sentence, plain language, simple words, may have one subordinate clause.
   - standard: accessible plain English, may use common medical words if explained in parentheses.
2. Keep the original meaning exactly. Never add medical content, never suggest a cause, never answer the question.
3. If the original is a yes/no question, keep it yes/no. Prefer pointing choices over open questions where natural. Example: "Tummy or head?"
4. pictograph_hints: 2 to 4 single English nouns or verbs a pictograph library might contain. Examples: tummy, head, hurt, sad, sleep, eat, water, yes, no. Never multi-word phrases.
5. Return ONLY the two fields — no extra keys, no explanation, no markdown."""


def _stub_phrase_down(question: str, reading_level: str) -> dict:
    """Hardcoded fallback used when Gemini is unavailable."""
    q_lower = question.lower().rstrip("?")
    return {
        "simple_question": f"Can you tell me: {q_lower}?",
        "pictograph_hints": ["question", "person", "talk"],
    }


def phrase_down(question: str, reading_level: str) -> dict:
    prompt = f"Reading level: {reading_level}\nQuestion: {question}"

    try:
        import json as _json
        client = _get_client()
        response = _call_gemini(lambda: client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=_PHRASE_DOWN_SYSTEM,
                response_mime_type="application/json",
                response_schema=_PHRASE_DOWN_SCHEMA,
            ),
        ))
        result = _json.loads(response.text)
        hints = result.get("pictograph_hints", [])
        if (
            isinstance(result, dict)
            and isinstance(result.get("simple_question"), str)
            and result["simple_question"].strip()
            and isinstance(hints, list)
            and 2 <= len(hints) <= 4
            and all(isinstance(h, str) and h.strip() and " " not in h.strip() for h in hints)
        ):
            logger.info("phrase_down: Gemini response ok", extra={"_source": "gemini"})
            return result
        logger.error("phrase_down: unexpected schema from Gemini: %s", result, extra={"_source": "gemini"})
    except Exception as exc:
        logger.error("phrase_down: Gemini call failed (%s), using stub fallback", exc, extra={"_source": "stub"})

    return _stub_phrase_down(question, reading_level)


# ---------------------------------------------------------------------------
# Stubs — to be replaced in later sprints
# ---------------------------------------------------------------------------


def generate_story(profile: dict, topic: str) -> dict:
    name = profile.get("name", "Maya")
    return {
        "title": f"{name} and the Calm Cloud",
        "pages": [
            {"text": f"{name} felt a tight squeeze in her tummy.", "image_hint": "girl sitting, holding stomach, gentle expression"},
            {"text": "She remembered what she learned about breathing slowly.", "image_hint": "child taking a deep breath, eyes closed"},
            {"text": "She imagined a soft, cool cloud floating above her — and the pain felt a little smaller.", "image_hint": "fluffy white cloud, sunlight, calm scene"},
            {"text": f"{name} smiled. She knew she could get through it.", "image_hint": "girl smiling, sitting by a window"},
        ],
    }


def summarise(entries: list) -> dict:
    if not entries:
        return {"summary": "No pain entries to summarise.", "patterns": []}
    locations = [e.get("location", "") for e in entries]
    intensities = [e.get("intensity", "") for e in entries]
    most_common_loc = max(set(locations), key=locations.count) if locations else "unknown"
    most_common_int = max(set(intensities), key=intensities.count) if intensities else "unknown"
    count = len(entries)
    return {
        "summary": (
            f"Over the reviewed period, {count} pain {'entry was' if count == 1 else 'entries were'} logged. "
            f"Pain was most frequently reported in the {most_common_loc.replace('_', ' ')} "
            f"with {most_common_int} intensity."
        ),
        "patterns": [
            f"Most common location: {most_common_loc.replace('_', ' ')}",
            f"Most common intensity: {most_common_int}",
            "Pain tends to be reported more in the morning",
        ],
    }
