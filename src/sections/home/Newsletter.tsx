import { useState, useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore } from '@/stores/useUIStore';
import { useThemeStore } from '@/stores/useThemeStore';

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const addToast = useUIStore((s) => s.addToast);
  const newsConfig = useThemeStore((s) => s.newsletter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      addToast('تم الاشتراك بنجاح!');
      setEmail('');
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.newsletter-content > *',
        { y: 15 },
        {
          y: 0,
          duration: 0.6,
          stagger: 0.1,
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
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: newsConfig.bg }}>
      <div className="container-saraline">
        <div className="newsletter-content max-w-[560px] mx-auto text-center">
          <Mail size={40} className="text-[#C6A77B] mx-auto mb-5" />
          <h2
            className="font-display font-medium text-[#171717]"
            style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.2 }}
          >
            {newsConfig.title}
          </h2>
          <p className="mt-3 text-[#9B938A] leading-relaxed">
            {newsConfig.description}
          </p>
          <form
            onSubmit={handleSubmit}
            className="mt-7 flex flex-col sm:flex-row gap-0"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={newsConfig.placeholder}
              required
              className="flex-1 h-[52px] px-5 bg-white border-[1.5px] border-[#F0EBE6] rounded-full sm:rounded-l-none sm:rounded-r-full focus:border-[#C6A77B] focus:ring-[3px] focus:ring-[rgba(198,167,123,0.15)] outline-none transition-all text-[#171717] placeholder:text-[#9B938A]"
            />
            <button
              type="submit"
              className="h-[52px] px-7 bg-[#C6A77B] text-white font-medium rounded-full sm:rounded-r-none sm:rounded-l-full hover:bg-[#B8986A] transition-colors mt-2 sm:mt-0"
            >
              {newsConfig.btnText}
            </button>
          </form>
          <p className="mt-3 text-xs text-[#9B938A]">
            نحن نحترم خصوصيتكِ. لن نشارك بريدكِ مع أي طرف ثالث.
          </p>
        </div>
      </div>
    </section>
  );
}

