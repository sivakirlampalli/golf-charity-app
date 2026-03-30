import { useEffect, useState } from "react";
import { pickWinner, getWinners } from "../services/winnerService";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Winners() {
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getWinners();
    setWinners(res.data || []);
  };

  const handlePickWinner = async () => {
    if (winners.length > 0) {
      alert("⚠️ Winner already selected this month!");
      return;
    }

    await pickWinner();
    loadData();
  };

  const latestWinner = winners[0];

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h1>Winners 🏆</h1>

          <button
            className="pick-btn"
            onClick={handlePickWinner}
            disabled={winners.length > 0}
          >
            {winners.length > 0
              ? "Winner Already Selected"
              : "🏆 Pick Monthly Winner"}
          </button>

          {!latestWinner ? (
            <p className="no-winner">No winner yet</p>
          ) : (
            <div className="winner-card">
              <div className="winner-avatar">🏆</div>

              <h2>Monthly Champion</h2>

              <p className="winner-user">
                👤{" "}
                {latestWinner.email
                  ? latestWinner.email
                  : `${latestWinner.user_id.slice(0, 6)}...${latestWinner.user_id.slice(-4)}`}
              </p>

              <p className="winner-prize">
                🎁 {latestWinner.prize || "Free Golf Kit"}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}