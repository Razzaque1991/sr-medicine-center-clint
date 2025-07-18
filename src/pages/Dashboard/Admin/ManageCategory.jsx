import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const ManageCategory = () => {
  const [newCategory, setNewCategory] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState('');

  // ✅ Correct useQuery v5 syntax
  const { data: categories = [], refetch, isLoading, error } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/categories`);
      return res.data;
    }
  });

  if (isLoading) return <p>Loading categories...</p>;
  if (error) return <p>Failed to load categories.</p>;

  const createCategory = async () => {
    if (!newCategory.trim()) return alert('Category name is required');
    await axios.post(`${import.meta.env.VITE_API_URL}/api/categories`, { name: newCategory.trim() });
    setNewCategory('');
    refetch();
  };

  const updateCategory = async () => {
    if (!editingName.trim()) return alert('Category name is required');
    await axios.patch(`${import.meta.env.VITE_API_URL}/api/categories/${editingId}`, { name: editingName.trim() });
    setEditingId(null);
    setEditingName('');
    refetch();
  };

  const deleteCategory = async (id) => {
    if (window.confirm('Are you sure to delete this category?')) {
      await axios.delete(`${import.meta.env.VITE_API_URL}/api/categories/${id}`);
      refetch();
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-green-700">Manage Categories</h2>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={newCategory}
          onChange={e => setNewCategory(e.target.value)}
          placeholder="New Category"
          className="input input-bordered flex-grow"
        />
        <button onClick={createCategory} className="btn btn-primary">Add</button>
      </div>

      <table className="table w-full border border-gray-300">
        <thead className="bg-green-100">
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map(cat => (
            <tr key={cat._id}>
              <td className="border px-4 py-2">
                {editingId === cat._id ? (
                  <input
                    value={editingName}
                    onChange={e => setEditingName(e.target.value)}
                    className="input input-bordered w-full"
                  />
                ) : (
                  cat.name
                )}
              </td>
              <td className="border px-4 py-2">
                {editingId === cat._id ? (
                  <>
                    <button onClick={updateCategory} className="btn btn-success btn-sm mr-2">Save</button>
                    <button onClick={() => setEditingId(null)} className="btn btn-error btn-sm">Cancel</button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(cat._id);
                        setEditingName(cat.name);
                      }}
                      className="btn btn-warning btn-sm mr-2"
                    >
                      Edit
                    </button>
                    <button onClick={() => deleteCategory(cat._id)} className="btn btn-error btn-sm">Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageCategory;
