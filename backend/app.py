from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from config import Config
from database.db import db

from routes.interview_routes import interview_bp
from routes.auth_routes import auth_bp
from routes.history_routes import history_bp
from routes.whisper_route import whisper_bp
app = Flask(__name__)

app.config.from_object(Config)

CORS(app)

db.init_app(app)

jwt = JWTManager(app)

app.register_blueprint(interview_bp)
app.register_blueprint(auth_bp)
app.register_blueprint(history_bp)
app.register_blueprint(whisper_bp)


@app.route("/")
def home():
    return jsonify({
        "message": "AI Interview Copilot Backend Running",
        "status": "success"
    })


if __name__ == "__main__":
    app.run(debug=True)