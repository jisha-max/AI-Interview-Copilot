from flask import Blueprint, request, jsonify
from services.whisper_service import transcribe_audio
import os

whisper_bp = Blueprint("whisper", __name__)

UPLOAD_FOLDER = "uploads"

# Create uploads folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@whisper_bp.route("/transcribe", methods=["POST"])
def transcribe():

    if "audio" not in request.files:
        return jsonify({"error": "No audio file received"}), 400

    audio = request.files["audio"]

    audio_path = os.path.join(UPLOAD_FOLDER, audio.filename)

    audio.save(audio_path)

    text = transcribe_audio(audio_path)

    # Delete the file after transcription
    os.remove(audio_path)

    return jsonify({
        "text": text
    })