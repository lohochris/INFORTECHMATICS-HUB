import { Target, Eye } from 'lucide-react';

export function MissionVision() {
  return (
    <section className="bg-gradient-to-b from-white to-[#F8FAFC] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-[#0B5D34]/10 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-7 h-7 text-[#0B5D34]" />
            </div>
            <h3 className="text-2xl font-bold text-[#0D1B2A] mb-4">
              Our Mission
            </h3>
            <p className="text-[#4A5568] leading-relaxed">
              To empower organizations and individuals with cutting-edge cybersecurity solutions, 
              stochastic modeling, and research-driven software architecture that protect digital assets, 
              enhance privacy, and drive innovation in the digital age. We are committed to 
              building secure, scalable, and accessible platforms that make the digital world safer for everyone.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all hover:-translate-y-1">
            <div className="w-14 h-14 bg-[#C0392B]/10 rounded-xl flex items-center justify-center mb-6">
              <Eye className="w-7 h-7 text-[#C0392B]" />
            </div>
            <h3 className="text-2xl font-bold text-[#0D1B2A] mb-4">
              Our Vision
            </h3>
            <p className="text-[#4A5568] leading-relaxed">
              To be the leading enterprise technology hub for cybersecurity innovation and digital intelligence, 
              pioneering the next generation of secure, AI-powered systems that anticipate threats, 
              protect privacy, and enable seamless digital experiences. We envision a future where 
              advanced technology and human-centered design converge to create a safer digital ecosystem.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
