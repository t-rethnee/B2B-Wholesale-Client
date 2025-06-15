// src/pages/CategoryProducts.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router';
import { Rating } from 'react-simple-star-rating';
import { useNavigate } from 'react-router';
const CategoryProducts = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
     document.title = "Category Products | GlobexTrade";
    axios
      .get(`http://localhost:3000/products-by-category/${encodeURIComponent(categoryName)}`)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error('Failed to fetch products:', err));
  }, [categoryName]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-3">
          {categoryName}
        </h2>
        <p className="text-lg text-gray-600">
          Discover our premium collection
        </p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-xl">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative pt-[100%] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.productName}
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              
              <div className="p-4 flex-grow flex flex-col">
                <div className="mb-2">
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {product.brand}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.short_description}
                </p>
                
                <div className="mt-auto">
                  <div className="flex items-center mb-3">
                    <Rating
                      initialValue={product.rating || 0}
                      readonly
                      size={18}
                      allowFraction
                      SVGstyle={{ display: 'inline' }}
                      className="mr-2"
                    />
                    <span className="text-xs text-gray-500">
                      {product.rating || 0}
                    </span>
                  </div>
                  
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-lg font-bold text-gray-900">
                        ${product.price}
                      </p>
                      <p className="text-xs text-gray-500">
                        Minimum quantity to buy: {product.minimum_selling_quantity}
                      </p>
                    </div>
                    <button
  onClick={() => navigate(`/products/${product._id}`)}
  className="bg-blue-600 text-white px-4 py-2 rounded-md"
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