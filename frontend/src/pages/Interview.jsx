import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";



function Interview() {
  const location = useLocation();
const navigate = useNavigate();

const skill = location.state?.skill;
const difficulty = location.state?.difficulty;
  const questionsText = location.state?.questions || "";

  const questions = location.state?.questions || [];
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");

  // Stores all interview answers
  const [interviewAnswers, setInterviewAnswers] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {
  full_name: "Candidate",
};
  const speakQuestion = (text) => {

  window.speechSynthesis.cancel();

  const speech = new SpeechSynthesisUtterance(text);

  speech.lang = "en-US";
  speech.rate = 0.9;
speech.pitch = 1;
speech.volume = 1;

  // Automatically start recording after AI finishes speaking
  

  window.speechSynthesis.speak(speech);

};
useEffect(() => {

  if (questions.length === 0) return;

  if (currentQuestion === 0) {

    speakQuestion(
      `Hello ${user.full_name}. Welcome to your AI Interview.
      I will ask you ${questions.length} questions.
      Listen carefully and click the microphone button to answer.
      Good luck.
      Question 1.
      ${questions[0]}`
    );

  } else {

    speakQuestion(
      `Question ${currentQuestion + 1}.
      ${questions[currentQuestion]}`
    );

  }

}, [currentQuestion]);

  const startRecording = () => {

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();

    recognition.onstart = () => {
      console.log("Recording Started...");
    };

    recognition.onresult = (event) => {

      const transcript = event.results[0][0].transcript;

      setAnswer(transcript);

      console.log("Answer:", transcript);

    };

    recognition.onerror = (event) => {
      console.error(event.error);
    };

    recognition.onend = () => {
      console.log("Recording Finished");
    };
  };

  const nextQuestion = () => {
    if (answer.trim() === "") {

  speakQuestion(
    "You haven't answered the question. Please answer before continuing."
  );

  return;

}
    const updatedAnswers = [
      ...interviewAnswers,
      {
        question: questions[currentQuestion],
        answer: answer
      }
    ];

    setInterviewAnswers(updatedAnswers);

    console.log("Interview Answers");

    console.log(updatedAnswers);

    if (currentQuestion < questions.length - 1) {

      setCurrentQuestion(currentQuestion + 1);

      setAnswer("");

    } else {

      console.log("Final Answers");

console.log(updatedAnswers);

speakQuestion(
 `Congratulations! You have completed your interview.
Please wait while I generate your AI report.`
);

setTimeout(() => {

  navigate("/result", {
    state: {
      interviewAnswers: updatedAnswers,
      skill,
      difficulty,
    },
  });

}, 5000);

      // Later we will send this to Flask
      // navigate("/result", { state: { interviewAnswers: updatedAnswers } });

    }

  };

  return (
    <div className="interview-container">

      <h1>AI Interview</h1>

      <h3>
        Question {currentQuestion + 1} of {questions.length}
      </h3>

      <div className="question-card">
        <p>{questions[currentQuestion]}</p>
      </div>
      

      <button
        className="record-btn"
        onClick={startRecording}
      >
        🎤 Start Recording
      </button>

     <div className="answer-box">

  <h3>Your Answer</h3>

  <textarea
    value={answer}
    onChange={(e) => setAnswer(e.target.value)}
    rows="6"
    placeholder="Type your answer here or use the microphone..."
  />

</div>

      <button
        className="next-btn"
        onClick={nextQuestion}
      >
        {currentQuestion === questions.length - 1
          ? "Finish Interview"
          : "Next Question →"}
      </button>

    </div>
  );
}

export default Interview;