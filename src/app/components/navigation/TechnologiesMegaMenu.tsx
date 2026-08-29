import React, { useState } from 'react';
import { Link } from 'react-router';
import { Search, X, ArrowRight, Sparkles, Terminal, Layout, Cloud } from 'lucide-react';

export interface TechItem {
  title: string;
  href: string;
  badge?: string;
}

export interface TechCategory {
  title: string;
  icon: React.ReactNode;
  items: TechItem[];
}

export const TECHNOLOGIES_MEGA_MENU_DATA: TechCategory[] = [
  {
    title: 'Emerging & Advanced',
    icon: <Sparkles className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Artificial Intelligence', href: '/technologies/artificial-intelligence' },
      { title: 'Data Science', href: '/technologies/data-science' },
      { title: 'Machine Learning', href: '/technologies/machine-learning' },
      { title: 'Computer Vision & Image Analysis', href: '/technologies/computer-vision' },
      { title: 'Autonomous Agents & LLMs', href: '/technologies/autonomous-agents', badge: 'Agentic AI' },
      { title: 'Stochastic & Mathematical Modeling', href: '/technologies/mathematical-modeling' },
      { title: 'Quantum Computing & Simulation', href: '/technologies/quantum-computing', badge: 'Quantum' },
      { title: 'Blockchain & Smart Contracts', href: '/technologies/blockchain' },
      { title: 'Big Data & Data Lakehouse', href: '/technologies/big-data' },
      { title: 'Internet of Things (IoT)', href: '/technologies/iot' },
      { title: 'Augmented & Virtual Reality (AR/VR)', href: '/technologies/ar-vr' },
      { title: 'Cloud Native & Serverless', href: '/technologies/cloud-native' },
      { title: 'Software as a Service (SaaS)', href: '/technologies/saas' },
    ],
  },
  {
    title: 'Programming & Runtimes',
    icon: <Terminal className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Python (FastAPI, Django, Flask)', href: '/technologies/python' },
      { title: 'Node.js & TypeScript', href: '/technologies/nodejs-typescript' },
      { title: 'Golang', href: '/technologies/golang' },
      { title: 'C++ & High-Performance Compute', href: '/technologies/cpp' },
      { title: 'Java & Spring Boot', href: '/technologies/java' },
      { title: '.NET & C#', href: '/technologies/dotnet' },
      { title: 'PHP & Modern Laravel', href: '/technologies/php-laravel' },
      { title: 'Rust', href: '/technologies/rust' },
      { title: 'Dedicated Developers for Hire', href: '/technologies/developers-for-hire', badge: 'Hire Squad' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    icon: <Layout className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'React.js & Next.js', href: '/technologies/react-nextjs' },
      { title: 'React Native', href: '/technologies/react-native' },
      { title: 'Vue.js & Nuxt', href: '/technologies/vue-nuxt' },
      { title: 'Flutter & Dart', href: '/technologies/flutter' },
      { title: 'iOS (Swift) & Android (Kotlin)', href: '/technologies/mobile' },
      { title: 'Tailwind CSS & Modern UI Systems', href: '/technologies/tailwind-ui' },
      { title: 'Progressive Web Apps (PWA)', href: '/technologies/pwa' },
    ],
  },
  {
    title: 'Cloud & Ecosystems',
    icon: <Cloud className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Amazon Web Services (AWS)', href: '/technologies/aws' },
      { title: 'Microsoft Azure', href: '/technologies/azure' },
      { title: 'Google Cloud Platform (GCP)', href: '/technologies/gcp' },
      { title: 'Docker & Kubernetes Orchestration', href: '/technologies/devops-containers' },
      { title: 'Microsoft 365 & SharePoint', href: '/technologies/microsoft-365' },
      { title: 'Microsoft Power BI & Power Apps', href: '/technologies/power-platform' },
      { title: 'Dynamics 365', href: '/technologies/dynamics-365' },
      { title: 'Salesforce Enterprise', href: '/technologies/salesforce' },
      { title: 'ServiceNow®', href: '/technologies/servicenow' },
      { title: 'Adobe Commerce & Pimcore', href: '/technologies/ecommerce-platforms' },
      { title: 'View All Technologies Directory', href: '/technologies', badge: 'Directory' },
    ],
  },
];

interface TechnologiesMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TechnologiesMegaMenu({ isOpen, onClose }: TechnologiesMegaMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div
      aria-label="Technologies Corporate Mega Menu"
      role="region"
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-b border-gray-200 z-50 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 relative">
        {/* Close Button (✕) */}
        <button
          onClick={onClose}
          aria-label="Close Technologies Mega Menu"
          className="absolute top-4 right-4 p-2 text-[#0D1B2A] hover:text-[#C0392B] hover:bg-gray-100 rounded-full transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Main Content Grid Box */}
        <div className="max-h-[calc(85vh-80px)] sm:max-h-[580px] overflow-y-auto overflow-x-hidden custom-scrollbar pr-3 sm:pr-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pr-4 sm:pr-6">
            {/* Featured Tech Callout Banner */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#0D1B2A] via-[#112438] to-[#0B5D34] text-white p-5 rounded-xl flex flex-col justify-between border border-gray-800 shadow-md">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold rounded-full mb-3 shadow-sm border border-white/10">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Mathematical Core</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2 leading-tight">
                  Full-Stack &amp; Advanced Computing
                </h4>
                <p className="text-xs text-gray-200 leading-relaxed mb-4">
                  Production-grade cloud platforms, autonomous agent systems, quantum simulation, and enterprise microservices.
                </p>
              </div>

              <Link
                to="/technologies/developers-for-hire"
                onClick={onClose}
                className="inline-flex items-center justify-between text-xs font-bold text-[#0D1B2A] bg-white hover:bg-emerald-50 px-3.5 py-2.5 rounded-lg transition-all shadow-md group cursor-pointer"
              >
                <span>Hire Dedicated Tech Squads</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0B5D34] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 4 Technology Category Columns */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TECHNOLOGIES_MEGA_MENU_DATA.map((category) => {
                const filteredItems = category.items.filter(
                  (item) =>
                    !normalizedQuery ||
                    item.title.toLowerCase().includes(normalizedQuery) ||
                    category.title.toLowerCase().includes(normalizedQuery)
                );

                if (normalizedQuery && filteredItems.length === 0) {
                  return null;
                }

                return (
                  <div key={category.title} className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1 border-b border-gray-100">
                      {category.icon}
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D34]">
                        {category.title}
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
            <span>Search programming languages, frameworks, or cloud platforms...</span>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Python, Quantum, AWS, React, Autonomous..."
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
