import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import axios from "axios";
import { toast } from "react-hot-toast";

const UserPaymentHistory = () => {
  const auth = getAuth();
  const [userToken, setUserToken] = useState(null);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔐 Get Firebase Token
  useEffect(() => {
    const fetchToken = async () => {
      try {
        const token = await auth.currentUser?.getIdToken();
        setUserToken(token);
      } catch (err) {
        toast.error("Failed to get auth token");
      }
    };
    fetchToken();
  }, []);

  // 📦 Fetch Payments from API
  useEffect(() => {
    const fetchPayments = async () => {
      if (!userToken) return;

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/payments`, // assumes endpoint returns current user's payments
          {
            headers: { Authorization: `Bearer ${userToken}` },
          }
        );
        setPayments(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch payment history");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [userToken]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🧾 My Payment History</h2>

      {loading ? (
        <p>Loading payment history...</p>
      ) : payments.length === 0 ? (
        <p className="text-gray-500">No payment records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border">#</th>
                <th className="p-3 border">Transaction ID</th>
                <th className="p-3 border">Amount</th>
                <th className="p-3 border">Date</th>
                {/* Status কলাম সরিয়ে দেয়া হলো */}
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id || index} className="hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border">{payment.transactionId}</td>
                  <td className="p-3 border">${payment.price.toFixed(2)}</td>
                  <td className="p-3 border">
                    {new Date(payment.createdAt).toLocaleDateString()}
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
