import React from 'react';
import Banner from '../../components/Banner/Banner';

import MarketplaceIntro from '../../components/MarketplaceIntro/MarketplaceIntro';
import GlobyStats from '../../components/GlobyStats/GlobyStats';
import Productcategory from '../../components/Productcategory/Productcategory';

const Home = () => {
    return (
        <div>
           <Banner></Banner>
           <Productcategory></Productcategory>
           <MarketplaceIntro></MarketplaceIntro>
           <GlobyStats></GlobyStats>
        </div>
    );
};

export default Home;