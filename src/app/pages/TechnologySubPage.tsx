import { useParams, Link } from 'react-router';
import { TECHNOLOGIES_MEGA_MENU_DATA } from '../components/navigation/TechnologiesMegaMenu';
import { CheckCircle2, ArrowRight, Code2, Cpu, Terminal, ShieldCheck } from 'lucide-react';
import { BreadcrumbNav } from '../components/common/BreadcrumbNav';
import { PageHeroCard } from '../components/common/PageHeroCard';
import { SectionHeaderCard } from '../components/common/SectionHeaderCard';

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
        <BreadcrumbNav
          items={[
            { label: 'Technologies' },
            { label: matchedCategory.title },
            { label: matchedItem.title },
          ]}
        />

        {/* Corporate Technology Hero Banner */}
        <PageHeroCard
          eyebrow={`${matchedCategory.title} Competency`}
          eyebrowIcon={<Terminal className="w-3.5 h-3.5" />}
          badge={matchedItem.badge}
          badgeIcon={<ShieldCheck className="w-3.5 h-3.5" />}
          title={matchedItem.title}
          description={`Deploying enterprise-grade ${matchedItem.title} capabilities for high-consequence business applications, cloud platforms, and mathematical computing architectures.`}
        />

        {/* Grid Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Architectural Capabilities Card */}
            <SectionHeaderCard
              title="Production Engineering Capabilities"
              icon={<Cpu />}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {defaultCapabilities.map((cap, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                    <span className="text-xs font-semibold text-slate-900 leading-snug">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </SectionHeaderCard>

            {/* Technical Specifications Matrix Card */}
            <SectionHeaderCard
              title="Ecosystem & Standards Matrix"
              icon={<Code2 />}
              variant="dark"
              headingLevel="h3"
              subtitle={`Key architectural standards maintained by INFORTECHMATICS HUB across ${matchedItem.title} deployments:`}
            >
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
            </SectionHeaderCard>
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
