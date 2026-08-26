import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { Menu, X, ArrowRight, ChevronDown, ChevronUp, Phone, Mail } from 'lucide-react';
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

  // Close mega menus and mobile drawer on route change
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

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-200/80 py-2.5 sm:py-3'
          : 'bg-white border-b border-gray-200 py-3 sm:py-4'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-3 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-12 gap-2 min-w-0">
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
            className="cursor-pointer shrink min-w-0"
          >
            <BrandLogo size="md" variant="light" />
          </Link>

          {/* Desktop Navigation Links (>= 768px) */}
          <div className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0">
            {/* Direct "Home" Link */}
            <Link
              to="/"
              onClick={() => {
                setActiveMegaMenu(null);
                if (location.pathname === '/') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className={`text-sm font-semibold transition-colors cursor-pointer py-2 ${
                location.pathname === '/' ? 'text-[#0B5D34]' : 'text-[#0D1B2A] hover:text-[#0B5D34]'
              }`}
            >
              Home
            </Link>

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

            {/* "Platforms & Architecture" Mega-Menu Trigger */}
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

            {/* Direct "Blog" Link */}
            <Link
              to="/about/insights"
              className={`text-sm font-semibold transition-colors cursor-pointer py-2 ${
                location.pathname === '/about/insights' || location.pathname === '/about/news'
                  ? 'text-[#0B5D34]'
                  : 'text-[#0D1B2A] hover:text-[#0B5D34]'
              }`}
            >
              Blog
            </Link>

            {/* Single Primary Contact Us CTA Button */}
            <button
              onClick={handleGeneralContact}
              className="px-4 py-2 bg-[#0B5D34] hover:bg-[#074224] text-white text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md flex items-center gap-1.5 group border border-emerald-700/20 shrink-0"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Right Controls (< 768px) */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            <button
              onClick={handleGeneralContact}
              className="hidden xs:inline-flex text-xs px-2.5 py-1.5 bg-[#0B5D34] hover:bg-[#074224] text-white font-medium rounded-md transition-all duration-200 cursor-pointer shadow-xs whitespace-nowrap shrink-0"
            >
              <span>Contact Us</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg text-[#0D1B2A] hover:bg-gray-100 focus:outline-none transition-colors cursor-pointer shrink-0"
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

      {/* Mobile Drawer Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 md:hidden animate-in fade-in duration-200"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Navigation Container (Dedicated Top Bar & Right Side Panel) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white z-50 shadow-2xl flex flex-col justify-between overflow-hidden md:hidden animate-in slide-in-from-right duration-200">
          {/* Dedicated Drawer Top Bar Header */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b border-gray-200 bg-white shrink-0">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="cursor-pointer shrink min-w-0"
            >
              <BrandLogo size="md" variant="light" />
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1.5 rounded-lg text-gray-700 hover:text-[#C0392B] hover:bg-gray-100 transition-colors cursor-pointer shrink-0 ml-2"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Scrollable Drawer Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {/* Vertical List Navigation Layout */}
            <div className="divide-y divide-gray-100">
              {/* HOME Flat Link */}
              <div className="py-2.5">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block font-bold tracking-wider text-xs uppercase py-1 ${
                    location.pathname === '/' ? 'text-[#0B5D34]' : 'text-[#0D1B2A] hover:text-[#0B5D34]'
                  }`}
                >
                  HOME
                </Link>
              </div>

              {/* ABOUT Accordion */}
              <div className="py-2.5">
                <button
                  onClick={() => setIsMobileAboutExpanded(!isMobileAboutExpanded)}
                  className="w-full flex items-center justify-between py-1 text-left font-bold tracking-wider text-xs uppercase text-[#0D1B2A] hover:text-[#0B5D34] cursor-pointer"
                >
                  <span>ABOUT</span>
                  {isMobileAboutExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {isMobileAboutExpanded && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-emerald-500/20 py-1">
                    {ABOUT_MEGA_MENU_DATA.map((cat) => (
                      <div key={cat.title} className="space-y-1">
                        <span className="text-[11px] font-bold text-[#0B5D34] uppercase block pt-1">
                          {cat.title}
                        </span>
                        {cat.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs text-gray-600 hover:text-[#0B5D34] py-1 font-medium"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* SERVICES Accordion */}
              <div className="py-2.5">
                <button
                  onClick={() => setIsMobileServicesExpanded(!isMobileServicesExpanded)}
                  className="w-full flex items-center justify-between py-1 text-left font-bold tracking-wider text-xs uppercase text-[#0D1B2A] hover:text-[#0B5D34] cursor-pointer"
                >
                  <span>SERVICES</span>
                  {isMobileServicesExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {isMobileServicesExpanded && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-emerald-500/20 py-1">
                    {SERVICES_MEGA_MENU_DATA.map((pillar) => (
                      <div key={pillar.title} className="space-y-1">
                        <span className="text-[11px] font-bold text-[#0B5D34] uppercase block pt-1">
                          {pillar.title}
                        </span>
                        {pillar.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs text-gray-600 hover:text-[#0B5D34] py-1 font-medium"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TECHNOLOGIES Accordion */}
              <div className="py-2.5">
                <button
                  onClick={() => setIsMobileTechExpanded(!isMobileTechExpanded)}
                  className="w-full flex items-center justify-between py-1 text-left font-bold tracking-wider text-xs uppercase text-[#0D1B2A] hover:text-[#0B5D34] cursor-pointer"
                >
                  <span>TECHNOLOGIES</span>
                  {isMobileTechExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {isMobileTechExpanded && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-emerald-500/20 py-1">
                    {TECHNOLOGIES_MEGA_MENU_DATA.map((cat) => (
                      <div key={cat.title} className="space-y-1">
                        <span className="text-[11px] font-bold text-[#0B5D34] uppercase block pt-1">
                          {cat.title}
                        </span>
                        {cat.items.map((item) => (
                          <Link
                            key={item.href}
                            to={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block text-xs text-gray-600 hover:text-[#0B5D34] py-1 font-medium"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* PLATFORMS & ARCHITECTURE Accordion */}
              <div className="py-2.5">
                <button
                  onClick={() => setIsMobilePlatformsExpanded(!isMobilePlatformsExpanded)}
                  className="w-full flex items-center justify-between py-1 text-left font-bold tracking-wider text-xs uppercase text-[#0D1B2A] hover:text-[#0B5D34] cursor-pointer"
                >
                  <span>PLATFORMS &amp; ARCHITECTURE</span>
                  {isMobilePlatformsExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#0B5D34]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {isMobilePlatformsExpanded && (
                  <div className="mt-2 pl-3 space-y-3 border-l-2 border-emerald-500/20 py-1">
                    {PLATFORMS_ARCHITECTURE_DATA.map((sec) => (
                      <div key={sec.title} className="space-y-1">
                        <span className="text-[11px] font-bold text-[#0B5D34] uppercase block pt-1">
                          {sec.title}
                        </span>
                        {sec.items.map((item, idx) =>
                          item.isExternal ? (
                            <a
                              key={idx}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-xs text-gray-600 hover:text-[#0B5D34] py-1 font-medium"
                            >
                              {item.title} ↗
                            </a>
                          ) : (
                            <Link
                              key={idx}
                              to={item.href}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="block text-xs text-gray-600 hover:text-[#0B5D34] py-1 font-medium"
                            >
                              {item.title}
                            </Link>
                          )
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* BLOG Direct Flat Link */}
              <div className="py-2.5">
                <Link
                  to="/about/insights"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block font-bold tracking-wider text-xs uppercase text-[#0D1B2A] hover:text-[#0B5D34] py-1"
                >
                  BLOG
                </Link>
              </div>
            </div>
          </div>

          {/* Drawer Bottom Section */}
          <div className="p-6 border-t border-gray-200 space-y-4 bg-gray-50/50 shrink-0">
            {/* Full-Width Centered Primary Contact Us CTA Button */}
            <button
              onClick={handleGeneralContact}
              className="w-full py-3 bg-[#0B5D34] hover:bg-[#074224] text-white text-sm font-medium rounded-lg transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Contact Info & Secondary Utility Links */}
            <div className="space-y-3 text-xs text-gray-600">
              <div className="flex flex-col gap-2 pt-2 border-t border-gray-200">
                <a
                  href="https://wa.me/2349035868202"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#0B5D34] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#0B5D34] shrink-0" />
                  <span className="truncate">+234 903 586 8202 (Phone / WhatsApp)</span>
                </a>
                <a
                  href="mailto:contact@infortechmatics.com"
                  className="flex items-center gap-1.5 hover:text-[#0B5D34] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#0B5D34] shrink-0" />
                  <span className="truncate">contact@infortechmatics.com</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-4 text-[11px] font-semibold text-gray-500 pt-1">
                <Link
                  to="/about/team"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[#0B5D34] transition-colors"
                >
                  Careers
                </Link>
                <span>•</span>
                <Link
                  to="/about/insights"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-[#0B5D34] transition-colors"
                >
                  News &amp; Media
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}