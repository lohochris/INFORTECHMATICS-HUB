import React from 'react';

export interface PageHeroCardProps {
  eyebrow?: React.ReactNode;
  eyebrowIcon?: React.ReactNode;
  badge?: React.ReactNode;
  badgeIcon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function PageHeroCard({
  eyebrow,
  eyebrowIcon,
  badge,
  badgeIcon,
  title,
  description,
  children,
  className = '',
}: PageHeroCardProps) {
  return (
    <div
      className={`rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 md:p-10 shadow-sm mb-8 relative overflow-hidden ${className}`}
    >
      {/* Background Soft Emerald Glow Accent */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Badges / Eyebrow Header Row */}
      {(eyebrow || badge) && (
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200/60 shadow-xs">
              {eyebrowIcon}
              <span>{eyebrow}</span>
            </span>
          )}

          {badge && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D1B2A] text-emerald-400 text-xs font-mono font-bold rounded-full border border-emerald-900 shadow-xs">
              {badgeIcon}
              <span>{badge}</span>
            </span>
          )}
        </div>
      )}

      {/* Main H1 Title */}
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight">
        {title}
      </h1>

      {/* Description Paragraph Lead */}
      {description && (
        <p className="text-base md:text-lg text-slate-600 font-normal leading-relaxed max-w-4xl">
          {description}
        </p>
      )}

      {/* Optional Children / Actions */}
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
