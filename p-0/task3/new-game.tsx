import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function NewGame() {
  const [opponent, setOpponent] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) router.push("/");
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const games = JSON.parse(localStorage.getItem("games") || "[]");
    games.push({ opponent, date, location });
    localStorage.setItem("games", JSON.stringify(games));
    alert("Game added successfully!");
    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-md w-96 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Add New Game</h1>

        <input
          type="text"
          placeholder="Opponent"
          className="w-full border p-2 rounded"
          value={opponent}
          onChange={(e) => setOpponent(e.target.value)}
          required
        />

        <input
          type="date"
          className="w-full border p-2 rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          className="w-full border p-2 rounded"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Add Game
        </button>
      </form>
    </main>
  );
}
