import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import interviewQuestions from "../data/interviewQuestions";
import {
  FaReact,
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaDatabase,
  FaRobot,
} from "react-icons/fa";

import { SiFlask } from "react-icons/si";
function Dashboard() {
  const navigate = useNavigate();

  const [skill, setSkill] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [questionCount, setQuestionCount] = useState("");

const skills = [
  {
    name: "React",
    icon: <FaReact />,
    color: "#61DAFB",
    desc: "Frontend Library",
  },
  {
    name: "Java",
    icon: <FaJava />,
    color: "#F89820",
    desc: "Backend Development",
  },
  {
    name: "Python",
    icon: <FaPython />,
    color: "#3776AB",
    desc: "Programming Language",
  },
  {
    name: "JavaScript",
    icon: <FaJsSquare />,
    color: "#F7DF1E",
    desc: "Web Programming",
  },
  {
    name: "HTML",
    icon: <FaHtml5 />,
    color: "#E34F26",
    desc: "Markup Language",
  },
  {
    name: "CSS",
    icon: <FaCss3Alt />,
    color: "#1572B6",
    desc: "Web Styling",
  },
  {
    name: "SQL",
    icon: <FaDatabase />,
    color: "#336791",
    desc: "Database",
  },
  {
    name: "Flask",
    icon: <SiFlask />,
    color: "#000000",
    desc: "Python Framework",
  },
  {
    name: "Machine Learning",
    icon: <FaRobot />,
    color: "#8B5CF6",
    desc: "Artificial Intelligence",
  },
];

  const startInterview = () => {
    if (!skill || !difficulty || !questionCount) {
      alert("Please select all fields.");
      return;
    }

    const questions =
      interviewQuestions[skill][difficulty.toLowerCase()];

    navigate("/interview", {
      state: {
        questions: questions.slice(0, Number(questionCount)),
        skill,
        difficulty,
      },
    });
  };

  return (
   <div className="dashboard">
    <div className="dashboard-card">

      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <span className="welcome-text">👋 Welcome Back</span>

          <h1 className="hero-title">AI Interview <span>Copilot</span></h1>

          <p className="hero-subtitle">
            Practice technical interviews with AI-powered mock assessments.
          </p>
        </div>

        <div className="profile-section">
          <div className="notification">🔔</div>

          <div className="profile-avatar">
            J
          </div>
        </div>
      </div>

      {/* Technology */}
      <div className="section-title">
        <h2>Select Technology</h2>
        <p>Select the technology you want to practice.</p>
      </div>

      <div className="skills-grid">

        {skills.map((item) => (

          <div
            key={item.name}
            className={`skill-card ${
              skill === item.name ? "active" : ""
            }`}
            onClick={() => setSkill(item.name)}
          >

            <div className="skill-icon" 
            style={{color : item.color}}>
              {item.icon}
            </div>

            <h3>{item.name}</h3>

            <p>{item.desc}</p>

           

          </div>

        ))}

      </div>
      

      {/* Interview Settings */}

      <div className="settings-grid">

        <div>

          <label>Difficulty</label>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="">Choose Difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

        </div>

        <div>

          <label>Questions</label>

          <select
            value={questionCount}
            onChange={(e) => setQuestionCount(e.target.value)}
          >
            <option value="">Choose</option>
            <option value="5">5 Questions</option>
            <option value="10">10 Questions</option>
            <option value="15">15 Questions</option>
          </select>

        </div>

      </div>

      
      {/* Button */}

      <button
        className="start-btn"
        onClick={startInterview}
      >
        🚀 Start Interview
      </button>

    </div>
  </div>

  
  );
}

export default Dashboard;