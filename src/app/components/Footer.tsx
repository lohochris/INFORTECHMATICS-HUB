import { Code2, Mail, Linkedin, Twitter, Github } from 'lucide-react';

export function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#0B1F3A] text-white py-12">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Column 1: Logo & Description */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="w-6 h-6 text-[#4F46E5]" />
              <span className="text-lg font-semibold">
                INFORTECHMATICS HUB
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Building secure, intelligent, and scalable digital solutions for the modern world. 
              Cybersecurity, AI, and research-driven innovation.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection('products')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Products
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('team')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
<div>
  <h4 className="font-semibold mb-4">Connect With Us</h4>
  <div className="space-y-3">
    <div className="flex items-center gap-2 text-sm text-gray-400">
      <Mail className="w-4 h-4" />
      <a href="mailto:contact@infortechmatics.com" className="hover:text-white transition-colors">
        contact@infortechmatics.com
      </a>
    </div>
    <div className="flex gap-3 mt-4">
      {/* LinkedIn Link */}
      <a
        href="https://www.linkedin.com/in/lohochristopher/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="LinkedIn"
      >
        <Linkedin className="w-4 h-4" />
      </a>
      
      {/* Twitter Link */}
      <a
        href="https://x.com/Christ49648Loho"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="Twitter"
      >
        <Twitter className="w-4 h-4" />
      </a>

      {/* GitHub Link */}
      <a
        href="https://github.com/lohochris"
        target="_blank"
        rel="noopener noreferrer"
        className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="GitHub"
      >
        <Github className="w-4 h-4" />
      </a>
    </div>
  </div>
</div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-400">
          <p>© 2026 INFORTECHMATICS HUB. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}