import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: 'inset(100% 0 0 0)' },
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 1.2,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
        gsap.fromTo(
          imageRef.current.querySelector('img'),
          { scale: 1.4, y: '-15%' },
          {
            scale: 1,
            y: '0%',
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Title
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Subtitle
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // CTA
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: 0.4,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[85vh] max-h-[900px] bg-[#FAF8F6] overflow-hidden"
    >
      <div className="container-saraline h-full flex flex-col lg:flex-row items-center py-20 lg:py-0 pt-24 lg:pt-0">
        {/* Text */}
        <div className="w-full lg:w-[45%] z-10 flex flex-col justify-center py-8 lg:py-0">
          <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#C6A77B] mb-5">
            تشكيلة جديدة 2025
          </span>
          <h1
            ref={titleRef}
            className="font-display font-medium text-[#171717] max-w-[520px]"
            style={{ fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1.1 }}
          >
            اكتشفي أناقة لا تُضاهى
          </h1>
          <p
            ref={subtitleRef}
            className="mt-6 text-lg text-[#9B938A] max-w-[440px] leading-relaxed"
          >
            مجوهرات وإكسسوارات فاخرة مصممة بلمسة عصرية تناسب ذوقكِ الرفيع.
            استثمري في جمالكِ مع تشكيلتنا الحصرية.
          </p>
          <div ref={ctaRef} className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/shop" className="btn-primary">
              تسوقي الآن
            </Link>
            <Link
              to="/collections"
              className="flex items-center gap-2 text-[#C6A77B] hover:underline font-medium"
            >
              اكتشفي المجموعة
              <ArrowLeft size={16} />
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="w-full lg:w-[55%] h-full flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
          <div
            ref={imageRef}
            className="relative w-full max-w-[600px] lg:max-w-none lg:h-[85vh] overflow-hidden rounded-2xl lg:rounded-none"
            style={{ clipPath: 'inset(100% 0 0 0)' }}
          >
            <img
              src="/assets/hero-main.jpg"
              alt="Saraline luxury jewelry collection"
              className="w-full h-full object-cover"
              style={{ minHeight: '400px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
