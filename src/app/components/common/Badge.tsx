import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'emerald' | 'dark' | 'outline' | 'slate';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  icon,
  variant = 'emerald',
  size = 'md',
  className = '',
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center gap-1.5 rounded-full font-medium transition-colors shadow-sm';
  
  const sizeStyles =
    size === 'sm'
      ? 'px-2 py-0.5 text-[10px] sm:text-xs'
      : 'px-3 py-1 text-xs font-bold';

  const variantStyles = {
    emerald: 'bg-emerald-50 text-[#0B5D34] border border-emerald-200',
    dark: 'bg-[#0D1B2A] text-emerald-400 border border-emerald-900 font-mono',
    slate: 'bg-slate-100 text-slate-800 border border-slate-200',
    outline: 'bg-white text-slate-700 border border-slate-300',
  };

  return (
    <span className={`${baseStyles} ${sizeStyles} ${variantStyles[variant]} ${className}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
}
