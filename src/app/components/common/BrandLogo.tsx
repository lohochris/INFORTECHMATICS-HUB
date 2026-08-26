import React from 'react';

export interface BrandLogoProps {
  /** Size variant for logo emblem and text */
  size?: 'sm' | 'md' | 'lg';
  /** Light (default) or Dark background context */
  variant?: 'light' | 'dark';
  /** Whether to render the accompanying text wordmark */
  showWordmark?: boolean;
  /** Optional container class overrides */
  className?: string;
}

export function BrandLogo({
  size = 'md',
  variant = 'light',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  // Responsive dimensions and typography based on size prop
  const config = {
    sm: {
      svgSize: 32,
      svgClass: 'w-7 h-7 sm:w-8 sm:h-8',
      strokeWidthOuter: 3.5,
      strokeWidthInner: 2.5,
      monogramWidth: 5,
      wordmarkClass: 'text-xs sm:text-sm font-extrabold tracking-tight',
      submarkClass: 'hidden xs:block text-[8px] tracking-widest font-semibold',
      gapClass: 'gap-1.5 sm:gap-2',
    },
    md: {
      svgSize: 42,
      svgClass: 'w-8 h-8 sm:w-10 sm:h-10 md:w-[42px] md:h-[42px]',
      strokeWidthOuter: 4,
      strokeWidthInner: 3,
      monogramWidth: 6,
      wordmarkClass: 'text-xs sm:text-base md:text-lg font-extrabold tracking-tight',
      submarkClass: 'hidden sm:block text-[8px] sm:text-[9px] tracking-widest font-semibold',
      gapClass: 'gap-2 sm:gap-2.5',
    },
    lg: {
      svgSize: 54,
      svgClass: 'w-10 h-10 sm:w-12 sm:h-12 md:w-[54px] md:h-[54px]',
      strokeWidthOuter: 4.5,
      strokeWidthInner: 3.5,
      monogramWidth: 7,
      wordmarkClass: 'text-sm sm:text-xl md:text-2xl font-extrabold tracking-tight',
      submarkClass: 'hidden sm:block text-[9px] sm:text-[10px] tracking-widest font-semibold',
      gapClass: 'gap-2.5 sm:gap-3',
    },
  };

  const current = config[size] || config.md;
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center ${current.gapClass} ${className} group cursor-pointer shrink min-w-0`}>
      {/* SVG Dual-Ring Emblem */}
      <svg
        width={current.svgSize}
        height={current.svgSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${current.svgClass} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        aria-label="INFORTECHMATICS HUB Logo"
      >
        {/* Outer Ring - Primary Green (#0B5D34) */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="#0B5D34"
          strokeWidth={current.strokeWidthOuter}
          strokeDasharray="280"
          strokeDashoffset="18"
          className="opacity-95"
        />

        {/* Inner Ring - Accent Red (#C0392B) */}
        <circle
          cx="50"
          cy="50"
          r="37"
          stroke="#C0392B"
          strokeWidth={current.strokeWidthInner}
          strokeDasharray="235"
          strokeDashoffset="35"
          className="opacity-95"
        />

        {/* Dynamic Swoosh Top Accent - Green */}
        <path
          d="M 12 50 A 38 38 0 0 1 50 12"
          stroke="#0B5D34"
          strokeWidth={current.strokeWidthInner}
          strokeLinecap="round"
        />

        {/* Dynamic Swoosh Bottom Accent - Red */}
        <path
          d="M 88 50 A 38 38 0 0 1 50 88"
          stroke="#C0392B"
          strokeWidth={current.strokeWidthInner}
          strokeLinecap="round"
        />

        {/* Monogram "I" - Deep Forest Green (#0B5D34) */}
        <path
          d="M 32 28 L 42 28 M 37 28 L 37 72 M 32 72 L 42 72"
          stroke="#0B5D34"
          strokeWidth={current.monogramWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Monogram "H" - Crimson Rust Red (#C0392B) */}
        <path
          d="M 52 28 L 52 72 M 52 50 L 68 50 M 68 28 L 68 72"
          stroke="#C0392B"
          strokeWidth={current.monogramWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Corporate Wordmark */}
      {showWordmark && (
        <div className="flex flex-col leading-none select-none min-w-0 truncate">
          <div className={`flex items-center gap-1 ${current.wordmarkClass} truncate`}>
            <span className={`${isDark ? 'text-white' : 'text-[#0B5D34]'} truncate`}>
              INFORTECHMATICS
            </span>
            <span className="text-[#C0392B] shrink-0">HUB</span>
          </div>
          <span
            className={`uppercase mt-0.5 ${current.submarkClass} ${
              isDark ? 'text-gray-300 opacity-90' : 'text-[#0D1B2A] opacity-75'
            }`}
          >
            Digital Systems
          </span>
        </div>
      )}
    </div>
  );
}
