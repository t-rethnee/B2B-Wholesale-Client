import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import LoadingSpinner from '../LoadingSpinner';
 // Import the spinner

const Allproducts = () => {
  const [products, setProducts] = useState([]);
  const [viewMode, setViewMode] = useState('card');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
     document.title = "All Products | GlobexTrade";
    setLoading(true);
    axios.get('http://localhost:3000/products')
      .then(response => setProducts(response.data))
      .catch(error => console.error('Failed to fetch products:', error))
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = (productId) => {
    navigate(`/update-product/${productId}`);
  };

  const filteredProducts = products.filter(product =>
    !showAvailableOnly || product.minimum_selling_quantity > 100
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-4xl font-bold text-indigo-600">All Products</h1>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setShowAvailableOnly(prev => !prev)}
            className={`px-4 py-2 rounded-md font-semibold ${
              showAvailableOnly
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700'
            } hover:shadow-md transition`}
          >
            {showAvailableOnly ? 'Show All Products' : 'Show Available Products'}
          </button>

          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="card">Card View</option>
            <option value="table">Table View</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : viewMode === 'card' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div
              key={product._id}
              className="bg-white rounded-lg shadow-md p-5 hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-contain rounded-md mb-4"
              />
              <h2 className="text-xl font-semibold text-purple-700 mb-1">{product.name}</h2>
              <p className="text-gray-600"><span className="font-medium">Brand:</span> {product.brand}</p>
              <p className="text-gray-600"><span className="font-medium">Category:</span> {product.category}</p>
              <p className="text-gray-600"><span className="font-medium">Rating:</span> {product.rating} / 5</p>
              <p className="text-gray-600"><span className="font-medium">Quantity:</span> {product.main_quantity}</p>
              <p className="text-gray-600"><span className="font-medium">Minimum Selling Quantity:</span> {product.minimum_selling_quantity}</p>

              <button
                onClick={() => handleUpdate(product._id)}
                className="mt-4 w-full bg-indigo-600 text-white font-semibold py-2 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Update
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-md">
            <thead className="bg-indigo-100 text-indigo-700">
              <tr>
                <th className="px-4 py-2 text-left">Image</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Brand</th>
                <th className="px-4 py-2 text-left">Category</th>
                <th className="px-4 py-2 text-left">Rating</th>
                <th className="px-4 py-2 text-left">Quantity</th>
                <th className="px-4 py-2 text-left">Min Qty</th>
                <th className="px-4 py-2 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product._id} className="border-t">
                  <td className="px-4 py-2">
                    <img src={product.image} alt={product.name} className="w-20 h-16 object-contain" />
                  </td>
                  <td className="px-4 py-2">{product.name}</td>
                  <td className="px-4 py-2">{product.brand}</td>
                  <td className="px-4 py-2">{product.category}</td>
                  <td className="px-4 py-2">{product.rating}</td>
                  <td className="px-4 py-2">{product.main_quantity}</td>
                  <td className="px-4 py-2">{product.minimum_selling_quantity}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleUpdate(product._id)}
                      className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Allproducts;
