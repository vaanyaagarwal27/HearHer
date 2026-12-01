"""AI service — phrase_up, phrase_down, generate_story, summarise."""

import json as _json
import logging
import os

from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

AI_PROVIDER  = os.getenv("AI_PROVIDER", "groq").lower()
AI_MODEL     = os.getenv("AI_MODEL", "openai/gpt-oss-120b")
GEMINI_MODEL = "gemini-3.5-flash"

# ---------------------------------------------------------------------------
# Lazy clients
# ---------------------------------------------------------------------------

_groq_client   = None
_gemini_client = None


def _get_groq_client():
    global _groq_client
    if _groq_client is None:
        from groq import Groq
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise EnvironmentError("GROQ_API_KEY not set")
        _groq_client = Groq(api_key=api_key, timeout=8.0, max_retries=0)
    return _groq_client


def _get_gemini_client():
    global _gemini_client
    if _gemini_client is None:
        from google import genai
        from google.genai import types as _gtypes
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise EnvironmentError("GEMINI_API_KEY not set")
        _gemini_client = genai.Client(
            api_key=api_key,
            http_options=_gtypes.HttpOptions(timeout=8000),  # milliseconds
        )
    return _gemini_client


# ---------------------------------------------------------------------------
# Schemas — plain JSON Schema dicts, shared between providers
# ---------------------------------------------------------------------------

_PHRASE_UP_SCHEMA = {
    "type": "object",
    "properties": {
        "caregiver_text": {"type": "string"},
        "clinical_text":  {"type": "string"},
    },
    "required": ["caregiver_text", "clinical_text"],
    "additionalProperties": False,
}

_PHRASE_DOWN_SCHEMA = {
    "type": "object",
    "properties": {
        "simple_question":  {"type": "string"},
        "pictograph_hints": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["simple_question", "pictograph_hints"],
    "additionalProperties": False,
}

_STORY_PAGE_SCHEMA = {
    "type": "object",
    "properties": {
        "text":       {"type": "string"},
        "image_hint": {"type": "string"},
    },
    "required": ["text", "image_hint"],
    "additionalProperties": False,
}

_STORY_SCHEMA = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "pages": {"type": "array", "items": _STORY_PAGE_SCHEMA},
    },
    "required": ["title", "pages"],
    "additionalProperties": False,
}

_SUMMARISE_SCHEMA = {
    "type": "object",
    "properties": {
        "summary":   {"type": "string"},
        "patterns":  {"type": "array", "items": {"type": "string"}},
        "questions": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["summary", "patterns", "questions"],
    "additionalProperties": False,
}


# ---------------------------------------------------------------------------
# Central JSON generation helper
# ---------------------------------------------------------------------------

def _generate_json(system_prompt: str, user_prompt: str, schema: dict,
                   schema_name: str = "response") -> dict:
    """Call the configured AI provider; return a parsed dict. Raises on failure."""
    if AI_PROVIDER == "gemini":
        return _generate_json_gemini(system_prompt, user_prompt, schema)
    return _generate_json_groq(system_prompt, user_prompt, schema, schema_name)


def _generate_json_groq(system_prompt: str, user_prompt: str,
                        schema: dict, schema_name: str) -> dict:
    client = _get_groq_client()
    resp = client.chat.completions.create(
        model=AI_MODEL,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user",   "content": user_prompt},
        ],
        response_format={
            "type": "json_schema",
            "json_schema": {
                "name":   schema_name,
                "strict": True,
                "schema": schema,
            },
        },
    )
    return _json.loads(resp.choices[0].message.content)


def _generate_json_gemini(system_prompt: str, user_prompt: str, schema: dict) -> dict:
    from google.genai import types as _gtypes
    client = _get_gemini_client()
    resp = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=user_prompt,
        config=_gtypes.GenerateContentConfig(
            system_instruction=system_prompt,
            response_mime_type="application/json",
            response_schema=schema,
        ),
    )
    return _json.loads(resp.text)


# ---------------------------------------------------------------------------
# phrase_up
# ---------------------------------------------------------------------------

_PHRASE_UP_SYSTEM = """\
You translate a structured pain report into two plain-English descriptions.

Rules — read carefully:
1. Describe ONLY what was explicitly reported in the input fields. Never infer a cause, never suggest a diagnosis, never add symptoms that were not selected.
2. caregiver_text: short, warm, plain language a parent or carer would say out loud. Max 15 words. Example: "Tummy pain, pounding, very bad."
3. clinical_text: concise clinical note phrasing a doctor would write. Include location, quality, intensity, and timing. Max 20 words. Example: "Severe pounding pain in the lower abdomen, patient-reported, intermittent."
4. Return ONLY the two fields — no extra keys, no explanation, no markdown."""


def _stub_phrase_up(pain_entry: dict) -> dict:
    _INTENSITY_WORDS = {"mild": "mild", "moderate": "moderate", "severe": "very bad"}
    _LOCATION_WORDS = {
        "lower_abdomen": "tummy",
        "lower_back":    "lower back",
        "head":          "head",
        "thighs":        "thighs",
        "chest":         "chest",
        "whole_body":    "all over",
    }
    loc       = pain_entry.get("location", "lower_abdomen")
    quality   = pain_entry.get("quality", "pounding")
    intensity = pain_entry.get("intensity", "severe")
    friendly_loc = _LOCATION_WORDS.get(loc, loc.replace("_", " "))
    friendly_int = _INTENSITY_WORDS.get(intensity, intensity)
    return {
        "caregiver_text": f"{friendly_loc.capitalize()} pain, {quality}, {friendly_int}",
        "clinical_text": (
            f"{intensity.capitalize()} {quality} pain in the {loc.replace('_', ' ')}, patient-reported"
        ),
        "_source": "stub",
    }


def phrase_up(pain_entry: dict) -> dict:
    loc       = pain_entry.get("location", "")
    quality   = pain_entry.get("quality", "")
    intensity = pain_entry.get("intensity", "")
    timing    = pain_entry.get("timing", "")

    prompt = (
        f"Location: {loc}\nQuality: {quality}\n"
        f"Intensity: {intensity}\nTiming: {timing}"
    )

    try:
        result = _generate_json(_PHRASE_UP_SYSTEM, prompt, _PHRASE_UP_SCHEMA, "phrase_up")
        if (
            isinstance(result, dict)
            and isinstance(result.get("caregiver_text"), str) and result["caregiver_text"].strip()
            and isinstance(result.get("clinical_text"), str)  and result["clinical_text"].strip()
        ):
            result["_source"] = "ai"
            return result
        logger.error("phrase_up: unexpected schema: %s", result)
    except Exception as exc:
        logger.error("phrase_up: call failed (%s), using stub", exc)

    return _stub_phrase_up(pain_entry)


# ---------------------------------------------------------------------------
# phrase_down
# ---------------------------------------------------------------------------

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
    q_lower = question.lower().rstrip("?")
    return {
        "simple_question":  f"Can you tell me: {q_lower}?",
        "pictograph_hints": ["question", "person", "talk"],
        "_source": "stub",
    }


def phrase_down(question: str, reading_level: str) -> dict:
    prompt = f"Reading level: {reading_level}\nQuestion: {question}"

    try:
        result = _generate_json(_PHRASE_DOWN_SYSTEM, prompt, _PHRASE_DOWN_SCHEMA, "phrase_down")
        hints = result.get("pictograph_hints", [])
        if (
            isinstance(result, dict)
            and isinstance(result.get("simple_question"), str) and result["simple_question"].strip()
            and isinstance(hints, list)
            and 2 <= len(hints) <= 4
            and all(isinstance(h, str) and h.strip() and " " not in h.strip() for h in hints)
        ):
            result["_source"] = "ai"
            return result
        logger.error("phrase_down: unexpected schema: %s", result)
    except Exception as exc:
        logger.error("phrase_down: call failed (%s), using stub", exc)

    return _stub_phrase_down(question, reading_level)


# ---------------------------------------------------------------------------
# generate_story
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

_STORY_SYSTEM = """\
You write Social Stories for a person with an intellectual disability about menstrual health.

Rules — read all carefully:
1. Title: include the reader's name using the literal token {name}. Example: "{name}'s First Period".
2. Pages: write in first person ("I"). Never put {name} or any name in the page text.
3. Tone: calm, warm, reassuring. Mostly describe what normally happens and who can help.
4. One idea per page. Keep sentences simple and concrete. No metaphors or idioms.
5. Page count: 5 to 8 pages total.
6. Length by reading level:
   - simple: exactly one sentence, under 10 words per page.
   - moderate: 1 to 2 sentences per page.
   - standard: up to 3 sentences per page.
7. Never give medical advice. Never mention medicines. Never state a diagnosis.
8. The last page must be reassuring. Example: "I know what to do. I am okay."
9. image_hint: ONE simple English keyword only — a single word a pictograph library might contain.
   Examples: pad, bathroom, teacher, doctor, hug, calendar, nurse, bed, smile, soap.
   No spaces. No descriptions. One word only.
10. Return ONLY title and pages — no extra keys, no markdown, no explanation."""

_STORY_STUBS = {
    'first_period': {
        'title': "{name}'s First Period",
        'pages': [
            {'text': 'Sometimes I notice blood in my underwear.',   'image_hint': 'underwear'},
            {'text': 'This is called a period.',                    'image_hint': 'calendar'},
            {'text': 'It is normal and healthy.',                   'image_hint': 'smile'},
            {'text': 'I can use a pad to stay clean.',              'image_hint': 'pad'},
            {'text': 'I tell a trusted person I know.',             'image_hint': 'talk'},
            {'text': 'They will help me.',                          'image_hint': 'hug'},
            {'text': 'I know what to do. I am okay.',               'image_hint': 'star'},
        ],
    },
    'changing_a_pad': {
        'title': "{name}'s Guide to Changing a Pad",
        'pages': [
            {'text': 'I go to the bathroom.',                        'image_hint': 'bathroom'},
            {'text': 'I check my pad.',                              'image_hint': 'pad'},
            {'text': 'I peel the used pad off and wrap it up.',      'image_hint': 'bin'},
            {'text': 'I put a new pad on my underwear.',             'image_hint': 'pad'},
            {'text': 'I wash my hands with soap.',                   'image_hint': 'soap'},
            {'text': 'I am clean and fresh.',                        'image_hint': 'smile'},
            {'text': 'I can do this. I am okay.',                    'image_hint': 'star'},
        ],
    },
    'tummy_hurts_at_school': {
        'title': "{name}'s Tummy Hurts at School",
        'pages': [
            {'text': 'Sometimes my tummy hurts at school.',         'image_hint': 'school'},
            {'text': 'I tell my teacher I need help.',              'image_hint': 'teacher'},
            {'text': 'I go to the school nurse.',                   'image_hint': 'nurse'},
            {'text': 'The nurse listens to me.',                    'image_hint': 'nurse'},
            {'text': 'It is okay to ask for help.',                 'image_hint': 'talk'},
            {'text': 'I feel better soon.',                         'image_hint': 'smile'},
            {'text': 'I know what to do. I am okay.',               'image_hint': 'star'},
        ],
    },
    'telling_someone_i_hurt': {
        'title': "{name} Tells Someone They Hurt",
        'pages': [
            {'text': 'Sometimes my body hurts.',                    'image_hint': 'body'},
            {'text': 'I tell a person I trust.',                    'image_hint': 'talk'},
            {'text': 'I say where it hurts.',                       'image_hint': 'hand'},
            {'text': 'I say how much it hurts.',                    'image_hint': 'face'},
            {'text': 'They listen to me.',                          'image_hint': 'ear'},
            {'text': 'Together we decide what to do.',              'image_hint': 'hug'},
            {'text': 'I can speak up. I am okay.',                  'image_hint': 'star'},
        ],
    },
    'going_to_the_doctor': {
        'title': "{name} Goes to the Doctor",
        'pages': [
            {'text': 'Sometimes I go to the doctor.',               'image_hint': 'clinic'},
            {'text': 'The doctor wants to help me.',                'image_hint': 'doctor'},
            {'text': 'They ask me how I feel.',                     'image_hint': 'talk'},
            {'text': 'I tell them where I hurt.',                   'image_hint': 'hand'},
            {'text': 'A person I trust comes with me.',             'image_hint': 'hug'},
            {'text': 'It is okay to feel nervous.',                 'image_hint': 'calm'},
            {'text': 'I am safe at the doctor.',                    'image_hint': 'star'},
        ],
    },
}


def _stub_generate_story(profile: dict, topic: str) -> dict:
    name = profile.get('name', '{name}')
    stub = _STORY_STUBS.get(topic)
    if not stub:
        return {
            'title': f"{name}'s Story",
            'pages': [{'text': 'Everything is going to be okay.', 'image_hint': 'star'}],
            '_source': 'stub',
        }
    return {
        'title': stub['title'].replace('{name}', name),
        'pages': [{'text': p['text'], 'image_hint': p['image_hint']} for p in stub['pages']],
        '_source': 'stub',
    }


def generate_story(profile: dict, topic: str) -> dict:
    level = profile.get('comprehension_level', 'simple')
    if level not in ('simple', 'moderate', 'standard'):
        level = 'simple'
    topic_label = _TOPIC_LABELS.get(topic, topic.replace('_', ' '))
    prompt = f"Topic: {topic_label}\nReading level: {level}"

    try:
        result = _generate_json(_STORY_SYSTEM, prompt, _STORY_SCHEMA, "story")
        pages = result.get('pages', [])
        if (
            isinstance(result, dict)
            and isinstance(result.get('title'), str) and result['title'].strip()
            and isinstance(pages, list)
            and 5 <= len(pages) <= 8
            and all(
                isinstance(p, dict)
                and isinstance(p.get('text'), str)       and p['text'].strip()
                and isinstance(p.get('image_hint'), str) and p['image_hint'].strip()
                and ' ' not in p['image_hint'].strip()
                for p in pages
            )
        ):
            result['_source'] = 'ai'
            return result
        logger.error("generate_story: unexpected schema: %s", result)
    except Exception as exc:
        logger.error("generate_story: call failed (%s), using stub", exc)

    return _stub_generate_story(profile, topic)


# ---------------------------------------------------------------------------
# summarise
# ---------------------------------------------------------------------------

_SUMMARISE_SYSTEM = """\
You read a list of pain entries and write a factual summary to help a caregiver prepare for a doctor's appointment.

Rules — read all carefully:
1. Describe ONLY what is explicitly present in the entries. Do not infer, speculate, or add anything not in the data.
2. Never diagnose, never name medical conditions, never suggest a cause, never recommend or mention any medicines.
3. summary: 2–3 clear sentences. State the total count and the most common location, quality, intensity and timing.
4. patterns: 3–5 short factual bullets based strictly on the data. Example: "Pain most often in the lower abdomen (7 of 10 entries)."
5. questions: 2–3 neutral, open questions a caregiver could ask the doctor to better understand the data. Must not contain diagnoses, suggested causes or treatment advice. Example: "Should we keep a pain diary to bring to the next appointment?"
6. Return ONLY the three fields — no extra keys, no explanation, no markdown."""


def _stub_summarise(entries: list) -> dict:
    if not entries:
        return {"summary": "No pain entries to summarise.", "patterns": [], "questions": [], "_source": "stub"}
    locations   = [e.get("location", "") for e in entries]
    intensities = [e.get("intensity", "") for e in entries]
    most_common_loc = max(set(locations),   key=locations.count)   if locations   else "unknown"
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
        ],
        "questions": [],
        "_source": "stub",
    }


def summarise(entries: list) -> dict:
    if not entries:
        return {"summary": "No pain entries to summarise.", "patterns": [], "questions": []}

    lines = [f"{len(entries)} pain {'entry' if len(entries) == 1 else 'entries'}:"]
    for i, e in enumerate(entries, 1):
        date = e.get("created_at", "")[:10] if e.get("created_at") else ""
        parts = [
            e.get("location", "").replace("_", " "),
            e.get("quality", ""),
            e.get("intensity", ""),
            e.get("timing", "").replace("_", " "),
        ]
        lines.append(f"{i}. {date} — {', '.join(p for p in parts if p)}")
    prompt = "\n".join(lines)

    try:
        result = _generate_json(_SUMMARISE_SYSTEM, prompt, _SUMMARISE_SCHEMA, "summarise")
        if (
            isinstance(result, dict)
            and isinstance(result.get("summary"), str)    and result["summary"].strip()
            and isinstance(result.get("patterns"), list)  and 1 <= len(result["patterns"]) <= 5
            and isinstance(result.get("questions"), list) and len(result["questions"]) <= 3
            and all(isinstance(p, str) for p in result["patterns"])
            and all(isinstance(q, str) for q in result["questions"])
        ):
            result["_source"] = "ai"
            return result
        logger.error("summarise: unexpected schema: %s", result)
    except Exception as exc:
        logger.error("summarise: call failed (%s), using stub", exc)

    return _stub_summarise(entries)
