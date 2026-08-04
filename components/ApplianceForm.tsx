"use client";
import { useState } from "react";

type Appliance = {
  name: string;
  wattage: number;
  qty: number;
  hoursPerDay: number;
};

const presets: Appliance[] = [
  { name: "AC", wattage: 1500, qty: 1, hoursPerDay: 6 },
  { name: "Fan", wattage: 75, qty: 2, hoursPerDay: 8 },
  { name: "Fridge", wattage: 150, qty: 1, hoursPerDay: 24 },
  { name: "TV", wattage: 100, qty: 1, hoursPerDay: 4 },
  { name: "Washing Machine", wattage: 500, qty: 1, hoursPerDay: 1 },
  { name: "Geyser", wattage: 2000, qty: 1, hoursPerDay: 0.5 },
  { name: "LED Lights", wattage: 10, qty: 6, hoursPerDay: 5 },
  { name: "Computer", wattage: 200, qty: 1, hoursPerDay: 6 }
];

export default function ApplianceForm() {
  const [items, setItems] = useState<Appliance[]>(presets);

  function update(index: number, patch: Partial<Appliance>) {
    setItems((prev) => prev.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  }

  const monthlyUnits = items.reduce((acc, it) => acc + (it.wattage * it.qty * it.hoursPerDay) / 1000 * 30, 0);
  const bimonthlyUnits = monthlyUnits * 2;

  return (
    <div className="space-y-4">
      {items.map((it, i) => (
        <div key={i} className="grid grid-cols-3 gap-2 items-center">
          <div>{it.name}</div>
          <div>
            <input value={it.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} type="number" className="w-20 p-1 rounded border" />
          </div>
          <div className="text-sm text-gray-500">Units/mo: {((it.wattage * it.qty * it.hoursPerDay) / 1000 * 30).toFixed(2)}</div>
        </div>
      ))}

      <div className="mt-4">
        <div>Estimated monthly units: {monthlyUnits.toFixed(2)}</div>
        <div>Estimated bi-monthly units: {bimonthlyUnits.toFixed(2)}</div>
      </div>
    </div>
  );
}
