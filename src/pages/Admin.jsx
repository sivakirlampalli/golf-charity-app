import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { supabase } from "../services/supabaseClient";

export default function Admin() {
  const [totalScores, setTotalScores] = useState(0);
  const [totalWinners, setTotalWinners] = useState(0);
  const [winners, setWinners] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data: scores } = await supabase.from("scores").select("*");
    setTotalScores(scores?.length || 0);

    const { data: winnersData } = await supabase
      .from("winnings")
      .select("*")
      .order("created_at", { ascending: false });

    setTotalWinners(winnersData?.length || 0);
    setWinners(winnersData || []);
  };

  // 🎯 RUN DRAW WITH MATCHING LOGIC
  const runDraw = async () => {
    setLoading(true);
    setMessage("");

    try {
      // 🎯 Generate 5 numbers
      const drawNumbers = [];
      while (drawNumbers.length < 5) {
        const num = Math.floor(Math.random() * 45) + 1;
        if (!drawNumbers.includes(num)) drawNumbers.push(num);
      }

      const { data: draw } = await supabase
        .from("draws")
        .insert({ numbers: drawNumbers })
        .select()
        .single();

      const { data: users } = await supabase
        .from("profiles")
        .select("id, email");

      for (let user of users) {
        const { data: scores } = await supabase
          .from("scores")
          .select("score")
          .eq("user_id", user.id);

        if (!scores || scores.length === 0) continue;

        const userNumbers = scores.map((s) => s.score);

        const matches = userNumbers.filter((n) =>
          drawNumbers.includes(n)
        ).length;

        let prize = null;
        if (matches === 5) prize = "🏆 Jackpot";
        else if (matches === 4) prize = "🎁 Medium Prize";
        else if (matches === 3) prize = "🎉 Small Prize";

        if (prize) {
          await supabase.from("winnings").insert({
            user_id: user.id,
            email: user.email,
            draw_id: draw.id,
            match_count: matches,
            prize,
          });
        }
      }

      setMessage("🎯 Draw completed successfully!");
      loadData();
    } catch (err) {
      console.error(err);
      setMessage("❌ Error running draw");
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
          <h1>👨‍💼 Admin Panel</h1>

          {message && <div className="success">{message}</div>}

          <div className="grid" style={{ marginTop: "20px" }}>
            <div className="card">
              <h3>Total Scores</h3>
              <h2>{totalScores}</h2>
            </div>

            <div className="card">
              <h3>Total Winners</h3>
              <h2>{totalWinners}</h2>
            </div>
          </div>

          <button
            className="draw-btn"
            onClick={runDraw}
            disabled={loading}
          >
            {loading ? "Running..." : "🎯 Run Monthly Draw"}
          </button>

          <div className="card" style={{ marginTop: "30px" }}>
            <h3>All Winners</h3>

            {winners.length === 0 ? (
              <p>No winners yet</p>
            ) : (
              winners.map((w) => (
                <div
                  key={w.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "10px",
                  }}
                >
                  <span>👤 {w.email}</span>
                  <span>{w.prize}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}