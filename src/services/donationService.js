import { supabase } from "./supabaseClient";

export const addDonation = async (userId, amount) => {
  const { data, error } = await supabase
    .from("donations")
    .insert([
      {
        user_id: userId,
        amount: amount,
      },
    ]);

  if (error) {
    console.error("Donation error:", error);
  }

  return { data, error };
};

export const getDonations = async (userId) => {
  const { data, error } = await supabase
    .from("donations")
    .select("*")
    .eq("user_id", userId);

  return { data, error };
};

