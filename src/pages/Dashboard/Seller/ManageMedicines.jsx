import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";

const ManageMedicines = () => {
  const [editingMedicine, setEditingMedicine] = useState(null);

  const { data: medicinesRaw, refetch, isLoading, error } = useQuery({
    queryKey: ["myMedicines"],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/medicines`);
      console.log("API Response:", res.data);
      return res.data; // যদি সরাসরি array আসে
    },
  });

  const medicines = Array.isArray(medicinesRaw) ? medicinesRaw : [];

  if (isLoading) return <p>Loading medicines...</p>;
  if (error) return <p>Failed to load medicines.</p>;

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this medicine?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/api/medicines/${id}`);
        Swal.fire("Deleted!", "Medicine has been deleted.", "success");
        refetch();
      } catch (error) {
        Swal.fire("Error!", "Failed to delete medicine.", "error");
      }
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/api/medicines/${editingMedicine._id}`, editingMedicine);
      Swal.fire("Updated!", "Medicine updated.", "success");
      setEditingMedicine(null);
      refetch();
    } catch (error) {
      Swal.fire("Error!", "Failed to update medicine.", "error");
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Manage Medicines</h2>

      <table className="table w-full">
        <thead>
          <tr>
            <th>Name</th>
            <th>Generic</th>
            <th>Price</th>
            <th>Discount</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {medicines.length > 0 ? (
            medicines.map((med) => (
              <tr key={med._id}>
                <td>{med.itemName}</td>
                <td>{med.genericName}</td>
                <td>${med.price.toFixed(2)}</td>
                <td>{med.discount}%</td>
                <td>
                  <img src={med.image} alt={med.itemName} className="w-12 h-12 object-cover rounded" />
                </td>
                <td>
                  <button
                    className="btn btn-warning mr-2"
                    onClick={() => setEditingMedicine(med)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-error"
                    onClick={() => handleDelete(med._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center p-4">No medicines found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {editingMedicine && (
        <dialog open className="modal">
          <form className="modal-box" onSubmit={handleEditSubmit}>
            <h3 className="font-bold text-lg mb-4">Edit Medicine</h3>

            <input
              type="text"
              value={editingMedicine.itemName}
              onChange={(e) => setEditingMedicine({ ...editingMedicine, itemName: e.target.value })}
              className="input input-bordered w-full mb-3"
              placeholder="Medicine Name"
              required
            />

            <input
              type="text"
              value={editingMedicine.genericName}
              onChange={(e) => setEditingMedicine({ ...editingMedicine, genericName: e.target.value })}
              className="input input-bordered w-full mb-3"
              placeholder="Generic Name"
            />

            <input
              type="number"
              value={editingMedicine.price}
              onChange={(e) => setEditingMedicine({ ...editingMedicine, price: Number(e.target.value) })}
              className="input input-bordered w-full mb-3"
              placeholder="Price"
              required
              min={0}
              step="0.01"
            />

            <input
              type="number"
              value={editingMedicine.discount}
              onChange={(e) => setEditingMedicine({ ...editingMedicine, discount: Number(e.target.value) })}
              className="input input-bordered w-full mb-3"
              placeholder="Discount %"
              min={0}
              max={100}
              step="0.01"
            />

            <input
              type="text"
              value={editingMedicine.image}
              onChange={(e) => setEditingMedicine({ ...editingMedicine, image: e.target.value })}
              className="input input-bordered w-full mb-3"
              placeholder="Image URL"
            />

            <div className="modal-action">
              <button type="submit" className="btn btn-primary mr-2">Update</button>
              <button type="button" className="btn" onClick={() => setEditingMedicine(null)}>Cancel</button>
            </div>
          </form>
        </dialog>
      )}
    </div>
  );
};

export default ManageMedicines;
