import { supabase } from "../services/supabaseClient";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    const { data } = await supabase.auth.getUser();
    if (data.user) {
      setEmail(data.user.email);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  // Get first letter for avatar
  const initial = email ? email.charAt(0).toUpperCase() : "U";

  return (
    <div className="navbar">
      <div className="nav-right">
        {/* USER INFO */}
        <div className="user-info">
          <div className="avatar">{initial}</div>

          <span className="user-email">{email}</span>
        </div>

        {/* LOGOUT BUTTON */}
        <button className="nav-btn logout" onClick={handleLogout}>
          Logout 🚪
        </button>
      </div>
    </div>
  );
}