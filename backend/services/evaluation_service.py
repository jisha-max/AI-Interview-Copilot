import ollama
import json


def evaluate_answer(interview_answers):

    evaluations = []

    # Evaluate each question
    for item in interview_answers:

        print("Evaluating:", item["question"])

        prompt = f"""
You are an expert technical interviewer.

Evaluate ONLY the following interview question and answer.

Question:
{item['question']}

Candidate Answer:
{item['answer']}

Instructions:
- Evaluate ONLY this question.
- Return ONLY valid JSON.
- Do NOT use markdown.

JSON Format:

{{
  "score": 0-10,
  "feedback": "Short feedback (2-3 lines).",
  "correct_answer": "Short correct answer (2-3 lines)."
}}
"""

        response = ollama.chat(
            model="phi3:mini",
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        ai_response = response.message.content.strip()

        if ai_response.startswith("```json"):
            ai_response = ai_response.replace("```json", "").replace("```", "").strip()

        elif ai_response.startswith("```"):
            ai_response = ai_response.replace("```", "").strip()

        try:
            result = json.loads(ai_response)

        except Exception:
            result = {
                "score": 0,
                "feedback": ai_response,
                "correct_answer": ""
            }

        evaluations.append({
            "question": item["question"],
            "answer": item["answer"],
            "score": result["score"],
            "feedback": result["feedback"],
            "correct_answer": result["correct_answer"]
        })

    print("Question Evaluation Completed")

    # Overall Interview Report

    overall_prompt = f"""
You are an expert technical interviewer.

Below are the interview evaluations.

{json.dumps(evaluations, indent=2)}

Generate ONLY valid JSON.

Return this format:

{{
    "overall_score": 8.5,
    "performance": "Excellent/Good/Average/Needs Improvement",
    "summary": "Overall interview summary in 3-4 lines.",
    "strengths": [
        "Strength 1",
        "Strength 2",
        "Strength 3"
    ],
    "improvements": [
        "Improvement 1",
        "Improvement 2",
        "Improvement 3"
    ]
}}

Return ONLY JSON.
Do NOT use markdown.
"""

    overall_response = ollama.chat(
        model="phi3:mini",
        messages=[
            {
                "role": "user",
                "content": overall_prompt
            }
        ]
    )

    overall_result = overall_response.message.content.strip()

    if overall_result.startswith("```json"):
        overall_result = overall_result.replace("```json", "").replace("```", "").strip()

    elif overall_result.startswith("```"):
        overall_result = overall_result.replace("```", "").strip()

    try:
        overall_report = json.loads(overall_result)

    except Exception:
        overall_report = {
            "overall_score": 0,
            "performance": "Unknown",
            "summary": overall_result,
            "strengths": [],
            "improvements": []
        }

    print("Overall Interview Report Generated")

    return {
        "evaluations": evaluations,
        "overall_report": overall_report
    }