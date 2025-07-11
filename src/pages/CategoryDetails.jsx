import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

// সিমুলেটেড ডাটা, বাস্তবে API বা Firestore থেকে আনবেন
const allMedicines = [
  {
    id: 1,
    category: "Pain Relief",
    name: "Paracetamol",
    description: "Pain reliever and fever reducer.",
    price: 50,
    image: "https://i.ibb.co/7rg3XvF/paracetamol.jpg",
  },
  {
    id: 2,
    category: "Pain Relief",
    name: "Ibuprofen",
    description: "Nonsteroidal anti-inflammatory drug.",
    price: 80,
    image: "https://i.ibb.co/KFG8Z4c/ibuprofen.jpg",
  },
  {
    id: 3,
    category: "Antibiotic",
    name: "Amoxicillin",
    description: "Antibiotic for bacterial infections.",
    price: 120,
    image: "https://i.ibb.co/2M5mB7c/amoxicillin.jpg",
  },
  {
    id: 4,
    category: "Antibiotic",
    name: "Ciprofloxacin",
    description: "Used to treat various infections.",
    price: 140,
    image: "https://i.ibb.co/5KD4JjS/ciprofloxacin.jpg",
  },
];

const CategoryDetailsPage = () => {
  const { categoryName } = useParams(); // URL থেকে ক্যাটাগরি নাম পাবেন
  const [categoryMedicines, setCategoryMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [modalMedicine, setModalMedicine] = useState(null);

  useEffect(() => {
    // ফিল্টার করবো medicines যেগুলোর category মিলে URL থেকে আসা categoryName এর সাথে
    const filtered = allMedicines.filter(
      (med) => med.category.toLowerCase() === categoryName.toLowerCase()
    );
    setCategoryMedicines(filtered);
  }, [categoryName]);

  const handleSelect = (medicine) => {
    if (cart.find((item) => item.id === medicine.id)) {
      alert(`${medicine.name} is already in the cart.`);
      return;
    }
    setCart([...cart, medicine]);
  };

  const openModal = (medicine) => {
    setModalMedicine(medicine);
  };

  const closeModal = () => {
    setModalMedicine(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Category: {categoryName}
      </h1>

      {/* টেবিল */}
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-green-100">
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Price (৳)</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categoryMedicines.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center py-6">
                No medicines found for this category.
              </td>
            </tr>
          ) : (
            categoryMedicines.map((med) => (
              <tr key={med.id} className="hover:bg-green-50">
                <td className="border border-gray-300 px-4 py-2">{med.name}</td>
                <td className="border border-gray-300 px-4 py-2">{med.price}</td>
                <td className="border border-gray-300 px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleSelect(med)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Select
                  </button>
                  <button
                    onClick={() => openModal(med)}
                    className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                  >
                    👁️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* কার্ট */}
      <div className="mt-6 p-4 bg-green-100 rounded">
        <h2 className="font-semibold text-xl">Cart ({cart.length})</h2>
        {cart.length === 0 ? (
          <p>No items selected.</p>
        ) : (
          <ul className="list-disc list-inside">
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - ৳{item.price}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* মডাল */}
      {modalMedicine && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white p-6 rounded shadow-lg max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold mb-4">{modalMedicine.name}</h3>
            <img
              src={modalMedicine.image}
              alt={modalMedicine.name}
              className="w-full h-48 object-contain mb-4"
            />
            <p className="mb-4">{modalMedicine.description}</p>
            <p className="font-semibold mb-4">Price: ৳{modalMedicine.price}</p>
            <button
              onClick={closeModal}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDetailsPage;
