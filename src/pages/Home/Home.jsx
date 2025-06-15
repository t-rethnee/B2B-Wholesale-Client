import React, { useState, useEffect } from 'react';
import Banner from '../../components/Banner/Banner';
import MarketplaceIntro from '../../components/MarketplaceIntro/MarketplaceIntro';
import GlobyStats from '../../components/GlobyStats/GlobyStats';
import Productcategory from '../../components/Productcategory/Productcategory';
import LoadingSpinner from '../../components/LoadingSpinner';

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
     document.title = "Home | GlobexTrade";
    // Simulate loading for 2 seconds, or replace with actual data fetch
    const timer = setTimeout(() => setLoading(false), 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div>
      <Banner />
      <Productcategory />
      <MarketplaceIntro />
      <GlobyStats />
    </div>
  );
};

export default Home;
