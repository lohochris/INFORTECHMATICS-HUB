import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Menu, X, ArrowRight, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { AboutMegaMenu, ABOUT_MEGA_MENU_DATA } from '../navigation/AboutMegaMenu';
import { ServicesMegaMenu, SERVICES_MEGA_MENU_DATA } from '../navigation/ServicesMegaMenu';
import { TechnologiesMegaMenu, TECHNOLOGIES_MEGA_MENU_DATA } from '../navigation/TechnologiesMegaMenu';
import { PlatformsArchitectureMegaMenu, PLATFORMS_ARCHITECTURE_DATA } from '../navigation/PlatformsArchitectureMegaMenu';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileAboutExpanded, setIsMobileAboutExpanded] = useState(false);
  const [isMobileServicesExpanded, setIsMobileServicesExpanded] = useState(false);
  const [isMobileTechExpanded, setIsMobileTechExpanded] = useState(false);
  const [isMobilePlatformsExpanded, setIsMobilePlatformsExpanded] = useState(false);

  const [activeMegaMenu, setActiveMegaMenu] = useState<'about' | 'services' | 'technologies' | 'platforms' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mega menus on route change
  useEffect(() => {
    setActiveMegaMenu(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleMouseEnter = (menu: 'about' | 'services' | 'technologies' | 'platforms') => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveMegaMenu(menu);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
    }, 200);
  };

  const handleGeneralContact = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);

    if (location.pathname === '/') {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    if (location.pathname === '/contact' && !location.search.includes('mode=audit')) {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    navigate('/contact');
  };

  const handleAuditContact = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsMobileMenuOpen(false);
    setActiveMegaMenu(null);

    navigate('/contact?mode=audit');
    setTimeout(() => {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/80 py-3'
          : 'bg-white border-b border-gray-200 py-4'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo Brand Component */}
          <Link
            to="/"
            onClick={() => {
              setIsMobileMenuOpen(false);
              setActiveMegaMenu(null);
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="cursor-pointer"
          >
            <BrandLogo size="md" variant="light" />
          </Link>

          {/* Desktop Navigation Links (>= 768px) */}
          <div className="hidden md:flex items-center gap-6">
            {/* "Services" Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('services')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                aria-expanded={activeMegaMenu === 'services'}
                aria-label="Toggle Services Menu"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'services' ? null : 'services')
                }
                className={`text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1 py-2 ${
                  activeMegaMenu === 'services' || location.pathname.startsWith('/services')
                    ? 'text-[#0B5D34]'
                    : 'text-[#0D1B2A] hover:text-[#0B5D34]'
                }`}
              >
                <span>Services</span>
                {activeMegaMenu === 'services' ? (
                  <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* "Technologies" Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('technologies')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                aria-expanded={activeMegaMenu === 'technologies'}
                aria-label="Toggle Technologies Menu"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'technologies' ? null : 'technologies')
                }
                className={`text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1 py-2 ${
                  activeMegaMenu === 'technologies' || location.pathname.startsWith('/technologies')
                    ? 'text-[#0B5D34]'
                    : 'text-[#0D1B2A] hover:text-[#0B5D34]'
                }`}
              >
                <span>Technologies</span>
                {activeMegaMenu === 'technologies' ? (
                  <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* "Platforms & Architecture" Unified Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('platforms')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                aria-expanded={activeMegaMenu === 'platforms'}
                aria-label="Toggle Platforms and Architecture Menu"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'platforms' ? null : 'platforms')
                }
                className={`text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1 py-2 ${
                  activeMegaMenu === 'platforms' ||
                  location.pathname.startsWith('/architecture') ||
                  location.pathname.startsWith('/methodology') ||
                  location.pathname === '/platforms'
                    ? 'text-[#0B5D34]'
                    : 'text-[#0D1B2A] hover:text-[#0B5D34]'
                }`}
              >
                <span>Platforms &amp; Architecture</span>
                {activeMegaMenu === 'platforms' ? (
                  <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* "About" Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('about')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                aria-expanded={activeMegaMenu === 'about'}
                aria-label="Toggle About Menu"
                onClick={() =>
                  setActiveMegaMenu(activeMegaMenu === 'about' ? null : 'about')
                }
                className={`text-sm font-semibold transition-colors cursor-pointer flex items-center gap-1 py-2 ${
                  activeMegaMenu === 'about' || location.pathname.startsWith('/about')
                    ? 'text-[#0B5D34]'
                    : 'text-[#0D1B2A] hover:text-[#0B5D34]'
                }`}
              >
                <span>About</span>
                {activeMegaMenu === 'about' ? (
                  <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* "Contact Us" Link */}
            <button
              onClick={handleGeneralContact}
              className={`text-sm font-semibold transition-colors cursor-pointer ${
                location.pathname === '/contact' && !location.search.includes('mode=audit')
                  ? 'text-[#0B5D34]'
                  : 'text-[#0D1B2A] hover:text-[#0B5D34]'
              }`}
            >
              Contact Us
            </button>

            {/* High-converting primary CTA */}
            <button
              onClick={handleAuditContact}
              className="px-5 py-2.5 bg-[#0B5D34] hover:bg-[#074224] text-white text-sm font-bold rounded-lg transition-all duration-200 cursor-pointer shadow-md hover:shadow-lg flex items-center gap-2 group"
            >
              <span>Book Feasibility Audit</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Toggle Button (< 768px) */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-[#0D1B2A] hover:bg-gray-100 focus:outline-none transition-colors cursor-pointer"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-[#C0392B]" />
              ) : (
                <Menu className="w-6 h-6 text-[#0B5D34]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Full-Width Mega-Menu Overlays */}
      <div
        onMouseEnter={() =>
          activeMegaMenu && handleMouseEnter(activeMegaMenu)
        }
        onMouseLeave={handleMouseLeave}
      >
        <ServicesMegaMenu
          isOpen={activeMegaMenu === 'services'}
          onClose={() => setActiveMegaMenu(null)}
        />
        <TechnologiesMegaMenu
          isOpen={activeMegaMenu === 'technologies'}
          onClose={() => setActiveMegaMenu(null)}
        />
        <PlatformsArchitectureMegaMenu
          isOpen={activeMegaMenu === 'platforms'}
          onClose={() => setActiveMegaMenu(null)}
        />
        <AboutMegaMenu
          isOpen={activeMegaMenu === 'about'}
          onClose={() => setActiveMegaMenu(null)}
        />
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-xl max-h-[80vh] overflow-y-auto custom-scrollbar overscroll-contain animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {/* Mobile Accordion for "Services" */}
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
              <button
                onClick={() => setIsMobileServicesExpanded(!isMobileServicesExpanded)}
                className="w-full px-4 py-3 text-base font-semibold text-[#0D1B2A] hover:text-[#0B5D34] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>Services</span>
                  <span className="text-xs font-mono text-[#0B5D34] bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    6 Pillars
                  </span>
                </span>
                {isMobileServicesExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>

              {isMobileServicesExpanded && (
                <div className="px-4 pb-4 pt-1 bg-white space-y-4 border-t border-gray-100">
                  {SERVICES_MEGA_MENU_DATA.map((pillar) => (
                    <div key={pillar.title} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B5D34] pt-1">
                        {pillar.icon}
                        <span>{pillar.title}</span>
                      </div>
                      <div className="pl-3 border-l-2 border-emerald-200 space-y-1">
                        {pillar.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs font-medium text-[#0D1B2A] hover:text-[#0B5D34] py-1 transition-colors"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Accordion for "Technologies" */}
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
              <button
                onClick={() => setIsMobileTechExpanded(!isMobileTechExpanded)}
                className="w-full px-4 py-3 text-base font-semibold text-[#0D1B2A] hover:text-[#0B5D34] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>Technologies</span>
                  <span className="text-xs font-mono text-[#0B5D34] bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    4 Categories
                  </span>
                </span>
                {isMobileTechExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>

              {isMobileTechExpanded && (
                <div className="px-4 pb-4 pt-1 bg-white space-y-4 border-t border-gray-100">
                  {TECHNOLOGIES_MEGA_MENU_DATA.map((cat) => (
                    <div key={cat.title} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B5D34] pt-1">
                        {cat.icon}
                        <span>{cat.title}</span>
                      </div>
                      <div className="pl-3 border-l-2 border-emerald-200 space-y-1">
                        {cat.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs font-medium text-[#0D1B2A] hover:text-[#0B5D34] py-1 transition-colors"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Accordion for "Platforms & Architecture" */}
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
              <button
                onClick={() => setIsMobilePlatformsExpanded(!isMobilePlatformsExpanded)}
                className="w-full px-4 py-3 text-base font-semibold text-[#0D1B2A] hover:text-[#0B5D34] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>Platforms &amp; Architecture</span>
                  <span className="text-xs font-mono text-[#0B5D34] bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    8 Live Systems
                  </span>
                </span>
                {isMobilePlatformsExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>

              {isMobilePlatformsExpanded && (
                <div className="px-4 pb-4 pt-1 bg-white space-y-4 border-t border-gray-100">
                  {PLATFORMS_ARCHITECTURE_DATA.map((sec) => (
                    <div key={sec.title} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B5D34] pt-1">
                        {sec.icon}
                        <span>{sec.title}</span>
                      </div>
                      <div className="pl-3 border-l-2 border-emerald-200 space-y-1">
                        {sec.items.map((item, idx) => (
                          item.isExternal ? (
                            <a
                              key={idx}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-xs font-medium text-[#0D1B2A] hover:text-[#0B5D34] py-1 transition-colors"
                            >
                              {item.title} ↗
                            </a>
                          ) : (
                            <Link
                              key={idx}
                              to={item.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-xs font-medium text-[#0D1B2A] hover:text-[#0B5D34] py-1 transition-colors"
                            >
                              {item.title}
                            </Link>
                          )
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Accordion for "About" */}
            <div className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50/50">
              <button
                onClick={() => setIsMobileAboutExpanded(!isMobileAboutExpanded)}
                className="w-full px-4 py-3 text-base font-semibold text-[#0D1B2A] hover:text-[#0B5D34] flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <span>About</span>
                  <span className="text-xs font-mono text-[#0B5D34] bg-emerald-100 px-2 py-0.5 rounded-full font-bold">
                    CAMA BN: 8545618
                  </span>
                </span>
                {isMobileAboutExpanded ? (
                  <ChevronUp className="w-5 h-5 text-[#0B5D34]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>

              {isMobileAboutExpanded && (
                <div className="px-4 pb-4 pt-1 bg-white space-y-4 border-t border-gray-100">
                  <div className="bg-[#0D1B2A] text-white p-3.5 rounded-lg text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-400 font-bold mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>INFORTECHMATICS HUB</span>
                    </div>
                    <p className="text-[11px] text-gray-300 mb-2">
                      Registered CAMA Enterprise (BN: 8545618)
                    </p>
                    <Link
                      to="/about/cac-certification"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-[#0B5D34] px-2.5 py-1 rounded"
                    >
                      <span>Explore CAC Credentials</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  {ABOUT_MEGA_MENU_DATA.map((cat) => (
                    <div key={cat.title} className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B5D34] pt-1">
                        {cat.icon}
                        <span>{cat.title}</span>
                      </div>
                      <div className="pl-3 border-l-2 border-emerald-200 space-y-1">
                        {cat.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs font-medium text-[#0D1B2A] hover:text-[#0B5D34] py-1 transition-colors"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile "Contact Us" */}
            <button
              onClick={handleGeneralContact}
              className="w-full text-left px-4 py-3 text-base font-semibold text-[#0D1B2A] hover:text-[#0B5D34] hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between cursor-pointer"
            >
              <span>Contact Us</span>
              <span className="text-xs text-gray-400">#</span>
            </button>

            {/* Mobile "Book Feasibility Audit" */}
            <div className="pt-2">
              <button
                onClick={handleAuditContact}
                className="w-full px-5 py-3.5 bg-[#0B5D34] hover:bg-[#074224] text-white text-base font-bold rounded-lg transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Feasibility Audit</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}