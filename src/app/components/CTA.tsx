export function CTA() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-[#0B1F3A] py-20">
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h2 className="text-4xl font-semibold text-white mb-4">
          Ready to explore our digital solutions?
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          Get started with our platforms and experience cutting-edge cybersecurity and digital intelligence.
        </p>
        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => scrollToSection('products')}
            className="px-6 py-3 bg-[#4F46E5] text-white rounded-lg hover:bg-[#4338CA] transition-colors"
          >
            Launch CyberSafe
          </button>
          <button 
            onClick={() => scrollToSection('products')}
            className="px-6 py-3 bg-[#14B8A6] text-white rounded-lg hover:bg-[#0D9488] transition-colors"
          >
            Try Footprint Manager
          </button>
        </div>
      </div>
    </section>
  );
}