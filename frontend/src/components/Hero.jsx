import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Interview with AI</h1>

        <p>
          Practice real interview questions, upload your resume,
          receive AI-powered feedback, and improve your confidence.
        </p>

       <Link to="/dashboard">
  <button className="start-btn">Start Interview</button>
</Link>
      </div>
    </section>
  );
}

export default Hero;