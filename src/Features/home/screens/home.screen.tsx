import React from 'react'
import Slider from '../component/Slider';
import PromoBanner from '../component/PromoBanner';
import OurCategories from '../component/OurCategories';
import DealsBanner from '../component/DealsBanners';
import FeaturedProducts from '../component/FeaturedProducts';
import NewsLetter from '../component/NewsLetter';

export default function HomeScreen() {
  return(
      <>
<Slider/>
<PromoBanner/>
<OurCategories/>
<DealsBanner/>
<FeaturedProducts/>
<NewsLetter/>

    </>
  
);
}
