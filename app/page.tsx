"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { generateRoomCode } from "./lib/room";

export default function Home() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");

  function handleCreateRoom() {
    const code = generateRoomCode();
    router.push(`/room/${code}`);
  }

  function handleJoinRoom(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = joinCode.trim().toUpperCase();
    if (trimmed) {
      router.push(`/room/${trimmed}`);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-2">PolePick</h1>
        <p className="text-gray-400">
          Predict the race. Win the bragging rights.
        </p>
      </div>

      <button
        onClick={handleCreateRoom}
        className="bg-white text-black font-bold py-3 px-8 text-lg hover:bg-gray-200 transition"
      >
        Create Room
      </button>

      <div className="flex flex-col items-center gap-2">
        <p className="text-gray-500 text-sm">or join an existing room</p>
        <form onSubmit={handleJoinRoom} className="flex gap-2">
          <input
            type="text"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            placeholder="Enter code"
            maxLength={6}
            className="bg-gray-900 border border-gray-700 text-white px-4 py-2 text-center uppercase tracking-widest w-40 placeholder:text-gray-600"
          />
          <button
            type="submit"
            className="bg-gray-800 text-white font-bold px-4 py-2 hover:bg-gray-700 transition"
          >
            Join
          </button>
        </form>
      </div>
    </main>
  );
}
