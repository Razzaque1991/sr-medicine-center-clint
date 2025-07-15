import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { getAuth } from "firebase/auth";

const AddMedicineModal = ({ isOpen, onClose, refetch }) => {
  const { register, handleSubmit, reset } = useForm();
  const [imagePreview, setImagePreview] = useState(null);

  const imgbbApiKey = import.meta.env.VITE_IMGBB_API_KEY;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    } else {
      setImagePreview(null);
    }
  };

  const onSubmit = async (data) => {
    try {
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

      // 1️⃣ Upload image to imgbb
      const imageFile = data.image[0];
      const formData = new FormData();
      formData.append("image", imageFile);

      const imgbbRes = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
        method: "POST",
        body: formData,
      });

      const imgbbData = await imgbbRes.json();

      if (!imgbbData.success) {
        throw new Error("Image upload failed");
      }

      const imageUrl = imgbbData.data.url;

      // 2️⃣ Create Medicine Object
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

      // 3️⃣ Save Medicine to Database
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/medicines`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newMedicine),
      });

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
              <input type="text" placeholder="Medicine Name" {...register("name", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <input type="text" placeholder="Generic Name" {...register("genericName", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <textarea placeholder="Description" {...register("description", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" rows={3}></textarea>
              <input type="text" placeholder="Category" {...register("category", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <input type="text" placeholder="Company" {...register("company", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <input type="text" placeholder="Mass Unit (Mg/ML)" {...register("unit", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <input type="number" step="0.01" placeholder="Price" {...register("price", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />
              <input type="number" step="0.01" placeholder="Discount %" {...register("discount")} className="w-full border border-gray-300 rounded-xl p-3" defaultValue={0} />
              <input type="email" placeholder="Seller Email" {...register("sellerEmail", { required: true })} className="w-full border border-gray-300 rounded-xl p-3" />

              {/* Image Upload */}
              <input type="file" accept="image/*" {...register("image", { required: true })} onChange={handleImageChange} className="w-full border border-gray-300 rounded-xl p-3" />
              {imagePreview && <img src={imagePreview} alt="Preview" className="w-32 h-32 object-cover rounded-xl mx-auto" />}

              <div className="flex justify-end gap-4 pt-4">
                <button type="button" onClick={() => { reset(); setImagePreview(null); onClose(); }} className="px-5 py-2 bg-gray-500 text-white rounded-lg">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 bg-blue-600 text-white rounded-lg">
                  Add Medicine
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddMedicineModal;
