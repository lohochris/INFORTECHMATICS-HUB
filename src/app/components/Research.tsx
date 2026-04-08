import { FlaskConical, ExternalLink } from 'lucide-react';

export function Research() {
  const publications = [
    {
      title: 'Advanced Threat Detection Using Machine Learning Models',
      abstract: 'A comprehensive study on leveraging AI-powered threat detection systems to identify and mitigate zero-day vulnerabilities in real-time network environments.',
      category: 'Cybersecurity',
      color: '#4F46E5',
      link: '#',
    },
    {
      title: 'Digital Footprint Analysis: Privacy Risk Assessment Framework',
      abstract: 'Novel framework for quantifying digital footprint exposure and privacy risks across multiple online platforms using mathematical modeling techniques.',
      category: 'AI',
      color: '#14B8A6',
      link: '#',
    },
    {
      title: 'Mathematical Models for Predicting Cyber Attack Patterns',
      abstract: 'Statistical and computational modeling approaches for predicting attack vectors and threat actor behavior in enterprise security systems.',
      category: 'Modelling',
      color: '#8B5CF6',
      link: '#',
    },
    {
      title: 'Automated Security Awareness Training Systems',
      abstract: 'Research on adaptive learning systems that personalize cybersecurity training content based on user behavior and vulnerability patterns.',
      category: 'Cybersecurity',
      color: '#4F46E5',
      link: '#',
    },
    {
      title: 'Blockchain-Based Identity Verification for IoT Devices',
      abstract: 'Decentralized authentication protocols for securing Internet of Things ecosystems using distributed ledger technologies and cryptographic validation.',
      category: 'AI',
      color: '#14B8A6',
      link: '#',
    },
    {
      title: 'Data Analytics for Security Operations Centers',
      abstract: 'Big data analytics frameworks designed to enhance SOC efficiency through predictive analytics and automated incident response workflows.',
      category: 'Modelling',
      color: '#8B5CF6',
      link: '#',
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-20">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="flex items-center justify-center gap-3 mb-12">
          <FlaskConical className="w-8 h-8 text-[#4F46E5]" />
          <h2 className="text-4xl font-semibold text-[#0B1F3A]">
            Research & Publications
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {publications.map((paper, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-[#0B1F3A] leading-tight flex-1">
                  {paper.title}
                </h3>
                <a
                  href={paper.link}
                  className="ml-3 text-gray-400 hover:text-[#4F46E5] transition-colors flex-shrink-0"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                {paper.abstract}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className="inline-block px-3 py-1 text-xs font-medium rounded-full"
                  style={{
                    backgroundColor: `${paper.color}15`,
                    color: paper.color,
                  }}
                >
                  {paper.category}
                </span>
                <a
                  href={paper.link}
                  className="text-sm text-[#4F46E5] hover:text-[#4338CA] transition-colors"
                >
                  View Paper →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
