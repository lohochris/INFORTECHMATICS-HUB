import { useParams, Link } from 'react-router';
import { ABOUT_MEGA_MENU_DATA } from '../components/navigation/AboutMegaMenu';
import { OfficeLocations } from '../components/sections/OfficeLocations';
import {
  ShieldCheck,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Award,
  Building,
  FileText,
  Users,
  Target,
  Eye,
  Lock,
  Newspaper,
  BookOpen,
  Linkedin,
  Mail,
  Github,
} from 'lucide-react';

export function AboutSubPage() {
  const { slug = 'company' } = useParams<{ slug: string }>();

  // Find matching menu item and category from data
  let matchedCategory = ABOUT_MEGA_MENU_DATA[0];
  let matchedItem = matchedCategory.items[0];

  for (const cat of ABOUT_MEGA_MENU_DATA) {
    const item = cat.items.find((i) => i.href === `/about/${slug}`);
    if (item) {
      matchedCategory = cat;
      matchedItem = item;
      break;
    }
  }

  const isCacPage = slug === 'cac-certification';
  const isMissionPage = slug === 'mission';
  const isTeamPage = slug === 'team' || slug === 'leadership';
  const isLocationsPage = slug === 'locations';
  const isNewsPage = slug === 'news' || slug === 'insights' || slug === 'media-coverage';

  const teamMembers = [
    {
      name: 'Loho Christopher Dondo',
      role: 'CEO / Founder',
      bio: 'Visionary leader specializing in cybersecurity research, Software Engineering, Mathematical Modelling, Data Analytics, AI Automation and digital transformation strategies.',
      linkedin: 'https://www.linkedin.com/in/lohochristopher/',
      email: 'loho@infortechmatics.com',
      github: 'https://github.com/lohochris',
    },
    {
      name: 'Sarah Mitchell',
      role: 'Chief Technology Officer',
      bio: 'Expert in AI systems and automation with 15+ years in software architecture and development.',
      linkedin: 'https://linkedin.com/in/sarah-mitchell',
      email: 'sarah@infortechmatics.com',
    },
    {
      name: 'David Chen',
      role: 'Head of Research & Innovation',
      bio: 'Leading cybersecurity researcher with expertise in threat intelligence and digital forensics.',
      linkedin: 'https://linkedin.com/in/david-chen',
      email: 'david@infortechmatics.com',
      github: 'https://github.com/david-chen',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Lead Data Scientist',
      bio: 'Mathematical modeling specialist focused on predictive analytics and machine learning solutions.',
      linkedin: 'https://linkedin.com/in/emily-rodriguez',
      email: 'emily@infortechmatics.com',
    },
    {
      name: 'Michael Thompson',
      role: 'Senior Security Engineer',
      bio: 'Cybersecurity professional specializing in penetration testing and security infrastructure design.',
      linkedin: 'https://linkedin.com/in/michael-thompson',
      email: 'michael@infortechmatics.com',
      github: 'https://github.com/m-thompson',
    },
  ];

  const articles = [
    {
      title: 'The Future of AI Automation in Enterprise Systems',
      category: 'Artificial Intelligence',
      date: 'Aug 20, 2026',
      readTime: '5 min read',
      excerpt:
        'Explore how autonomous AI agents and machine learning algorithms are transforming traditional software architectures into adaptive enterprise engines.',
    },
    {
      title: 'Zero-Trust Cybersecurity Frameworks for Modern Enterprises',
      category: 'Cybersecurity',
      date: 'Aug 15, 2026',
      readTime: '7 min read',
      excerpt:
        'A technical deep-dive into implementing zero-trust network access, continuous identity verification, and telemetry audit trails.',
    },
    {
      title: 'Mathematical Modeling in Predictive Analytics',
      category: 'Data Science',
      date: 'Aug 10, 2026',
      readTime: '6 min read',
      excerpt:
        'How stochastic differential equations and statistical modeling optimize supply chain logistics and industrial risk management.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between">
      <main className="flex-1 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {/* Breadcrumb Navigation */}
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
              <span className="text-gray-600">About</span>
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

        {/* Corporate Page Hero / Header Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
              <Building className="w-3.5 h-3.5" />
              <span>{matchedCategory.title}</span>
            </span>

            {isCacPage && (
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#0D1B2A] text-emerald-400 text-xs font-mono font-bold rounded-full border border-emerald-900 shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>CAMA BN: 8545618</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-4">
            {matchedItem.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
            {isCacPage
              ? 'INFORTECHMATICS HUB is a fully registered legal enterprise under the Federal Republic of Nigeria Companies and Allied Matters Act 2020 (Business Name Registration No. 8545618 | TIN: 33271751-0001), committed to rigorous compliance, governance, and enterprise integrity.'
              : isMissionPage
              ? 'To empower organizations worldwide through innovative software solutions, cutting-edge cybersecurity research, data-driven analytics, and advanced mathematical modeling.'
              : `Explore ${matchedItem.title} specifications, governance standards, and operational frameworks engineered by INFORTECHMATICS HUB.`}
          </p>
        </div>

        {/* Dynamic Route Content Rendering */}
        {isMissionPage ? (
          /* Mission & Vision Section (migrated from MissionVision.tsx) */
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <div className="w-12 h-12 bg-[#0B5D34]/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-[#0B5D34]" />
              </div>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-4">Our Mission</h2>
              <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
                To empower organizations worldwide through innovative software solutions, cutting-edge cybersecurity research, data-driven analytics, and advanced mathematical modeling.
              </p>
              <div className="space-y-3 pt-4 border-t border-gray-100 text-xs font-semibold text-[#0D1B2A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B5D34]" />
                  <span>Mathematically Verified Architecture</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B5D34]" />
                  <span>Production-Grade Reliability &amp; SLAs</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <div className="w-12 h-12 bg-[#0B5D34]/10 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-[#0B5D34]" />
              </div>
              <h2 className="text-2xl font-bold text-[#0D1B2A] mb-4">Our Vision</h2>
              <p className="text-sm text-[#4A5568] leading-relaxed mb-6">
                To be a global beacon of technological excellence, pioneering transformation across industries while setting the highest standards for security, performance, and integrity.
              </p>
              <div className="space-y-3 pt-4 border-t border-gray-100 text-xs font-semibold text-[#0D1B2A]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B5D34]" />
                  <span>Zero-Trust Enterprise Security</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0B5D34]" />
                  <span>Autonomous AI &amp; Cloud Native Infrastructure</span>
                </div>
              </div>
            </div>
          </div>
        ) : isTeamPage ? (
          /* Leadership & Team Section (migrated from Team.tsx) */
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6 flex items-center gap-2">
              <Users className="w-6 h-6 text-[#0B5D34]" />
              <span>Leadership &amp; Engineering Specialists</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#0D1B2A] mb-1">{member.name}</h3>
                    <p className="text-xs font-bold text-[#0B5D34] uppercase tracking-wider mb-3">{member.role}</p>
                    <p className="text-xs text-[#4A5568] leading-relaxed mb-6">{member.bio}</p>
                  </div>
                  <div className="flex gap-3 pt-4 border-t border-gray-100">
                    {member.linkedin && (
                      <a href={member.linkedin} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0B5D34]">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    <a href={`mailto:${member.email}`} className="text-gray-400 hover:text-[#0B5D34]">
                      <Mail className="w-4 h-4" />
                    </a>
                    {member.github && (
                      <a href={member.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#0B5D34]">
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : isLocationsPage ? (
          /* Locations Section (migrated from OfficeLocations.tsx) */
          <div className="mb-12">
            <OfficeLocations />
          </div>
        ) : isNewsPage ? (
          /* News & Insights Section (migrated from Blog.tsx & Research.tsx) */
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#0D1B2A] mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#0B5D34]" />
              <span>Commercial Bulletins &amp; Engineering Research</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((art, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-[#0B5D34] uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {art.category}
                    </span>
                    <h3 className="text-base font-bold text-[#0D1B2A] mt-3 mb-2 leading-tight">{art.title}</h3>
                    <p className="text-xs text-[#4A5568] leading-relaxed mb-4">{art.excerpt}</p>
                  </div>
                  <div className="text-[11px] text-gray-400 font-mono pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span>{art.date}</span>
                    <span>{art.readTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Standard Enterprise Overview & Specifications */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm">
                <h2 className="text-xl font-bold text-[#0D1B2A] mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#0B5D34]" />
                  <span>Corporate Specifications &amp; Standards</span>
                </h2>

                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  At INFORTECHMATICS HUB, every methodology in {matchedItem.title.toLowerCase()} is governed by strict architectural principles, automated quality assurance, and zero-trust security standards designed for high-consequence enterprise environments.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    'ISO/IEC Standard Alignment & Audit Compliance',
                    'Mathematically Grounded Architecture & Verification',
                    'Enterprise SLA Commitments & Risk Governance',
                    'End-to-End Encryption & Security Posture',
                  ].map((pillar, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#0B5D34] shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-[#0D1B2A] leading-snug">
                        {pillar}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {isCacPage && (
                <div className="bg-gradient-to-br from-[#0D1B2A] to-[#162a3f] text-white rounded-2xl p-6 sm:p-8 border border-gray-800 shadow-md">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    <div>
                      <h3 className="text-lg font-bold text-white">CAC Registration Verification</h3>
                      <p className="text-xs text-gray-300 font-mono">Corporate Affairs Commission (CAC) Nigeria</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 pt-4 border-t border-gray-800 text-xs font-mono">
                    <div>
                      <span className="text-gray-400 block">Registration Name:</span>
                      <span className="text-emerald-400 font-bold">INFORTECHMATICS HUB</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Registration Number:</span>
                      <span className="text-emerald-400 font-bold">BN: 8545618</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Tax Identification Number:</span>
                      <span className="text-emerald-400 font-bold">TIN: 33271751-0001</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block">Statutory Framework:</span>
                      <span className="text-emerald-400 font-bold">CAMA 2020</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar CTA & Related Navigation */}
            <div className="space-y-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-bold text-[#0D1B2A] mb-2">
                  Need Feasibility Consultation?
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  Schedule a formal engineering audit or discuss enterprise architecture requirements with our technical leads.
                </p>
                <Link
                  to="/contact"
                  className="w-full py-3 bg-[#0B5D34] hover:bg-[#084828] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <span>Book Feasibility Audit</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34] mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#0B5D34]" />
                  <span>More in {matchedCategory.title}</span>
                </h4>
                <ul className="space-y-1.5">
                  {matchedCategory.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className={`block text-xs font-medium px-3 py-2 rounded-lg transition-colors ${
                          item.href === `/about/${slug}`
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
        )}
      </main>
    </div>
  );
}
