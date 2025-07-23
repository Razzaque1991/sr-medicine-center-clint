import React, { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import axios from "axios";
import { toast } from "react-hot-toast";

const SellerPaymentHistory = () => {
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

  // 📦 Fetch Seller Payments
  useEffect(() => {
    const fetchPayments = async () => {
      if (!userToken) return;

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/payments/seller/payments`,
          {
            headers: { Authorization: `Bearer ${userToken}` },
          }
        );
        setPayments(data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch seller payments");
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, [userToken]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">💰 Seller Payment History</h2>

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
                <th className="p-3 border">Medicine Name</th>
                <th className="p-3 border">Price</th>
                <th className="p-3 border">Date</th>
                <th className="p-3 border">Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id || index} className="hover:bg-gray-50">
                  <td className="p-3 border">{index + 1}</td>
                  <td className="p-3 border">{payment.transactionId}</td>
                  <td className="p-3 border">{payment.medicineName || "N/A"}</td>
                  <td className="p-3 border">${payment.price.toFixed(2)}</td>
                  <td className="p-3 border">
                    {new Date(payment.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3 border">
                    {payment.approved ? (
                      <span className="text-green-600 font-medium">Approved</span>
                    ) : (
                      <span className="text-yellow-600 font-medium">Pending</span>
                    )}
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

export default SellerPaymentHistory;
