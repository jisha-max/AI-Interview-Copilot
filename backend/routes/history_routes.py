from flask import Blueprint, request, jsonify
from services.history_service import save_history, get_history

history_bp = Blueprint("history", __name__)


@history_bp.route("/history", methods=["POST"])
def add_history():

    data = request.get_json()

    user_id = data.get("user_id")
    skill = data.get("skill")
    difficulty = data.get("difficulty")
    score = data.get("score")
    feedback = data.get("feedback")

    performance = data.get("performance")
    summary = data.get("summary")
    strengths = data.get("strengths", [])
    improvements = data.get("improvements", [])

    response, status = save_history(
        user_id,
        skill,
        difficulty,
        score,
        feedback,
        performance,
        summary,
        strengths,
        improvements
    )

    return jsonify(response), status


@history_bp.route("/history/<int:user_id>", methods=["GET"])
def history(user_id):

    response = get_history(user_id)

    return jsonify(response), 200