# 🌿 EcoTrace — Carbon Footprint Awareness Platform

Built for **Hack2Skill PromptWars — Challenge 3**.

## Problem Statement
Design a solution that helps individuals understand, track, and reduce their carbon footprint through simple actions and personalized insights.

## What it does
- **Log daily activity** across Transport, Energy, Food, and Waste.
- **Calculates daily CO2e footprint** using realistic, India-context emission factors.
- **Visual dashboard**: trend line chart, category breakdown pie chart, Eco Score (0-100), and a "Green Streak" counter.
- **Personalized insights engine**: rule-based recommendations that point to your single biggest emission category each day, with rotating actionable tips.
- **Benchmarks**: compares your footprint against global average, India average, and a Paris-Agreement-aligned sustainable daily target.
- **100% private**: all data is stored in your browser's localStorage — no backend, no signup required.

## Why this approach (unique angle)
Most footprint calculators just spit out a number. EcoTrace focuses on the **awareness loop**: log → see breakdown → get one specific, actionable nudge → track streaks over time → see the trend improve. The Eco Score and streak mechanic gamify the experience to encourage daily habit formation, while the insights engine keeps recommendations specific rather than generic.

## Tech Stack
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Recharts (data visualization)
- No backend — localStorage based persistence (fast to ship, zero infra cost, privacy-first)

## Run locally
```bash
npm install
npm run dev
```
Visit `http://localhost:3000`.

## Deploy
One-click deploy ready for [Vercel](https://vercel.com/new) — just import this repo, no environment variables needed.

## Folder structure
```
app/
  layout.js        # root layout
  page.js           # main page — wires form, dashboard, insights together
  globals.css       # Tailwind globals
components/
  LogForm.js        # daily activity input form
  Dashboard.js       # charts + stat cards
  Insights.js        # personalized recommendation cards
lib/
  carbon.js          # emission factors + calculation + insight engine
  useHistory.js      # localStorage-backed history hook + streak logic
```
