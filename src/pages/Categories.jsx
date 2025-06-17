// src/pages/Categories.jsx
import { useEffect, useState } from 'react';
import Productcategory from '../components/Productcategory/Productcategory';
import LoadingSpinner from '../components/LoadingSpinner';

const Categories = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Categories | GlobexTrade';

    // Simulate loading for 1.5 seconds (or you could trigger actual data fetching)
    const timer = setTimeout(() => setLoading(false), 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <Productcategory />
    </div>
  );
};

export default Categories;
