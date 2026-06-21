"use client";
import { useState } from "react";
import LogForm from "../components/LogForm";
import Dashboard from "../components/Dashboard";
import Insights from "../components/Insights";
import { useHistory } from "../lib/useHistory";
import { calcDailyFootprint, generateInsights } from "../lib/carbon";

export default function Home() {
  const { history, addEntry, clearHistory, loaded } = useHistory();
  const [insights, setInsights] = useState([]);

  const handleSubmit = (form) => {
    const breakdown = calcDailyFootprint(form);
    const entry = { ...breakdown, date: new Date().toISOString() };
    addEntry(entry);
    setInsights(generateInsights(breakdown, history));
  };

  if (!loaded) return null;

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <header className="text-center space-y-2">
        <p className="text-leaf-500 text-sm font-medium tracking-wide uppercase">Hack2Skill · PromptWars · Challenge 3</p>
        <h1 className="text-4xl font-extrabold text-leaf-800">🌿 EcoTrace</h1>
        <p className="text-leaf-600 max-w-xl mx-auto">
          Carbon Footprint Awareness Platform — log your day, see exactly where your emissions
          come from, and get personalized, actionable nudges to reduce them.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <LogForm onSubmit={handleSubmit} />
        <div className="space-y-6">
          <Insights insights={insights} />
          <Dashboard history={history} />
        </div>
      </div>

      {history.length > 0 && (
        <div className="text-center">
          <button
            onClick={clearHistory}
            className="text-xs text-leaf-400 hover:text-leaf-600 underline"
          >
            Reset all data
          </button>
        </div>
      )}

      <footer className="text-center text-xs text-leaf-400 pt-6 border-t border-leaf-100">
        Built for Hack2Skill PromptWars — Challenge 3: Carbon Footprint Awareness Platform.
        All data stays in your browser (localStorage) — no backend, no signup, fully private.
      </footer>
    </main>
  );
}
