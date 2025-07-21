import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getAuth } from 'firebase/auth';
import toast from 'react-hot-toast';

const PaymentManagement = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Firebase থেকে Token নেয়ার ফাংশন
  const fetchToken = async () => {
    const auth = getAuth();
    if (!auth.currentUser) return null;
    return await auth.currentUser.getIdToken(true);
  };

  // Payment গুলো fetch করা
  const fetchPayments = async () => {
    setLoading(true);
    const token = await fetchToken();
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/payments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPayments(res.data);
    } catch (error) {
      toast.error('Failed to load payments');
      console.error(error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  // Payment Approve করার ফাংশন (PATCH request)
  const approvePayment = async (id) => {
    const token = await fetchToken();
    try {
      await axios.patch(`${import.meta.env.VITE_API_URL}/api/payments/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Payment approved!');
      fetchPayments(); // আপডেট লিস্ট ফেচ করা
    } catch (error) {
      toast.error('Failed to approve payment');
      console.error(error);
    }
  };

  if (loading) return <p>Loading payments...</p>;

  return (
    <div>
      <h2 className="text-2xl mb-4">Payment Management</h2>
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            <th className="border border-gray-300 p-2">Transaction ID</th>
            <th className="border border-gray-300 p-2">User Email</th>
            <th className="border border-gray-300 p-2">Amount</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(payment => (
            <tr key={payment._id}>
              <td className="border border-gray-300 p-2">{payment.transactionId}</td>
              <td className="border border-gray-300 p-2">{payment.userEmail}</td>
              <td className="border border-gray-300 p-2">৳{payment.price}</td>
              <td className="border border-gray-300 p-2">
                {payment.approved ? (
                  <span className="text-green-600 font-semibold">Approved</span>
                ) : (
                  <span className="text-red-600 font-semibold">Pending</span>
                )}
              </td>
              <td className="border border-gray-300 p-2">
                {!payment.approved && (
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                    onClick={() => approvePayment(payment._id)}
                  >
                    Accept Payment
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PaymentManagement;
