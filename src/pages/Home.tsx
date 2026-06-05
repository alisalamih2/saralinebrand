import Hero from '@/sections/home/Hero';
import TrustBar from '@/sections/home/TrustBar';
import Categories from '@/sections/home/Categories';
import BestSellers from '@/sections/home/BestSellers';
import NewArrivals from '@/sections/home/NewArrivals';
import FeaturedCollection from '@/sections/home/FeaturedCollection';
import Gifting from '@/sections/home/Gifting';
import Instagram from '@/sections/home/Instagram';
import Newsletter from '@/sections/home/Newsletter';
import { useThemeStore } from '@/stores/useThemeStore';

export default function Home() {
  const sections = useThemeStore((s) => s.sections);

  const renderSection = (id: string) => {
    switch (id) {
      case 'hero':
        return <Hero key="hero" />;
      case 'trust':
        return <TrustBar key="trust" />;
      case 'categories':
        return <Categories key="categories" />;
      case 'bestsellers':
        return <BestSellers key="bestsellers" />;
      case 'newarrivals':
        return <NewArrivals key="newarrivals" />;
      case 'collection':
        return <FeaturedCollection key="collection" />;
      case 'gifting':
        return <Gifting key="gifting" />;
      case 'instagram':
        return <Instagram key="instagram" />;
      case 'newsletter':
        return <Newsletter key="newsletter" />;
      default:
        return null;
    }
  };

  return (
    <>
      {sections
        .filter((sec) => sec.visible && sec.id !== 'header' && sec.id !== 'footer')
        .map((sec) => renderSection(sec.id))}
    </>
  );
}

