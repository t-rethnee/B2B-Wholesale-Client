import React, { useEffect, useState } from 'react';
import axiosSecure from '../../api/axiosSecure'; //  secure axios instance
import Swal from 'sweetalert2';
import useAuth from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import {
  FiShoppingCart,
  FiTrash2,
  FiTag,
  FiBox,
  FiEdit2,
  FiCalendar,
} from 'react-icons/fi';
import LoadingSpinner from '../LoadingSpinner';
import { getAuth } from 'firebase/auth'; //  import for token

const Cart = () => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = "Cart | GlobexTrade";

    const fetchCart = async () => {
      if (user?.email) {
        setLoading(true);
        try {
          const auth = getAuth();
          const token = await auth.currentUser.getIdToken();

          const res = await axiosSecure.get(`/cart?email=${user.email}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          setCartItems(res.data);
        } catch (err) {
          console.error('Error loading cart:', err);
          Swal.fire({
            title: 'Unauthorized!',
            text: 'You are not authorized to view this cart.',
            icon: 'error',
            background: '#1A202C',
            color: '#FFFFFF',
          });
        } finally {
          setLoading(false);
        }
      }
    };

    fetchCart();
  }, [user?.email]);

  const handleRemove = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to remove this item from your cart?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#FF5A5F',
      cancelButtonColor: '#48BB78',
      confirmButtonText: 'Yes, remove it!',
      background: '#1A202C',
      color: '#FFFFFF',
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure
          .delete(`/cart/${id}`)
          .then(() => {
            setCartItems((prev) => prev.filter((item) => item._id !== id));
            Swal.fire({
              title: 'Removed!',
              text: 'The item has been removed.',
              icon: 'success',
              background: '#1A202C',
              color: '#FFFFFF',
            });
          })
          .catch(() => {
            Swal.fire({
              title: 'Error!',
              text: 'Failed to remove item.',
              icon: 'error',
              background: '#1A202C',
              color: '#FFFFFF',
            });
          });
      }
    });
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-center mb-10">
          <FiShoppingCart className="text-indigo-600 text-4xl mr-3" />
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            My Shopping Cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-xl">
            <div className="text-indigo-500 text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">You haven’t added anything yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cartItems.map((item, index) => (
              <motion.div
                key={item._id}
                className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 p-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-52 object-contain rounded-lg mb-4 bg-gray-100 p-4"
                />
                <h2 className="text-xl font-bold text-indigo-700 mb-2 flex items-center gap-2">
                  <FiBox /> {item.name}
                </h2>
                <div className="space-y-1 text-sm text-gray-700 mb-4">
                  <p className="flex items-center gap-2">
                    <FiTag className="text-purple-500" />{' '}
                    <span>
                      <strong>Brand:</strong> {item.brand}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FiBox className="text-green-500" />{' '}
                    <span>
                      <strong>Category:</strong> {item.category}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <FiEdit2 className="text-blue-400" />{' '}
                    <span>
                      <strong>Description:</strong> {item.description}
                    </span>
                  </p>
                  <p>
                    <strong>Quantity Purchased:</strong> {item.boughtQuantity}
                  </p>
                  <p>
                    <strong>Minimum Buying Quantity:</strong>{' '}
                    {item.minimum_buying_quantity || 'N/A'}
                  </p>
                  <p className="flex items-center gap-2 text-gray-600 mt-2">
                    <FiCalendar className="text-indigo-400" />
                    <span>
                      <strong>Bought On:</strong>{' '}
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => handleRemove(item._id)}
                  className="w-full flex items-center justify-center gap-2 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white px-4 py-2 rounded-lg font-semibold transition-colors"
                >
                  <FiTrash2 /> Remove Item
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
