import React from "react";

interface Game {
  date: string;
  opponent: string;
  location: string;
  result?: string; // optional (can be pending or completed)
}

interface GameScheduleProps {
  games: Game[];
}

const GameSchedule: React.FC<GameScheduleProps> = ({ games }) => {
  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
        🏅 Upcoming Games
      </h2>
      <ul className="divide-y divide-gray-200 dark:divide-gray-700">
        {games.map((game, index) => (
          <li key={index} className="py-3 flex justify-between items-center">
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-200">
                vs {game.opponent}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {game.date} • {game.location}
              </p>
            </div>
            <span
              className={`text-sm font-medium px-3 py-1 rounded-full ${
                game.result
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                  : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
              }`}
            >
              {game.result || "Pending"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default GameSchedule;
