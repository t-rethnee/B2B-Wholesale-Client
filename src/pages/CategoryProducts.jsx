import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router';
import { Rating } from 'react-simple-star-rating';
import LoadingSpinner from '../components/LoadingSpinner';

const CategoryProducts = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);


  useEffect(() => {
  document.title = `Category: ${categoryName} | GlobexTrade`;
  setLoading(true);
  axios
    .get(`https://b2b-wholesale-server.vercel.app/products-by-category/${encodeURIComponent(categoryName)}`)
    .then((res) => {
      setProducts(res.data);
      setLoading(false);
    })
    .catch((err) => {
      console.error('Failed to fetch products:', err);
      setLoading(false);
    });
}, [categoryName]);

if (loading) {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-50">
      <LoadingSpinner />
    </div>
  );
}


  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 capitalize">
          {categoryName}
        </h2>
        <p className="text-gray-500 mt-2 text-lg">
          Explore our premium products under "{categoryName}"
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-24">
          <p className="text-gray-400 text-xl">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
            >
              {/* Product Image */}
              <div className="relative aspect-w-1 aspect-h-1 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="mb-2">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                    {product.brand}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.short_description}
                </p>

                <div className="mt-auto">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    <Rating
                      initialValue={product.rating || 0}
                      readonly
                      size={18}
                      allowFraction
                      SVGstyle={{ display: 'inline' }}
                    />
                    <span className="text-xs text-gray-500">
                      {typeof product.rating === 'number' ? product.rating.toFixed(1) : product.rating || '0.0'}
                    </span>
                  </div>

                  {/* Price and Button */}
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-800">${product.price}</p>
                      <p className="text-xs text-gray-500">
                        Min Qty: {product.minimum_selling_quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => navigate(`/products/${product._id}`)}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg shadow hover:scale-105 transition-transform"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryProducts;
