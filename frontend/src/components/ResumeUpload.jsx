
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ResumeUpload() {

  const [resume, setResume] = useState(null);
  const [questions, setQuestions] = useState("");
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    setResume(event.target.files[0]);
  };

  const handleUpload = async () => {

    if (!resume) {
      alert("Please select a resume.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);

    try {

      const response = await api.post(
        "/upload-resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

     console.log("Complete Response:", response.data);

console.log("Resume Text:");
console.log(response.data.resume_text);

console.log("Interview Questions:");
console.log(response.data.questions);

setQuestions(response.data.questions);

// Temporarily comment this out
// alert(response.data.message);

    } catch (error) {

      console.error(error);
      alert("Upload Failed");

    }

  };

  return (
    <div className="resume-container">

      <h2>Upload Your Resume</h2>

      <p>
        Upload your resume in PDF format to generate personalized interview
        questions.
      </p>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      <br /><br />

      {resume && (
        <p>
          Selected File: <strong>{resume.name}</strong>
        </p>
      )}

      <button onClick={handleUpload}>
        Upload Resume
      </button>

      {/* Display AI Questions */}
      {questions && (
        <div className="questions-container">
          <h3>Generated Interview Questions</h3>
          <pre>{questions}</pre>
        </div>
      )}
     {questions && (
  <button
    className="start-interview-btn"
    onClick={() =>
      navigate("/interview", {
        state: { questions },
      })
    }
  >
    Start Interview
  </button>
)}

    </div>
  );
}

export default ResumeUpload;