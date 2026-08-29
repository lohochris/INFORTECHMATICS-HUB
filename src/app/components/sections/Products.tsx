import {
  Shield,
  Footprints,
  Activity,
  ArrowUpRight,
  Check,
  Layers,
  Terminal,
  HeartPulse,
  GraduationCap,
  Users,
  Globe,
} from 'lucide-react';
import { useState } from 'react';

export function Products() {
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const platforms = [
    {
      id: 'footprint',
      name: 'Footprint Manager',
      domain: 'Privacy Auditing',
      tagline: 'Privacy-Preserving Digital Self-Audit & Telemetry Intelligence',
      badge: 'Zero-Knowledge Telemetry',
      badgeColor: '#0B5D34',
      icon: Footprints,
      description:
        'An enterprise-grade privacy risk intelligence platform that analyzes digital exposure, monitors credential leak vectors, and calculates dynamic privacy risk scores without storing raw PII data.',
      capabilities: [
        'Zero-Knowledge Data Exposure Auditing',
        'Real-Time Telemetry & Leak Vector Monitoring',
        'Automated Identity Footprint Reduction Workflows',
      ],
      stack: ['FastAPI / Node.js', 'Vercel Edge', 'WebCrypto API', 'PostgreSQL'],
      url: import.meta.env.VITE_FOOTPRINT_MANAGER_URL || 'https://footprint-manager-delta.vercel.app/',
    },
    {
      id: 'cyberguard',
      name: 'CyberGuard',
      domain: 'Threat Intelligence',
      tagline: 'Real-Time Threat Intelligence & Endpoint Protection Suite',
      badge: 'Real-Time SIEM Engine',
      badgeColor: '#0B5D34',
      icon: Shield,
      description:
        'A comprehensive cyber threat monitoring platform providing sub-second security telemetry, automated endpoint anomaly classification, and active intrusion defense dashboards.',
      capabilities: [
        'Real-Time Threat Telemetry & SIEM Engine',
        'Sub-Second Endpoint Anomaly Detection',
        'Automated Incident Alerting & Quarantine',
      ],
      stack: ['React / TypeScript', 'Vercel Edge', 'SIEM Engine', 'Encrypted Telemetry'],
      url: import.meta.env.VITE_CYBERGUARD_URL || 'https://cyberguard-kappa.vercel.app/',
    },
    {
      id: 'cybersafe',
      name: 'CyberSafe Nigeria',
      domain: 'Institutional Cybersecurity',
      tagline: 'Institutional Cybersecurity Posture & Employee Risk Profiling Engine',
      badge: 'ISO 27001 Aligned',
      badgeColor: '#C0392B',
      icon: Shield,
      description:
        'An institutional cybersecurity governance and threat simulation suite designed to measure human-layer attack surfaces, simulate targeted phishing campaigns, and automate compliance training.',
      capabilities: [
        'Automated Phishing Attack Simulation Engine',
        'Adaptive Employee Risk Profile Scorecard',
        'Regulatory Compliance Audit Tracking (ISO 27001)',
      ],
      stack: ['Next.js', 'Vercel Cloud', 'PostgreSQL', 'Security Scoring'],
      url: import.meta.env.VITE_CYBERSAFE_NIGERIA_URL || 'https://cybersafe-nigeria.vercel.app/',
    },
    {
      id: 'cyberaware',
      name: 'CyberAware (Cyberbullying)',
      domain: 'Digital Safety',
      tagline: 'Community Digital Safety & Threat Mitigation',
      badge: 'ML Threat Mitigation',
      badgeColor: '#0B5D34',
      icon: Activity,
      description:
        'An automated NLP-driven digital safety platform engineered for community monitoring, toxic sentiment detection, and rapid intervention for online threat vectors.',
      capabilities: [
        'Real-Time NLP Sentiment Analysis & Filtering',
        'Automated Threat Score Classification',
        'Anonymous Reporting & Escalation Gateway',
      ],
      stack: ['React', 'Node.js', 'Vercel Cloud', 'ML Classification'],
      url: import.meta.env.VITE_CYBERAWARE_URL || 'https://cyberbulling-gamma.vercel.app/',
    },
    {
      id: 'mediflow',
      name: 'MediFlow',
      domain: 'Healthcare Tech',
      tagline: 'Clinical Workflow, Hospital Operations & Telemetry Backend',
      badge: 'FHIR / HL7 Compliant',
      badgeColor: '#0B5D34',
      icon: HeartPulse,
      description:
        'A high-reliability clinical management ecosystem powering electronic health records (EHR), automated patient triage, bed allocation, and diagnostic telemetry pipelines.',
      capabilities: [
        'Clinical Workflow & Triage Automation',
        'Encrypted EHR & Diagnostic Record Pipeline',
        'Hospital Resource & Bed Occupancy Analytics',
      ],
      stack: ['Python / FastAPI', 'Render Cloud', 'PostgreSQL', 'FHIR / HL7 Telemetry'],
      url: import.meta.env.VITE_MEDIFLOW_URL || 'https://mediflow-4zvx.onrender.com/',
    },
    {
      id: 'sunmac',
      name: 'SUNMAC System',
      domain: 'Academic Infrastructure',
      tagline: 'Academic Systems & Resource Optimization Platform',
      badge: 'Academic Resource CoE',
      badgeColor: '#0B5D34',
      icon: GraduationCap,
      description:
        'An enterprise institutional resource planning (ERP) platform designed for higher education facilities to manage course allocation, student portals, and faculty scheduling.',
      capabilities: [
        'Academic Timetable & Resource Optimization',
        'Student Enrollment & Grade Ledger Pipeline',
        'Multi-Departmental Budget & Asset Tracking',
      ],
      stack: ['Node.js / Express', 'Render Cloud', 'PostgreSQL', 'Resource Scheduler'],
      url: import.meta.env.VITE_SUNMAC_URL || 'https://sunmac.onrender.com/',
    },
    {
      id: 'holycross',
      name: 'Holy Cross CMO Badawa',
      domain: 'Institutional Management',
      tagline: 'Community Portal & Member Record Management',
      badge: 'Live Community Engine',
      badgeColor: '#0B5D34',
      icon: Users,
      description:
        'A production institutional management portal providing secure member directory indexing, event management, financial contribution auditing, and broadcast communications.',
      capabilities: [
        'Secure Member Record Directory & Indexing',
        'Audited Financial Contribution Ledger',
        'Broadcast Notification & Event Scheduling',
      ],
      stack: ['Web Engine', 'Custom Cloud Hosting', 'Record Management', 'SSL Encrypted'],
      url: import.meta.env.VITE_HOLY_CROSS_URL || 'https://www.holycrosscmobadawa.org/',
    },
    {
      id: 'aqeelah',
      name: 'Aqeelah Portal',
      domain: 'Enterprise Engine',
      tagline: 'Modern Enterprise Portal & Client Engine',
      badge: 'Enterprise Client Portal',
      badgeColor: '#0B5D34',
      icon: Globe,
      description:
        'A high-performance commercial client management portal featuring interactive project status tracking, automated billing, document distribution, and secure client communication.',
      capabilities: [
        'Interactive Client Project Deliverable Dashboard',
        'Automated Invoicing & Milestone Tracking',
        'Encrypted Enterprise Document Distribution',
      ],
      stack: ['React / TypeScript', 'Vercel Edge', 'Tailwind UI', 'REST Engine'],
      url: import.meta.env.VITE_AQEELAH_URL || 'https://aqeelah.vercel.app/',
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="platforms" className="bg-white py-20 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 bg-[#0B5D34]/10 text-[#0B5D34] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Proprietary Software &amp; Deployed Platforms
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            Active Commercial Software Platforms
          </h2>
          <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Turnkey enterprise systems and computational software frameworks deployed live across cybersecurity, privacy protection, clinical operations, and institutional management.
          </p>
        </div>

        {/* Platform Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => {
            const Icon = platform.icon;
            return (
              <div
                key={platform.id}
                onMouseEnter={() => setActiveTab(index)}
                onMouseLeave={() => setActiveTab(null)}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Top Border Accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: platform.badgeColor }}
                />

                <div>
                  {/* Header Badge & Icon */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${platform.badgeColor}12` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: platform.badgeColor }} />
                    </div>
                    <span
                      className="px-2.5 py-0.5 text-[10px] font-bold rounded-full tracking-wide"
                      style={{
                        backgroundColor: `${platform.badgeColor}15`,
                        color: platform.badgeColor,
                      }}
                    >
                      {platform.domain}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-[#0D1B2A] mb-1 group-hover:text-[#0B5D34] transition-colors leading-tight">
                    {platform.name}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-3 leading-snug">
                    {platform.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-[#4A5568] leading-relaxed mb-4 line-clamp-3">
                    {platform.description}
                  </p>

                  {/* Capabilities List */}
                  <div className="space-y-2 mb-4 bg-[#F8FAFC] p-3 rounded-xl border border-gray-100">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#0B5D34] flex items-center gap-1">
                      <Layers className="w-3 h-3 text-[#0B5D34]" />
                      <span>Capabilities</span>
                    </h4>
                    {platform.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-[#4A5568]">
                        <Check className="w-3 h-3 text-[#0B5D34] flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{cap}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1 mb-5">
                    {platform.stack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-gray-100 text-gray-600 text-[9px] font-mono font-medium rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-gray-100 flex items-center gap-2">
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-3 py-2 bg-[#0B5D34] hover:bg-[#074224] text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                  >
                    <span>Launch Live Platform</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={scrollToContact}
                    className="px-2.5 py-2 border border-gray-300 text-[#0D1B2A] hover:bg-gray-50 text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1"
                    title="View Architecture Blueprint"
                  >
                    <Terminal className="w-3.5 h-3.5 text-[#0B5D34]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}