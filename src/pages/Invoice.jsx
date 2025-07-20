import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { getAuth } from "firebase/auth";

const InvoicePage = () => {
  const { transactionId } = useParams();  
  const [paymentData, setPaymentData] = useState(null);
  const [userToken, setUserToken] = useState(null);

  useEffect(() => {
    const auth = getAuth();
    auth.currentUser?.getIdToken(true)
      .then(token => setUserToken(token))
      .catch(err => console.error("Token error:", err));
  }, []);

 useEffect(() => {
  if (!userToken || !transactionId) return;

  axios.get(`${import.meta.env.VITE_API_URL}/api/invoice/${transactionId}`, {
    headers: { Authorization: `Bearer ${userToken}` }
  })
  .then(res => setPaymentData(res.data))
  .catch(err => console.error("Payment fetch error:", err));
}, [transactionId, userToken]);


  if (!transactionId) return <p>Invalid Transaction ID</p>;
  if (!paymentData) return <p>Loading Invoice...</p>;

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Invoice</h2>
      <p><strong>Transaction ID:</strong> {paymentData.transactionId}</p>
      <p><strong>Amount Paid:</strong> ৳{paymentData.price}</p>
      <p><strong>Customer Email:</strong> {paymentData.userEmail}</p>
      <p><strong>Status:</strong> {paymentData.approved ? "Approved" : "Pending Approval"}</p>

      <h3 className="mt-6 font-semibold">Products:</h3>
      <ul className="list-disc ml-5">
        {paymentData.cartData.map((item, idx) => (
          <li key={idx}>{item.itemName} - {item.quantity} pcs</li>
        ))}
      </ul>
    </div>
  );
};

export default InvoicePage;
