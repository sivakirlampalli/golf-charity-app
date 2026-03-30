import { useEffect, useState } from "react";
import { supabase } from "../services/supabaseClient";
import { getDonations } from "../services/donationService";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Donations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;

    if (!user) return;

    const { data } = await getDonations(user.id);
    setDonations(data || []);
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h1>Your Donations</h1>

          {donations.map((d) => (
            <div key={d.id} className="list-item">
              💸 ₹{d.amount}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}