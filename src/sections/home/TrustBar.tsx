import { Award, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const badges = [
  { icon: Award, text: 'جودة ممتازة ومكفولة' },
  { icon: Truck, text: 'توصيل سريع وآمن' },
  { icon: ShieldCheck, text: 'دفع آمن 100%' },
  { icon: Headphones, text: 'دعم عملاء متميز' },
];

export default function TrustBar() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
      gsap.fromTo(
        '.trust-badge',
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="bg-[#E7D7C9] py-6">
      <div className="container-saraline">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <div
              key={i}
              className="trust-badge flex items-center justify-center gap-3 text-center"
            >
              <badge.icon size={24} className="text-[#C6A77B] shrink-0" />
              <span className="text-sm font-medium text-[#171717]">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
