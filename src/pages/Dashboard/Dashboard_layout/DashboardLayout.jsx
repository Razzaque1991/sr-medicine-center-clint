// src/layouts/DashboardLayout.jsx
import { Link, Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-5 space-y-4">
        <h2 className="text-xl font-bold mb-4">Dashboard</h2>
        <nav className="space-y-2">
          {/* Admin Links */}
          <Link to="/dashboard/admin" className="block hover:text-yellow-300">Admin Home</Link>
          <Link to="/dashboard/admin/total-sales" className="block hover:text-yellow-300">Total Sales Revenue</Link>
          <Link to="/dashboard/admin/manage-users" className="block hover:text-yellow-300">Manage Users</Link>
          <Link to="/dashboard/admin/manage-category" className="block hover:text-yellow-300">Manage Category</Link>
          <Link to="/dashboard/admin/payment-management" className="block hover:text-yellow-300">Payment Management</Link>
          <Link to="/dashboard/admin/sales-report" className="block hover:text-yellow-300">Sales Report</Link>
          <Link to="/dashboard/admin/advertise-banner" className="block hover:text-yellow-300">Advertise Banner</Link>

          {/* Seller or User links can go here conditionally */}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
