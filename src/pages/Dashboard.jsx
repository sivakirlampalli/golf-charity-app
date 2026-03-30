import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { supabase } from "../services/supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const [scoresCount, setScoresCount] = useState(0);
  const [winsCount, setWinsCount] = useState(0);
  const [drawsCount, setDrawsCount] = useState(0);
  const [charityName, setCharityName] = useState("");
  const [recentScores, setRecentScores] = useState([]);
  const [subscription, setSubscription] = useState("free");
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  // ✅ SUBSCRIBE (NO ALERT)
  const subscribe = async (plan) => {
    try {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) return;

      await supabase
        .from("profiles")
        .update({
          subscription: plan,
          subscribed: true,
        })
        .eq("id", user.id);

      setSubscription(plan);
      setMessage(`✅ Subscribed to ${plan}`);

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ LOAD DATA
  const loadData = async () => {
    try {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) return;

      // Scores
      const { data: scores } = await supabase
        .from("scores")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      // Winnings
      const { data: wins } = await supabase
        .from("winnings")
        .select("*")
        .eq("user_id", user.id);

      // Draws (global count)
      const { data: draws } = await supabase
        .from("draws")
        .select("*");

      // Profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("charity, subscription")
        .eq("id", user.id)
        .single();

      setScoresCount(scores?.length || 0);
      setWinsCount(wins?.length || 0);
      setDrawsCount(draws?.length || 0);
      setRecentScores(scores?.slice(0, 5) || []);
      setCharityName(profile?.charity || "Not Selected");
      setSubscription(profile?.subscription || "free");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content dashboard-container">
          <h1>Welcome back 👋</h1>
          <p>Your golf charity dashboard</p>

          {/* ✅ MESSAGE */}
          {message && <div className="success">{message}</div>}

          {/* ===== SUBSCRIPTION ===== */}
          <div className="subscription-box">
            <p>
              Plan: <strong>{subscription.toUpperCase()}</strong>
            </p>

            {subscription === "free" && (
              <div className="subscribe-actions">
                <button onClick={() => subscribe("monthly")}>
                  Monthly Plan
                </button>
                <button onClick={() => subscribe("yearly")}>
                  Yearly Plan
                </button>
              </div>
            )}
          </div>

          {/* ===== STATS ===== */}
          <div className="dashboard-grid">
            <div className="stat-card">
              <h3>Scores Logged</h3>
              <h2>{scoresCount}</h2>
            </div>

            <div className="stat-card">
              <h3>Prizes Won</h3>
              <h2>{winsCount}</h2>
            </div>

            <div className="stat-card">
              <h3>Draws</h3>
              <h2>{drawsCount}</h2>
            </div>

            <div className="stat-card">
              <h3>Jackpot</h3>
              <h2>0</h2>
            </div>
          </div>

          {/* ===== ACTIONS ===== */}
          <div className="dashboard-grid" style={{ marginTop: "25px" }}>
            {/* ADD SCORE */}
            <div
              className="action-card"
              onClick={() => navigate("/scores")}
            >
              <h3>➕ Add Score</h3>
              <p>Log your latest round and track progress</p>
            </div>

            {/* CHARITY */}
            <div
              className="action-card"
              onClick={() => navigate("/charities")}
            >
              <h3>❤️ Selected Charity</h3>
              <p>{charityName}</p>
            </div>

            {/* 🎯 DRAW RESTRICTION */}
            <div
              className={`action-card ${
                subscription === "free" ? "disabled" : ""
              }`}
              onClick={() => {
                if (subscription === "free") return;
                navigate("/draws");
              }}
            >
              <h3>🎯 View Draws</h3>
              <p>
                {subscription === "free"
                  ? "Upgrade to access"
                  : "Check results and winnings"}
              </p>
            </div>
          </div>

          {/* ===== RECENT SCORES ===== */}
          <div className="recent-card">
            <h3>Recent Scores</h3>

            {recentScores.length === 0 ? (
              <p>No scores yet</p>
            ) : (
              recentScores.map((s) => (
                <div key={s.id} className="recent-item">
                  <span>🏌️ Score: {s.score}</span>
                  <span>
                    {new Date(s.created_at).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}