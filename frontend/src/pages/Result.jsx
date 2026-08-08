import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import api from "../services/api";
import "./Result.css";

function Result() {

  const location = useLocation();
  const navigate = useNavigate();

  const interviewAnswers = location.state?.interviewAnswers || [];
  const skill = location.state?.skill;
  const difficulty = location.state?.difficulty;
  const savedReport = JSON.parse(localStorage.getItem("lastReport"));

  // Temporary user id
  const user = JSON.parse(localStorage.getItem("user"));
const user_id = user.id;

  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [overallReport, setOverallReport] = useState(null);

  const called = useRef(false);

  const evaluateInterview = async () => {

    try {

      const response = await api.post("/evaluate-answer", {
        interviewAnswers,
      });

      console.log(response.data);

      setEvaluations(response.data.evaluations);
      setOverallReport(response.data.overall_report);
       localStorage.setItem(
  "lastReport",
  JSON.stringify({
    interviewAnswers,
    evaluations: response.data.evaluations,
    overallReport: response.data.overall_report,
    skill,
    difficulty,
  })
);
      // Save Interview History
      await api.post("/history", {
  user_id: user_id,
  skill: skill,
  difficulty: difficulty,
  score: response.data.overall_report.overall_score,
  feedback: response.data.evaluations
    .map((item) => item.feedback)
    .join("\n\n"),
  performance: response.data.overall_report.performance,
  summary: response.data.overall_report.summary,
  strengths: response.data.overall_report.strengths,
  improvements: response.data.overall_report.improvements,

  interview_answers: interviewAnswers,
  evaluations: response.data.evaluations,
});
      setLoading(false);

    } catch (error) {

      console.error(error);
      setLoading(false);

    }

  };

  useEffect(() => {
  if (called.current) return;
  called.current = true;

  // Opening from History
  if (location.state === undefined && savedReport) {
    setEvaluations(savedReport.evaluations);
    setOverallReport(savedReport.overallReport);
    setLoading(false);
    return;
  }

  // Opening after completing an interview
  if (interviewAnswers.length > 0) {
    evaluateInterview();
  } else {
    setLoading(false);
  }
}, []);

  // Calculate Overall Score
  const totalScore = evaluations.reduce(
    (sum, item) => sum + (item.score || 0),
    0
  );

  const averageScore =
    evaluations.length > 0
      ? (totalScore / evaluations.length).toFixed(1)
      : 0;

  // Performance Badge
  let performance = "";
  let badgeColor = "";

  if (averageScore >= 9) {
    performance = "Excellent";
    badgeColor = "#16a34a";
  } else if (averageScore >= 7) {
    performance = "Good";
    badgeColor = "#2563eb";
  } else if (averageScore >= 5) {
    performance = "Average";
    badgeColor = "#f59e0b";
  } else {
    performance = "Needs Improvement";
    badgeColor = "#dc2626";
  }

  if (loading) {

    return (
      <div className="loading-container">
        <h1>🤖 AI is Evaluating Your Interview</h1>
        <p>Please wait while we analyze your answers...</p>
        <div className="loader"></div>
      </div>
    );

  }

  return (

    <div className="result-container">

      <h1 className="result-title">
        🤖 AI Interview Report
      </h1>

      {/* Summary */}

      <div className="summary-cards">

        <div className="summary-card">
          <h3>Overall Score</h3>
          <h1>{averageScore}/10</h1>
        </div>

        <div className="summary-card">
          <h3>Questions</h3>
         <h1>
  {interviewAnswers.length > 0
    ? interviewAnswers.length
    : savedReport?.interviewAnswers?.length || 0}
</h1>
        </div>

        <div className="summary-card">
          <h3>Performance</h3>

          <span
            className="badge"
            style={{ background: badgeColor }}
          >
            {performance}
          </span>

        </div>

      </div>

      {/* Progress Bar */}

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{
            width: `${averageScore * 10}%`
          }}
        ></div>

      </div>

      {/* Questions */}

      {(interviewAnswers.length > 0
  ? interviewAnswers
  : savedReport?.interviewAnswers || []
).map((question, index) => (
        <div
          key={index}
          className="question-card"
        >

          <h2>
            Question {index + 1}
          </h2>

          <div className="box">

            <strong>Question</strong>

            <p>{question.question}</p>

          </div>

          <div className="box">

            <strong>Your Answer</strong>

            <p>{question.answer}</p>

          </div>

          {evaluations[index] && (

            <div className="evaluation">

              <h3>🤖 AI Evaluation</h3>

              <p>
                <strong>Score :</strong>{" "}
                {evaluations[index].score}/10
              </p>

              <p>
                <strong>Feedback</strong>
              </p>

              <p>{evaluations[index].feedback}</p>

              <p>
                <strong>Correct Answer</strong>
              </p>

              <p>{evaluations[index].correct_answer}</p>

            </div>

          )}

        </div>

      ))}

      {/* Navigation Buttons */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "40px",
          marginBottom: "30px",
        }}
      >

        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "12px 30px",
            backgroundColor: "#6b7280",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          ⬅ Back
        </button>

        <button
          onClick={() => navigate("/history")}
          style={{
            padding: "12px 30px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          📜 History
        </button>

      </div>

    </div>

  );

}

export default Result;