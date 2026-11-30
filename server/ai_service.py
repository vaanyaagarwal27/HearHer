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


# ---------------------------------------------------------------------------
# generate_story — REAL Gemini implementation
# ---------------------------------------------------------------------------

_VALID_STORY_TOPICS = frozenset({
    'first_period', 'changing_a_pad', 'tummy_hurts_at_school',
    'telling_someone_i_hurt', 'going_to_the_doctor',
})

_TOPIC_LABELS = {
    'first_period':           'my first period',
    'changing_a_pad':         'changing a pad',
    'tummy_hurts_at_school':  'when my tummy hurts at school',
    'telling_someone_i_hurt': 'telling someone I hurt',
    'going_to_the_doctor':    'going to the doctor',
}

_STORY_PAGE_SCHEMA = types.Schema(
    type=types.Type.OBJECT,
    properties={
        'text':       types.Schema(type=types.Type.STRING),
        'image_hint': types.Schema(type=types.Type.STRING),
    },
    required=['text', 'image_hint'],
)

_STORY_SCHEMA = types.Schema(
    type=types.Type.OBJECT,
    properties={
        'title': types.Schema(type=types.Type.STRING),
        'pages': types.Schema(type=types.Type.ARRAY, items=_STORY_PAGE_SCHEMA),
    },
    required=['title', 'pages'],
)

_STORY_SYSTEM = """\
You write Social Stories for a person with an intellectual disability about menstrual health.

Rules — read all carefully:
1. Write in first person. Use the literal token {name} wherever the reader's name should appear.
2. Tone: calm, warm, reassuring. Mostly describe what normally happens and who can help.
3. One idea per page. Keep sentences simple and concrete. No metaphors or idioms.
4. Page count: 5 to 8 pages total.
5. Length by reading level:
   - simple: exactly one sentence, under 10 words per page.
   - moderate: 1 to 2 sentences per page.
   - standard: up to 3 sentences per page.
6. Never give medical advice. Never mention medicines. Never state a diagnosis.
7. The last page must be reassuring, e.g. "{name} knows what to do." or "{name} is safe."
8. image_hint: 3–8 words describing a concrete, age-appropriate illustration. No proper names.
9. Return ONLY title and pages — no extra keys, no markdown, no explanation."""

_STORY_STUBS = {
    'first_period': {
        'title': "{name}'s First Period",
        'pages': [
            {'text': 'Sometimes I notice blood in my underwear.',     'image_hint': 'underwear with small red spot, soft colours'},
            {'text': 'This is called a period.',                      'image_hint': 'calendar with a marked date, calm colours'},
            {'text': 'It is normal and healthy.',                     'image_hint': 'girl smiling, sitting on bed, relaxed'},
            {'text': 'I can use a pad to stay clean.',                'image_hint': 'wrapped pad on a bathroom shelf'},
            {'text': 'I tell a trusted person I know.',               'image_hint': 'girl talking to adult, both calm'},
            {'text': 'They will help me.',                            'image_hint': 'adult handing a pad to a girl gently'},
            {'text': '{name} knows what to do.',                      'image_hint': 'girl standing tall, looking confident'},
        ],
    },
    'changing_a_pad': {
        'title': 'Changing My Pad',
        'pages': [
            {'text': 'I check my pad when I go to the toilet.',       'image_hint': 'toilet door, clean bright bathroom'},
            {'text': 'If the pad is full, I change it.',              'image_hint': 'used pad wrapped in paper'},
            {'text': 'I peel the used pad off carefully.',            'image_hint': 'hands carefully removing a pad'},
            {'text': 'I wrap it up and put it in the bin.',           'image_hint': 'wrapped pad dropped into small bathroom bin'},
            {'text': 'I put a new pad on my underwear.',              'image_hint': 'fresh pad placed on clean underwear'},
            {'text': 'I wash my hands with soap.',                    'image_hint': 'hands washing under running tap with soap'},
            {'text': '{name} can do this.',                           'image_hint': 'girl smiling at bathroom mirror, confident'},
        ],
    },
    'tummy_hurts_at_school': {
        'title': 'My Tummy Hurts at School',
        'pages': [
            {'text': 'Sometimes my tummy hurts at school.',           'image_hint': 'girl at school desk, hand on tummy'},
            {'text': 'This can happen during my period.',             'image_hint': 'calendar and school building side by side'},
            {'text': 'I tell my teacher I need help.',                'image_hint': 'girl raising hand toward friendly teacher'},
            {'text': 'I can go to the school nurse.',                 'image_hint': 'school corridor with nurse office sign'},
            {'text': 'The nurse listens and helps me.',               'image_hint': 'nurse kneeling to talk kindly to a girl'},
            {'text': 'It is okay to ask for help.',                   'image_hint': 'girl nodding, looking reassured, warm room'},
            {'text': '{name} knows who to ask.',                      'image_hint': 'girl smiling in school hallway'},
        ],
    },
    'telling_someone_i_hurt': {
        'title': 'Telling Someone I Hurt',
        'pages': [
            {'text': 'Sometimes my body hurts.',                      'image_hint': 'girl holding tummy, gentle expression'},
            {'text': 'I can tell a person I trust.',                  'image_hint': 'girl talking to parent at home, cosy room'},
            {'text': 'I say where it hurts.',                         'image_hint': 'girl pointing to tummy, simple outline of body'},
            {'text': 'I say how much it hurts.',                      'image_hint': 'simple three-face pain scale on paper'},
            {'text': 'They listen to me.',                            'image_hint': 'adult leaning forward, listening carefully'},
            {'text': 'Together we decide what to do.',                'image_hint': 'two people sitting at table, talking calmly'},
            {'text': '{name} can speak up.',                          'image_hint': 'girl looking confident, standing tall, warm light'},
        ],
    },
    'going_to_the_doctor': {
        'title': 'Going to the Doctor',
        'pages': [
            {'text': 'Sometimes I go to the doctor.',                 'image_hint': 'friendly clinic building from outside'},
            {'text': 'The doctor wants to help me.',                  'image_hint': 'friendly doctor in white coat, smiling'},
            {'text': 'They ask me how I feel.',                       'image_hint': 'doctor talking to girl, calm bright room'},
            {'text': 'I tell them where I hurt.',                     'image_hint': 'girl pointing to tummy, doctor listening'},
            {'text': 'A person I trust comes with me.',               'image_hint': 'girl and adult walking into clinic together'},
            {'text': 'It is okay to feel nervous.',                   'image_hint': 'girl sitting in waiting room, calm expression'},
            {'text': '{name} is safe at the doctor.',                 'image_hint': 'girl smiling after appointment, with parent'},
        ],
    },
}


def _stub_generate_story(profile: dict, topic: str) -> dict:
    name = profile.get('name', '{name}')
    stub = _STORY_STUBS.get(topic)
    if not stub:
        return {
            'title': f"{name}'s Story",
            'pages': [{'text': 'Everything is going to be okay.', 'image_hint': 'calm sky with soft clouds'}],
            '_source': 'stub',
        }
    return {
        'title': stub['title'].replace('{name}', name),
        'pages': [
            {'text': p['text'].replace('{name}', name), 'image_hint': p['image_hint']}
            for p in stub['pages']
        ],
        '_source': 'stub',
    }


def generate_story(profile: dict, topic: str) -> dict:
    level = profile.get('comprehension_level', 'simple')
    if level not in ('simple', 'moderate', 'standard'):
        level = 'simple'
    topic_label = _TOPIC_LABELS.get(topic, topic.replace('_', ' '))
    prompt = f"Topic: {topic_label}\nReading level: {level}"

    try:
        import json as _json
        client = _get_client()
        response = _call_gemini(lambda: client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=_STORY_SYSTEM,
                response_mime_type="application/json",
                response_schema=_STORY_SCHEMA,
            ),
        ))
        result = _json.loads(response.text)
        pages = result.get('pages', [])
        if (
            isinstance(result, dict)
            and isinstance(result.get('title'), str) and result['title'].strip()
            and isinstance(pages, list)
            and 5 <= len(pages) <= 8
            and all(
                isinstance(p, dict)
                and isinstance(p.get('text'), str) and p['text'].strip()
                and isinstance(p.get('image_hint'), str) and p['image_hint'].strip()
                for p in pages
            )
        ):
            result['_source'] = 'ai'
            return result
        logger.error("generate_story: unexpected schema from Gemini: %s", result)
    except Exception as exc:
        logger.error("generate_story: Gemini call failed (%s), using stub fallback", exc)

    return _stub_generate_story(profile, topic)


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
