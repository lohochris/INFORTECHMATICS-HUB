import React from 'react';
import { CategoryLabel } from './CategoryLabel';

export interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  title: React.ReactNode;
  titleIcon?: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  titleIcon,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left';

  return (
    <div className={`flex flex-col mb-10 max-w-3xl ${alignClasses} ${className}`}>
      {eyebrow && (
        <div className="mb-3">
          <CategoryLabel icon={eyebrowIcon}>{eyebrow}</CategoryLabel>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight flex items-center gap-2 mb-4 leading-tight">
        {titleIcon}
        <span>{title}</span>
      </h2>

      {subtitle && (
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
