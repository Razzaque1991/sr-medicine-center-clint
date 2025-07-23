import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';   
import useAuth from '../../../hooks/useAuth';                 

const SellerDashboard = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: revenue = { paidTotal: 0, pendingTotal: 0 }, error, isLoading } = useQuery({
    queryKey: ['seller-revenue', user?.email],
    enabled: !!user?.email,  
    queryFn: async () => {
      console.log('Fetching revenue for:', user.email);
      const res = await axiosSecure.get(`/sales/seller/revenue?sellerEmail=${user.email}`);
      console.log('Revenue response:', res.data);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center text-lg">Loading seller revenue...</p>;

  if (error) {
    console.error('Error fetching seller revenue:', error);
    return <p className="text-center text-red-500">Error loading seller revenue.</p>;
  }

  return (
    <div className="p-6 bg-white rounded shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Seller Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-green-100 rounded text-center">
          <h3 className="text-lg font-semibold">Paid</h3>
          <p className="text-xl font-bold text-green-800">৳ {revenue.paidTotal.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-yellow-100 rounded text-center">
          <h3 className="text-lg font-semibold">Pending</h3>
          <p className="text-xl font-bold text-yellow-800">৳ {revenue.pendingTotal.toFixed(2)}</p>
        </div>
        <div className="p-4 bg-blue-100 rounded text-center">
          <h3 className="text-lg font-semibold">Total</h3>
          <p className="text-xl font-bold text-blue-800">
            ৳ {(revenue.paidTotal + revenue.pendingTotal).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
