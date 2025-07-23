import React from 'react';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';

const fetchRevenue = async () => {
  const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/sales/revenue`);
  return res.data.totalRevenue;
};

const TotalSalesRevenue = () => {
  const { data: revenue = 0, isLoading, isError } = useQuery({
    queryKey: ['total-sales-revenue'],
    queryFn: fetchRevenue,
    onError: () => toast.error('Failed to load total revenue!'),
  });

  if (isLoading) {
    return <p className="text-center text-lg text-blue-500">Loading revenue...</p>;
  }

  if (isError) {
    return <p className="text-center text-red-500">Error fetching revenue</p>;
  }

  return (
    <div className="bg-green-100 text-green-800 p-6 rounded-lg shadow-md text-center">
      <h2 className="text-xl font-bold mb-2">Total Sales Revenue</h2>
      <p className="text-3xl font-semibold">৳ {revenue.toFixed(2)}</p>
    </div>
  );
};

export default TotalSalesRevenue;
