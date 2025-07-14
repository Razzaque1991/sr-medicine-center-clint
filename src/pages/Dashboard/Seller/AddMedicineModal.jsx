import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";

const AddMedicineModal = ({ isOpen, onClose, refetch }) => {
  const { register, handleSubmit, reset, watch } = useForm();
  const [imagePreview, setImagePreview] = useState(null);

  const imageHostKey = import.meta.env.VITE_IMAGEBB_API_KEY;
  const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${imageHostKey}`;

  const watchImage = watch("image");
  const watchImageUrl = watch("imageUrl");

  useEffect(() => {
    if (watchImageUrl) {
      setImagePreview(watchImageUrl);
    } else if (watchImage && watchImage.length > 0) {
      const file = watchImage[0];
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [watchImage, watchImageUrl]);

  const onSubmit = async (data) => {
    try {
      let imageUrl = data.imageUrl;

      // If no URL is provided, try to upload the file
      if (!imageUrl && data.image && data.image.length > 0) {
        const imageFile = data.image[0];
        const formData = new FormData();
        formData.append("image", imageFile);

        const res = await fetch(imageUploadUrl, { method: "POST", body: formData });
        const imageData = await res.json();

        if (imageData.success) {
          imageUrl = imageData.data.url;
        } else {
          throw new Error("Image upload failed");
        }
      }

      if (!imageUrl) {
        Swal.fire({
          icon: "error",
          title: "Image Required!",
          text: "Please upload an image or provide an image URL.",
        });
        return;
      }

      const newMedicine = {
        itemName: data.name,
        genericName: data.genericName,
        description: data.description,
        image: imageUrl,
        category: data.category,
        company: data.company,
        massUnit: data.unit,
        price: parseFloat(data.price),
        discount: parseFloat(data.discount || 0),
        sellerEmail: data.sellerEmail,
      };

      const response = await fetch(`${import.meta.env.VITE_API_URL}/medicines`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMedicine),
      });

      const result = await response.json();

      if (result.data?._id || result.insertedId) {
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

    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Something went wrong while adding medicine.",
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="bg-white p-10 rounded-3xl w-full max-w-6xl shadow-2xl max-h-[95vh] overflow-y-auto border border-blue-100"
          >
            <h2 className="text-4xl font-extrabold mb-10 text-center text-blue-700 tracking-wide">
              Add New Medicine
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-12 px-4 md:px-10">

              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Medicine Name"
                  {...register("name", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <input
                  type="text"
                  placeholder="Generic Name"
                  {...register("genericName", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <textarea
                  placeholder="Short Description"
                  {...register("description", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4 resize-none"
                  rows={4}
                ></textarea>

                <input
                  type="file"
                  {...register("image")}
                  accept="image/*"
                  className="w-full border border-gray-300 rounded-xl p-3 cursor-pointer"
                />

                <input
                  type="text"
                  placeholder="OR Image URL"
                  {...register("imageUrl")}
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <select
                  {...register("category", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4"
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
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <select
                  {...register("unit", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4"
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
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <input
                  type="number"
                  step="0.01"
                  placeholder="Discount Percentage (default 0)"
                  {...register("discount")}
                  defaultValue={0}
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <input
                  type="email"
                  placeholder="Seller Email"
                  {...register("sellerEmail", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-4"
                />

                <div className="flex justify-end gap-4 pt-8">
                  <button
                    type="button"
                    onClick={() => {
                      reset();
                      setImagePreview(null);
                      onClose();
                    }}
                    className="px-6 py-3 bg-gray-500 text-white rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white rounded-xl"
                  >
                    Add Medicine
                  </button>
                </div>
              </div>

              <div className="flex justify-center items-center border-4 border-dashed border-blue-300 rounded-2xl p-8 bg-blue-50">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="max-h-[400px] object-contain rounded-xl shadow-lg"
                  />
                ) : (
                  <p className="text-blue-300 text-center italic text-lg">
                    Image preview will appear here
                  </p>
                )}
              </div>

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddMedicineModal;
