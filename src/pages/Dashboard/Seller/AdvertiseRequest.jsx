import React from 'react';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const AdvertiseRequest = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data) => {
        const requestData = { ...data, sellerEmail: user.email, status: "pending" };
        await axiosSecure.post('/advertisements', requestData);
        Swal.fire('Requested!', 'Advertisement request sent.', 'success');
        reset();
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Request For Advertisement</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 w-96">
                <input {...register("medicineId")} placeholder="Medicine ID" className="input input-bordered w-full" />
                <input {...register("image")} placeholder="Image URL" className="input input-bordered w-full" />
                <textarea {...register("description")} placeholder="Description" className="textarea textarea-bordered w-full"></textarea>
                <button type="submit" className="btn btn-primary">Send Request</button>
            </form>
        </div>
    );
};

export default AdvertiseRequest;
