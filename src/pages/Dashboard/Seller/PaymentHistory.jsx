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
        setLoading(false);
      }
    };
    fetchToken();
  }, []);

  // 📦 Fetch Seller Payments from API
  useEffect(() => {
    const fetchPayments = async () => {
      if (!userToken) return;

      try {
        const { data } = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/payments/seller/payments`, // seller specific payments API endpoint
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
          <table className="w-full table-auto border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border border-gray-300">#</th>
                <th className="p-3 border border-gray-300">Transaction ID</th>
                <th className="p-3 border border-gray-300">Medicine Name</th>
                <th className="p-3 border border-gray-300">Amount</th>
                <th className="p-3 border border-gray-300">Date</th>
                {/* যদি স্ট্যাটাস দেখাতে চান, uncomment করুন */}
                {/* <th className="p-3 border border-gray-300">Status</th> */}
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, index) => (
                <tr key={payment._id || index} className="hover:bg-gray-50">
                  <td className="p-3 border border-gray-300">{index + 1}</td>
                  <td className="p-3 border border-gray-300">{payment.transactionId}</td>
                  <td className="p-3 border border-gray-300">{payment.medicineName || "N/A"}</td>
                  <td className="p-3 border border-gray-300">${payment.price.toFixed(2)}</td>
                  <td className="p-3 border border-gray-300">
                    {new Date(payment.createdAt).toLocaleDateString()}
                  </td>
                  {/* যদি স্ট্যাটাস দেখাতে চান, uncomment করুন */}
                  {/* <td className="p-3 border border-gray-300">
                    {payment.approved ? (
                      <span className="text-green-600 font-medium">Approved</span>
                    ) : (
                      <span className="text-yellow-600 font-medium">Pending</span>
                    )}
                  </td> */}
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
