import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { FaTags } from 'react-icons/fa';
import { IoIosArrowForward } from 'react-icons/io';
import { useNavigate } from 'react-router';
import LoadingSpinner from '../LoadingSpinner'; // import spinner

const Productcategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); // loading state
  const categoriesRef = useRef([]); // store data to persist
  const navigate = useNavigate();

  useEffect(() => {
    // document.title = "Categories | GlobexTrade";
    if (categoriesRef.current.length === 0) {
      setLoading(true);
      axios
        .get('https://b2b-wholesale-server.vercel.app/categories')
        .then((res) => {
          setCategories(res.data);
          categoriesRef.current = res.data; // save to ref
        })
        .catch((err) => console.error('Failed to fetch categories:', err))
        .finally(() => setLoading(false)); // stop loading
    } else {
      setCategories(categoriesRef.current); // reuse saved data
      setLoading(false);
    }
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/categories/${encodeURIComponent(category)}`);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-4xl font-bold text-center mb-10 text-blue-700">
        Product Categories
      </h2>

      {categories.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No categories found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <div
              key={index}
              onClick={() => handleCategoryClick(category)}
              className="bg-gradient-to-br from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 shadow-sm hover:shadow-xl rounded-2xl p-6 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FaTags className="text-blue-600 text-xl" />
                  <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-700">
                    {category}
                  </h3>
                </div>
                <IoIosArrowForward className="text-blue-600 text-xl group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Productcategory;
