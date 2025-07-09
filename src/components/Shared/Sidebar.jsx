import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="h-full p-4 bg-gray-100">
      <h2 className="text-lg font-semibold mb-4 text-gray-700">Dashboard</h2>
      <ul className="space-y-2">
        <li><Link to="/dashboard/admin" className="text-blue-700 hover:underline">Admin Dashboard</Link></li>
        <li><Link to="/dashboard/seller" className="text-blue-700 hover:underline">Seller Dashboard</Link></li>
        <li><Link to="/dashboard/user" className="text-blue-700 hover:underline">User Dashboard</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;
