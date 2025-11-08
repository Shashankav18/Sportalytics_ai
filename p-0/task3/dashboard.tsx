import { useEffect, useState } from "react";
import { useRouter } from "next/router";

interface Game {
  opponent: string;
  date: string;
  location: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (!user) router.push("/");
    else setGames(JSON.parse(localStorage.getItem("games") || "[]"));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="mb-4">
        <a
          href="/new-game"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          ➕ Add New Game
        </a>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-3">Your Games</h2>
        {games.length === 0 ? (
          <p className="text-gray-500">No games added yet.</p>
        ) : (
          <ul className="space-y-2">
            {games.map((g, i) => (
              <li key={i} className="border-b pb-1">
                <strong>{g.opponent}</strong> — {g.date} ({g.location})
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
