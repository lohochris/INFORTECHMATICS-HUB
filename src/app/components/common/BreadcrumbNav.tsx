import React from 'react';
import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function BreadcrumbNav({ items, className = '' }: BreadcrumbNavProps) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-6 ${className}`}>
      <ol className="flex items-center flex-wrap gap-2 text-sm font-medium text-slate-500">
        <li>
          <Link to="/" className="hover:text-emerald-700 transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              </li>
              <li>
                {item.href && !isLast ? (
                  <Link to={item.href} className="hover:text-emerald-700 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className={`truncate max-w-[200px] sm:max-w-none ${isLast ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                    {item.label}
                  </span>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
