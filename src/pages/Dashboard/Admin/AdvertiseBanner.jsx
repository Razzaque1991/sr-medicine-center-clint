import React, { useEffect, useState } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const AdvertiseBanner = () => {
    const axiosSecure = useAxiosSecure();
    const [advertisements, setAdvertisements] = useState([]);

    useEffect(() => {
        fetchAdvertisements();
    }, []);

    const fetchAdvertisements = async () => {
        const res = await axiosSecure.get('/advertisements');
        setAdvertisements(res.data);
    };

    const handleApprove = async (id) => {
        try {
            await axiosSecure.patch(`/advertisements/${id}`, { status: 'approved' });
            Swal.fire('Approved!', 'Advertisement approved successfully.', 'success');
            fetchAdvertisements();
        } catch (err) {
            Swal.fire('Error!', 'Something went wrong.', 'error');
        }
    };

    const handleReject = async (id) => {
        try {
            await axiosSecure.patch(`/advertisements/${id}`, { status: 'rejected' });
            Swal.fire('Rejected!', 'Advertisement rejected.', 'warning');
            fetchAdvertisements();
        } catch (err) {
            Swal.fire('Error!', 'Something went wrong.', 'error');
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Manage Advertisement Banners</h2>

            <div className="overflow-x-auto">
                <table className="table w-full">
                    <thead>
                        <tr>
                            <th>Medicine ID</th>
                            <th>Image</th>
                            <th>Description</th>
                            <th>Seller</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {advertisements.map(ad => (
                            <tr key={ad._id}>
                                <td>{ad.medicineId}</td>
                                <td><img src={ad.image} alt="Ad" className="w-16 h-16 object-cover" /></td>
                                <td>{ad.description}</td>
                                <td>{ad.sellerEmail}</td>
                                <td>
                                    <span className={`badge ${ad.status === 'approved' ? 'badge-success' : ad.status === 'rejected' ? 'badge-error' : 'badge-warning'}`}>
                                        {ad.status}
                                    </span>
                                </td>
                                <td className="space-x-2">
                                    <button onClick={() => handleApprove(ad._id)} className="btn btn-success btn-sm" disabled={ad.status === 'approved'}>
                                        Approve
                                    </button>
                                    <button onClick={() => handleReject(ad._id)} className="btn btn-error btn-sm" disabled={ad.status === 'rejected'}>
                                        Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdvertiseBanner;
