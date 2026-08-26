import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, X, ArrowRight, Code2, Compass, Database, Wrench, ShieldAlert, Cpu, Briefcase } from 'lucide-react';

export interface ServiceItem {
  title: string;
  href: string;
  badge?: string;
}

export interface ServicePillar {
  title: string;
  icon: React.ReactNode;
  items: ServiceItem[];
}

export const SERVICES_MEGA_MENU_DATA: ServicePillar[] = [
  {
    title: 'Software Engineering',
    icon: <Code2 className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Software Development', href: '/services/software-development' },
      { title: 'MVP Development', href: '/services/mvp-development' },
      { title: 'AI Development', href: '/services/ai-development', badge: 'High Demand' },
      { title: 'Web Development', href: '/services/web-development' },
      { title: 'Mobile Development', href: '/services/mobile-development' },
      { title: 'Desktop Development', href: '/services/desktop-development' },
      { title: 'API Development', href: '/services/api-development' },
      { title: 'Database Development', href: '/services/database-development' },
      { title: 'Software Modernization', href: '/services/software-modernization' },
    ],
  },
  {
    title: 'Strategy & Advisory',
    icon: <Compass className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'IT Consulting', href: '/services/it-consulting' },
      { title: 'Digital Transformation', href: '/services/digital-transformation' },
      { title: 'Software Consulting', href: '/services/software-consulting' },
      { title: 'IT Project Management', href: '/services/it-project-management' },
      { title: 'Agile Consulting', href: '/services/agile-consulting' },
      { title: 'DevOps Consulting', href: '/services/devops-consulting' },
    ],
  },
  {
    title: 'Data & Intelligence',
    icon: <Database className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Data Analytics', href: '/services/data-analytics' },
      { title: 'Data Warehousing', href: '/services/data-warehousing' },
      { title: 'Big Data', href: '/services/big-data' },
      { title: 'Business Intelligence', href: '/services/business-intelligence' },
      { title: 'Data Science', href: '/services/data-science' },
      { title: 'Machine Learning', href: '/services/machine-learning' },
      { title: 'Artificial Intelligence', href: '/services/artificial-intelligence', badge: 'CoE Engine' },
    ],
  },
  {
    title: 'Operations & Support',
    icon: <Wrench className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'IT Outsourcing', href: '/services/it-outsourcing' },
      { title: 'Managed IT Services', href: '/services/managed-it-services' },
      { title: 'Infrastructure Services', href: '/services/infrastructure-services' },
      { title: 'IT Support', href: '/services/it-support' },
      { title: 'IT Help Desk', href: '/services/it-help-desk' },
      { title: 'Application Services', href: '/services/application-services' },
      { title: 'Application Maintenance', href: '/services/application-maintenance' },
      { title: 'Testing and QA', href: '/services/testing-and-qa' },
    ],
  },
  {
    title: 'Security',
    icon: <ShieldAlert className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Cybersecurity', href: '/services/cybersecurity', badge: 'Zero Trust' },
      { title: 'Compliance Services', href: '/services/compliance-services' },
      { title: 'Security Testing', href: '/services/security-testing' },
      { title: 'Penetration Testing', href: '/services/penetration-testing' },
      { title: 'SIEM Services', href: '/services/siem-services' },
    ],
  },
  {
    title: 'Industry & Specialized',
    icon: <Briefcase className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Fintech & Algorithmic Finance', href: '/services/fintech-solutions', badge: 'Fintech' },
      { title: 'Healthcare & Clinical Tech', href: '/services/healthcare-solutions', badge: 'Health Tech' },
      { title: 'Education & EdTech Systems', href: '/services/edtech-solutions' },
      { title: 'E-commerce & Digital Retail', href: '/services/ecommerce-solutions' },
      { title: 'Enterprise Digital Transformation', href: '/services/enterprise-systems' },
      { title: 'Robotic Process Automation (RPA)', href: '/services/rpa-automation', badge: 'RPA Tech' },
      { title: 'UI/UX & Systems Design', href: '/services/ui-ux-design' },
      { title: 'Unified Communication & WebRTC', href: '/services/communication-systems' },
      { title: 'Low-Code / No-Code Prototyping', href: '/services/low-code-prototyping' },
      { title: 'Voice AI & Conversational Interfaces', href: '/services/voice-ai-interfaces' },
    ],
  },
];

interface ServicesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ServicesMegaMenu({ isOpen, onClose }: ServicesMegaMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div
      aria-label="Services Corporate Mega Menu"
      role="region"
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-b border-gray-200 z-50 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 relative">
        {/* Close Button (✕) */}
        <button
          onClick={onClose}
          aria-label="Close Services Mega Menu"
          className="absolute top-4 right-4 p-2 text-[#0D1B2A] hover:text-[#C0392B] hover:bg-gray-100 rounded-full transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Main Content Grid Box */}
        <div className="max-h-[calc(85vh-80px)] sm:max-h-[580px] overflow-y-auto overflow-x-hidden custom-scrollbar pr-3 sm:pr-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pr-4 sm:pr-6">
            {/* Featured Value Callout Banner */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#0D1B2A] to-[#0B5D34] text-white p-5 rounded-xl flex flex-col justify-between border border-gray-800 shadow-md">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold rounded-full mb-3 shadow-sm border border-white/10">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Enterprise Engineering</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2 leading-tight">
                  High-Stakes Systems Architecture
                </h4>
                <p className="text-xs text-gray-200 leading-relaxed mb-4">
                  Full-lifecycle delivery across fintech engines, clinical tech, data modeling, RPA automation, and enterprise cybersecurity.
                </p>
              </div>

              <Link
                to="/services/it-consulting"
                onClick={onClose}
                className="inline-flex items-center justify-between text-xs font-bold text-[#0D1B2A] bg-white hover:bg-emerald-50 px-3.5 py-2.5 rounded-lg transition-all shadow-md group cursor-pointer"
              >
                <span>Request Technical Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0B5D34] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 6 Service Pillars Grid */}
            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
              {SERVICES_MEGA_MENU_DATA.map((pillar) => {
                const filteredItems = pillar.items.filter(
                  (item) =>
                    !normalizedQuery ||
                    item.title.toLowerCase().includes(normalizedQuery) ||
                    pillar.title.toLowerCase().includes(normalizedQuery)
                );

                if (normalizedQuery && filteredItems.length === 0) {
                  return null;
                }

                return (
                  <div key={pillar.title} className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1 border-b border-gray-100">
                      {pillar.icon}
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D34]">
                        {pillar.title}
                      </h5>
                    </div>

                    <ul className="space-y-1 max-h-[360px] overflow-y-auto custom-scrollbar pr-1.5">
                      {filteredItems.map((item) => (
                        <li key={item.href}>
                          <Link
                            to={item.href}
                            onClick={onClose}
                            className="group flex items-start justify-between text-[12px] font-medium text-[#0D1B2A] hover:text-[#0B5D34] hover:bg-gray-50 px-1 py-1 rounded transition-colors"
                          >
                            <span className="leading-snug">{item.title}</span>
                            {item.badge && (
                              <span className="text-[8px] bg-emerald-100 text-[#0B5D34] font-bold px-1 py-0.5 rounded ml-1 whitespace-nowrap">
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Mega-Menu Bar: Interactive Search / Filter Input */}
        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0D1B2A] w-full sm:w-auto">
            <Search className="w-4 h-4 text-[#0B5D34]" />
            <span>Search service capabilities or technology competencies...</span>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Fintech, Healthcare, RPA, UI/UX..."
              className="w-full pl-9 pr-8 py-1.5 text-xs text-[#0D1B2A] bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B5D34] focus:border-transparent transition-all"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C0392B]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
