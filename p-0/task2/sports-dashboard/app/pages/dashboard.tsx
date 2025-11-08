import Navbar from "../nav";
import Sidebar from "../sidebar";
import PlayerCard from "../playercard";
import GameSchedule from "../gameshedule";

export default function Dashboard() {
  const players = [
    { name: "Amit Kumar", position: "Forward", playerImage: "/player1.jpg", jerseyNumber: 9 },
    { name: "Rahul Singh", position: "Goalkeeper", playerImage: "/player2.jpg", jerseyNumber: 1 },
  ];

  const games = [
    { date: "Nov 10, 2025", opponent: "Red Hawks", location: "City Arena" },
    { date: "Nov 20, 2025", opponent: "Blue Lions", location: "River Stadium", result: "3 - 1 Win" },
  ];

  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="p-8 space-y-8 bg-gray-50 dark:bg-gray-950 overflow-y-auto">
          <section>
            <h2 className="text-2xl font-bold mb-4">Players</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {players.map((p) => (
                <PlayerCard key={p.jerseyNumber} {...p} />
              ))}
            </div>
          </section>

          <GameSchedule games={games} />
        </main>
      </div>
    </div>
  );
}
