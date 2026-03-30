import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* NAVBAR */}
      <div className="navbar">
        <h2 className="logo">⛳ Golf Charity</h2>

        <div className="nav-actions">
  <button onClick={() => navigate("/login")} className="btn-outline">
    Sign In
  </button>

  <button onClick={() => navigate("/signup")} className="btn-primary">
    Get Started 🚀
  </button>
</div>
      </div>

      {/* HERO */}
      <div className="hero">
        <h1>Play Golf. Change Lives.</h1>

        <p>
          Track your scores, support charity, and win rewards every month 🏆
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/signup")} className="btn-primary">
            Get Started 🚀
          </button>

          <button onClick={() => navigate("/login")} className="btn-outline">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}