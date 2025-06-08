// src/pages/MyProducts.jsx
import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../../provider/AuthProvider';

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

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
        My Added Products
      </h2>

      {products.length === 0 ? (
        <p className="text-center text-gray-500">You haven’t added any products yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="border rounded shadow-sm p-4 hover:shadow-md transition flex flex-col"
            >
              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded mb-3"
              />
              {/* Product Name */}
              <h3 className="font-semibold text-lg text-blue-700 mb-1">{product.name}</h3>

              {/* Email */}
              <p className="text-xs text-gray-500 mb-2">Seller: {product.email}</p>

              {/* Category */}
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-semibold">Category:</span> {product.category}
              </p>

              {/* Brand */}
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-semibold">Brand:</span> {product.brand}
              </p>

              {/* Quantities */}
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-semibold">Main Quantity:</span> {product.main_quantity}
              </p>
              <p className="text-sm text-gray-600 mb-1">
                <span className="font-semibold">Minimum Selling Quantity:</span>{' '}
                {product.minimum_selling_quantity}
              </p>

              {/* Short Description */}
              <p className="text-sm text-gray-700 mb-2">{product.short_description}</p>

              {/* Price & Rating */}
              <div className="flex justify-between items-center mt-auto">
                <p className="font-semibold text-lg text-green-600">${product.price}</p>
                <p className="text-sm text-yellow-500 font-semibold">⭐ {product.rating}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProducts;
