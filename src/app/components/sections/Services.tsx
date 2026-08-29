import { BarChart3, Code2, ShieldCheck, Server, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';

export function Services() {
  const pillars = [
    {
      pillar: 'Pillar 1',
      title: 'Tech & Data Solutions',
      subtitle: 'Stochastic Modeling & Analytics Engines',
      icon: BarChart3,
      accent: '#0B5D34',
      metric: '99.9% Predictive Reliability',
      metricSub: 'Failure risk reduction in industrial grids',
      description:
        'We engineer custom mathematical modeling frameworks, predictive analytics pipelines, and computational optimization tools to eliminate operational downtime and de-risk high-consequence infrastructure.',
      offerings: [
        'Stochastic Equipment Degradation Modeling',
        'Predictive Anomaly & Failure Forecast Engines',
        'High-Throughput Time-Series Analytics Pipelines',
        'Algorithmic Process & Resource Optimization',
      ],
    },
    {
      pillar: 'Pillar 2',
      title: 'Custom Software Development',
      subtitle: 'Cloud-Native & Full-Stack Systems',
      icon: Code2,
      accent: '#12834B',
      metric: 'Sub-50ms API Latencies',
      metricSub: 'Engineered for high-concurrency workloads',
      description:
        'End-to-end B2B software engineering across cloud-native architectures, distributed serverless backends, multi-tenant SaaS platforms, and resilient REST/GraphQL API microservices.',
      offerings: [
        'Enterprise Web Apps (React / Next.js / TypeScript)',
        'High-Concurrency Microservice Architecture (Go / Python)',
        'Multi-Tenant SaaS & Client Portal Engineering',
        'Legacy Codebase Refactoring & Modernization',
      ],
    },
    {
      pillar: 'Pillar 3',
      title: 'Cyber Security & DevSecOps',
      subtitle: 'Zero-Trust Hardening & Compliance',
      icon: ShieldCheck,
      accent: '#C0392B',
      metric: 'Zero-Trust Architecture',
      metricSub: 'Continuous automated vulnerability auditing',
      description:
        'Comprehensive security architecture governance, automated CI/CD pipeline security controls, cloud infrastructure posture hardening, and regulatory compliance verification.',
      offerings: [
        'Automated DevSecOps Pipeline Integration',
        'Cloud Infrastructure & Kubernetes Posture Hardening',
        'Vulnerability Auditing & Penetration Testing',
        'ISO 27001 & SOC2 Compliance Readiness',
      ],
    },
    {
      pillar: 'Pillar 4',
      title: 'IT Solutions & Managed Retainers',
      subtitle: 'Mission-Critical SLA & Cloud Governance',
      icon: Server,
      accent: '#0D1B2A',
      metric: '99.99% Guaranteed SLA Uptime',
      metricSub: '24/7 automated monitoring & SLA response',
      description:
        'Managed cloud operations, continuous SLA uptime monitoring, automated incident remediation, and strategic infrastructure retainer management for mission-critical digital systems.',
      offerings: [
        '24/7 Automated Infrastructure & SLA Monitoring',
        'Cloud Migration & Terraform Infrastructure-as-Code',
        'Disaster Recovery & High-Availability Failover',
        'Ongoing Retainer Engineering & System Maintenance',
      ],
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="solutions" className="bg-[#F8FAFC] py-20 scroll-mt-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 bg-[#0B5D34]/10 text-[#0B5D34] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Core Enterprise Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            Engineering Solutions &amp; Services
          </h2>
          <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Our capabilities are directly mapped to our registered business pillars, delivering quantifiable computational models, cloud systems, and security governance.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Accent Top Strip */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: item.accent }}
                ></div>

                <div>
                  {/* Pillar Label & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0B5D34] font-mono">
                      {item.pillar}
                    </span>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.accent}12` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: item.accent }} />
                    </div>
                  </div>

                  {/* Titles */}
                  <h3 className="text-2xl font-bold text-[#0D1B2A] mb-1 group-hover:text-[#0B5D34] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-gray-500 mb-4">
                    {item.subtitle}
                  </p>

                  {/* Quantifiable Metric Box */}
                  <div className="mb-6 p-4 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0B5D34]/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-4 h-4 text-[#0B5D34]" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#0D1B2A]">
                        {item.metric}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.metricSub}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Key Offerings */}
                  <div className="space-y-2.5 mb-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34]">
                      Core Deliverables
                    </h4>
                    {item.offerings.map((offering, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#4A5568]">
                        <CheckCircle2 className="w-4 h-4 text-[#0B5D34] flex-shrink-0 mt-0.5" />
                        <span className="font-medium">{offering}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer Link */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                    onClick={scrollToContact}
                    className="text-xs font-bold text-[#0B5D34] hover:text-[#074224] flex items-center gap-1.5 transition-colors cursor-pointer group-hover:translate-x-1 duration-200"
                  >
                    <span>Request Pillar Assessment</span>
                    <ArrowRight className="w-3.5 h-3.5" />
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
