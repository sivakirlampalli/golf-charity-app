import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { supabase } from "../services/supabaseClient";

export default function Charities() {
  const [selected, setSelected] = useState("");
  const [percentage, setPercentage] = useState(30);

  const charities = [
    {
      name: "Clean Water Initiative",
      category: "Health",
      desc: "Providing clean drinking water to communities in need.",
    },
    {
      name: "Community Builders",
      category: "Community",
      desc: "Strengthening local communities through support programs.",
    },
    {
      name: "Education for All",
      category: "Education",
      desc: "Providing access to quality education worldwide.",
    },
    {
      name: "Green Planet Alliance",
      category: "Environment",
      desc: "Fighting climate change through conservation.",
    },
    {
      name: "Mental Health Matters",
      category: "Health",
      desc: "Supporting mental health awareness and services.",
    },
    {
      name: "Youth Sports Foundation",
      category: "Sports",
      desc: "Funding sports programs for underprivileged youth.",
    },
  ];

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("charity, contribution")
      .eq("id", user.id)
      .single();

    if (data) {
      if (data.charity) setSelected(data.charity);
      if (data.contribution) setPercentage(data.contribution);
    }
  };

  const updateProfile = async (name, percent) => {
    const user = (await supabase.auth.getUser()).data.user;

    await supabase
      .from("profiles")
      .update({
        charity: name,
        contribution: percent,
      })
      .eq("id", user.id);
  };

  const selectCharity = async (name) => {
    setSelected(name);
    await updateProfile(name, percentage);
  };

  const handleSliderChange = async (value) => {
    setPercentage(value);

    if (!selected) return; // only update if charity selected

    await updateProfile(selected, value);
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h1>Charities</h1>
          <p>Choose a charity and set your contribution percentage.</p>

          {/* ===== SLIDER ===== */}
          <div className="slider-card">
            <h3>Contribution: {percentage}%</h3>
            <p>Minimum 10% of subscription goes to charity</p>

            <input
              type="range"
              min="10"
              max="100"
              value={percentage}
              onChange={(e) =>
                handleSliderChange(Number(e.target.value))
              }
            />

            <div className="range-labels">
              <span>10%</span>
              <span>100%</span>
            </div>
          </div>

          {/* ===== CHARITY CARDS ===== */}
          <div className="charity-grid">
            {charities.map((c, i) => (
              <div
                key={i}
                className={`charity-card ${
                  selected === c.name ? "active" : ""
                }`}
              >
                {selected === c.name && (
                  <div className="tick">✔</div>
                )}

                <div className="tag">{c.category}</div>

                <h3>{c.name}</h3>
                <p>{c.desc}</p>

                <button onClick={() => selectCharity(c.name)}>
                  {selected === c.name
                    ? "Selected ✓"
                    : "Select Charity"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}