import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const SalesReport = () => {
  const [sales, setSales] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchSales = async () => {
    try {
      const params = {};
      if (startDate) params.startDate = startDate;
      if (endDate) params.endDate = endDate;

      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/sales`, { params });
      setSales(res.data);
    } catch (err) {
      toast.error('Failed to load sales data');
    }
  };

  const handleExport = (format) => {
    window.open(`${import.meta.env.VITE_API_URL}/api/sales/export/${format}`);
  };

  useEffect(() => {
    fetchSales();
  }, []);

  return (
    <div>
      <h2 className="text-2xl mb-4">Sales Report</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="date"
          value={startDate}
          onChange={e => setStartDate(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="date"
          value={endDate}
          onChange={e => setEndDate(e.target.value)}
          className="border p-2 rounded"
        />
        <button onClick={fetchSales} className="bg-blue-500 text-white px-3 py-1 rounded">Filter</button>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={() => handleExport('csv')} className="bg-green-500 text-white px-3 py-1 rounded">Export CSV</button>
        <button onClick={() => handleExport('xlsx')} className="bg-purple-500 text-white px-3 py-1 rounded">Export XLSX</button>
        <button onClick={() => handleExport('pdf')} className="bg-red-500 text-white px-3 py-1 rounded">Export PDF</button>
      </div>

      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border p-2">Transaction</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {sales.map(sale => (
            <tr key={sale._id}>
              <td className="border p-2">{sale.transactionId}</td>
              <td className="border p-2">{sale.userEmail}</td>
              <td className="border p-2">৳{sale.price}</td>
              <td className="border p-2">{sale.approved ? 'Approved' : 'Pending'}</td>
              <td className="border p-2">{new Date(sale.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesReport;
