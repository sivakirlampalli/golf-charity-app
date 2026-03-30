import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  ResponsiveContainer,
} from "recharts";

export default function StatsCharts({ scores, donations }) {
  // Prepare data
  const scoreData = scores.map((s, i) => ({
    name: `#${i + 1}`,
    score: s.score,
  }));

  const donationData = donations.map((d, i) => ({
    name: `#${i + 1}`,
    amount: d.amount,
  }));

  return (
    <div className="grid">
      {/* Scores Chart */}
      <div className="card">
        <h3>📊 Score Trends</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={scoreData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Donations Chart */}
      <div className="card">
        <h3>💰 Donations</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={donationData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}