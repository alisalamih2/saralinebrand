import { Link } from 'react-router-dom';
import { useState } from 'react';

const articles = [
  {
    id: 1,
    title: 'كيف تختارين الإكسسوار المناسب لوجهكِ',
    excerpt: 'دليل شامل لاختيار الإكسسوارات التي تبرز جمال ملامحكِ وتناسب شكل وجهكِ.',
    category: 'نصائح',
    date: '2025-05-20',
    image: '/assets/blog-fashion.jpg',
  },
  {
    id: 2,
    title: 'أحدث صيحات المجوهرات لصيف 2025',
    excerpt: 'اكتشفي أبرز الترندات التي ستسيطر على عالم المجوهرات هذا الموسم.',
    category: 'موضة',
    date: '2025-05-15',
    image: '/assets/blog-tips.jpg',
  },
  {
    id: 3,
    title: 'دليل العناية بالمجوهرات الذهبية',
    excerpt: 'نصائح عملية للحفاظ على لمعان مجوهراتكِ الذهبية لسنوات طويلة.',
    category: 'نصائح',
    date: '2025-05-10',
    image: '/assets/blog-accessories.jpg',
  },
  {
    id: 4,
    title: 'كيف تنسقين الساعة مع إطلالتكِ',
    excerpt: 'أفكار مبتكرة لاختيار الساعة المثالية وتنسيقها مع مختلف الإطلالات.',
    category: 'موضة',
    date: '2025-05-05',
    image: '/assets/about-story-2.jpg',
  },
  {
    id: 5,
    title: 'أفضل الهدايا لمن تحبين',
    excerpt: 'اقتراحات مميزة لهدايا تناسب جميع المناسبات والأذواق.',
    category: 'إكسسوارات',
    date: '2025-04-28',
    image: '/assets/category-sets.jpg',
  },
  {
    id: 6,
    title: 'تاريخ صناعة المجوهرات في فلسطين',
    excerpt: 'رحلة عبر الزمن لاكتشاف إرث صناعة المجوهرات الفلسطينية العريقة.',
    category: 'إكسسوارات',
    date: '2025-04-20',
    image: '/assets/about-story-1.jpg',
  },
];

const categories = ['الكل', 'موضة', 'نصائح', 'إكسسوارات'];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const filtered = activeCategory === 'الكل' ? articles : articles.filter((a) => a.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF8F6] pt-[72px]">
      <div className="container-saraline py-16">
        <h1 className="font-display text-4xl font-medium text-[#171717] text-center">المدونة</h1>
        <p className="text-[#9B938A] text-center mt-2">آخر الأخبار والنصائح من عالم الموضة</p>

        {/* Category filter */}
        <div className="flex items-center justify-center gap-3 mt-8 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#C6A77B] text-white'
                  : 'bg-white text-[#9B938A] border border-[#F0EBE6] hover:border-[#C6A77B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filtered.map((article) => (
            <article key={article.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
              </div>
              <div className="p-5">
                <span className="text-xs text-[#C6A77B] font-medium bg-[rgba(198,167,123,0.1)] px-2 py-0.5 rounded-full">{article.category}</span>
                <h3 className="font-display font-medium text-[#171717] mt-3 text-lg line-clamp-2">{article.title}</h3>
                <p className="text-sm text-[#9B938A] mt-2 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-[#9B938A]">{article.date}</span>
                  <span className="text-sm text-[#C6A77B] font-medium">اقرأي المزيد</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
