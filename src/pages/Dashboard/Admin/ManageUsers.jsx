import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Swal from 'sweetalert2';

const ManageUsers = () => {
  const { data: users = [], refetch, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/users`);
      return res.data;
    },
  });

  const handleRoleChange = async (id, role) => {
    try {
      await axios.patch(`${import.meta.env.VITE_API_URL}/api/users/role/${id}`, { role });

      Swal.fire({
        icon: 'success',
        title: 'Role Updated!',
        text: `User role changed to ${role}`,
        timer: 1500,
        showConfirmButton: false
      });

      refetch();
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Failed',
        text: 'Could not update user role',
      });
    }
  };

  if (isLoading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>
      <table className="table w-full">
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td className="space-x-1">
                {/* Only show Make Admin if not admin */}
                {user.role !== 'admin' && (
                  <button onClick={() => handleRoleChange(user._id, 'admin')} className="btn btn-xs btn-success">
                    Make Admin
                  </button>
                )}

                {/* Only show Make Seller if not seller */}
                {user.role !== 'seller' && (
                  <button onClick={() => handleRoleChange(user._id, 'seller')} className="btn btn-xs btn-warning">
                    Make Seller
                  </button>
                )}

                {/* If user is seller or admin, show Make User button */}
                {(user.role === 'seller' || user.role === 'admin') && (
                  <button onClick={() => handleRoleChange(user._id, 'user')} className="btn btn-xs btn-error">
                    Make User
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ManageUsers;
