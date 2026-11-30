import json as _json
from datetime import datetime, timezone
from extensions import db

LOCATION_VALUES = ('lower_abdomen', 'lower_back', 'head', 'thighs', 'chest', 'whole_body')
QUALITY_VALUES  = ('pounding', 'sharp', 'squeezing', 'burning', 'cramping')
INTENSITY_VALUES = ('mild', 'moderate', 'severe')
TIMING_VALUES   = ('constant', 'comes_and_goes', 'only_when_moving')
REPORTED_BY_VALUES = ('individual', 'caregiver')


class PainEntry(db.Model):
    __tablename__ = 'pain_entry'

    id          = db.Column(db.Integer, primary_key=True)
    profile_id  = db.Column(db.Integer, nullable=False)   # FK to Profile.id — not enforced until Profile table exists
    location    = db.Column(db.Enum(*LOCATION_VALUES),    nullable=False)
    quality     = db.Column(db.Enum(*QUALITY_VALUES),     nullable=False)
    intensity   = db.Column(db.Enum(*INTENSITY_VALUES),   nullable=False)
    timing      = db.Column(db.Enum(*TIMING_VALUES),      nullable=False)
    reported_by    = db.Column(db.Enum(*REPORTED_BY_VALUES), nullable=False)
    note           = db.Column(db.Text, nullable=True)
    caregiver_text = db.Column(db.Text, nullable=True)
    clinical_text  = db.Column(db.Text, nullable=True)
    created_at     = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self) -> dict:
        return {
            'id':             self.id,
            'profile_id':     self.profile_id,
            'location':       self.location,
            'quality':        self.quality,
            'intensity':      self.intensity,
            'timing':         self.timing,
            'reported_by':    self.reported_by,
            'note':           self.note,
            'caregiver_text': self.caregiver_text,
            'clinical_text':  self.clinical_text,
            'created_at':     self.created_at.strftime('%Y-%m-%dT%H:%M:%SZ') if self.created_at else None,
        }


class StoryCache(db.Model):
    __tablename__ = 'story_cache'

    id                  = db.Column(db.Integer, primary_key=True)
    topic               = db.Column(db.String(64), nullable=False)
    comprehension_level = db.Column(db.String(16), nullable=False)
    title               = db.Column(db.String(256), nullable=False)
    pages               = db.Column(db.Text, nullable=False)   # JSON [{text, image_hint}]
    created_at          = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))


class SavedStory(db.Model):
    __tablename__ = 'saved_story'

    id           = db.Column(db.Integer, primary_key=True)
    profile_name = db.Column(db.String(128), nullable=False)
    topic        = db.Column(db.String(64), nullable=False)
    title        = db.Column(db.String(256), nullable=False)
    pages        = db.Column(db.Text, nullable=False)   # JSON [{text, image_hint}]
    created_at   = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc))

    def to_dict(self) -> dict:
        return {
            'id':           self.id,
            'profile_name': self.profile_name,
            'topic':        self.topic,
            'title':        self.title,
            'pages':        _json.loads(self.pages),
            'created_at':   self.created_at.strftime('%Y-%m-%dT%H:%M:%SZ') if self.created_at else None,
        }
