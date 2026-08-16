'use client';

import Link from 'next/link';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'gold' | 'outline-gold' | 'navy' | 'white' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  target?: string;
}

export function Button({
  children,
  variant = 'gold',
  size = 'md',
  href,
  className = '',
  icon,
  iconPosition = 'right',
  target,
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg group active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2';

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs uppercase tracking-wider gap-1.5',
    md: 'px-6 py-3 text-sm tracking-wide gap-2',
    lg: 'px-8 py-4 text-base tracking-wide gap-2.5 font-semibold',
  }[size];

  const variantStyles = {
    gold: 'bg-gold-500 hover:bg-gold-600 text-white shadow-gold hover:shadow-gold-hover hover:-translate-y-0.5 border border-gold-400/30',
    'outline-gold':
      'border-2 border-gold-500 text-gold-600 hover:bg-gold-500 hover:text-white transition-colors duration-300',
    navy: 'bg-navy-900 hover:bg-navy-950 text-white shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 border border-navy-700/50',
    white:
      'bg-white hover:bg-gray-50 text-navy-900 shadow-premium hover:shadow-premium-hover hover:-translate-y-0.5 border border-gray-100',
    ghost:
      'bg-transparent hover:bg-black/5 text-navy-900 hover:text-gold-600 transition-colors',
  }[variant];

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-1">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </>
  );

  const classes = twMerge(clsx(baseStyles, sizeStyles, variantStyles, className));

  if (href) {
    return (
      <Link href={href} className={classes} target={target}>
        {content}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}
