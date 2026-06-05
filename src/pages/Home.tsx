import Hero from '@/sections/home/Hero';
import TrustBar from '@/sections/home/TrustBar';
import Categories from '@/sections/home/Categories';
import BestSellers from '@/sections/home/BestSellers';
import NewArrivals from '@/sections/home/NewArrivals';
import FeaturedCollection from '@/sections/home/FeaturedCollection';
import Gifting from '@/sections/home/Gifting';
import Instagram from '@/sections/home/Instagram';
import Newsletter from '@/sections/home/Newsletter';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Categories />
      <BestSellers />
      <NewArrivals />
      <FeaturedCollection />
      <Gifting />
      <Instagram />
      <Newsletter />
    </>
  );
}
