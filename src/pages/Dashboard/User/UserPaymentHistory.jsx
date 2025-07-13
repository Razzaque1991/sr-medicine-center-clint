import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAuth from '../../../hooks/useAuth';  
import useAxiosSecure from '../../../hooks/useAxiosSecure';  

const UserPaymentHistory = () => {
  const { user } = useAuth();
  const [axiosSecure] = useAxiosSecure();

  const { data: payments = [], isLoading } = useQuery({
    queryKey: ['userPayments', user?.email],
    enabled: !!user?.email,  
    queryFn: async () => {
      const res = await axiosSecure.get(`/api/user-payments?email=${user.email}`);
      return res.data;
    }
  });

  if (isLoading) return <p className="text-center mt-10 text-lg">লোড হচ্ছে...</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold text-center mb-6 text-green-700">আপনার পেমেন্ট ইতিহাস</h2>
      
      {payments.length === 0 ? (
        <p className="text-center text-gray-600">আপনার কোনো পেমেন্ট ইতিহাস নেই।</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 text-center">
            <thead className="bg-green-700 text-white">
              <tr>
                <th className="py-2 px-4 border">ক্রমিক</th>
                <th className="py-2 px-4 border">মোট টাকা</th>
                <th className="py-2 px-4 border">ট্রানজ্যাকশন আইডি</th>
                <th className="py-2 px-4 border">স্ট্যাটাস</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id} className="border">
                  <td className="py-2 px-4">{index + 1}</td>
                  <td className="py-2 px-4">{payment.totalPrice}৳</td>
                  <td className="py-2 px-4">{payment.transactionId}</td>
                  <td className="py-2 px-4 capitalize font-semibold text-green-600">
                    {payment.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UserPaymentHistory;
