import { useParams, Link } from 'react-router';
import { PLATFORMS_ARCHITECTURE_DATA } from '../components/navigation/PlatformsArchitectureMegaMenu';
import { ChevronRight, CheckCircle2, ArrowRight, Cpu, Layers, ShieldCheck } from 'lucide-react';

export function ArchitectureSubPage() {
  const { slug = 'cloud-native' } = useParams<{ slug: string }>();

  const archSection = PLATFORMS_ARCHITECTURE_DATA[2]; // Technical Architecture
  const matchedItem = archSection.items.find(
    (i) => !i.isExternal && i.href === `/architecture/${slug}`
  ) || archSection.items[0];

  const defaultBlueprints = [
    'Zero-Downtime Auto-Scaling Multi-Region Cloud Topology',
    'Stochastic Failure Prediction & Anomaly Telemetry Engine',
    'End-to-End Encrypted DevSecOps & Zero-Trust Governance',
    'High-Concurrency Async Microservices SLA Framework',
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Dynamic Breadcrumb */}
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
              <span className="text-gray-600">Architecture</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li className="text-[#0D1B2A] font-bold truncate max-w-[200px] sm:max-w-none">
              {matchedItem.title}
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
              <Cpu className="w-3.5 h-3.5" />
              <span>Systems Engineering Track</span>
            </span>

            {'badge' in matchedItem && matchedItem.badge && (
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
            Engineering mathematically verified, fault-tolerant system blueprints tailored for high-stakes enterprise applications and mission-critical cloud backends.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#0D1B2A] mb-4 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#0B5D34]" />
                <span>Architectural Blueprints &amp; Specifications</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defaultBlueprints.map((bp, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-[#0D1B2A] leading-snug">{bp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0D1B2A] mb-2">Request Architecture Audit</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Schedule a formal systems engineering review with our principal software architects.
              </p>
              <Link
                to="/#contact"
                className="w-full py-3 bg-[#0B5D34] hover:bg-[#084828] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Request Architecture Audit</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
