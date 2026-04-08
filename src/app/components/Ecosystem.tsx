import { Globe } from 'lucide-react';

export function Ecosystem() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-semibold text-[#0B1F3A] text-center mb-12">
          Our Ecosystem
        </h2>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] border border-gray-200 rounded-xl p-8">
            <div className="font-mono text-sm space-y-3">
              {/* Main Domain */}
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#4F46E5] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-[#0B1F3A] font-semibold mb-3">
                    infortechmatics.com
                  </div>
                  
                  {/* Subdomains */}
                  <div className="pl-6 space-y-2 border-l-2 border-[#4F46E5]/20">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#4F46E5]"></div>
                      <span className="text-gray-700">
                        cybersafe.infortechmatics.com
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#14B8A6]"></div>
                      <span className="text-gray-700">
                        footprint.infortechmatics.com
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#8B5CF6]"></div>
                      <span className="text-gray-700">
                        aware.infortechmatics.com
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#4F46E5]"></div>
                  <span>CyberSafe Platform</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#14B8A6]"></div>
                  <span>Footprint Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#8B5CF6]"></div>
                  <span>CyberAware</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
