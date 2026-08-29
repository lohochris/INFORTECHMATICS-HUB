import React, { useState } from 'react';
import { Link } from 'react-router';
import {
  Search,
  X,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Cpu,
  Layers,
  CheckCircle2,
  Footprints,
  Activity,
  Shield,
  HeartPulse,
  GraduationCap,
  Users,
  Globe,
} from 'lucide-react';

export interface LivePlatformItem {
  title: string;
  desc: string;
  url: string;
  isExternal: true;
  badge?: string;
  icon?: React.ReactNode;
}

export interface InternalRouteItem {
  title: string;
  href: string;
  isExternal: false;
  badge?: string;
}

export type MegaMenuItem = LivePlatformItem | InternalRouteItem;

export interface MegaMenuSection {
  title: string;
  icon: React.ReactNode;
  items: MegaMenuItem[];
}

export const PLATFORMS_ARCHITECTURE_DATA: MegaMenuSection[] = [
  {
    title: 'Security & Threat Intelligence',
    icon: <ShieldCheck className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      {
        title: 'Footprint Manager',
        desc: 'Privacy-Preserving Digital Self-Audit & Telemetry Intelligence',
        url: import.meta.env.VITE_FOOTPRINT_MANAGER_URL || 'https://footprint-manager-delta.vercel.app/',
        isExternal: true,
        badge: 'Zero-Knowledge',
        icon: <Footprints className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'CyberGuard',
        desc: 'Real-Time Threat Intelligence & Endpoint Protection Suite',
        url: import.meta.env.VITE_CYBERGUARD_URL || 'https://cyberguard-kappa.vercel.app/',
        isExternal: true,
        badge: 'Real-Time SIEM',
        icon: <Shield className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'CyberSafe Nigeria',
        desc: 'Institutional Cyber Posture & Awareness Platform',
        url: import.meta.env.VITE_CYBERSAFE_NIGERIA_URL || 'https://cybersafe-nigeria.vercel.app/',
        isExternal: true,
        badge: 'ISO 27001',
        icon: <ShieldCheck className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'CyberAware (Cyberbullying)',
        desc: 'Community Digital Safety & Threat Mitigation',
        url: import.meta.env.VITE_CYBERAWARE_URL || 'https://cyberbulling-gamma.vercel.app/',
        isExternal: true,
        badge: 'Safety Engine',
        icon: <Activity className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
    ],
  },
  {
    title: 'Enterprise & Institutional Systems',
    icon: <Globe className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      {
        title: 'MediFlow',
        desc: 'Clinical Workflow, Hospital Operations & Telemetry Backend',
        url: import.meta.env.VITE_MEDIFLOW_URL || 'https://mediflow-4zvx.onrender.com/',
        isExternal: true,
        badge: 'Health Tech',
        icon: <HeartPulse className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'SUNMAC System',
        desc: 'Academic Systems & Resource Optimization Platform',
        url: import.meta.env.VITE_SUNMAC_URL || 'https://sunmac.onrender.com/',
        isExternal: true,
        badge: 'Academic CoE',
        icon: <GraduationCap className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'Holy Cross CMO Badawa',
        desc: 'Community Portal & Member Record Management',
        url: import.meta.env.VITE_HOLY_CROSS_URL || 'https://www.holycrosscmobadawa.org/',
        isExternal: true,
        badge: 'Live Portal',
        icon: <Users className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
      {
        title: 'Aqeelah Portal',
        desc: 'Modern Enterprise Portal & Client Engine',
        url: import.meta.env.VITE_AQEELAH_URL || 'https://aqeelah.vercel.app/',
        isExternal: true,
        badge: 'Client Engine',
        icon: <Globe className="w-3.5 h-3.5 text-[#0B5D34]" />,
      },
    ],
  },
  {
    title: 'Technical Architecture',
    icon: <Cpu className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Multi-Tier Cloud-Native Architecture', href: '/architecture/cloud-native', isExternal: false },
      { title: 'Stochastic Reliability & Predictive Modeling', href: '/architecture/stochastic-modeling', isExternal: false, badge: 'Math Core' },
      { title: 'Zero-Trust Security & DevSecOps', href: '/architecture/zero-trust', isExternal: false },
      { title: 'Autonomous Multi-Agent Workflows', href: '/architecture/agentic-ai', isExternal: false, badge: 'Agentic AI' },
      { title: 'High-Concurrency Serverless Backends', href: '/architecture/serverless-apis', isExternal: false },
      { title: 'Architectural Blueprints & Case Studies', href: '/architecture/blueprints', isExternal: false },
    ],
  },
  {
    title: 'Delivery Methodology',
    icon: <Layers className="w-4 h-4 text-[#0B5D34]" />,
    items: [
      { title: 'Fixed-Budget Scope-Controlled Model (FBSC)', href: '/methodology/fbsc', isExternal: false, badge: 'FBSC Model' },
      { title: '2-to-3 Week Architecture Discovery Sprint', href: '/methodology/discovery-sprint', isExternal: false },
      { title: 'Project Management Office (PMO) Standards', href: '/methodology/pmo', isExternal: false },
      { title: 'Architecture & Solution CoE', href: '/methodology/architecture-coe', isExternal: false },
      { title: 'Automated QA & Continuous Deployment SLA', href: '/methodology/qa-sla', isExternal: false, badge: '99.9% SLA' },
    ],
  },
];

interface PlatformsArchitectureMegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PlatformsArchitectureMegaMenu({ isOpen, onClose }: PlatformsArchitectureMegaMenuProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  return (
    <div
      aria-label="Platforms and Architecture Corporate Mega Menu"
      role="region"
      className="absolute top-full left-0 w-full bg-white shadow-2xl border-t border-b border-gray-200 z-50 transition-all duration-200 animate-in fade-in slide-in-from-top-2"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 relative">
        {/* Close Button (✕) */}
        <button
          onClick={onClose}
          aria-label="Close Platforms Mega Menu"
          className="absolute top-4 right-4 p-2 text-[#0D1B2A] hover:text-[#C0392B] hover:bg-gray-100 rounded-full transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Main Content Grid Box */}
        <div className="max-h-[calc(85vh-80px)] sm:max-h-[580px] overflow-y-auto overflow-x-hidden custom-scrollbar pr-3 sm:pr-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pr-4 sm:pr-6">
            {/* Featured Engineering & Compliance Banner */}
            <div className="lg:col-span-3 bg-gradient-to-br from-[#0D1B2A] via-[#112438] to-[#0B5D34] text-white p-5 rounded-xl flex flex-col justify-between border border-gray-800 shadow-md">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-bold rounded-full mb-3 shadow-sm border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>9 Live Deployed Platforms</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2 leading-tight">
                  Proprietary Software &amp; Engineered Frameworks
                </h4>
                <p className="text-xs text-gray-200 leading-relaxed mb-4">
                  Live enterprise platforms, healthcare management, institutional cybersecurity, and academic infrastructure.
                </p>
              </div>

              <Link
                to="/contact?inquiry=platform-build"
                onClick={onClose}
                className="inline-flex items-center justify-between text-xs font-bold text-[#0D1B2A] bg-white hover:bg-emerald-50 px-3.5 py-2.5 rounded-lg transition-all shadow-md group cursor-pointer"
              >
                <span>Request Custom Platform Architecture</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0B5D34] group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* 4 Multi-Column Grid */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PLATFORMS_ARCHITECTURE_DATA.map((section) => {
                const filteredItems = section.items.filter(
                  (item) =>
                    !normalizedQuery ||
                    item.title.toLowerCase().includes(normalizedQuery) ||
                    ('desc' in item && item.desc.toLowerCase().includes(normalizedQuery)) ||
                    section.title.toLowerCase().includes(normalizedQuery)
                );

                if (normalizedQuery && filteredItems.length === 0) {
                  return null;
                }

                return (
                  <div key={section.title} className="space-y-2">
                    <div className="flex items-center gap-1.5 pb-1 border-b border-gray-100">
                      {section.icon}
                      <h5 className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D34]">
                        {section.title}
                      </h5>
                    </div>

                    <ul className="space-y-1.5 max-h-[360px] overflow-y-auto custom-scrollbar pr-1.5">
                      {filteredItems.map((item, idx) => (
                        <li key={idx}>
                          {item.isExternal ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={onClose}
                              className="group flex flex-col p-1.5 rounded-lg hover:bg-emerald-50/60 border border-transparent hover:border-emerald-100 transition-all"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[12px] font-bold text-[#0D1B2A] group-hover:text-[#0B5D34] flex items-center gap-1.5">
                                  {item.icon}
                                  <span>{item.title}</span>
                                </span>
                                <ExternalLink className="w-3 h-3 text-gray-400 group-hover:text-[#0B5D34] transition-colors" />
                              </div>
                              <span className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                                {item.desc}
                              </span>
                            </a>
                          ) : (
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
                          )}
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
            <span>Search platforms, architectural blueprints, or delivery frameworks...</span>
          </div>

          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. MediFlow, Footprint, Zero-Trust, FBSC..."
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
