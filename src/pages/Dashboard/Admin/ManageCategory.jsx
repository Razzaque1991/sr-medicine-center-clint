import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import AddCategoryModal from "./AddCategoryModal";

const ManageCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editImage, setEditImage] = useState("");

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/categories`);
      const data = await res.json();
      setCategories(data);
    } catch (error) {
      Swal.fire("Error", "Failed to fetch categories", "error");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const deleteCategory = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Category will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await fetch(`${import.meta.env.VITE_API_URL}/api/categories/${id}`, {
            method: "DELETE",
          });
          if (res.ok) {
            Swal.fire("Deleted!", "Category deleted successfully", "success");
            fetchCategories();
          }
        } catch (error) {
          Swal.fire("Error", "Failed to delete category", "error");
        }
      }
    });
  };

  const startEdit = (id, name, image) => {
    setEditId(id);
    setEditName(name);
    setEditImage(image);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName("");
    setEditImage("");
  };

  const saveEdit = async () => {
    if (!editName.trim()) {
      Swal.fire("Error", "Category name cannot be empty", "error");
      return;
    }
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/categories/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName, image: editImage }),
      });
      if (res.ok) {
        Swal.fire("Success", "Category updated", "success");
        fetchCategories();
        cancelEdit();
      }
    } catch (error) {
      Swal.fire("Error", "Failed to update category", "error");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Manage Category</h2>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Category
        </button>
      </div>

      {loading ? (
        <p>Loading categories...</p>
      ) : (
        <table className="w-full border border-gray-300 rounded">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Category</th>
              <th className="border p-2">Image</th>
              <th className="border p-2">Medicine Count</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map(({ _id, name, image, medicineCount }) => (
              <tr key={_id} className="text-center hover:bg-gray-50">
                <td className="border p-2">
                  {editId === _id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="border p-1 rounded"
                    />
                  ) : (
                    name
                  )}
                </td>
                <td className="border p-2">
                  {editId === _id ? (
                    <input
                      type="text"
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      className="border p-1 rounded mx-auto block w-40"
                    />
                  ) : (
                    <img src={image} alt={name} className="h-10 w-10 mx-auto rounded" />
                  )}
                </td>
                <td className="border p-2">{medicineCount || 0}</td>
                <td className="border p-2 space-x-2">
                  {editId === _id ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(_id, name, image)}
                        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCategory(_id)}
                        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <AddCategoryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        refetch={fetchCategories}
      />
    </div>
  );
};

export default ManageCategory;
