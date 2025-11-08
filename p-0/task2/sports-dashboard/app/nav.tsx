import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🏆 Local Sports Dashboard</h1>
      <div className="flex gap-4">
        <a href="#" className="hover:underline">
          Home
        </a>
        <a href="#" className="hover:underline">
          Roster
        </a>
        <a href="#" className="hover:underline">
          Schedule
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
