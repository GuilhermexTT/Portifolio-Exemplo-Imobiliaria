import { ReactNode } from 'react';
import { FadeUp } from '@/components/animations/FadeUp';

interface SectionHeadingProps {
  badge?: string;
  title: string | ReactNode;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';
  const alignClass = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  }[align];

  return (
    <div className={`flex flex-col max-w-3xl mb-12 sm:mb-16 ${alignClass} ${className}`}>
      {badge && (
        <FadeUp delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-50 border border-gold-300/60 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gold-700">
              {badge}
            </span>
          </div>
        </FadeUp>
      )}

      <FadeUp delay={0.2}>
        <h2
          className={`font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight ${
            isDark ? 'text-white' : 'text-navy-900'
          }`}
        >
          {title}
        </h2>
      </FadeUp>

      {subtitle && (
        <FadeUp delay={0.3}>
          <p
            className={`mt-4 text-base sm:text-lg leading-relaxed max-w-2xl ${
              isDark ? 'text-gray-300' : 'text-gray-600'
            }`}
          >
            {subtitle}
          </p>
        </FadeUp>
      )}
    </div>
  );
}
