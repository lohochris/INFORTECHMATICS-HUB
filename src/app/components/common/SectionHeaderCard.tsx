import React from 'react';

export interface SectionHeaderCardProps {
  title: React.ReactNode;
  icon?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  headingLevel?: 'h2' | 'h3';
  variant?: 'white' | 'dark' | 'gray';
  className?: string;
}

export function SectionHeaderCard({
  title,
  icon,
  subtitle,
  children,
  headingLevel = 'h2',
  variant = 'white',
  className = '',
}: SectionHeaderCardProps) {
  const Component = headingLevel;

  const containerStyles =
    variant === 'dark'
      ? 'bg-gradient-to-br from-[#0D1B2A] to-[#152a42] text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-md'
      : variant === 'gray'
      ? 'bg-slate-50 border border-slate-200/80 rounded-2xl p-6 sm:p-8 shadow-xs'
      : 'rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm';

  const titleStyles =
    variant === 'dark'
      ? 'text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-3 mb-4'
      : 'text-xl md:text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-3 mb-4';

  const iconElement = icon ? (
    React.isValidElement(icon) ? (
      React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
        className: `w-5 h-5 shrink-0 ${variant === 'dark' ? 'text-emerald-400' : 'text-emerald-700'} ${(icon.props as { className?: string })?.className || ''}`,
      })
    ) : (
      icon
    )
  ) : null;

  return (
    <div className={`${containerStyles} ${className}`}>
      <Component className={titleStyles}>
        {iconElement}
        <span>{title}</span>
      </Component>

      {subtitle && (
        <p className={`text-sm leading-relaxed mb-6 ${variant === 'dark' ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}
