import json as _json

from flask import Blueprint, jsonify, request

import ai_service
from extensions import db
from models import StoryCache

ai_bp = Blueprint("ai", __name__, url_prefix="/api/ai")

_VALID_READING_LEVELS = {"simple", "moderate", "standard"}
_VALID_STORY_TOPICS = {
    'first_period', 'changing_a_pad', 'tummy_hurts_at_school',
    'telling_someone_i_hurt', 'going_to_the_doctor',
}

# Clear any stale cache rows on first request after every server start.
_cache_cleared = False


@ai_bp.before_app_request
def _clear_stub_cache_once():
    global _cache_cleared
    if not _cache_cleared:
        _cache_cleared = True
        StoryCache.query.delete()
        db.session.commit()


@ai_bp.route("/phrase-up", methods=["POST"])
def phrase_up():
    body = request.get_json(force=True)
    pain_entry = body.get("pain_entry", {})
    result = ai_service.phrase_up(pain_entry)
    result.pop("_source", None)
    return jsonify(result)


@ai_bp.route("/phrase-down", methods=["POST"])
def phrase_down():
    body = request.get_json(force=True)
    question = body.get("question", "")
    reading_level = body.get("reading_level", "simple")
    if reading_level not in _VALID_READING_LEVELS:
        return jsonify({"error": "reading_level must be one of: simple, moderate, standard"}), 400
    result = ai_service.phrase_down(question, reading_level)
    result.pop("_source", None)
    return jsonify(result)


@ai_bp.route("/story", methods=["POST"])
def story():
    body = request.get_json(force=True)

    topic = body.get("topic", "")
    if topic not in _VALID_STORY_TOPICS:
        return jsonify({
            "error": f"Invalid topic: '{topic}'. Allowed: {', '.join(sorted(_VALID_STORY_TOPICS))}",
            "code": "INVALID_TOPIC",
        }), 400

    profile = body.get("profile", {})
    if not isinstance(profile, dict):
        profile = {}

    raw = str(profile.get("name", "") or "").strip()
    name = (raw[0].upper() + raw[1:]) if raw else "You"
    level = profile.get("comprehension_level", "simple")
    if level not in _VALID_READING_LEVELS:
        level = "simple"

    # Return from cache (AI-generated only — stubs are never stored)
    cached = StoryCache.query.filter_by(topic=topic, comprehension_level=level).first()
    if cached:
        pages = _json.loads(cached.pages)
        return jsonify({
            "title": cached.title.replace("{name}", name),
            "pages": [{"text": p["text"].replace("{name}", name), "image_hint": p["image_hint"]} for p in pages],
        })

    # Generate using {name} placeholder so the template is reusable across users
    result = ai_service.generate_story({"name": "{name}", "comprehension_level": level}, topic)

    # Only cache AI-generated stories; stubs must not be stored
    if result.get("_source") == "ai":
        entry = StoryCache(
            topic=topic,
            comprehension_level=level,
            title=result["title"],
            pages=_json.dumps(result["pages"]),
        )
        db.session.add(entry)
        db.session.commit()

    return jsonify({
        "title": result["title"].replace("{name}", name),
        "pages": [{"text": p["text"].replace("{name}", name), "image_hint": p["image_hint"]} for p in result["pages"]],
    })


@ai_bp.route("/summarise", methods=["POST"])
def summarise():
    body = request.get_json(force=True)
    entries = body.get("entries", [])
    result = ai_service.summarise(entries)
    result.pop("_source", None)
    return jsonify(result)
