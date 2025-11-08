import React from "react";
import { Home, Users, Calendar, Settings } from "lucide-react";

const Sidebar: React.FC = () => {
  const links = [
    { label: "Dashboard", icon: <Home className="w-4 h-4" /> },
    { label: "Players", icon: <Users className="w-4 h-4" /> },
    { label: "Games", icon: <Calendar className="w-4 h-4" /> },
    { label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-200 w-56 h-screen p-4 shadow-md">
      <h2 className="text-lg font-semibold mb-6">Menu</h2>
      <ul className="space-y-4">
        {links.map((link) => (
          <li
            key={link.label}
            className="flex items-center gap-3 cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
          >
            {link.icon}
            <span>{link.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
