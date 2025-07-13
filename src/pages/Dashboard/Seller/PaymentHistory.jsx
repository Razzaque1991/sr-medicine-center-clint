import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';

const PaymentHistory = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: payments = [] } = useQuery({
        queryKey: ['seller-payments', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/seller/payments?sellerEmail=${user.email}`);
            return res.data;
        }
    });

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Payment History</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Medicine</th>
                        <th>Buyer</th>
                        <th>Price</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {payments.map(payment => (
                        <tr key={payment._id}>
                            <td>{payment.medicineName}</td>
                            <td>{payment.buyerEmail}</td>
                            <td>${payment.price}</td>
                            <td>{payment.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PaymentHistory;
