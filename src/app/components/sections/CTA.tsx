import { Link } from 'react-router';

export function CTA() {
  return (
    <section className="bg-[#0D1B2A] py-20 border-t border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <h2 className="text-4xl font-extrabold text-white mb-4">
          Ready to Elevate Your Digital Infrastructure?
        </h2>
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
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