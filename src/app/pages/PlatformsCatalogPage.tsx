import { Products } from '../components/sections/Products';
import { Ecosystem } from '../components/sections/Ecosystem';
import { Link } from 'react-router';
import { ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { BreadcrumbNav } from '../components/common/BreadcrumbNav';
import { PageHeroCard } from '../components/common/PageHeroCard';

export function PlatformsCatalogPage() {
  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Dynamic Breadcrumb */}
        <BreadcrumbNav
          items={[
            { label: 'Platforms' },
            { label: 'Deployed Commercial Catalog' },
          ]}
        />

        {/* Corporate Header */}
        <PageHeroCard
          eyebrow="Proprietary Software Catalog"
          eyebrowIcon={<Cpu className="w-3.5 h-3.5" />}
          badge="8 Active Deployed Platforms"
          badgeIcon={<ShieldCheck className="w-3.5 h-3.5" />}
          title="Enterprise Platforms & Subdomain Ecosystem"
          description="Production-grade commercial software suites deployed live across healthcare management, threat intelligence, privacy risk auditing, and institutional governance."
          className="mb-10"
        >
          <Link
            to="/contact?inquiry=platform-build"
            className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#0B5D34] hover:bg-[#074224] px-4 py-2.5 rounded-xl transition-all shadow-md group cursor-pointer"
          >
            <span>Request Custom Platform Architecture</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </PageHeroCard>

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
