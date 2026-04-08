import { Monitor } from 'lucide-react';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-5xl font-semibold text-[#0B1F3A] leading-tight">
              Building Secure, Intelligent, and Scalable Digital Solutions
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              INFORTECHMATICS HUB delivers cybersecurity platforms, digital footprint intelligence, and advanced research-driven systems.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => scrollToSection('products')}
                className="px-6 py-3 bg-[#4F46E5] text-white rounded-lg hover:bg-[#4338CA] transition-colors"
              >
                Explore Our Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3 border border-gray-300 text-[#0B1F3A] rounded-lg hover:bg-gray-50 transition-colors"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Right Content - Dashboard Preview */}
          <div className="bg-gradient-to-br from-[#F8FAFC] to-[#E0E7FF] rounded-2xl p-8 border border-gray-200 shadow-lg">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="space-y-3">
                <div className="h-8 bg-gray-100 rounded"></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-24 bg-gradient-to-br from-[#4F46E5] to-[#6366F1] rounded-lg flex items-center justify-center">
                    <Monitor className="w-8 h-8 text-white" />
                  </div>
                  <div className="h-24 bg-gradient-to-br from-[#14B8A6] to-[#2DD4BF] rounded-lg"></div>
                </div>
                <div className="h-32 bg-gray-100 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}