// src/pages/dashboard/admin/ManageUsers.jsx
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const fetchUsers = async () => {
  const res = await fetch("/api/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

const updateUserRole = async ({ id, role }) => {
  const res = await fetch(`/api/users/role/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role }),
  });
  if (!res.ok) throw new Error("Failed to update role");
  return res.json();
};

const ManageUsers = () => {
  const queryClient = useQueryClient();

  // Fetch users with react-query
  const { data: users, isLoading, error } = useQuery(["users"], fetchUsers);

  // Mutation to update role
  const mutation = useMutation(updateUserRole, {
    onSuccess: () => {
      toast.success("Role updated successfully");
      queryClient.invalidateQueries(["users"]);
    },
    onError: () => {
      toast.error("Failed to update role");
    },
  });

  if (isLoading) return <div className="p-6">Loading users...</div>;
  if (error) return <div className="p-6 text-red-600">Error loading users</div>;

  const handleRoleChange = (id, role) => {
    mutation.mutate({ id, role });
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>

      <div className="overflow-x-auto">
        <table className="table w-full border border-gray-300 rounded-lg">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Change Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-50">
                <td className="p-3">{user.name || "No Name"}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3 capitalize">{user.role}</td>
                <td className="p-3 space-x-2">
                  {user.role !== "seller" && (
                    <button
                      onClick={() => handleRoleChange(user._id, "seller")}
                      disabled={mutation.isLoading}
                      className="btn btn-sm btn-info"
                    >
                      Make Seller
                    </button>
                  )}
                  {user.role !== "admin" && (
                    <button
                      onClick={() => handleRoleChange(user._id, "admin")}
                      disabled={mutation.isLoading}
                      className="btn btn-sm btn-success"
                    >
                      Make Admin
                    </button>
                  )}
                  {user.role !== "user" && (
                    <button
                      onClick={() => handleRoleChange(user._id, "user")}
                      disabled={mutation.isLoading}
                      className="btn btn-sm btn-warning"
                    >
                      Make User
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
