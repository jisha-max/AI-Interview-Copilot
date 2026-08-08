import { useEffect, useState } from "react";
import api from "../services/api";
import "./History.css";
import { useNavigate } from "react-router-dom";
function History() {

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
const navigate = useNavigate();

  useEffect(() => {
    fetchHistory();
  }, []);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchHistory = async () => {

    try {

      //const user = JSON.parse(localStorage.getItem("user"));
const user_id = user.id;

const response = await api.get(`/history/${user_id}`);

      console.log(response.data);
      console.log("Response:", response.data);
console.log("First Item:", response.data[0]);

      setHistory(response.data);
    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (
      <div className="history-container">
        <h2>Loading Interview History...</h2>
      </div>
    );

  }

  return (

    <div className="history-container">

   <h1 className="welcome-title">
    🚀 Welcome back, <span>{user.full_name}</span>
</h1>

<p className="history-subtitle">
    Review your AI-powered interview reports and monitor your progress over time.
</p>
      {history.length === 0 ? (

        <h3>No interview history found.</h3>

      ) : (

        history.map((item, index) => (

          <div
            className="history-card"
            key={index}
          >

            <h2>Interview #{index + 1}</h2>

            <p>
              <strong>Skill:</strong> {item.skill}
            </p>

            <p>
              <strong>Difficulty:</strong> {item.difficulty}
            </p>

            <p>
              <strong>Overall Score:</strong> {item.score}/10
            </p>

            <p>
              <strong>Performance:</strong> {item.performance}
            </p>

            <p>
              <strong>Date:</strong> {item.interview_date}
            </p>

            <hr />

            <h3>🤖 AI Summary</h3>

            <p>{item.summary}</p>

            <h3>✅ Strengths</h3>

            <ul>
              {item.strengths?.map((strength, i) => (
                <li key={i}>{strength}</li>
              ))}
            </ul>

            <h3>📈 Areas to Improve</h3>

            <ul>
              {item.improvements?.map((improvement, i) => (
                <li key={i}>{improvement}</li>
              ))}
            </ul>
            <div
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "30px",
    marginBottom: "30px",
  }}
>
  <button
    onClick={() => navigate("/result")}
    className="back-btn"
  >
    ⬅ Previous Report
  </button>

  <button
    onClick={() => navigate("/Home")}
    className="home-btn"
  >
    🏠 Home
  </button>
</div>

          </div>
          

        ))

      )}

    </div>

  );

}

export default History;