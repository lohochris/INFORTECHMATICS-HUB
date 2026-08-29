import { useParams, Link } from 'react-router';
import { PLATFORMS_ARCHITECTURE_DATA } from '../components/navigation/PlatformsArchitectureMegaMenu';
import { CheckCircle2, ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { BreadcrumbNav } from '../components/common/BreadcrumbNav';
import { PageHeroCard } from '../components/common/PageHeroCard';
import { SectionHeaderCard } from '../components/common/SectionHeaderCard';

export function MethodologySubPage() {
  const { slug = 'fbsc' } = useParams<{ slug: string }>();

  const methSection = PLATFORMS_ARCHITECTURE_DATA[3]; // Delivery Methodology
  const matchedItem = methSection.items.find(
    (i) => !i.isExternal && i.href === `/methodology/${slug}`
  ) || methSection.items[0];

  const defaultStandards = [
    'Fixed-Budget Scope-Controlled Delivery Model (FBSC)',
    'Strict SLA Commitments & Automated QA Pipeline Testing',
    'ISO/IEC Standard Compliance & Security Governance',
    'Agile Architecture Sprints & Milestone Audits',
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Dynamic Breadcrumb */}
        <BreadcrumbNav
          items={[
            { label: 'Methodology' },
            { label: matchedItem.title },
          ]}
        />

        {/* Hero Header */}
        <PageHeroCard
          eyebrow="Delivery Framework"
          eyebrowIcon={<Layers className="w-3.5 h-3.5" />}
          badge={'badge' in matchedItem ? (matchedItem.badge as string) : undefined}
          badgeIcon={<ShieldCheck className="w-3.5 h-3.5" />}
          title={matchedItem.title}
          description="De-risking software delivery through structured Project Management Office (PMO) governance, scope-controlled budgeting, and automated QA pipelines."
        />

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <SectionHeaderCard
              title="Delivery Standards & QA Guarantees"
              icon={<CheckCircle2 />}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defaultStandards.map((std, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-900 leading-snug">{std}</span>
                  </div>
                ))}
              </div>
            </SectionHeaderCard>
          </div>

          {/* Sidebar CTA */}
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0D1B2A] mb-2">Initiate Scoping Sprint</h3>
              <p className="text-xs text-gray-600 leading-relaxed mb-4">
                Start a 2-to-3 week discovery sprint to establish fixed-budget project scopes.
              </p>
              <Link
                to="/#contact"
                className="w-full py-3 bg-[#0B5D34] hover:bg-[#084828] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Initiate Scoping Sprint</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
