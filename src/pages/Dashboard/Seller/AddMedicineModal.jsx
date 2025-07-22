import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { getAuth } from "firebase/auth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const AddMedicineModal = ({ isOpen, onClose, refetch }) => {
  const { register, handleSubmit, reset, watch, setValue } = useForm();
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([
    "tablet",
    "syrup",
    "capsule",
    "ointment",
    "injection",
    "drops",
    "spray",
    "powder",
    "cream",
  ]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [newCatInput, setNewCatInput] = useState("");

  const axiosSecure = useAxiosSecure();
  const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;

  const price = watch("price");
  const discount = watch("discount");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const handleAddCategory = () => {
    if (!newCatInput.trim()) {
      Swal.fire("Error", "Category name cannot be empty", "error");
      return;
    }
    setCategories((prev) => [...prev, newCatInput.toLowerCase()]);
    setValue("category", newCatInput.toLowerCase());
    setShowCategoryModal(false);
    setNewCatInput("");
  };

  const onSubmit = async (data) => {
    try {
      if (!price && !discount) {
        Swal.fire({
          icon: "error",
          title: "Validation Error",
          text: "Please provide either Price or Discount.",
        });
        return;
      }

      const auth = getAuth();
      const user = auth.currentUser;
      if (!user) {
        Swal.fire({
          icon: "error",
          title: "Not Logged In",
          text: "Please login to add medicine.",
        });
        return;
      }

      const token = await user.getIdToken();

      // Image Upload
      const imageFile = data.image[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgbbRes = await fetch(
        `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
        {
          method: "POST",
          body: formData,
        }
      );
      const imgbbData = await imgbbRes.json();

      if (!imgbbData.success) {
        throw new Error("Image upload failed");
      }

      const imageUrl = imgbbData.data.url;

      const newMedicine = {
        itemName: data.name,
        genericName: data.genericName,
        description: data.description,
        image: imageUrl,
        category: data.category.toLowerCase(),
        company: data.company,
        massUnit: data.unit,
        price: parseFloat(data.price || 0),
        discount: parseFloat(data.discount || 0),
        sellerEmail: data.sellerEmail,
      };

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/medicines`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(newMedicine),
        }
      );

      const result = await response.json();

      if (result._id || result.insertedId) {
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
      } else {
        throw new Error("Failed to add medicine");
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: error.message || "Something went wrong while adding medicine.",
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
            className="bg-white p-10 rounded-3xl w-full max-w-3xl shadow-2xl max-h-[95vh] overflow-y-auto border border-blue-100"
          >
            <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
              Add New Medicine
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <input
                type="text"
                placeholder="Medicine Name"
                {...register("name", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
              />
              <input
                type="text"
                placeholder="Generic Name"
                {...register("genericName", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
              />
              <textarea
                placeholder="Description"
                {...register("description", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
                rows={3}
              ></textarea>

              <div>
                <select
                  {...register("category", { required: true })}
                  className="w-full border border-gray-300 rounded-xl p-3 mb-2"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select Category
                  </option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => setShowCategoryModal(true)}
                  className="text-sm text-blue-600 underline"
                >
                  + Add New Category
                </button>
              </div>

              <input
                type="text"
                placeholder="Company"
                {...register("company", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
              />
              <input
                type="text"
                placeholder="Mass Unit (Mg/ML)"
                {...register("unit", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
              />
              <div className="flex gap-4">
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price"
                  {...register("price")}
                  className="w-full border border-gray-300 rounded-xl p-3"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Discount Price"
                  {...register("discount")}
                  className="w-full border border-gray-300 rounded-xl p-3"
                />
              </div>
              <input
                type="email"
                placeholder="Seller Email"
                {...register("sellerEmail", { required: true })}
                className="w-full border border-gray-300 rounded-xl p-3"
              />

              <input
                type="file"
                accept="image/*"
                {...register("image", { required: true })}
                onChange={handleImageChange}
                className="w-full border border-gray-300 rounded-xl p-3"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-xl mx-auto"
                />
              )}

              <div className="flex justify-end gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setImagePreview(null);
                    onClose();
                  }}
                  className="px-5 py-2 bg-gray-500 text-white rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Add Medicine
                </button>
              </div>
            </form>

            {/* Add Category Modal */}
            <AnimatePresence>
              {showCategoryModal && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
                >
                  <div className="bg-white p-6 rounded-xl w-96 shadow-xl">
                    <h3 className="text-xl font-semibold mb-4">
                      Add New Category
                    </h3>
                    <input
                      type="text"
                      placeholder="Category Name"
                      value={newCatInput}
                      onChange={(e) => setNewCatInput(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl p-3 mb-4"
                    />
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setShowCategoryModal(false)}
                        className="px-4 py-2 bg-gray-400 text-white rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleAddCategory}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddMedicineModal;
