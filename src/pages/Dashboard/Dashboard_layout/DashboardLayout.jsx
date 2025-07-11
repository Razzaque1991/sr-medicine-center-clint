// src/Dashboard/DashboardLayout.jsx
import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-4">
        <h2 className="text-xl font-bold mb-4">Dashboard Menu</h2>
        <nav className="space-y-2">
          <NavLink to="/dashboard/admin" className="block hover:underline">Admin</NavLink>
          <NavLink to="/dashboard/seller" className="block hover:underline">Seller</NavLink>
          <NavLink to="/dashboard/user" className="block hover:underline">User</NavLink>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-grow p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
