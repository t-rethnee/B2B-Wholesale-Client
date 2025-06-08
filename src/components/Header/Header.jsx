import React, { useContext, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../../provider/AuthProvider';
import { toast } from 'react-toastify';
import { HiMenu, HiX } from 'react-icons/hi';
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

  const navLinks = (
    <>
      <NavLink to="/" className="hover:text-indigo-600 block py-1">Home</NavLink>
      <NavLink to="/categories" className="hover:text-indigo-600 block py-1">Categories</NavLink>
      <NavLink to="/products" className="hover:text-indigo-600 block py-1">All Products</NavLink>
      <NavLink to="/add-product" className="hover:text-indigo-600 block py-1">Add Product</NavLink>
      <NavLink to="/my-products" className="hover:text-indigo-600 block py-1">My Product</NavLink>
      <NavLink to="/cart" className="hover:text-indigo-600 block py-1">Cart</NavLink>
    </>
  );

  return (
    <header className="bg-white shadow-md py-4 px-4 md:px-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-700">GlobexTrade</Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          {navLinks}
          {!user ? (
            <>
              <Link to="/login" className="bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 transition">Login</Link>
              <Link to="/register" className="bg-gray-200 text-gray-700 px-4 py-1 rounded hover:bg-gray-300 transition">Register</Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <div className="relative group">
                <img
                  src={user.photoURL || '/default-user.png'}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-indigo-600 cursor-pointer"
                />
                <div className="absolute left-1/2 transform -translate-x-1/2 top-12 bg-white shadow px-3 py-1 rounded hidden group-hover:block z-50 text-sm">
                  {user.displayName || 'User'}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 px-4 pb-4 text-gray-700 font-medium space-y-2">
          {navLinks}
          {!user ? (
            <>
              <Link to="/login" className="block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">Login</Link>
              <Link to="/register" className="block bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">Register</Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <img
                  src={user.photoURL || '/default-user.png'}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-indigo-600"
                />
                <span>{user.displayName || 'User'}</span>
              </div>
              <button
                onClick={handleLogout}
                className="block w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
