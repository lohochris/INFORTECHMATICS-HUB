import { Mail, MapPin, Linkedin, Twitter, Github, FileText } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#0D1B2A] text-white py-14 border-t border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-8 mb-12">
          
          {/* Column 1: Brand & Official Legal Entity (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <div 
              className="cursor-pointer inline-block"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <BrandLogo size="md" variant="dark" />
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-md">
              INFORTECHMATICS HUB is an enterprise engineering consultancy and software studio. We design, build, and govern resilient digital systems, predictive data engines, and cloud-native architectures for high-consequence industries.
            </p>

            {/* Official Business Identity Markers */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-gray-300 space-y-1.5 max-w-md">
              <div className="flex items-center gap-2 font-bold text-white">
                <FileText className="w-4 h-4 text-[#0B5D34]" />
                <span>Registered Legal Identity (CAC Nigeria)</span>
              </div>
              <p>Business Name: INFORTECHMATICS HUB</p>
              <p className="text-green-400">BN: 8545618 | TIN: 33271751-0001</p>
              <p className="text-gray-400">Headquarters: 50 Wudil Road, Kano, Kano State, Nigeria</p>
            </div>
          </div>

          {/* Column 2: Navigation Links (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-white text-base tracking-wide">Enterprise Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection('solutions')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  Core Engineering Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('platforms')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  Commercial Software Catalog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('architecture')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  System Architecture
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('methodology')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  Engagement Methodology
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  About Corporate
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-green-400 transition-colors cursor-pointer"
                >
                  Book Feasibility Audit
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Standards & Legal Governance (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white text-base tracking-wide">Legal &amp; Governance</h4>
            <ul className="space-y-2.5 text-sm text-gray-300 mb-6">
              <li>
                <a href="#contact" className="hover:text-green-400 transition-colors">
                  Master Services Agreement (MSA)
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-400 transition-colors">
                  Service Level Agreement (SLA Standards)
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-400 transition-colors">
                  Information Security &amp; Data Privacy Policy
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-green-400 transition-colors">
                  Terms of Enterprise Engagement
                </a>
              </li>
            </ul>

            <h4 className="font-bold text-white text-sm tracking-wide pt-2">Direct Contact Channels</h4>
            <div className="space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400" />
                <a href="mailto:contact@infortechmatics.com" className="hover:text-white transition-colors">
                  contact@infortechmatics.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>50 Wudil Road, Kano, Kano State, Nigeria</span>
              </div>
              <div className="flex flex-col gap-1 pt-1 font-mono text-[11px] text-emerald-300">
                <a href="tel:+2348126000659" className="hover:text-white transition-colors">
                  Line 1: +234 812 600 0659
                </a>
                <a href="tel:+2348173714727" className="hover:text-white transition-colors">
                  Line 2: +234 817 371 4727
                </a>
              </div>
            </div>

            {/* Corporate Social Icons */}
            <div className="flex gap-3 pt-3">
              <a
                href="https://www.linkedin.com/in/lohochristopher/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0B5D34] transition-colors text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/Christ49648Loho"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0B5D34] transition-colors text-white"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/lohochris"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-[#0B5D34] transition-colors text-white"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Location Strip */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© 2026 INFORTECHMATICS HUB (BN: 8545618 | TIN: 33271751-0001). All rights reserved.</p>
          <p className="font-mono">50 Wudil Road, Kano, Kano State, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}