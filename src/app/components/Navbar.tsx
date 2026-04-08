import { Code2 } from 'lucide-react';

export function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Added cursor-pointer and scroll to top */}
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Code2 className="w-6 h-6 text-[#4F46E5]" />
            <span className="text-lg font-semibold text-[#0B1F3A]">
              INFORTECHMATICS HUB
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('products')}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Products
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('team')}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Team
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-sm text-gray-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
            >
              Contact
            </button>
            
            {/* Explore Platform - Now scrolls to the products/platforms section */}
            <button 
              onClick={() => scrollToSection('products')}
              className="px-4 py-2 bg-[#4F46E5] text-white rounded-lg hover:bg-[#4338CA] transition-colors cursor-pointer font-medium"
            >
              Explore Platforms
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}