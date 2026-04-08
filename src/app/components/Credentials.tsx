import { Award, GraduationCap, Building2 } from 'lucide-react';

export function Credentials() {
  const certifications = [
    {
      type: 'Certifications',
      icon: Award,
      items: [
        'Certified Information Systems Security Professional (CISSP)',
        'Certified Ethical Hacker (CEH)',
        'AWS Certified Security - Specialty',
        'Certified Information Security Manager (CISM)',
      ],
    },
    {
      type: 'Workshops & Training',
      icon: GraduationCap,
      items: [
        'Advanced Penetration Testing Workshop',
        'AI/ML for Cybersecurity Applications',
        'Cloud Security Architecture Training',
        'Digital Forensics & Incident Response',
      ],
    },
    {
      type: 'Institutional Affiliations',
      icon: Building2,
      items: [
        'IEEE Computer Society Member',
        'ACM SIGSAC Research Contributor',
        'ISACA Professional Member',
        'OWASP Foundation Partner',
      ],
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <h2 className="text-4xl font-semibold text-[#0B1F3A] text-center mb-12">
          Certifications & Credentials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-[#4F46E5]/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#4F46E5]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0B1F3A]">
                    {category.type}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-[#4F46E5] rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-600 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
