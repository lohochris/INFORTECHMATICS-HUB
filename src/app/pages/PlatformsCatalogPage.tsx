import { Products } from '../components/sections/Products';
import { Ecosystem } from '../components/sections/Ecosystem';
import { Link } from 'react-router';
import { ChevronRight, ArrowRight, Layers, ShieldCheck, Globe, Cpu } from 'lucide-react';

export function PlatformsCatalogPage() {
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
              <span className="text-gray-600">Platforms</span>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </li>
            <li className="text-[#0D1B2A] font-bold">
              Deployed Commercial Catalog
            </li>
          </ol>
        </nav>

        {/* Corporate Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
              <Cpu className="w-3.5 h-3.5" />
              <span>Proprietary Software Catalog</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0D1B2A] text-emerald-400 text-xs font-mono font-bold rounded-full border border-emerald-900 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>8 Active Deployed Platforms</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            Enterprise Platforms &amp; Subdomain Ecosystem
          </h1>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed mb-6">
            Production-grade commercial software suites deployed live across healthcare management, threat intelligence, privacy risk auditing, and institutional governance.
          </p>

          <Link
            to="/contact?inquiry=platform-build"
            className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#0B5D34] hover:bg-[#074224] px-4 py-2.5 rounded-xl transition-all shadow-md group cursor-pointer"
          >
            <span>Request Custom Platform Architecture</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Full Commercial Software Catalog */}
        <Products />

        {/* Subdomain Ecosystem Directory */}
        <div className="mt-12">
          <Ecosystem />
        </div>
      </main>
    </div>
  );
}
