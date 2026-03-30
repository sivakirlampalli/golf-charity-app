import { supabase } from "./supabaseClient";

// Subscribe user
export const subscribeUser = async (userId, plan) => {
  const { data, error } = await supabase
    .from("profiles")
    .update({ subscription: plan })
    .eq("id", userId);

  if (error) {
    console.error("Subscription error:", error);
  }

  return { data, error };
};

// Get subscription
export const getSubscription = async (userId) => {
  const res = await supabase
    .from("profiles")
    .select("subscription")
    .eq("id", userId)
    .limit(1)
    .then(res => ({
        data: res.data?.[0],
        error: res.error
    }));

  return {
    data: res.data?.[0],
    error: res.error,

  };
};