import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, adminOnly }) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("");

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      window.location.href = "/login";
      return;
    }

    setUser(data.user);

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    setRole(profile?.role);
    setLoading(false);
  };

  if (loading) return <p>Loading...</p>;

  if (adminOnly && role !== "admin") {
    return <p>Access Denied ❌</p>;
  }

  return children;
}