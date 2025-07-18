import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const SalesReport = () => {
  const { data, isLoading, error } = useQuery(['salesReport'], async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/reports/sales`);
    return res.data;
  });

  if (isLoading) return <p>Loading report...</p>;
  if (error) return <p>Failed to load report.</p>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Sales Report</h2>
      <p>Total Sales: ৳{data.totalSales.toFixed(2)}</p>
      <p>Number of Sales: {data.count}</p>
    </div>
  );
};

export default SalesReport;
