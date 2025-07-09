import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const isLoggedIn = false; // ভবিষ্যতে auth context থেকে নিবে

  return (
    <div className="navbar bg-green-600 text-white shadow-md px-4">
      {/* Logo & Name */}
      <div className="flex items-center gap-2">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://i.ibb.co/kVMfKNhB/istockphoto-1312665318-612x612.jpg"
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
          <span className="text-xl font-bold">SR Medicine Center</span>
        </Link>
      </div>

      {/* Right-side Menu */}
      <div className="flex items-center gap-4 ml-auto">
        <Link to="/" className="hover:text-yellow-200">Home</Link>
        <Link to="/shop" className="hover:text-yellow-200">Shop</Link>

        <Link to="/cart" className="hover:text-yellow-200">
          <FaShoppingCart size={20} />
        </Link>

        {/* Language Dropdown */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="hover:text-yellow-200 cursor-pointer">
            ভাষা
          </label>
          <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-green-700 rounded-box w-28">
            <li><button>বাংলা</button></li>
            <li><button>English</button></li>
          </ul>
        </div>

        {/* Login/Register or Profile */}
        {isLoggedIn ? (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img src="https://i.pravatar.cc/100" alt="User" />
              </div>
            </label>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-green-700 rounded-box w-52">
              <li><Link to="/profile">Update Profile</Link></li>
              <li><Link to="/dashboard">Dashboard</Link></li>
              <li><button>Logout</button></li>
            </ul>
          </div>
        ) : (
          <div className="flex gap-2">
            <Link to="/login" className="btn btn-outline text-white hover:bg-green-700 border-white">
              Login
            </Link>
            <Link to="/register" className="btn btn-outline text-white hover:bg-green-700 border-white">
              Register
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
