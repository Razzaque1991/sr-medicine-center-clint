import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const TotalSalesRevenue = () => {
  const { data, isLoading, error } = useQuery(['totalSalesRevenue'], async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/reports/total-sales-revenue`);
    return res.data;
  });

  if (isLoading) return <p>Loading revenue...</p>;
  if (error) return <p>Failed to load revenue.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Total Sales Revenue</h2>
      <p>৳{data.totalRevenue.toFixed(2)}</p>
    </div>
  );
};

export default TotalSalesRevenue;
