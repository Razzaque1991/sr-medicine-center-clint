// src/components/Shared/Navbar.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-md px-4">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost normal-case text-xl text-blue-600">
          SR Medicine Center
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link to="/" className="hover:text-blue-600">Home</Link>
          </li>
          <li>
            <Link to="/shop" className="hover:text-blue-600">Shop</Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-blue-600">Login</Link>
          </li>
          <li>
            <Link to="/register" className="hover:text-blue-600">Register</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
