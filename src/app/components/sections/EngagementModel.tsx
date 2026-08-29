import { Cpu, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';

export function EngagementModel() {
  const steps = [
    {
      number: '01',
      title: 'Architecture & Feasibility Sprint',
      duration: '2–3 Weeks',
      icon: Cpu,
      accent: '#0B5D34',
      badge: 'Sprint Phase',
      description:
        'We de-risk complex technical initiatives before writing production code through rigorous mathematical modeling, system architecture documentation, and interactive prototyping.',
      deliverables: [
        'Comprehensive Technical Risk & Feasibility Audit',
        'Stochastic & Algorithmic Modeling Proof-of-Concept',
        'System Architecture Document (SAD) & API Schemas',
        'Clickable High-Fidelity Executive Prototype',
      ],
    },
    {
      number: '02',
      title: 'Fixed-Budget, Scope-Controlled Build',
      duration: 'Agile Sprints (4–12 Weeks)',
      icon: Zap,
      accent: '#12834B',
      badge: 'Production Delivery',
      description:
        'Milestone-driven software engineering executed in 2-week sprints with guaranteed scope bounds, production-grade test coverage, containerization, and zero vendor lock-in.',
      deliverables: [
        'Cloud-Native Microservices & Serverless Architecture',
        'Automated CI/CD Security & Testing Pipelines (80%+ Coverage)',
        'Infrastructure-as-Code (Terraform / Docker / Kubernetes)',
        'Full Source Code Ownership & IP Handover',
      ],
    },
    {
      number: '03',
      title: 'Managed Reliability & SLA Retainer',
      duration: 'Ongoing Operations',
      icon: ShieldCheck,
      accent: '#C0392B',
      badge: 'Continuous Governance',
      description:
        'Round-the-clock infrastructure governance, predictive telemetry monitoring, continuous model recalibration, and guaranteed uptime SLAs for mission-critical deployments.',
      deliverables: [
        '24/7 Automated Anomaly Detection & Incident Response',
        'Continuous Model Tuning & Telemetry Optimization',
        'Cloud Infrastructure & Cost Optimization Audits',
        'Guaranteed Uptime Service Level Agreements (SLAs)',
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
    <section id="methodology" className="bg-[#F8FAFC] py-20 scroll-mt-20 border-t border-b border-gray-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 bg-[#0B5D34]/10 text-[#0B5D34] text-xs font-bold uppercase tracking-wider rounded-full mb-3">
            Engagement Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            How We Partner &amp; Deliver Enterprise Systems
          </h2>
          <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Our structured 3-phase delivery framework combines applied mathematics with agile software engineering to eliminate technical risk and ensure predictable ROI.
          </p>
        </div>

        {/* 3-Step Process Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Top Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-1.5"
                  style={{ backgroundColor: step.accent }}
                ></div>

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black font-mono text-gray-300 group-hover:text-[#0D1B2A] transition-colors">
                      {step.number}
                    </span>
                    <span
                      className="px-3 py-1 text-xs font-bold rounded-full"
                      style={{
                        backgroundColor: `${step.accent}15`,
                        color: step.accent,
                      }}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: `${step.accent}12` }}>
                    <Icon className="w-6 h-6" style={{ color: step.accent }} />
                  </div>

                  <h3 className="text-xl font-bold text-[#0D1B2A] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs font-mono font-semibold text-gray-500 mb-4">
                    Timeline: {step.duration}
                  </p>

                  <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
                    {step.description}
                  </p>

                  <div className="border-t border-gray-100 pt-5 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34]">
                      Key Deliverables
                    </h4>
                    {step.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#4A5568]">
                        <CheckCircle2 className="w-4 h-4 text-[#0B5D34] flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Trigger */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-[#0D1B2A]">
              Ready to Initiating an Architecture Sprint?
            </h3>
            <p className="text-sm text-[#4A5568]">
              We audit existing codebases, evaluate mathematical models, and build clickable system prototypes in 14 days.
            </p>
          </div>
          <button
            onClick={scrollToContact}
            className="px-6 py-3.5 bg-[#0B5D34] hover:bg-[#074224] text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <span>Schedule Technical Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
