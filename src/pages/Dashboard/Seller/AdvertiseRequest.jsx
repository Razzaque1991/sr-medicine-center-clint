import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import axiosSecure from '../../../api/axiosSecure';
import Swal from 'sweetalert2';

const AdvertiseRequest = () => {
    const { user } = useAuth();
    const { register, handleSubmit, reset } = useForm();

    const onSubmit = async (data) => {
        const requestData = {
            ...data,
            sellerEmail: user.email,
            status: "pending"
        };

        try {
            await axiosSecure.post('/advertisements', requestData);
            Swal.fire('Success!', 'Advertisement request sent successfully!', 'success');
            reset();
        } catch (err) {
            Swal.fire('Error!', err.message, 'error');
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Request For Advertisement</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 w-96">
                <input {...register("medicineId", { required: true })} placeholder="Medicine ID" className="input input-bordered w-full" />
                <input {...register("image", { required: true })} placeholder="Image URL" className="input input-bordered w-full" />
                <textarea {...register("description", { required: true })} placeholder="Description" className="textarea textarea-bordered w-full"></textarea>
                <button type="submit" className="btn btn-primary">Send Request</button>
            </form>
        </div>
    );
};

export default AdvertiseRequest;
