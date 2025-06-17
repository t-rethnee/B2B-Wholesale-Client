import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import { toast } from 'react-toastify';
import {
  HiMenu, HiX, HiHome, HiViewGrid, HiPlusCircle,
  HiShoppingCart, HiLogout
} from 'react-icons/hi';
import { FaBoxes, FaTags } from 'react-icons/fa';
import Swal from 'sweetalert2';

const Header = () => {
  const { user, logOut } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      Swal.fire({
        icon: 'success',
        title: 'Logout Successful!',
        text: 'You have been logged out.',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  const getLinkClass = ({ isActive }) =>
    `flex items-center gap-2 py-1 px-2 rounded-md transition-colors duration-300 ${
      isActive
        ? 'text-indigo-600 bg-indigo-100 font-semibold shadow-md'
        : 'text-gray-700 hover:text-indigo-600 hover:bg-indigo-50'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={getLinkClass}><HiHome /> Home</NavLink>
      <NavLink to="/categories" className={getLinkClass}><FaTags /> Categories</NavLink>
      <NavLink to="/all-products" className={getLinkClass}><FaBoxes /> All Products</NavLink>
      <NavLink to="/add-product" className={getLinkClass}><HiPlusCircle /> Add Product</NavLink>
      <NavLink to="/my-products" className={getLinkClass}><HiViewGrid /> My Product</NavLink>
      <NavLink to="/cart" className={getLinkClass}><HiShoppingCart /> Cart</NavLink>
    </>
  );

  return (
    <>
      {/* Animated Gradient Text Styles */}
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-gradient-text {
          background: linear-gradient(270deg, #7F00FF, #E100FF, #00FFE7, #7F00FF);
          background-size: 600% 600%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: gradientAnimation 6s ease infinite;
          font-weight: 900;
        }
      `}</style>

      <header className="bg-white shadow-lg py-4 px-6 md:px-12 sticky top-0 z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link
            to="/"
            className="text-3xl animated-gradient-text flex items-center gap-3 cursor-pointer select-none"
            aria-label="GlobexTrade Home"
          >
            <FaBoxes className="text-indigo-600 drop-shadow-md" size={30} />
            GlobexTrade
          </Link>

          {/* Desktop + Tablet Menu */}
          <nav className="hidden sm:flex flex-wrap gap-x-5 items-center text-gray-700 font-medium">
            {navLinks}
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 transition shadow-md font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-300 transition shadow font-semibold"
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-5">
                <div className="relative group cursor-pointer">
                  <img
                    src={user.photoURL || '/default-user.png'}
                    alt="User"
                    className="w-11 h-11 rounded-full border-2 border-indigo-600 shadow-md"
                  />
                  <div className="absolute left-1/2 transform -translate-x-1/2 top-14 bg-white shadow-lg px-4 py-1 rounded-md hidden group-hover:block z-50 text-sm font-semibold text-gray-700 whitespace-nowrap">
                    {user.displayName || 'User'}
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-lg hover:brightness-110 transition shadow-lg font-semibold"
                >
                  <HiLogout size={20} /> Logout
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="sm:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu" className="p-1 rounded-md hover:bg-gray-200 transition">
              {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="sm:hidden mt-3 px-4 pb-5 text-gray-700 font-medium space-y-4 animate-fadeInDown rounded-md shadow-lg bg-white border border-gray-200">
            {navLinks}
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="block bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700 font-semibold shadow-md"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block bg-gray-200 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-300 font-semibold shadow"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center gap-4">
                  <img
                    src={user.photoURL || '/default-user.png'}
                    alt="User"
                    className="w-11 h-11 rounded-full border-2 border-indigo-600 shadow-md"
                  />
                  <span className="font-semibold">{user.displayName || 'User'}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 font-semibold flex items-center justify-center gap-2 shadow-lg"
                >
                  <HiLogout size={20} /> Logout
                </button>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
