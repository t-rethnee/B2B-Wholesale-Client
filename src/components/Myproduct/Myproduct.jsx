// src/pages/MyProducts.jsx
import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../../provider/AuthProvider';
import { FiPackage, FiStar, FiDollarSign, FiUser, FiGrid, FiAward, FiInfo } from 'react-icons/fi';
import { BsBoxSeam, BsCartPlus } from 'react-icons/bs';

const MyProducts = () => {
  const { user, loading } = useContext(AuthContext);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!loading && user?.email) {
      axios
        .get(`http://localhost:3000/my-products?email=${user.email}`)
        .then((res) => setProducts(res.data))
        .catch((err) => console.error('Failed to fetch my products:', err));
    }
  }, [user, loading]);

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          My Added Products
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-gray-500 sm:mt-4">
          {products.length === 0 ? "You haven't added any products yet." : "Manage your product listings"}
        </p>
      </div>

      {products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Product Image */}
              <div className="relative pt-[70%] overflow-hidden">
                <img
                  src={product.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                  alt={product.name}
                  className="absolute top-0 left-0 w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Details */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Name and Category */}
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center mt-1 text-sm text-blue-600">
                    <FiGrid className="mr-1" size={14} />
                    <span>{product.category}</span>
                  </div>
                </div>

                {/* Short Description */}
                <p className="text-gray-600 mb-4 line-clamp-3 flex items-start">
                  <FiInfo className="mr-2 mt-1 flex-shrink-0 text-gray-400" size={14} />
                  <span>{product.short_description}</span>
                </p>

                {/* Meta Information */}
                <div className="grid grid-cols-2 gap-3 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <FiAward className="mr-2 text-gray-400" size={14} />
                    <span>{product.brand || 'No brand'}</span>
                  </div>
                  <div className="flex items-center">
                    <BsBoxSeam className="mr-2 text-gray-400" size={14} />
                    <span>{product.main_quantity} in stock</span>
                  </div>
                  <div className="flex items-center">
                    <BsCartPlus className="mr-2 text-gray-400" size={14} />
                    <span>Min: {product.minimum_selling_quantity}  (To Buy)</span>
                  </div>
                  <div className="flex items-center">
                    <FiUser className="mr-2 text-gray-400" size={14} />
                    <span className="truncate">{product.email}</span>
                  </div>
                </div>

                {/* Price and Rating */}
                <div className="mt-auto pt-4 flex justify-between items-center border-t border-gray-100">
                  <div className="flex items-center">
                    <FiDollarSign className="text-green-600" size={18} />
                    <span className="ml-1 font-bold text-lg text-gray-900">{product.price}</span>
                  </div>
                  <div className="flex items-center bg-blue-50 px-3 py-1 rounded-full">
                    <FiStar className="text-yellow-500 mr-1" size={14} />
                    <span className="font-medium text-sm">{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {products.length === 0 && !loading && (
        <div className="text-center py-12">
          <FiPackage className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-lg font-medium text-gray-900">No products</h3>
          <p className="mt-1 text-sm text-gray-500">Get started by adding a new product.</p>
          <div className="mt-6">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FiPackage className="-ml-1 mr-2 h-5 w-5" />
              Add New Product
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyProducts;