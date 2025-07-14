import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSellerOpen, setIsSellerOpen] = useState(false);
  const [isUserOpen, setIsUserOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const toggleAdminMenu = () => setIsAdminOpen(!isAdminOpen);
  const toggleSellerMenu = () => setIsSellerOpen(!isSellerOpen);
  const toggleUserMenu = () => setIsUserOpen(!isUserOpen);

  const isActive = (path) => location.pathname === path;

  return (
    <div className="h-full p-4 w-64 bg-green-600 text-white flex flex-col">
      <div>
        <h2 className="text-xl font-semibold mb-4">Dashboard</h2>
        <ul className="space-y-4">
          {/* Admin Dropdown */}
          <li>
            <button
              onClick={toggleAdminMenu}
              className="w-full text-left text-white hover:underline flex justify-between items-center"
            >
              <span>Admin</span>
              <span>{isAdminOpen ? "▲" : "▼"}</span>
            </button>

            {isAdminOpen && (
              <ul className="ml-4 mt-2 space-y-1">
                <li>
                  <Link
                    to="/dashboard/admin"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Dashboard Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/advertise-banner"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/advertise-banner")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Advertise Banner
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/manage-category"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/manage-category")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Manage Category
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/manage-users"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/manage-users")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Manage Users
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/payment-management"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/payment-management")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Payment Management
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/sales-report"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/sales-report")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Sales Report
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/admin/total-sales"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/admin/total-sales")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Total Sales Revenue
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* Seller Dropdown */}
          <li>
            <button
              onClick={toggleSellerMenu}
              className="w-full text-left text-white hover:underline flex justify-between items-center"
            >
              <span>Seller</span>
              <span>{isSellerOpen ? "▲" : "▼"}</span>
            </button>

            {isSellerOpen && (
              <ul className="ml-4 mt-2 space-y-1">
                <li>
                  <Link
                    to="/dashboard/seller"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/seller")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Seller Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/seller/manage-medicines"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/seller/manage-medicines")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Manage Medicines
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/seller/add-medicine"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/seller/add-medicine")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Add Medicine
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/seller/payment-history"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/seller/payment-history")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Payment History
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard/seller/advertise-request"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/seller/advertise-request")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Ask for Advertisement
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* User Dropdown */}
          <li>
            <button
              onClick={toggleUserMenu}
              className="w-full text-left text-white hover:underline flex justify-between items-center"
            >
              <span>User</span>
              <span>{isUserOpen ? "▲" : "▼"}</span>
            </button>

            {isUserOpen && (
              <ul className="ml-4 mt-2 space-y-1">
                <li>
                  <Link
                    to="/dashboard/user/payment-history"
                    className={`block px-2 py-1 rounded ${
                      isActive("/dashboard/user/payment-history")
                        ? "text-red-500 font-bold"
                        : "text-white hover:text-red-300"
                    }`}
                  >
                    Payment History
                  </Link>
                </li>
              </ul>
            )}

            {/* Back to Home Button under User Dropdown */}
            <div className="mt-6 ml-4">
              <button
                onClick={() => navigate("/")}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 rounded-xl text-white font-semibold shadow-lg transition transform hover:scale-105"
              >
                <span>🏠</span> Back to Home
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
