import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Globe, Building2, MessageSquare, ExternalLink } from 'lucide-react';

interface OfficeLocationsProps {
  variant?: 'standalone' | 'compact';
}

export function OfficeLocations({ variant = 'compact' }: OfficeLocationsProps) {
  const officeLocations = [
    {
      name: 'Kano Technology Centre (Headquarters & Innovation Lab)',
      type: 'Principal Operational Hub',
      address: '50 Wudil Road, Tarauni, Kano, Kano State, Nigeria',
      registration: 'CAMA BN: 8545618 | TIN: 33271751-0001',
      phones: [
        { number: '+234 812 600 0659', tel: '+2348126000659', wa: 'https://wa.me/2348126000659', label: 'Line 1 (WhatsApp)' },
        { number: '+234 817 371 4727', tel: '+2348173714727', wa: 'https://wa.me/2348173714727', label: 'Line 2 (WhatsApp)' },
      ],
      emails: ['contact@infortechmatics.com', 'kano@infortechmatics.com'],
      hours: 'Mon – Fri: 8:00 AM – 6:00 PM (WAT / GMT+1)',
      isHQ: true,
    },
  ];

  const internationalDesks = [
    {
      region: 'United Kingdom & European Delivery Desk',
      focus: 'Enterprise Architecture, UK Client Liaison & Cloud DevSecOps',
      email: 'uk@infortechmatics.com',
    },
    {
      region: 'GCC & Middle East Partner Desk',
      focus: 'Industrial Infrastructure Modeling & Algorithmic Solutions',
      email: 'gcc@infortechmatics.com',
    },
  ];

  if (variant === 'compact') {
    return (
      <div className="space-y-4">
        {/* Section Header */}
        <div className="flex items-center gap-2 pb-2 border-b border-gray-200">
          <Building2 className="w-4 h-4 text-[#0B5D34]" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B5D34]">
            Corporate Office Infrastructure
          </h4>
        </div>

        {/* Card 1: Kano Technology Centre Headquarters (Stacked Vertical) */}
        {officeLocations.map((office, idx) => (
          <div
            key={idx}
            className="bg-white rounded-xl p-5 border border-slate-200 border-t-4 border-t-[#0B5D34] shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B5D34]/10 text-[#0B5D34] text-[11px] font-bold rounded-full">
                <Building2 className="w-3 h-3" />
                <span>{office.type}</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-mono font-bold rounded border border-slate-200">
                <ShieldCheck className="w-3 h-3 text-[#0B5D34]" />
                <span>{office.registration}</span>
              </span>
            </div>

            <div>
              <h5 className="text-sm md:text-base font-bold text-[#0D1B2A] leading-snug break-words">
                {office.name}
              </h5>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              {/* Address */}
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0B5D34] shrink-0 mt-0.5" />
                <span className="leading-relaxed break-words">{office.address}</span>
              </div>

              {/* Phone & WhatsApp Lines */}
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#0B5D34] shrink-0 mt-1" />
                <div className="space-y-1.5 w-full">
                  {office.phones.map((p, pIdx) => (
                    <div
                      key={pIdx}
                      className="flex flex-wrap items-center justify-between gap-2 p-2 bg-slate-50 rounded-lg border border-slate-200/80"
                    >
                      <div>
                        <span className="text-[10px] text-slate-500 font-mono block">{p.label}</span>
                        <a href={`tel:${p.tel}`} className="text-xs font-mono font-bold text-[#0D1B2A] hover:text-[#0B5D34] transition-colors">
                          {p.number}
                        </a>
                      </div>
                      <a
                        href={p.wa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-1 bg-[#0B5D34] hover:bg-[#074224] text-white text-[10px] font-bold rounded transition-colors shadow-xs"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Email Addresses */}
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#0B5D34] shrink-0 mt-0.5" />
                <div className="space-y-0.5 font-mono">
                  {office.emails.map((m) => (
                    <a
                      key={m}
                      href={`mailto:${m}`}
                      className="block text-xs font-medium text-emerald-800 hover:underline transition-colors break-all"
                    >
                      {m}
                    </a>
                  ))}
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-center gap-2.5 pt-1 border-t border-slate-100 text-[11px] text-slate-500">
                <Clock className="w-3.5 h-3.5 text-[#0B5D34] shrink-0" />
                <span>{office.hours}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Cards 2 & 3: International Delivery Desks (Stacked Mini-Cards) */}
        <div className="space-y-3">
          {internationalDesks.map((desk, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-[#0B5D34] transition-all space-y-2"
            >
              <div className="flex items-center gap-1.5 text-[#0B5D34] font-bold text-[11px] uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>International Client Desk</span>
              </div>

              <h5 className="text-xs sm:text-sm font-bold text-[#0D1B2A] leading-snug break-words">
                {desk.region}
              </h5>

              <p className="text-xs text-slate-600 leading-relaxed">
                <strong className="text-[#0D1B2A]">Specialization:</strong> {desk.focus}
              </p>

              <div className="pt-1">
                <a
                  href={`mailto:${desk.email}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-800 hover:underline group"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span className="break-all">{desk.email}</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-[#0B5D34] transition-colors" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-16 border-t border-gray-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-3.5 py-1 bg-[#0B5D34]/10 text-[#0B5D34] text-xs font-bold uppercase tracking-widest rounded-full mb-3">
            Global Operations &amp; Headquarters
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0D1B2A] tracking-tight mb-3">
            Corporate Office Infrastructure
          </h2>
          <p className="text-base text-[#4A5568] leading-relaxed">
            Headquartered in Kano, Nigeria with specialized delivery desks for international enterprise client liaisons.
          </p>
        </div>

        {/* Headquarters Detailed Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-stretch">
          {officeLocations.map((office, idx) => (
            <div
              key={idx}
              className="lg:col-span-7 bg-gradient-to-br from-[#0D1B2A] via-[#112438] to-[#0B5D34] text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-full border border-emerald-500/30">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{office.type}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 text-gray-200 text-xs font-mono font-bold rounded-full border border-white/10">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{office.registration}</span>
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 leading-tight break-words">
                  {office.name}
                </h3>

                <div className="space-y-4 text-xs text-gray-200 font-medium mb-6">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-relaxed break-words">{office.address}</span>
                  </div>

                  {/* Phone Lines with WhatsApp Direct Chat links */}
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                    <div className="space-y-2 w-full">
                      {office.phones.map((p, pIdx) => (
                        <div key={pIdx} className="flex flex-wrap items-center justify-between gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                          <div>
                            <span className="text-[10px] text-gray-400 block font-mono uppercase">{p.label}</span>
                            <a href={`tel:${p.tel}`} className="font-mono text-emerald-300 hover:text-white font-bold transition-colors">
                              {p.number}
                            </a>
                          </div>
                          <a
                            href={p.wa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded transition-colors shadow-sm cursor-pointer"
                          >
                            <MessageSquare className="w-3 h-3" />
                            <span>WhatsApp Chat</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Emails */}
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-0.5 font-mono">
                      {office.emails.map((m) => (
                        <a key={m} href={`mailto:${m}`} className="block text-emerald-200 hover:text-white transition-colors break-all">
                          {m}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{office.hours}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-gray-400 font-mono gap-2">
                <span>INFORTECHMATICS HUB Ltd / Enterprise Entity</span>
                <span className="text-emerald-400 font-bold">Nigeria (WAT / GMT+1)</span>
              </div>
            </div>
          ))}

          {/* International Delivery Desks */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {internationalDesks.map((desk, idx) => (
              <div
                key={idx}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-6 shadow-sm hover:border-[#0B5D34] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2 text-[#0B5D34] font-bold text-xs">
                    <Globe className="w-4 h-4" />
                    <span className="uppercase tracking-wider">International Client Desk</span>
                  </div>

                  <h4 className="text-base sm:text-lg font-bold text-[#0D1B2A] mb-2 leading-tight break-words">
                    {desk.region}
                  </h4>

                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    <strong className="text-[#0D1B2A]">Specialization:</strong> {desk.focus}
                  </p>
                </div>

                <a
                  href={`mailto:${desk.email}`}
                  className="inline-flex items-center gap-2 text-xs font-bold font-mono text-[#0B5D34] hover:text-[#074224] group pt-2"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span className="break-all">{desk.email}</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
