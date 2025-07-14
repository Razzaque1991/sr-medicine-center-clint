// src/pages/Dashboard/Seller/AddMedicinePage.jsx
import React, { useState } from "react";
import AddMedicineModal from "./AddMedicineModal";
import { motion } from "framer-motion";

const AddMedicinePage = () => {
  const [isOpen, setIsOpen] = useState(true);

  const refetch = () => {
    console.log("Refetch medicines called");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-green-100 to-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl p-10 w-full max-w-xl border border-blue-200"
      >
        <h1 className="text-4xl font-extrabold mb-8 text-blue-700 text-center tracking-wide drop-shadow-sm">
          Add New Medicine
        </h1>

        <p className="text-center text-gray-600 mb-6">
          Please fill out the form to add your new medicine to the system.
        </p>

        <AddMedicineModal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          refetch={refetch}
        />

        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="mt-8 w-full py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-md hover:shadow-lg transition duration-300 font-semibold"
          >
            Open Add Medicine Form
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};

export default AddMedicinePage;
