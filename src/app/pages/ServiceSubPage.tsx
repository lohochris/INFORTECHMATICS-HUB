import { useParams, Link } from 'react-router';
import { SERVICES_MEGA_MENU_DATA } from '../components/navigation/ServicesMegaMenu';
import { ChevronRight, CheckCircle2, ArrowRight, Code, ShieldCheck, Cpu, Layers } from 'lucide-react';

export function ServiceSubPage() {
  const { slug = 'software-development' } = useParams<{ slug: string }>();

  // Find matching service item and pillar
  let matchedPillar = SERVICES_MEGA_MENU_DATA[0];
  let matchedItem = matchedPillar.items[0];

  for (const pillar of SERVICES_MEGA_MENU_DATA) {
    const item = pillar.items.find((i) => i.href === `/services/${slug}`);
    if (item) {
      matchedPillar = pillar;
      matchedItem = item;
      break;
    }
  }

  const defaultDeliverables = [
    'Formal System Design Blueprint & Technical Specification',
    'Production-Grade Codebase with 90%+ Test Coverage Guarantee',
    'Automated CI/CD Pipeline & Zero-Downtime Deployment Topology',
    'Enterprise SLA, ISO/IEC Security & CAMA Compliance Mapping',
  ];

  const defaultBenefits = [
    'Accelerated Time-to-Market with Proven Modular Frameworks',
    'Reduced Operational Expenditure via High-Resilience Cloud Scaling',
    'Mathematically Verified System Architecture & Data Consistency',
    '24/7 Enterprise Monitoring & Rapid Incident SLA Response',
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Dynamic Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs font-semibold text-gray-500">
            <li>
              <Link to="/" className="hover:text-[#0B5D34] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li>
              <span className="text-gray-600">Services</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li>
              <span className="text-[#0B5D34] font-bold">{matchedPillar.title}</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li className="text-[#0D1B2A] font-bold truncate max-w-[200px] sm:max-w-none">
              {matchedItem.title}
            </li>
          </ol>
        </nav>

        {/* Corporate Service Hero Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
              <Cpu className="w-3.5 h-3.5" />
              <span>{matchedPillar.title} Capability</span>
            </span>

            {matchedItem.badge && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D1B2A] text-emerald-400 text-xs font-mono font-bold rounded-full border border-emerald-900 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{matchedItem.badge}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            {matchedItem.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
            Architecting production-grade {matchedItem.title.toLowerCase()} systems tailored for high-availability enterprise workloads, rigorous compliance, and seamless cloud integration.
          </p>
        </div>

        {/* Grid Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Core Business Benefits Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#0D1B2A] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0B5D34]" />
                <span>Core Business Benefits</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defaultBenefits.map((benefit, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#0D1B2A] leading-snug">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Deliverables Card */}
            <div className="bg-gradient-to-br from-[#0D1B2A] to-[#152a42] text-white rounded-2xl p-6 sm:p-8 border border-gray-800 shadow-md">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Code className="w-5 h-5 text-emerald-400" />
                <span>Typical Engineering Deliverables</span>
              </h3>
              <p className="text-xs text-gray-300 mb-6">
                Every {matchedItem.title} engagement produces concrete, auditable engineering artifacts:
              </p>

              <ul className="space-y-3">
                {defaultDeliverables.map((deliv, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs text-gray-200">
                    <span className="w-5 h-5 rounded-full bg-[#0B5D34] text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-snug">{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar Navigation & Scoping CTA */}
          <div className="space-y-6">
            {/* Scoping CTA Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0D1B2A] mb-2">
                Initiate Project Scoping
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Request a comprehensive architectural scoping session with our lead system engineers.
              </p>
              <Link
                to="/contact?mode=audit"
                className="w-full py-3 bg-[#0B5D34] hover:bg-[#084828] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Initiate Project Scoping</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Category Sub-Navigation Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34] mb-3 flex items-center gap-2">
                {matchedPillar.icon}
                <span>More in {matchedPillar.title}</span>
              </h4>
              <ul className="space-y-1.5">
                {matchedPillar.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={`block text-xs font-medium px-3 py-2 rounded-lg transition-colors ${
                        item.href === `/services/${slug}`
                          ? 'bg-emerald-50 text-[#0B5D34] font-bold border-l-2 border-[#0B5D34]'
                          : 'text-[#0D1B2A] hover:bg-gray-50 hover:text-[#0B5D34]'
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
