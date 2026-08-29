import React from 'react';

interface CategoryLabelProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export function CategoryLabel({ children, icon, className = '' }: CategoryLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 text-xs sm:text-xs font-bold uppercase tracking-wider text-[#0B5D34] ${className}`}
    >
      {icon}
      <span>{children}</span>
    </div>
  );
}
