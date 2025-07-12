import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [revenue, setRevenue] = useState(0);

  useEffect(() => {
    axios.get('/api/reports/total-revenue')
      .then(res => setRevenue(res.data.totalRevenue))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-green-600 mb-4">Admin Dashboard</h1>
      <div className="bg-white shadow rounded p-6 text-center">
        <h2 className="text-xl">💰 Total Sales Revenue</h2>
        <p className="text-3xl font-bold text-blue-600">${revenue}</p>
      </div>
    </div>
  );
};

export default AdminDashboard;
