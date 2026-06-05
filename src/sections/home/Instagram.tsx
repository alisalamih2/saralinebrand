import { useEffect, useRef } from 'react';
import { Instagram as InstagramIcon } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '@/components/SectionHeader';
import { useThemeStore } from '@/stores/useThemeStore';

gsap.registerPlugin(ScrollTrigger);

const images = [
  '/assets/insta-1.jpg',
  '/assets/insta-2.jpg',
  '/assets/insta-3.jpg',
  '/assets/insta-4.jpg',
  '/assets/insta-5.jpg',
  '/assets/insta-6.jpg',
];

export default function Instagram() {
  const sectionRef = useRef<HTMLElement>(null);
  const instaConfig = useThemeStore((s) => s.instagram);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.insta-photo',
        { y: 15 },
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

  const handleLink = `https://instagram.com/${(instaConfig.handle || 'Saraline_Pal').replace('@', '')}`;

  return (
    <section ref={sectionRef} className="section-padding bg-[#E7D7C9]">
      <div className="container-saraline">
        <SectionHeader
          overline={instaConfig.handle}
          title={instaConfig.title}
          subtitle={instaConfig.subtitle}
        />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
          {images.map((src, i) => (
            <a
              key={i}
              href={handleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="insta-photo group relative aspect-square overflow-hidden"
            >
              <img
                src={src}
                alt={`Saraline Instagram ${i + 1}`}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[rgba(23,23,23,0.4)] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <InstagramIcon size={24} className="text-white" />
              </div>
            </a>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href={handleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            تابعينا
          </a>
        </div>
      </div>
    </section>
  );
}

