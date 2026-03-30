import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Draws() {
  const [draws, setDraws] = useState([]);
  const [subscription, setSubscription] = useState("free");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      if (!user) return;

      // ✅ GET USER SUBSCRIPTION
      const { data: profile } = await supabase
        .from("profiles")
        .select("subscription")
        .eq("id", user.id)
        .single();

      setSubscription(profile?.subscription || "free");

      // ❌ FIX: draws are global → remove user_id filter
      const { data: drawsData } = await supabase
        .from("draws")
        .select("*")
        .order("created_at", { ascending: false });

      setDraws(drawsData || []);
    } catch (err) {
      console.error(err);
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
          <h1>🎯 Draws</h1>

          {/* 🚫 SUBSCRIPTION RESTRICTION */}
          {subscription === "free" && (
            <div className="warning-box">
              ⚠️ Subscribe to participate in draws 🎯
            </div>
          )}

          {loading ? (
            <p>Loading...</p>
          ) : draws.length === 0 ? (
            <div className="empty">
              🎯 No Draws Yet <br />
              Admin will run monthly draw!
            </div>
          ) : (
            <div className="grid">
              {draws.map((d) => (
                <div className="card" key={d.id}>
                  <h3>🎯 Draw</h3>

                  {/* OPTIONAL: show numbers if stored */}
                  {d.numbers && (
                    <p>
                      Numbers: {d.numbers.join(", ")}
                    </p>
                  )}

                  <p>
                    {new Date(d.created_at).toDateString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}