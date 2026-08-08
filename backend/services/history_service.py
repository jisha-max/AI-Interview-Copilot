from database.db import db
from models.history import InterviewHistory
import json
def save_history(
    user_id,
    skill,
    difficulty,
    score,
    feedback,
    performance,
    summary,
    strengths,
    improvements
):

    history = InterviewHistory(
        user_id=user_id,
        skill=skill,
        difficulty=difficulty,
        score=score,
        feedback=feedback,
        performance=performance,
        summary=summary,
        strengths=json.dumps(strengths),
        improvements=json.dumps(improvements)
    )

    db.session.add(history)
    db.session.commit()

    return {
        "message": "Interview history saved successfully."
    }, 201

def get_history(user_id):

    history = InterviewHistory.query.filter_by(
        user_id=user_id
    ).all()

    result = []

    for item in history:

        result.append({
            "id": item.id,
            "skill": item.skill,
            "difficulty": item.difficulty,
            "score": item.score,
            "performance": item.performance,
            "summary": item.summary,
            "strengths": json.loads(item.strengths) if item.strengths else [],
            "improvements": json.loads(item.improvements) if item.improvements else [],
            "feedback": item.feedback,
            "interview_date": item.interview_date
            })
    return result