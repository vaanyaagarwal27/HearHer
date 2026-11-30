import os
from flask import Flask, jsonify
from flask_cors import CORS
from extensions import db
from routes_ai import ai_bp
from routes_pain import pain_bp
from routes_stories import stories_bp

app = Flask(__name__)
CORS(app)

app.config['SQLALCHEMY_DATABASE_URI'] = (
    'sqlite:///' + os.path.join(os.path.dirname(__file__), 'hearher.db')
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)
app.register_blueprint(ai_bp)
app.register_blueprint(pain_bp)
app.register_blueprint(stories_bp)

with app.app_context():
    db.create_all()


@app.route('/')
def index():
    return jsonify({'message': 'HearHer API is running'})


@app.route('/api/health')
def health():
    return jsonify({'status': 'ok', 'service': 'hearher'})


if __name__ == '__main__':
    app.run(debug=True, port=5001)
