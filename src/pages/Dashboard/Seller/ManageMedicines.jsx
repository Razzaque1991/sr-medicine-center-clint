import React, { useState, useEffect } from 'react';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import AddMedicineModal from './AddMedicineModal';
import Swal from 'sweetalert2';

const ManageMedicines = () => {
  const axiosSecure = useAxiosSecure();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const res = await axiosSecure.get('/medicines');
      setMedicines(res.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch medicines');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
  }, []);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',   
      confirmButtonText: 'Yes, delete it!'
    });

    if (confirm.isConfirmed) {
      try {
        await axiosSecure.delete(`/medicines/${id}`);
        Swal.fire('Deleted!', 'Medicine has been deleted.', 'success');
        fetchMedicines();
      } catch (error) {
        Swal.fire('Error!', 'Failed to delete medicine.', 'error');
      }
    }
  };

  if (loading) return <div className="text-center py-10 text-lg font-semibold">Loading medicines...</div>;
  if (error) return <div className="text-center py-10 text-red-600 font-semibold">{error}</div>;

  return (
    <div className="p-6 bg-base-200 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Manage Medicines</h1>
        <button 
          onClick={() => setIsAddModalOpen(true)} 
          className="btn btn-primary"
        >
          Add Medicine
        </button>
      </div>

      {medicines.length === 0 ? (
        <p className="text-center text-gray-600">No medicines found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Item Name</th>
                <th>Generic Name</th>
                <th>Category</th>
                <th>Price ($)</th>
                <th>Discount (%)</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {medicines.map((med) => (
                <tr key={med._id}>
                  <td>{med.itemName}</td>
                  <td>{med.genericName}</td>
                  <td>{med.category}</td>
                  <td>{med.price?.toFixed(2)}</td>
                  <td>{med.discount || 0}</td>
                  <td className="text-center">
                    <button
                      onClick={() => handleDelete(med._id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                    
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AddMedicineModal
        isOpen={isAddModalOpen}
        setIsOpen={setIsAddModalOpen}
        refetch={fetchMedicines}
      />
    </div>
  );
};

export default ManageMedicines;
