import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Scores() {
  const [scores, setScores] = useState([]);
  const [newScore, setNewScore] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    loadScores();
  }, []);

  const loadScores = async () => {
    const { data } = await supabase.auth.getUser();
    const user = data.user;
    if (!user) return;

    const { data: profile } = await supabase
      .from("profiles")
      .select("subscribed")
      .eq("id", user.id)
      .single();

    setSubscribed(profile?.subscribed);

    const { data: scoresData } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setScores(scoresData || []);
  };

  const addScore = async () => {
    setMessage("");

    try {
      const { data } = await supabase.auth.getUser();
      const user = data.user;

      if (!user) return;

      if (!subscribed) {
        setMessage("⚠️ Please subscribe to add scores");
        return;
      }

      const scoreValue = Number(newScore);

      if (!scoreValue || scoreValue < 1 || scoreValue > 45) {
        setMessage("⚠️ Score must be between 1 and 45");
        return;
      }

      setLoading(true);

      const { data: existing } = await supabase
        .from("scores")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      await supabase.from("scores").insert({
        user_id: user.id,
        score: scoreValue,
      });

      // 🔥 LIMIT 5
      if (existing.length >= 5) {
        const oldest = existing[existing.length - 1];
        await supabase.from("scores").delete().eq("id", oldest.id);
      }

      setNewScore("");
      setMessage("✅ Score added successfully");
      loadScores();
    } catch (err) {
      console.error(err);
      setMessage("❌ Error adding score");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Navbar />

        <div className="content">
          <h1>My Scores</h1>

          {message && <div className="success">{message}</div>}

          <div className="card" style={{ marginBottom: "20px" }}>
            <input
              type="number"
              placeholder="Enter score (1-45)"
              value={newScore}
              onChange={(e) => setNewScore(e.target.value)}
              className="input"
            />

            <button
              className="btn btn-primary"
              onClick={addScore}
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Score"}
            </button>
          </div>

          {scores.length === 0 ? (
            <div className="empty">No Scores Yet</div>
          ) : (
            <div className="grid">
              {scores.map((s) => (
                <div className="card" key={s.id}>
                  <h3>🏌️ Score: {s.score}</h3>
                  <p>{new Date(s.created_at).toDateString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}