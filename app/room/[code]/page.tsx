"use client";

import { useState } from "react";
import { DRIVERS } from "../../lib/drivers";
import DriverCard from "@/components/DriverCard";

type Props = {
  params: { code: string };
};

export default function RoomPage({ params }: Props) {
  const { code } = params;
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!selected) return;
    // TODO: Save to Supabase in next step
    console.log("Prediction submitted:", selected);
    setSubmitted(true);
  }

  if (submitted) {
    const pick = DRIVERS.find((d) => d.id === selected);
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-gray-50">
        <div className="text-center">
          <p className="text-green-600 text-2xl font-bold mb-2">✅ Prediction Locked!</p>
          <p className="text-gray-700 text-lg">
            You picked <span className="font-semibold">{pick?.name}</span> to win.
          </p>
          <p className="text-sm text-gray-400 mt-2">Room: {code.toUpperCase()}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Pick the Race Winner</h1>
        <p className="text-sm text-gray-500 mb-6">Room: {code.toUpperCase()}</p>

        <div className="flex flex-col gap-2 mb-6">
          {DRIVERS.map((driver) => (
            <DriverCard
              key={driver.id}
              driver={driver}
              selected={selected === driver.id}
              onSelect={setSelected}
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selected}
          className={`w-full py-3 rounded-lg font-bold text-white transition-all
            ${selected
              ? "bg-red-600 hover:bg-red-700"
              : "bg-gray-300 cursor-not-allowed"
            }`}
        >
          {selected ? "Submit Prediction" : "Select a Driver First"}
        </button>
      </div>
    </main>
  );
}