import React, { useState } from 'react';

 
const medicinesData = [
  {
    id: 1,
    name: "Paracetamol",
    description: "Pain reliever and fever reducer.",
    price: 50,
    image: "https://i.ibb.co/7rg3XvF/paracetamol.jpg",
  },
  {
    id: 2,
    name: "Ibuprofen",
    description: "Nonsteroidal anti-inflammatory drug.",
    price: 80,
    image: "https://i.ibb.co/KFG8Z4c/ibuprofen.jpg",
  },
  {
    id: 3,
    name: "Amoxicillin",
    description: "Antibiotic for bacterial infections.",
    price: 120,
    image: "https://i.ibb.co/2M5mB7c/amoxicillin.jpg",
  },
];

const ShopPage = () => {
  const [cart, setCart] = useState([]);
  const [modalMedicine, setModalMedicine] = useState(null);

 
  const handleSelect = (medicine) => {
    
    if (cart.find(item => item.id === medicine.id)) {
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
      <h1 className="text-3xl font-bold mb-6 text-green-700">Shop Medicines</h1>

      
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-green-100">
            <th className="border border-gray-300 px-4 py-2">Name</th>
            <th className="border border-gray-300 px-4 py-2">Price (৳)</th>
            <th className="border border-gray-300 px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicinesData.map(med => (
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
          ))}
        </tbody>
      </table>

      
      <div className="mt-6 p-4 bg-green-100 rounded">
        <h2 className="font-semibold text-xl">Cart ({cart.length})</h2>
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
