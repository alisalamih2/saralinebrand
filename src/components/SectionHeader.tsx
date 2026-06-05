import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface SectionHeaderProps {
  overline?: string;
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeader({
  overline,
  title,
  subtitle,
  action,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex items-end ${centered ? 'justify-center' : 'justify-between'} ${action ? 'flex-wrap gap-4' : ''}`}>
        <div className={centered ? 'w-full' : ''}>
          {overline && (
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#C6A77B] mb-4 block">
              {overline}
            </span>
          )}
          <h2
            className={`font-display font-medium text-[#171717] ${
              light ? 'text-white' : ''
            }`}
            style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.2 }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-4 text-lg leading-relaxed max-w-xl ${
                centered ? 'mx-auto' : ''
              } ${light ? 'text-white/80' : 'text-[#9B938A]'}`}
            >
              {subtitle}
            </p>
          )}
        </div>
        {action && (
          <Link
            to={action.href}
            className="flex items-center gap-2 text-sm text-[#C6A77B] hover:underline shrink-0"
          >
            {action.label}
            <ArrowLeft size={14} />
          </Link>
        )}
      </div>
    </div>
  );
}
