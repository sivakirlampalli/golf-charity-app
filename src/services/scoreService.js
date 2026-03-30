import { supabase } from "./supabaseClient";

// ✅ Add score (FINAL WORKING VERSION)
export const addScore = async (userId, score) => {
  try {
    console.log("Adding score:", userId, score);

    const { data, error } = await supabase
      .from("scores")
      .insert([
        {
          user_id: userId,
          score: Number(score),
        },
      ])
      .select(); // ✅ IMPORTANT

    if (error) {
      console.error("Insert error:", error);
      return { data: null, error };
    }

    console.log("Inserted successfully:", data);
    return { data, error: null };

  } catch (err) {
    console.error("Unexpected error:", err);
    return { data: null, error: err };
  }
};

// ✅ Get scores (latest first)
export const getScores = async (userId) => {
  try {
    const { data, error } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Fetch error:", error);
      return { data: [], error };
    }

    return { data, error: null };

  } catch (err) {
    console.error("Unexpected fetch error:", err);
    return { data: [], error: err };
  }
};