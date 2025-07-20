import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold text-green-700">Admin Dashboard</h1>
      <div className="grid grid-cols-2 gap-4">
        <Link to="/dashboard/admin/manage-users" className="btn btn-primary">Manage Users</Link>
        <Link to="/dashboard/admin/manage-category" className="btn btn-secondary">Manage Categories</Link>
        <Link to="/dashboard/admin/advertise-banner" className="btn btn-success">Manage Advertise</Link>
        <Link to="/dashboard/admin/payment-management" className="btn btn-info">Payment Management</Link>
        <Link to="/dashboard/admin/sales-report" className="btn btn-warning">Sales Report</Link>
        <Link to="/dashboard/admin/total-sales" className="btn btn-error">Total Sales Revenue</Link>
      </div>

      
      <Outlet />
    </div>
  );
};

export default AdminDashboard;
