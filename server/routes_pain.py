from flask import Blueprint, request, jsonify
from extensions import db
from models import (
    PainEntry,
    LOCATION_VALUES, QUALITY_VALUES, INTENSITY_VALUES,
    TIMING_VALUES, REPORTED_BY_VALUES,
)
from ai_service import phrase_up

pain_bp = Blueprint('pain', __name__)

_ENUM_FIELDS = {
    'location':    LOCATION_VALUES,
    'quality':     QUALITY_VALUES,
    'intensity':   INTENSITY_VALUES,
    'timing':      TIMING_VALUES,
    'reported_by': REPORTED_BY_VALUES,
}


@pain_bp.route('/api/pain', methods=['POST'])
def create_pain_entry():
    body = request.get_json(silent=True)
    if not body:
        return jsonify({'error': 'Request body must be JSON', 'code': 'INVALID_JSON'}), 400

    for field, allowed in _ENUM_FIELDS.items():
        val = body.get(field)
        if val is None:
            return jsonify({'error': f'Missing required field: {field}', 'code': 'MISSING_FIELD'}), 400
        if val not in allowed:
            return jsonify({
                'error': f'Invalid value for {field}: "{val}". Allowed: {", ".join(allowed)}',
                'code': 'INVALID_ENUM',
            }), 400

    profile_id = body.get('profile_id', 1)
    if not isinstance(profile_id, int):
        return jsonify({'error': 'profile_id must be an integer', 'code': 'INVALID_FIELD'}), 400

    entry = PainEntry(
        profile_id  = profile_id,
        location    = body['location'],
        quality     = body['quality'],
        intensity   = body['intensity'],
        timing      = body['timing'],
        reported_by = body['reported_by'],
        note        = body.get('note'),
    )
    db.session.add(entry)
    db.session.commit()

    phrased = phrase_up(entry.to_dict())
    entry.caregiver_text = phrased.get('caregiver_text')
    entry.clinical_text  = phrased.get('clinical_text')
    db.session.commit()

    return jsonify(entry.to_dict()), 201


@pain_bp.route('/api/pain', methods=['GET'])
def list_pain_entries():
    profile_id = request.args.get('profile_id', type=int)
    q = PainEntry.query.order_by(PainEntry.created_at.desc())
    if profile_id is not None:
        q = q.filter_by(profile_id=profile_id)
    entries = q.limit(50).all()
    return jsonify([e.to_dict() for e in entries])
