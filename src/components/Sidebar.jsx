import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";

export default function Sidebar() {
  const [role, setRole] = useState("");

  useEffect(() => {
    getRole();
  }, []);

  const getRole = async () => {
    const { data } = await supabase.auth.getUser();
    const user = data.user;

    if (!user) return;

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile) setRole(profile.role);
  };

  return (
    <div className="sidebar">
      <h2 className="logo">⛳ Golf</h2>

      <nav>
        <NavLink to="/dashboard" className="nav-item">
          📊 Dashboard
        </NavLink>

        <NavLink to="/scores" className="nav-item">
          🎯 Scores
        </NavLink>

        <NavLink to="/charities" className="nav-item">
          ❤️ Charities
        </NavLink>

        <NavLink to="/draws" className="nav-item">
          🎲 Draws
        </NavLink>

        <NavLink to="/donations" className="nav-item">
          💰 Donations
        </NavLink>

        <NavLink to="/winners" className="nav-item">
          🏆 Winners
        </NavLink>

        {/* 🔥 ADMIN ONLY */}
        {role === "admin" && (
          <NavLink to="/admin" className="nav-item admin">
            🛡️ Admin Panel
          </NavLink>
        )}
      </nav>
    </div>
  );
}