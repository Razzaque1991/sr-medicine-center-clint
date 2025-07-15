import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const medicinesData = [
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
];

const ShopPage = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [modalMedicine, setModalMedicine] = useState(null);

  const handleSelect = (medicine) => {
    if (cart.find(item => item.id === medicine.id)) {
      alert(`${medicine.name} is already selected.`);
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

  const uniqueCategories = [...new Set(medicinesData.map(med => med.category))];

  const goToCategory = (category) => {
    navigate(`/category/${encodeURIComponent(category)}`);
  };

  // ✅ Handle Add to Cart Button
  const handleAddToCart = () => {
    navigate("/cart", { state: { cartData: cart } });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-green-700">Shop Medicines</h1>

      {/* Category Section */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2 text-gray-700">Browse by Category:</h2>
        <div className="flex flex-wrap gap-3">
          {uniqueCategories.map((cat, index) => (
            <button
              key={index}
              onClick={() => goToCategory(cat)}
              className="bg-green-200 hover:bg-green-300 text-green-800 px-4 py-2 rounded transition"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Medicine Table */}
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-green-100">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Category</th>
            <th className="border px-4 py-2">Price (৳)</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicinesData.map(med => (
            <tr key={med.id} className="hover:bg-green-50">
              <td className="border px-4 py-2">{med.name}</td>
              <td className="border px-4 py-2">{med.category}</td>
              <td className="border px-4 py-2">{med.price}</td>
              <td className="border px-4 py-2 space-x-2">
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
          ))}
        </tbody>
      </table>

      {/* Cart Section */}
      <div className="mt-6 p-4 bg-green-100 rounded flex justify-between items-center">
        <div>
          <h2 className="font-semibold text-xl">Selected Medicines ({cart.length})</h2>
          {cart.length === 0 ? (
            <p>No items selected.</p>
          ) : (
            <ul className="list-disc list-inside">
              {cart.map(item => (
                <li key={item.id}>
                  {item.name} - ৳{item.price}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Add to Cart Button */}
        {cart.length > 0 && (
          <button
            onClick={handleAddToCart}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-lg"
          >
            Add to Cart 🛒
          </button>
        )}
      </div>

      {/* Modal */}
      {modalMedicine && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div
            className="bg-white p-6 rounded shadow-lg max-w-md w-full"
            onClick={e => e.stopPropagation()}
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

export default ShopPage;
