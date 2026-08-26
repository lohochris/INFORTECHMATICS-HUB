import { useParams, Link } from 'react-router';
import { TECHNOLOGIES_MEGA_MENU_DATA } from '../components/navigation/TechnologiesMegaMenu';
import { ChevronRight, CheckCircle2, ArrowRight, Code2, Cpu, Terminal, ShieldCheck } from 'lucide-react';

export function TechnologySubPage() {
  const { slug = 'python' } = useParams<{ slug: string }>();

  // Find matching tech item and category
  let matchedCategory = TECHNOLOGIES_MEGA_MENU_DATA[1];
  let matchedItem = matchedCategory.items[0];

  for (const cat of TECHNOLOGIES_MEGA_MENU_DATA) {
    const item = cat.items.find((i) => i.href === `/technologies/${slug}`);
    if (item) {
      matchedCategory = cat;
      matchedItem = item;
      break;
    }
  }

  const defaultCapabilities = [
    'High-Performance Enterprise Microservices & Async I/O Pipelines',
    'Automated Testing, CI/CD Pipeline Integration & Quality Gates',
    'Enterprise Security, Compliance Standard Enforcement & Encryption',
    'Scalable Multi-Tenant Cloud Topology & Infrastructure-as-Code',
  ];

  const defaultStackTags = [
    'Production Ready',
    'High Availability',
    'ISO/IEC Compliant',
    'Zero-Trust Architecture',
    'Auto-Scaling Infrastructure',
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
              <span className="text-gray-600">Technologies</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li>
              <span className="text-[#0B5D34] font-bold">{matchedCategory.title}</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li className="text-[#0D1B2A] font-bold truncate max-w-[200px] sm:max-w-none">
              {matchedItem.title}
            </li>
          </ol>
        </nav>

        {/* Corporate Technology Hero Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
              <Terminal className="w-3.5 h-3.5" />
              <span>{matchedCategory.title} Competency</span>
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
            Deploying enterprise-grade {matchedItem.title} capabilities for high-consequence business applications, cloud platforms, and mathematical computing architectures.
          </p>
        </div>

        {/* Grid Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Architectural Capabilities Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#0D1B2A] mb-4 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-[#0B5D34]" />
                <span>Production Engineering Capabilities</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defaultCapabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#0D1B2A] leading-snug">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Specifications Matrix Card */}
            <div className="bg-gradient-to-br from-[#0D1B2A] to-[#152a42] text-white rounded-2xl p-6 sm:p-8 border border-gray-800 shadow-md">
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-emerald-400" />
                <span>Ecosystem & Standards Matrix</span>
              </h3>
              <p className="text-xs text-gray-300 mb-6">
                Key architectural standards maintained by INFORTECHMATICS HUB across {matchedItem.title} deployments:
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {defaultStackTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 bg-white/10 text-emerald-300 border border-white/10 rounded-lg text-xs font-mono font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Navigation & Scoping CTA */}
          <div className="space-y-6">
            {/* Tech Consultation CTA Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0D1B2A] mb-2">
                Request Tech Consultation
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Schedule a dedicated engineering session with our technology specialists to evaluate your architecture.
              </p>
              <Link
                to="/#contact"
                className="w-full py-3 bg-[#0B5D34] hover:bg-[#084828] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Request Tech Consultation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Category Sub-Navigation Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34] mb-3 flex items-center gap-2">
                {matchedCategory.icon}
                <span>More in {matchedCategory.title}</span>
              </h4>
              <ul className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                {matchedCategory.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={`block text-xs font-medium px-3 py-2 rounded-lg transition-colors ${
                        item.href === `/technologies/${slug}`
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
