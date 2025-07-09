// src/components/Sidebar.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-blue-100 p-4 shadow-md">
      <h2 className="text-xl font-bold mb-4">Dashboard Menu</h2>
      <ul className="space-y-2">
        <li>
          <Link to="/dashboard/admin" className="block text-blue-700 hover:underline">
            Admin Dashboard
          </Link>
        </li>
        <li>
          <Link to="/dashboard/seller" className="block text-blue-700 hover:underline">
            Seller Dashboard
          </Link>
        </li>
        <li>
          <Link to="/dashboard/user" className="block text-blue-700 hover:underline">
            User Dashboard
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
