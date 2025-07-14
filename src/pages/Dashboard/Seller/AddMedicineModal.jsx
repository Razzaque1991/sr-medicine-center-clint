import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";

const AddMedicineModal = ({ isOpen, onClose, refetch }) => {
  const { register, handleSubmit, reset, watch } = useForm();
  const [imagePreview, setImagePreview] = useState(null);

  const imageHostKey = import.meta.env.VITE_IMAGEBB_API_KEY;
  const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${imageHostKey}`;

  const watchImage = watch("image");

  useEffect(() => {
    if (watchImage && watchImage.length > 0) {
      const file = watchImage[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [watchImage]);

  const onSubmit = async (data) => {
    try {
      const imageFile = data.image[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const res = await fetch(imageUploadUrl, {
        method: "POST",
        body: formData,
      });

      const imageData = await res.json();

      if (imageData.success) {
        const newMedicine = {
          name: data.name,
          genericName: data.genericName,
          description: data.description,
          image: imageData.data.url,
          category: data.category,
          company: data.company,
          unit: data.unit,
          price: parseFloat(data.price),
          discount: parseFloat(data.discount || 0),
        };

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/medicines`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(newMedicine),
          }
        );

        const result = await response.json();

        if (result.insertedId) {
          Swal.fire({
            icon: "success",
            title: "Medicine Added!",
            text: "New medicine has been added successfully.",
            timer: 2000,
            showConfirmButton: false,
          });
          reset();
          setImagePreview(null);
          onClose();
          refetch();
        }
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Something went wrong while adding medicine.",
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
      <div className="bg-white p-10 rounded-2xl w-full max-w-5xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-3xl font-extrabold mb-10 text-center text-blue-700 tracking-wide">
          Add New Medicine
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4 md:px-8"
        >
          {/* Left side: Form fields */}
          <div className="space-y-6">
            <input
              type="text"
              placeholder="Medicine Name"
              {...register("name", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="text"
              placeholder="Generic Name"
              {...register("genericName", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <textarea
              placeholder="Short Description"
              {...register("description", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              rows={4}
            ></textarea>

            <input
              type="file"
              {...register("image", { required: true })}
              accept="image/*"
              className="w-full border border-gray-300 rounded-lg p-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <select
              {...register("category", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Select Category</option>
              <option value="Tablet">Tablet</option>
              <option value="Capsule">Capsule</option>
              <option value="Syrup">Syrup</option>
              <option value="Injection">Injection</option>
              <option value="Others">Others</option>
            </select>

            <input
              type="text"
              placeholder="Company Name"
              {...register("company", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <select
              {...register("unit", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            >
              <option value="">Select Unit</option>
              <option value="Mg">Mg</option>
              <option value="ML">ML</option>
            </select>

            <input
              type="number"
              step="0.01"
              placeholder="Per Unit Price"
              {...register("price", { required: true })}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <input
              type="number"
              step="0.01"
              placeholder="Discount Percentage (default 0)"
              {...register("discount")}
              defaultValue={0}
              className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <div className="flex justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={() => {
                  reset();
                  setImagePreview(null);
                  onClose();
                }}
                className="px-6 py-3 bg-gray-300 rounded-lg hover:bg-gray-400 transition font-semibold"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
              >
                Add Medicine
              </button>
            </div>
          </div>

          {/* Right side: Image preview */}
          <div className="flex justify-center items-center border-2 border-dashed border-blue-300 rounded-xl p-8 bg-blue-50">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="max-h-[400px] object-contain rounded-lg shadow-md"
              />
            ) : (
              <p className="text-blue-300 text-center italic">
                Image preview will appear here
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMedicineModal;
