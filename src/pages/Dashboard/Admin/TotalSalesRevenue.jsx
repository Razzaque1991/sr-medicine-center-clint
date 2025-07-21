import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TotalSalesRevenue = () => {
  const [revenue, setRevenue] = useState(0);

  const fetchRevenue = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/sales/revenue`);
      setRevenue(res.data.totalRevenue);
    } catch (err) {
      console.error('Revenue fetch error:', err);
    }
  };

  useEffect(() => {
    fetchRevenue();
  }, []);

  return (
    <div className="bg-green-100 text-green-800 p-6 rounded-lg shadow-md text-center">
      <h2 className="text-xl font-bold mb-2">Total Sales Revenue</h2>
      <p className="text-3xl font-semibold">৳ {revenue.toFixed(2)}</p>
    </div>
  );
};

export default TotalSalesRevenue;
