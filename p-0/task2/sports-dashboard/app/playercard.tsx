import React from "react";

interface PlayerCardProps {
  name: string;
  position: string;
  playerImage: string;
  jerseyNumber: number;
}

const PlayerCard: React.FC<PlayerCardProps> = ({
  name,
  position,
  playerImage,
  jerseyNumber,
}) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-4 text-center hover:shadow-lg transition">
      <img
        src={playerImage}
        alt={name}
        className="w-24 h-24 mx-auto rounded-full object-cover mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h3>
      <p className="text-gray-500 dark:text-gray-400">{position}</p>
      <span className="mt-2 inline-block text-sm bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-3 py-1 rounded-full">
        #{jerseyNumber}
      </span>
    </div>
  );
};

export default PlayerCard;
