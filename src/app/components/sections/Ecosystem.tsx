import { Globe } from 'lucide-react';

export function Ecosystem() {
  return (
    <section id="architecture" className="bg-white py-20 scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-bold text-[#0D1B2A] text-center mb-12">
          System Architecture & Ecosystem
        </h2>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9] border border-gray-200 rounded-xl p-8 shadow-sm">
            <div className="font-mono text-sm space-y-3">
              {/* Main Domain */}
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-[#0B5D34] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-[#0D1B2A] font-bold mb-3 text-base">
                    infortechmatics.com
                  </div>
                  
                  {/* Subdomains */}
                  <div className="pl-6 space-y-2.5 border-l-2 border-[#0B5D34]/30">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#0B5D34]"></div>
                      <span className="text-[#4A5568] font-medium">
                        cybersafe.infortechmatics.com
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#12834B]"></div>
                      <span className="text-[#4A5568] font-medium">
                        footprint.infortechmatics.com
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#C0392B]"></div>
                      <span className="text-[#4A5568] font-medium">
                        aware.infortechmatics.com
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#4A5568]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#0B5D34]"></div>
                  <span>CyberSafe Platform</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#12834B]"></div>
                  <span>Footprint Manager</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#C0392B]"></div>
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
