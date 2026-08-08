import { Link } from "react-router-dom";

function Calltoaction() {
  return (
    <section className="cta">

      <h2>Ready to Ace Your Next Interview?</h2>

      <p>
        Start practicing today with AI-powered mock interviews, personalized
        questions, and instant feedback to boost your confidence.
      </p>

      <Link to="/interview">
        <button className="cta-btn">Start Free Interview</button>
      </Link>

    </section>
  );
}

export default Calltoaction;