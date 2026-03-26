"use client";

import { useState } from "react";
import { DRIVERS, type Driver } from "../../lib/drivers";

export default function RoomClient({ code }: { code: string }) {
  const [selected, setSelected] = useState<Driver | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!selected) return;
    console.log("Prediction submitted:", { room: code, driver: selected });
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">Room: {code}</h1>
      <p className="text-gray-400 mb-8">Pick your race winner</p>

      <div className="w-full max-w-md flex flex-col gap-2 mb-8">
        {DRIVERS.map((driver) => (
          <button
            key={driver.id}
            onClick={() => {
              if (!submitted) setSelected(driver);
            }}
            className={`text-left px-4 py-3 border transition ${
              selected?.id === driver.id
                ? "border-white bg-white text-black"
                : "border-gray-700 bg-gray-900 hover:border-gray-500"
            }`}
          >
            <span className="font-bold">{driver.name}</span>
            <span className="text-sm ml-2 opacity-60">{driver.team}</span>
          </button>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={!selected}
          className="bg-white text-black font-bold py-3 px-8 text-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-200 transition"
        >
          Submit Prediction
        </button>
      ) : (
        <p className="text-green-400 font-bold text-lg">
          Prediction submitted: {selected?.name}
        </p>
      )}
    </main>
  );
}
