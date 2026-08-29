import { Link } from 'react-router';

export function CTA() {
  return (
    <section className="bg-[#0D1B2A] py-20 border-t border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <span className="inline-block px-3 py-1 bg-white/10 text-emerald-300 text-xs font-bold uppercase tracking-wider rounded-full mb-4 border border-white/10">
          Enterprise Systems Engagement
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 leading-tight">
          Ready to Elevate Your Digital Infrastructure?
        </h2>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl mx-auto">
          Schedule an executive technical consultation or explore our enterprise cybersecurity and modeling platforms.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/contact?mode=audit"
            className="px-6 py-3.5 bg-[#0B5D34] hover:bg-[#074224] text-white font-bold rounded-lg transition-colors cursor-pointer shadow-lg inline-flex items-center justify-center"
          >
            Book Feasibility Audit
          </Link>
          <Link
            to="/platforms"
            className="px-6 py-3.5 bg-[#C0392B] hover:bg-[#962D22] text-white font-bold rounded-lg transition-colors cursor-pointer shadow-lg inline-flex items-center justify-center"
          >
            Explore Platforms
          </Link>
        </div>
      </div>
    </section>
  );
}