import React from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../../hooks/useAuth';
import axiosSecure from '../../../api/axiosSecure';
import Swal from 'sweetalert2';

const AdvertiseRequest = () => {
  const { user } = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    const requestData = {
      ...data,
      sellerEmail: user.email,
      status: "pending"
    };

    try {
      await axiosSecure.post('https://sr-medicine-server-side.vercel.app/api/advertisements', requestData);
      Swal.fire('Success!', 'Advertisement request sent successfully!', 'success');
      reset();
    } catch (err) {
      Swal.fire('Error!', err.response?.data?.message || err.message, 'error');
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow-md rounded-md bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Request For Advertisement</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        
        <div>
          <input
            {...register("medicineId", { required: "Medicine ID is required" })}
            placeholder="Medicine ID"
            className="input input-bordered w-full"
          />
          {errors.medicineId && <p className="text-red-600 mt-1">{errors.medicineId.message}</p>}
        </div>

        <div>
          <input
            {...register("image", { 
              required: "Image URL is required", 
              pattern: {
                value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg|webp))$/i,
                message: "Enter a valid image URL"
              }
            })}
            placeholder="Image URL (e.g. https://example.com/image.jpg)"
            className="input input-bordered w-full"
          />
          {errors.image && <p className="text-red-600 mt-1">{errors.image.message}</p>}
        </div>

        <div>
          <textarea
            {...register("description", { required: "Description is required" })}
            placeholder="Description"
            className="textarea textarea-bordered w-full"
          />
          {errors.description && <p className="text-red-600 mt-1">{errors.description.message}</p>}
        </div>

        <button type="submit" className="btn btn-primary w-full">Send Request</button>
      </form>
    </div>
  );
};

export default AdvertiseRequest;
