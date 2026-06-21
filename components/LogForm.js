"use client";
import { useState } from "react";

const fields = [
  { group: "Transport", key: "transport", inputs: [
    { name: "car_petrol_km", label: "Petrol car (km)" },
    { name: "car_diesel_km", label: "Diesel car (km)" },
    { name: "bike_km", label: "Two-wheeler (km)" },
    { name: "bus_km", label: "Bus (km)" },
    { name: "train_km", label: "Train/Metro (km)" },
    { name: "flight_km", label: "Flight (km)" },
  ]},
  { group: "Energy", key: "energy", inputs: [
    { name: "electricity_kwh", label: "Electricity (kWh)" },
    { name: "lpg_kg", label: "LPG used (kg)" },
  ]},
  { group: "Food", key: "food", inputs: [
    { name: "meat_meal", label: "Meat-based meals" },
    { name: "veg_meal", label: "Veg-based meals" },
    { name: "dairy_cup", label: "Dairy (cups)" },
  ]},
  { group: "Waste", key: "waste", inputs: [
    { name: "waste_kg_landfill", label: "Landfill waste (kg)" },
    { name: "waste_kg_recycled", label: "Recycled waste (kg)" },
  ]},
];

export default function LogForm({ onSubmit }) {
  const [form, setForm] = useState({});

  const update = (group, name, value) => {
    setForm((prev) => ({
      ...prev,
      [group]: { ...prev[group], [name]: parseFloat(value) || 0 },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({});
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-leaf-100 p-6 space-y-6">
      <h2 className="text-lg font-semibold text-leaf-800">Log today's activity</h2>
      {fields.map((sec) => (
        <div key={sec.key}>
          <p className="text-sm font-medium text-leaf-600 mb-2">{sec.group}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {sec.inputs.map((inp) => (
              <label key={inp.name} className="text-xs text-leaf-700 flex flex-col gap-1">
                {inp.label}
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={form[sec.key]?.[inp.name] ?? ""}
                  onChange={(ev) => update(sec.key, inp.name, ev.target.value)}
                  className="border border-leaf-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-leaf-400"
                  placeholder="0"
                />
              </label>
            ))}
          </div>
        </div>
      ))}
      <button
        type="submit"
        className="w-full bg-leaf-600 hover:bg-leaf-700 transition-colors text-white font-medium rounded-xl py-2.5"
      >
        Calculate & Save Today's Footprint
      </button>
    </form>
  );
}
