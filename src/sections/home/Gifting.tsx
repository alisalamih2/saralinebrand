import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'تغليف فاخر مجاني',
  'بطاقة تهنئة مخصصة',
  'توصيل سريع لكل المدن',
];

export default function Gifting() {
  const sectionRef = useRef<HTMLElement>(null);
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
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Text content
      gsap.fromTo(
        '.gift-text > *',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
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
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div
              ref={imageRef}
              className="overflow-hidden rounded-xl max-w-[540px] mx-auto"
              style={{ clipPath: 'inset(100% 0 0 0)' }}
            >
              <img
                src="/assets/gifting-lifestyle.jpg"
                alt="تجربة الهدايا الفاخرة"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2 gift-text">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#C6A77B] block mb-4">
              هدية مثالية
            </span>
            <h2
              className="font-display font-medium text-[#171717]"
              style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.2 }}
            >
              دلّلي من تحبين بأفضل الهدايا
            </h2>
            <p className="mt-5 text-lg text-[#9B938A] leading-relaxed">
              اختاري من تشكيلتنا الواسعة من الأطقم والهدايا الفاخرة.
              كل طلبية تصل مغلّفة بعناية في صندوق هدايا أنيق مع بطاقة تهنئة مخصصة.
            </p>
            <ul className="mt-6 space-y-3">
              {features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3 text-[#171717]">
                  <CheckCircle size={20} className="text-[#C6A77B] shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link to="/shop?category=sets" className="btn-primary mt-8 inline-flex">
              تصفّحي هدايانا
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
