from flask import Blueprint, request, jsonify
from services.evaluation_service import evaluate_answer

interview_bp = Blueprint("interview", __name__)

@interview_bp.route("/evaluate-answer", methods=["POST"])
def evaluate():

    print("Route Called")

    data = request.get_json()

    interview_answers = data.get("interviewAnswers", [])

    print(interview_answers)

    result = evaluate_answer(interview_answers)

    print("Evaluation Completed")

    return jsonify({
        "success": True,
        "evaluations": result["evaluations"],
        "overall_report": result["overall_report"]
    })