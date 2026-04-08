import { Shield, Footprints, AlertCircle } from 'lucide-react';

export function Products() {
  const products = [
    {
      icon: Shield,
      name: 'CyberSafe',
      description: 'Cybersecurity awareness and protection platform',
      color: '#4F46E5',
      url: 'https://cybersafe-nigeria.vercel.app/',
    },
    {
      icon: Footprints,
      name: 'Footprint Manager',
      description: 'Digital footprint analysis and privacy risk management system',
      color: '#14B8A6',
      url: 'https://footprint-manager-delta.vercel.app/',
    },
    {
      icon: AlertCircle,
      name: 'Cyberbullying Awareness',
      description: 'Digital safety education and awareness platform',
      color: '#8B5CF6',
      url: 'https://cyberbulling-gamma.vercel.app/',
    },
  ];

  return (
    <section id="products" className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-semibold text-[#0B1F3A] text-center mb-12">
          Our Platforms
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow flex flex-col"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${product.color}15` }}
                >
                  <Icon className="w-6 h-6" style={{ color: product.color }} />
                </div>
                <h3 className="text-xl font-semibold text-[#0B1F3A] mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed flex-grow">
                  {product.description}
                </p>
                
                <a 
                  href={product.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <button className="w-full px-4 py-2 bg-[#F8FAFC] text-[#0B1F3A] rounded-lg hover:bg-[#4F46E5] hover:text-white transition-colors cursor-pointer">
                    Open App
                  </button>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}