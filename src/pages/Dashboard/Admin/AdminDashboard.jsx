// src/pages/dashboard/admin/AdminDashboard.jsx

import { useEffect, useState } from "react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalPaid: 0,
    totalPending: 0,
    totalUsers: 0,
    totalSellers: 0,
    totalMedicines: 0,
  });

  // Dummy fetch (replace with real API later)
  useEffect(() => {
    setStats({
      totalPaid: 12000,
      totalPending: 3000,
      totalUsers: 150,
      totalSellers: 45,
      totalMedicines: 260,
    });
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-center text-blue-800">👨‍💼 Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Paid Total */}
        <div className="bg-green-100 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-green-700">✅ Paid Total</h3>
          <p className="text-3xl font-bold text-green-900">${stats.totalPaid}</p>
        </div>

        {/* Pending Total */}
        <div className="bg-yellow-100 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-yellow-700">⏳ Pending Total</h3>
          <p className="text-3xl font-bold text-yellow-900">${stats.totalPending}</p>
        </div>

        {/* Total Users */}
        <div className="bg-blue-100 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-blue-700">👥 Total Users</h3>
          <p className="text-3xl font-bold text-blue-900">{stats.totalUsers}</p>
        </div>

        {/* Total Sellers */}
        <div className="bg-purple-100 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-purple-700">🧑‍⚕️ Total Sellers</h3>
          <p className="text-3xl font-bold text-purple-900">{stats.totalSellers}</p>
        </div>

        {/* Total Medicines */}
        <div className="bg-pink-100 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold text-pink-700">💊 Total Medicines</h3>
          <p className="text-3xl font-bold text-pink-900">{stats.totalMedicines}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
