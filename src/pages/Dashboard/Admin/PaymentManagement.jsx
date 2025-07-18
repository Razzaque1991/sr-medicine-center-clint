import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const PaymentManagement = () => {
  const { data: payments = [], refetch } = useQuery(['payments'], async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/payments`);
    return res.data;
  });

  const approvePayment = async (id) => {
    await axios.patch(`${import.meta.env.VITE_API_URL}/api/payments/${id}/approve`);
    refetch();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Payment Management</h2>
      <table className="table w-full">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Price</th>
            <th>User Email</th>
            <th>Approved</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {payments.map(payment => (
            <tr key={payment._id}>
              <td>{payment.transactionId}</td>
              <td>৳{payment.price}</td>
              <td>{payment.userEmail}</td>
              <td>{payment.approved ? 'Yes' : 'No'}</td>
              <td>
                {!payment.approved && (
                  <button
                    onClick={() => approvePayment(payment._id)}
                    className="btn btn-success btn-sm"
                  >
                    Approve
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
