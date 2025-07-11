import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { AuthContext } from '../../providers/AuthProvider';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/firebase.config';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const { user } = useContext(AuthContext);
  const isLoggedIn = !!user;
  const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(prev => !prev);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert('Logged out successfully!');
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
      alert('Logout failed.');
    }
  };

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://i.ibb.co/kVMfKNhB/istockphoto-1312665318-612x612.jpg"
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
          <span className="text-xl font-bold whitespace-nowrap">SR Medicine Center</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Main Menu */}
        <div
          className={`${
            menuOpen ? 'block' : 'hidden'
          } md:flex absolute md:static top-16 left-0 w-full md:w-auto bg-green-600 md:bg-transparent z-20 px-4 md:px-0 py-4 md:py-0`}
        >
          <div className="flex flex-col md:flex-row md:items-center md:gap-6 w-full md:w-auto">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2 hover:text-yellow-200"
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2 hover:text-yellow-200"
            >
              Shop
            </Link>
            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2 hover:text-yellow-200 flex items-center gap-1"
            >
              <FaShoppingCart />
              <span>Cart</span>
            </Link>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                onClick={() => setLanguageOpen(prev => !prev)}
                className="px-3 py-2 hover:text-yellow-200 focus:outline-none"
              >
                ভাষা
              </button>
              {languageOpen && (
                <ul className="absolute right-0 bg-green-700 rounded shadow mt-1 w-28 z-30 text-white">
                  <li>
                    <button
                      onClick={() => setLanguageOpen(false)}
                      className="block w-full text-left px-4 py-2 hover:bg-green-600"
                    >
                      বাংলা
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setLanguageOpen(false)}
                      className="block w-full text-left px-4 py-2 hover:bg-green-600"
                    >
                      English
                    </button>
                  </li>
                </ul>
              )}
            </div>

            {/* Auth Area */}
            {isLoggedIn ? (
              <>
                <div
                  className="flex flex-col items-center px-3 relative cursor-pointer"
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  <img
                    src={user.photoURL || 'https://i.pravatar.cc/100'}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                  {hover && (
                    <p className="absolute top-full mt-1 text-red-500 font-semibold text-sm whitespace-nowrap">
                      {user.displayName || 'Anonymous'}
                    </p>
                  )}
                </div>

                {/* Logout button right side */}
                <button
                  onClick={handleLogout}
                  className="ml-4 flex items-center gap-1 text-white bg-red-500 hover:bg-red-600 px-3 py-1 rounded transition"
                  title="Logout"
                >
                  <FiLogOut size={18} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex flex-col md:flex-row md:gap-2 mt-4 md:mt-0">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-sm btn-outline text-white hover:bg-white hover:text-green-600 border-white"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-sm btn-outline text-white hover:bg-white hover:text-green-600 border-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
