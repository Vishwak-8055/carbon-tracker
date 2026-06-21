"use client";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { DAILY_GLOBAL_AVG_KG, DAILY_INDIA_AVG_KG, DAILY_SUSTAINABLE_TARGET_KG, ecoScore } from "../lib/carbon";
import { getStreak } from "../lib/useHistory";

const COLORS = ["#3aa463", "#5fbd83", "#8fd5a8", "#216a40"];

export default function Dashboard({ history }) {
  if (!history.length) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-leaf-100 p-8 text-center text-leaf-500">
        No entries yet — log today's activity to see your dashboard come alive.
      </div>
    );
  }

  const latest = history[history.length - 1];
  const score = ecoScore(latest.total);
  const streak = getStreak(history);

  const chartData = history.map((h, i) => ({
    name: `Day ${i + 1}`,
    total: h.total,
  }));

  const pieData = [
    { name: "Transport", value: latest.transport },
    { name: "Energy", value: latest.energy },
    { name: "Food", value: latest.food },
    { name: "Waste", value: latest.waste },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <StatCard label="Today's Footprint" value={`${latest.total} kg`} sub="CO2e" />
        <StatCard label="Eco Score" value={score} sub="/ 100" highlight />
        <StatCard label="Green Streak" value={streak} sub="days under target" />
        <StatCard label="India Avg" value={`${DAILY_INDIA_AVG_KG} kg`} sub="per day" />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-leaf-100 p-6">
        <h3 className="text-sm font-semibold text-leaf-700 mb-4">Footprint Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#dcf2e3" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#3aa463" />
            <YAxis tick={{ fontSize: 11 }} stroke="#3aa463" />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#216a40" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-4 text-xs text-leaf-500 mt-2 flex-wrap">
          <span>🌍 Global avg/day: {DAILY_GLOBAL_AVG_KG} kg</span>
          <span>🇮🇳 India avg/day: {DAILY_INDIA_AVG_KG} kg</span>
          <span>🎯 Sustainable target/day: {DAILY_SUSTAINABLE_TARGET_KG} kg</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-leaf-100 p-6">
        <h3 className="text-sm font-semibold text-leaf-700 mb-4">Today's Breakdown</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {pieData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, highlight }) {
  return (
    <div className={`rounded-2xl p-4 border ${highlight ? "bg-leaf-600 text-white border-leaf-600" : "bg-white border-leaf-100"}`}>
      <p className={`text-xs ${highlight ? "text-leaf-100" : "text-leaf-500"}`}>{label}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      <p className={`text-xs ${highlight ? "text-leaf-100" : "text-leaf-400"}`}>{sub}</p>
    </div>
  );
}
