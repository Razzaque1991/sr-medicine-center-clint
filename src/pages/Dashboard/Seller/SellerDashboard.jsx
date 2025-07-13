import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';

const SellerDashboard = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: revenue = {} } = useQuery({
        queryKey: ['seller-revenue', user?.email],
        queryFn: async () => {
            const res = await axiosSecure.get(`/seller/revenue?sellerEmail=${user.email}`);
            return res.data;
        }
    });

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Seller Dashboard (Home)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-green-100 rounded-xl">Paid: ${revenue.paidTotal}</div>
                <div className="p-4 bg-yellow-100 rounded-xl">Pending: ${revenue.pendingTotal}</div>
                <div className="p-4 bg-blue-100 rounded-xl">Total: ${revenue.paidTotal + revenue.pendingTotal}</div>
            </div>
        </div>
    );
};

export default SellerDashboard;
