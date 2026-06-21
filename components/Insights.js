"use client";

export default function Insights({ insights }) {
  if (!insights || !insights.length) return null;
  return (
    <div className="bg-leaf-50 border border-leaf-200 rounded-2xl p-6 space-y-3">
      <h3 className="text-sm font-semibold text-leaf-800">🌱 Personalized Insights</h3>
      {insights.map((ins, i) => (
        <p key={i} className="text-sm text-leaf-700 bg-white rounded-xl px-4 py-3 border border-leaf-100">
          {ins.message}
        </p>
      ))}
    </div>
  );
}
