import { Award, Truck, ShieldCheck, Headphones } from 'lucide-react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useThemeStore } from '@/stores/useThemeStore';

gsap.registerPlugin(ScrollTrigger);

export default function TrustBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trustConfig = useThemeStore((s) => s.trust);

  const badges = [
    { icon: Award, text: trustConfig.badge1 },
    { icon: Truck, text: trustConfig.badge2 },
    { icon: ShieldCheck, text: trustConfig.badge3 },
    { icon: Headphones, text: trustConfig.badge4 },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trust-badge',
        { y: 10 },
        {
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
    <div ref={sectionRef} className="py-6" style={{ backgroundColor: trustConfig.bg }}>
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

