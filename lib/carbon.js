// Simplified, India-context-friendly emission factors (kg CO2e per unit)
// Sources: rough averages from IPCC / DEFRA / CEA grid factor public datasets, simplified for demo use.

export const FACTORS = {
  transport: {
    car_petrol_km: 0.192,
    car_diesel_km: 0.171,
    bike_km: 0.072,
    bus_km: 0.082,
    train_km: 0.041,
    flight_km: 0.255,
    walk_cycle_km: 0,
  },
  energy: {
    electricity_kwh: 0.716, // India grid avg approx
    lpg_kg: 2.983,
  },
  food: {
    meat_meal: 3.3,
    veg_meal: 0.9,
    dairy_cup: 0.35,
  },
  waste: {
    waste_kg_landfill: 0.45,
    waste_kg_recycled: 0.05,
  },
};

export const DAILY_GLOBAL_AVG_KG = 13.7; // ~5T CO2e/year per person, global avg
export const DAILY_INDIA_AVG_KG = 5.2; // ~1.9T CO2e/year per person, India avg
export const DAILY_SUSTAINABLE_TARGET_KG = 6.3; // ~2.3T/year, Paris-aligned target

export function calcDailyFootprint(entry) {
  const t = entry.transport || {};
  const e = entry.energy || {};
  const f = entry.food || {};
  const w = entry.waste || {};

  const transport =
    (t.car_petrol_km || 0) * FACTORS.transport.car_petrol_km +
    (t.car_diesel_km || 0) * FACTORS.transport.car_diesel_km +
    (t.bike_km || 0) * FACTORS.transport.bike_km +
    (t.bus_km || 0) * FACTORS.transport.bus_km +
    (t.train_km || 0) * FACTORS.transport.train_km +
    (t.flight_km || 0) * FACTORS.transport.flight_km;

  const energy =
    (e.electricity_kwh || 0) * FACTORS.energy.electricity_kwh +
    (e.lpg_kg || 0) * FACTORS.energy.lpg_kg;

  const food =
    (f.meat_meal || 0) * FACTORS.food.meat_meal +
    (f.veg_meal || 0) * FACTORS.food.veg_meal +
    (f.dairy_cup || 0) * FACTORS.food.dairy_cup;

  const waste =
    (w.waste_kg_landfill || 0) * FACTORS.waste.waste_kg_landfill +
    (w.waste_kg_recycled || 0) * FACTORS.waste.waste_kg_recycled;

  const total = transport + energy + food + waste;

  return {
    transport: round(transport),
    energy: round(energy),
    food: round(food),
    waste: round(waste),
    total: round(total),
  };
}

function round(n) {
  return Math.round(n * 100) / 100;
}

export function ecoScore(totalKg) {
  // 0-100 score, lower footprint -> higher score, capped sensibly
  const score = 100 - ((totalKg - 3) / (20 - 3)) * 100;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function generateInsights(breakdown, history) {
  const insights = [];
  const { transport, energy, food, waste, total } = breakdown;

  const biggest = Object.entries({ transport, energy, food, waste }).sort(
    (a, b) => b[1] - a[1]
  )[0];

  const tips = {
    transport: [
      "Swap 2 short car trips a week for cycling or walking — saves ~15 kg CO2e/week.",
      "Carpool or use public transport twice this week to cut your transport footprint by up to 40%.",
      "If under 5km, walk or cycle instead of driving — zero emissions and free exercise.",
    ],
    energy: [
      "Switch to LED bulbs and unplug idle devices — can cut home energy emissions by 10-15%.",
      "Run your washing machine/AC during off-peak hours and on full loads only.",
      "Consider a smart thermostat or just 1°C less heating/cooling — meaningful savings over a month.",
    ],
    food: [
      "Try 2 plant-based meals this week instead of meat — saves roughly 4-5 kg CO2e.",
      "Buy local, seasonal produce to cut transport-related food emissions.",
      "Reduce food waste — plan meals to avoid throwing away groceries.",
    ],
    waste: [
      "Separate recyclables — recycled waste emits ~90% less CO2e than landfill waste.",
      "Compost food scraps instead of binning them.",
      "Avoid single-use plastics; carry a reusable bag/bottle.",
    ],
  };

  if (biggest && biggest[1] > 0) {
    const category = biggest[0];
    const tip = tips[category][Math.floor(Math.random() * tips[category].length)];
    insights.push({
      category,
      message: `Your biggest contributor today is ${category}. ${tip}`,
    });
  }

  if (total > DAILY_INDIA_AVG_KG * 1.5) {
    insights.push({
      category: "overall",
      message:
        "Today's footprint is well above the national daily average. Small swaps in transport or food can bring it down fast.",
    });
  } else if (total < DAILY_SUSTAINABLE_TARGET_KG) {
    insights.push({
      category: "overall",
      message:
        "Nice! You're tracking below the sustainable daily target. Keep this streak going.",
    });
  }

  if (history && history.length >= 3) {
    const last3 = history.slice(-3).map((h) => h.total);
    const trendDown = last3[2] < last3[0];
    insights.push({
      category: "trend",
      message: trendDown
        ? "Your footprint has been trending down over the last 3 entries — great momentum!"
        : "Your footprint has crept up over the last 3 entries. Revisit your highest category for quick wins.",
    });
  }

  return insights;
}
