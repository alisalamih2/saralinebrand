import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useThemeStore } from '@/stores/useThemeStore';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCollection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const collectionConfig = useThemeStore((s) => s.collection);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on background
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: 60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Content fade in
      gsap.fromTo(
        '.collection-content > *',
        { y: 15 },
        {
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[400px] md:h-[500px] overflow-hidden"
    >
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 -top-8 -bottom-8"
      >
        <img
          src={collectionConfig.image || "/assets/collection-banner.jpg"}
          alt={collectionConfig.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(23,23,23,0.35)] to-[rgba(23,23,23,0.55)]" />
      </div>

      {/* Content */}
      <div className="collection-content relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <span className="text-xs uppercase tracking-[0.15em] text-[#C6A77B] bg-[rgba(198,167,123,0.2)] backdrop-blur-sm px-4 py-1.5 rounded-full font-sans">
          {collectionConfig.subtitle}
        </span>
        <h2
          className="font-display font-medium text-white mt-4"
          style={{
            fontSize: 'clamp(32px, 4vw, 56px)',
            lineHeight: 1.15,
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
          }}
        >
          {collectionConfig.title}
        </h2>
        <p className="text-lg text-white/90 max-w-[520px] mt-4 leading-relaxed">
          {collectionConfig.description}
        </p>
        <Link
          to={collectionConfig.btnLink}
          className="mt-7 inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-medium border-2 border-white text-white hover:bg-white hover:text-[#171717] transition-all duration-300"
        >
          {collectionConfig.btnText}
        </Link>
      </div>
    </section>
  );
}

