import json as _json

from flask import Blueprint, jsonify, request

from extensions import db
from models import SavedStory

stories_bp = Blueprint('stories', __name__)


@stories_bp.route('/api/stories', methods=['GET'])
def list_stories():
    stories = SavedStory.query.order_by(SavedStory.created_at.desc()).limit(50).all()
    return jsonify([s.to_dict() for s in stories])


@stories_bp.route('/api/stories', methods=['POST'])
def save_story():
    body = request.get_json(silent=True)
    if not body:
        return jsonify({'error': 'Request body must be JSON', 'code': 'INVALID_JSON'}), 400

    profile_name = str(body.get('profile_name', '')).strip()
    topic        = str(body.get('topic', '')).strip()
    title        = str(body.get('title', '')).strip()
    pages        = body.get('pages')

    if not profile_name:
        return jsonify({'error': 'profile_name is required', 'code': 'MISSING_FIELD'}), 400
    if not title:
        return jsonify({'error': 'title is required', 'code': 'MISSING_FIELD'}), 400
    if not isinstance(pages, list) or not pages:
        return jsonify({'error': 'pages must be a non-empty array', 'code': 'INVALID_FIELD'}), 400

    story = SavedStory(
        profile_name=profile_name,
        topic=topic,
        title=title,
        pages=_json.dumps(pages),
    )
    db.session.add(story)
    db.session.commit()
    return jsonify(story.to_dict()), 201
