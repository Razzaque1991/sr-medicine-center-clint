import React from 'react';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../../hooks/useAxiosSecure';   
import Swal from 'sweetalert2';
import useAuth from '../../../hooks/useAuth';

const AddMedicineModal = ({ isOpen, setIsOpen, refetch }) => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const medicineData = { ...data, sellerEmail: user.email };
      await axiosSecure.post('/medicines', medicineData);
      Swal.fire('Success', 'Medicine has been added!', 'success');
      reset();
      setIsOpen(false);
      refetch(); // to refresh medicine list
    } catch (error) {
      Swal.fire('Error', 'Failed to add medicine. Please try again.', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <form 
        onSubmit={handleSubmit(onSubmit)} 
        className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">Add New Medicine</h2>

        <input
          {...register('itemName', { required: 'Item Name is required' })}
          placeholder="Item Name"
          className="input input-bordered w-full"
        />
        {errors.itemName && <p className="text-red-500 text-sm">{errors.itemName.message}</p>}

        <input
          {...register('genericName', { required: 'Generic Name is required' })}
          placeholder="Generic Name"
          className="input input-bordered w-full"
        />
        {errors.genericName && <p className="text-red-500 text-sm">{errors.genericName.message}</p>}

        <textarea
          {...register('description', { required: 'Description is required' })}
          placeholder="Short Description"
          className="textarea textarea-bordered w-full"
        />
        {errors.description && <p className="text-red-500 text-sm">{errors.description.message}</p>}

        <input
          {...register('image', {
            required: 'Image URL is required',
            pattern: {
              value: /^(https?:\/\/.*\.(?:png|jpg|jpeg|gif|svg|webp))$/i,
              message: 'Enter a valid image URL',
            },
          })}
          placeholder="Image URL"
          className="input input-bordered w-full"
        />
        {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}

        <input
          {...register('category', { required: 'Category is required' })}
          placeholder="Category"
          className="input input-bordered w-full"
        />
        {errors.category && <p className="text-red-500 text-sm">{errors.category.message}</p>}

        <input
          {...register('company', { required: 'Company is required' })}
          placeholder="Company"
          className="input input-bordered w-full"
        />
        {errors.company && <p className="text-red-500 text-sm">{errors.company.message}</p>}

        <select
          {...register('massUnit', { required: 'Mass Unit is required' })}
          className="select select-bordered w-full"
          defaultValue=""
        >
          <option value="" disabled>Select Mass Unit</option>
          <option value="Mg">Mg</option>
          <option value="ML">ML</option>
        </select>
        {errors.massUnit && <p className="text-red-500 text-sm">{errors.massUnit.message}</p>}

        <input
          type="number"
          {...register('price', { required: 'Price is required', min: { value: 0, message: 'Price must be >= 0' } })}
          placeholder="Price"
          className="input input-bordered w-full"
        />
        {errors.price && <p className="text-red-500 text-sm">{errors.price.message}</p>}

        <input
          type="number"
          {...register('discount', {
            min: { value: 0, message: 'Discount must be >= 0' },
            max: { value: 100, message: 'Discount cannot exceed 100' },
          })}
          defaultValue={0}
          placeholder="Discount (%)"
          className="input input-bordered w-full"
        />
        {errors.discount && <p className="text-red-500 text-sm">{errors.discount.message}</p>}

        <div className="flex justify-between">
          <button type="submit" className="btn btn-primary">Add Medicine</button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              reset();
              setIsOpen(false);
            }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMedicineModal;
