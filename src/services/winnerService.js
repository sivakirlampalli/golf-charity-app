import { supabase } from "./supabaseClient";

// ✅ GET WINNERS
export const getWinners = async () => {
  return await supabase
    .from("winners")
    .select("*")
    .order("created_at", { ascending: false });
};

// ✅ PICK WINNER (PASTE YOUR CODE HERE)
export const pickWinner = async () => {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const { data: existing } = await supabase.from("winners").select("*");

  const alreadyPicked = existing?.some((w) => {
    const d = new Date(w.created_at);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  if (alreadyPicked) {
    alert("⚠️ Winner already selected this month!");
    return;
  }

  const { data: scores } = await supabase
    .from("scores")
    .select("user_id");

  if (!scores || scores.length === 0) {
    alert("No users with scores!");
    return;
  }

  const uniqueUsers = [...new Set(scores.map((s) => s.user_id))];

  const randomUser =
    uniqueUsers[Math.floor(Math.random() * uniqueUsers.length)];

  const { data: profile } = await supabase
    .from("profiles")
    .select("email")
    .eq("id", randomUser)
    .single();

  if (!profile) {
    alert("User profile not found!");
    return;
  }

  await supabase.from("winners").insert([
    {
      user_id: randomUser,
      email: profile.email,
      prize: "Free Golf Kit 🎁",
    },
  ]);

  alert("🎉 Winner selected!");
};