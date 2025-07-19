import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const ManageMedicines = ({ sellerEmail }) => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/medicines?sellerEmail=${sellerEmail}`);
      const data = await res.json();
      setMedicines(data);
    } catch (error) {
      Swal.fire("Error", "Failed to fetch medicines", "error");
    }
    setLoading(false);
  };

  const deleteMedicine = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This medicine will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch(`${import.meta.env.VITE_API_URL}/api/medicines/${id}`, {
            method: "DELETE",
          });
          Swal.fire("Deleted!", "Medicine deleted successfully", "success");
          fetchMedicines();
        } catch (error) {
          Swal.fire("Error", "Failed to delete medicine", "error");
        }
      }
    });
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Manage Medicines</h2>

      {loading ? (
        <p>Loading medicines...</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Image</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map(({ _id, name, image, price, category }) => (
              <tr key={_id} className="text-center hover:bg-gray-50">
                <td className="border p-2">{name}</td>
                <td className="border p-2">
                  <img src={image} alt={name} className="h-10 w-10 mx-auto rounded" />
                </td>
                <td className="border p-2">{category?.name}</td>
                <td className="border p-2">${price}</td>
                <td className="border p-2 space-x-2">
                  <button
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                    onClick={() => Swal.fire("Edit", "Edit functionality pending", "info")}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-600 text-white px-3 py-1 rounded"
                    onClick={() => deleteMedicine(_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageMedicines;
