import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { categories } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

export default function Categories() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.category-card',
        { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' },
        {
          opacity: 1,
          y: 0,
          clipPath: 'inset(0% 0 0 0)',
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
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
          overline="تصنيفاتنا"
          title="اختاري ما يناسبكِ"
          subtitle="تشكيلة متنوعة من الإكسسوارات والساعات والشنط بأجود الخامات"
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className={`category-card group relative overflow-hidden rounded-lg aspect-[4/5] ${
                cat.id === 'c1' ? 'md:col-span-1' : ''
              }`}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(23,23,23,0.6)] via-transparent to-transparent" />
              <div className="absolute bottom-0 right-0 left-0 p-5">
                <h3 className="text-white text-lg font-semibold group-hover:-translate-y-1 transition-transform duration-300">
                  {cat.name}
                </h3>
                {cat.subcategories.length > 0 && (
                  <p className="text-white/80 text-xs mt-1">
                    {cat.subcategories.map((s) => s.name).join(' · ')}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
