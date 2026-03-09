
import Slider from '../components/Slider';
import PromoBanner from '../components/PromoBanner';
import OurCategories from '../components/OurCategories';
import DealsBanner from '../components/DealsBanner';
import FeaturedProduct from '../components/FeaturedProduct';
import NewsLetter from '../components/NewsLetter';


export default function HomeScreen() {
  return (
    <>
    <Slider/>
    <PromoBanner/>
    <OurCategories/>
    <DealsBanner/>
    <FeaturedProduct/>
    <NewsLetter/>
    </>
  );
}

