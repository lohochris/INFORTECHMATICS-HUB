import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, X, ShieldCheck, ArrowRight, Building2, Cpu, Award, Users, Lightbulb, Newspaper } from 'lucide-react';

export interface MegaMenuItem {
  title: string;
  href: string;
  badge?: string;
}

export interface MegaMenuCategory {
  title: string;
  icon: React.ReactNode;
  items: MegaMenuItem[];
}

export const ABOUT_MEGA_MENU_DATA: MegaMenuCategory[] = [
  {
    title: 'Company',
    icon: <Building2 className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'About Company', href: '/about/company' },
      { title: 'Mission', href: '/about/mission' },
      { title: 'CAC Certification', href: '/about/cac-certification', badge: 'BN: 8545618' },
      { title: 'Leadership', href: '/about/leadership' },
      { title: 'Our Team', href: '/about/team' },
      { title: 'Portfolio', href: '/about/portfolio' },
      { title: 'Client Reviews', href: '/about/reviews' },
      { title: 'Partners', href: '/about/partners' },
      { title: 'Locations', href: '/about/locations' },
    ],
  },
  {
    title: 'Methods',
    icon: <Cpu className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'How to Start', href: '/about/how-to-start' },
      { title: 'Pricing', href: '/about/pricing' },
      { title: 'Project Management Office (PMO)', href: '/about/pmo' },
      { title: 'Architecture and Solution CoE', href: '/about/architecture-coe' },
      { title: 'Technology and Competency CoE', href: '/about/technology-coe' },
      { title: 'Approach to Software Development', href: '/about/software-approach' },
      { title: 'Approach to Security Management', href: '/about/security-approach' },
      { title: 'Technology Partnership', href: '/about/tech-partnership' },
      { title: 'Sustainability Policy', href: '/about/sustainability' },
    ],
  },
  {
    title: 'Recognition',
    icon: <Award className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Testimonials', href: '/about/testimonials' },
      { title: 'Awards', href: '/about/awards' },
    ],
  },
  {
    title: 'Join Us',
    icon: <Users className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Careers', href: '/about/careers' },
      { title: 'How We Hire', href: '/about/how-we-hire' },
      { title: 'Become Our Agent', href: '/about/become-agent' },
      { title: 'Referral Program', href: '/about/referral-program' },
    ],
  },
  {
    title: 'Thought Leadership',
    icon: <Lightbulb className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Conference Talks & Webinars', href: '/about/talks-webinars' },
      { title: 'Infortechmatics in Industry Media', href: '/about/media-coverage' },
      { title: 'Expert Interviews', href: '/about/expert-interviews' },
      { title: 'Infortechmatics Insights', href: '/about/insights' },
    ],
  },
  {
    title: 'News & Media',
    icon: <Newspaper className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'News', href: '/about/news' },
      { title: 'For Journalists', href: '/about/for-journalists' },
      { title: 'Our Experts for Media', href: '/about/experts-media' },
    ],
  },
];

interface AboutMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutMegaMenu({ isOpen, onClose }: AboutMegaMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div
      aria-label="About Corporate Mega Menu"
      role="region"
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-b border-gray-200 z-50 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 relative">
        {/* Close Button (✕) */}
        <button
          onClick={onClose}
          aria-label="Close About Mega Menu"
          className="absolute top-4 right-4 p-2 text-[#0D1B2A] hover:text-[#C0392B] hover:bg-gray-100 rounded-full transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Main Content Grid Box */}
        <div className="max-h-[75vh] overflow-y-auto overflow-x-hidden custom-scrollbar overscroll-contain pr-1 sm:pr-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pr-4 sm:pr-6">
            {/* Featured Corporate Left Banner */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#0D1B2A] to-[#152a42] text-white p-5 rounded-xl flex flex-col justify-between border border-gray-800 shadow-md">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B5D34] text-white text-xs font-bold rounded-full mb-3 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified CAMA Entity</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2 leading-tight">
                  INFORTECHMATICS HUB
                </h4>
                <p className="text-xs text-gray-300 mb-3 font-mono">
                  Registered CAMA Enterprise (BN: 8545618)
                </p>
                <p className="text-xs text-gray-300 leading-relaxed mb-4">
                  Engineering mathematically grounded, production-grade digital systems and high-resilience cloud architecture for modern enterprises.
                </p>
              </div>

              <Link
                to="/about/cac-certification"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#0B5D34] hover:bg-[#084828] px-3.5 py-2 rounded-lg transition-all shadow-md group cursor-pointer"
              >
                <span>Explore Corporate Credentials / CAC</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 6 Category Columns */}
            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
              {ABOUT_MEGA_MENU_DATA.map((col) => {
                const filteredItems = col.items.filter(
                  (item) =>
                    !normalizedQuery ||
                    item.title.toLowerCase().includes(normalizedQuery) ||
                    col.title.toLowerCase().includes(normalizedQuery)
                );

                if (normalizedQuery && filteredItems.length === 0) {
                  return null;
                }

                return (
                  <div key={col.title} className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1 border-b border-gray-100">
                      {col.icon}
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D34]">
                        {col.title}
                      </h5>
                    </div>

                    <ul className="space-y-1">
                      {filteredItems.map((item) => (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            onClick={onClose}
                            className="group flex items-start justify-between text-[12px] font-medium text-[#0D1B2A] hover:text-[#0B5D34] hover:bg-gray-50 px-1 py-1 rounded transition-colors"
                          >
                            <span className="leading-snug">{item.title}</span>
                            {item.badge && (
                              <span className="text-[8px] bg-emerald-100 text-[#0B5D34] font-bold px-1 py-0.5 rounded ml-1 whitespace-nowrap">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Mega-Menu Bar: Search Bar */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0D1B2A] w-full sm:w-auto">
            <Search className="w-4 h-4 text-[#0B5D34]" />
            <span>Find exactly what you need:</span>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search company, methods, awards..."
              className="w-full pl-9 pr-8 py-1.5 text-xs text-[#0D1B2A] bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D34] focus:border-transparent transition-all"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C0392B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
