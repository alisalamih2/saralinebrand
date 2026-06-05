import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import ProductCard from '@/components/ProductCard';
import { useCatalogStore } from '@/stores/useCatalogStore';
import { useThemeStore } from '@/stores/useThemeStore';

gsap.registerPlugin(ScrollTrigger);

export default function BestSellers() {
  const sectionRef = useRef<HTMLElement>(null);
  const bsConfig = useThemeStore((s) => s.bestsellers);
  const products = useCatalogStore((s) => s.products)
    .filter((p) => p.isBestSeller)
    .slice(0, bsConfig.count || 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.best-card',
        { y: 20 },
        {
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding bg-[#FAF8F6]">
      <div className="container-saraline">
        <SectionHeader
          title={bsConfig.title}
          subtitle={bsConfig.subtitle}
          action={{ label: 'عرض الكل', href: '/shop?sort=bestseller' }}
          centered={false}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <div key={product.id} className="best-card">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

