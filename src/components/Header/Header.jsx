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
    `flex items-center gap-2 py-1 hover:text-indigo-600 transition ${
      isActive ? 'text-indigo-600 font-semibold' : 'text-gray-700'
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={getLinkClass}>
        <HiHome /> Home
      </NavLink>
      <NavLink to="/categories" className={getLinkClass}>
        <FaTags /> Categories
      </NavLink>
      <NavLink to="/all-products" className={getLinkClass}>
        <FaBoxes /> All Products
      </NavLink>
      <NavLink to="/add-product" className={getLinkClass}>
        <HiPlusCircle /> Add Product
      </NavLink>
      <NavLink to="/my-products" className={getLinkClass}>
        <HiViewGrid /> My Product
      </NavLink>
      <NavLink to="/cart" className={getLinkClass}>
        <HiShoppingCart /> Cart
      </NavLink>
    </>
  );

  return (
    <header className="bg-white shadow-md py-4 px-4 md:px-8 sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-700 flex items-center gap-2">
          <FaBoxes className="text-indigo-600" /> GlobexTrade
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          {navLinks}
          {!user ? (
            <>
              <Link
                to="/login"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="relative group">
                <img
                  src={user.photoURL || '/default-user.png'}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 cursor-pointer"
                />
                <div className="absolute left-1/2 transform -translate-x-1/2 top-12 bg-white shadow px-3 py-1 rounded hidden group-hover:block z-50 text-sm text-center w-max font-semibold text-gray-700">
                  {user.displayName || 'User'}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:brightness-110 transition font-semibold"
              >
                <HiLogout /> Logout
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 px-4 pb-4 text-gray-700 font-medium space-y-3 animate-fadeInDown">
          {navLinks}
          {!user ? (
            <>
              <Link
                to="/login"
                className="block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-semibold"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 font-semibold"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <img
                  src={user.photoURL || '/default-user.png'}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-indigo-600"
                />
                <span className="font-semibold">{user.displayName || 'User'}</span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold flex items-center justify-center gap-2"
              >
                <HiLogout /> Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
