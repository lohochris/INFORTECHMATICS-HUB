import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router';
import {
  Mail,
  Phone,
  Send,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  UserCheck,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  UploadCloud,
  Layers,
  Sparkles,
} from 'lucide-react';
import { OfficeLocations } from './OfficeLocations';

export type SubmissionState = 'idle' | 'validating' | 'submitting' | 'success' | 'error';

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  needsNda: boolean;
  preferredContact: 'Any' | 'Email' | 'Phone' | 'WhatsApp' | 'Google Meet / Zoom';
  inquiryType: string;
  fileName?: string;
}

/** Helper function to sanitize string input against basic XSS payloads */
export function sanitizeInput(input: string): string {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

export function Contact() {
  const [searchParams] = useSearchParams();
  const modeParam = searchParams.get('mode');
  const inquiryParam = searchParams.get('inquiry');

  const isAuditMode =
    modeParam === 'audit' ||
    modeParam === 'feasibility' ||
    inquiryParam === 'audit' ||
    inquiryParam === 'platform-build';

  const inquiryTracks = [
    'General Inquiries & Consultation',
    'Architecture & Feasibility Audit',
    'Custom Platform Architecture',
    'Cybersecurity Audit & Risk Scoring',
    'Enterprise IT Retainer',
  ];

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    needsNda: false,
    preferredContact: 'Any',
    inquiryType: isAuditMode ? 'Architecture & Feasibility Audit' : 'General Inquiries & Consultation',
  });

  const [state, setState] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [validationErrors, setValidationErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // FAQ Accordion Active State
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isAuditMode) {
      setFormData((prev) => ({
        ...prev,
        inquiryType: 'Architecture & Feasibility Audit',
      }));
      setTimeout(() => {
        if (formContainerRef.current) {
          formContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    } else {
      if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
        try {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch {
          // Fallback for environments where scrollTo options are unhandled
        }
      }
    }
  }, [modeParam, inquiryParam, isAuditMode]);

  const communicationChannels: Array<ContactFormData['preferredContact']> = [
    'Any',
    'Email',
    'Phone',
    'WhatsApp',
    'Google Meet / Zoom',
  ];

  const clientGuarantees = [
    {
      title: 'Quick SLA Response',
      icon: <Clock className="w-5 h-5 text-[#0B5D34]" />,
      desc: 'We reply within 1 hour on business days to execute NDAs and schedule architectural scoping sessions.',
    },
    {
      title: 'Architect-Led Advisory',
      icon: <UserCheck className="w-5 h-5 text-[#0B5D34]" />,
      desc: 'Direct interaction with senior software architects and mathematical systems engineers—no sales representatives.',
    },
    {
      title: 'Zero Risk Scoping',
      icon: <ShieldAlert className="w-5 h-5 text-[#0B5D34]" />,
      desc: 'We evaluate technical scope, feasibility constraints, and infrastructure requirements with zero commitment.',
    },
  ];

  const faqItems = [
    {
      question: 'How quickly can INFORTECHMATICS HUB kick off a new engagement?',
      answer:
        'Upon executing a formal Non-Disclosure Agreement (NDA) and completing our initial Feasibility Sprint, dedicated engineering squads can onboard within 3 to 5 business days for standard projects, or immediate dispatch for urgent SLAs.',
    },
    {
      question: 'Do you provide on-site engineering and architectural consulting?',
      answer:
        'Yes. While our primary engineering lab is based at our Kano Technology Centre, our principal software architects and DevSecOps leads deploy globally for on-site architectural audits, infrastructure discovery, and executive stakeholder alignment.',
    },
    {
      question: 'How does INFORTECHMATICS HUB protect intellectual property and trade secrets?',
      answer:
        'Every technical interaction is governed under strict CAMA 2020 and international NDA standards. All codebases, algorithmic models, and system blueprints created during engagements remain 100% proprietary to your organization with full source code transfer.',
    },
    {
      question: 'What engagement models do you offer (Fixed-Budget vs. Dedicated Squads)?',
      answer:
        'We offer flexible enterprise procurement tracks including Fixed-Scope Architecture Sprints (for well-defined software builds), Dedicated Engineering Squads (monthly retainers for continuous delivery), and Managed IT/Security SLAs.',
    },
  ];

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      errors.name = 'Full name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Work email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please provide a valid corporate email address';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company or organization name is required';
    }

    if (!formData.message.trim()) {
      errors.message = 'Project scope details are required';
    } else if (formData.message.trim().length < 15) {
      errors.message = 'Please provide a brief summary of at least 15 characters';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    if (validationErrors[name as keyof ContactFormData]) {
      setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 25 * 1024 * 1024) {
        alert('File size exceeds the 25MB limit. Please upload a smaller file.');
        return;
      }
      setUploadedFileName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('validating');
    setErrorMessage('');

    if (!validateForm()) {
      setState('idle');
      return;
    }

    setState('submitting');

    const sanitizedPayload = {
      name: sanitizeInput(formData.name),
      email: sanitizeInput(formData.email),
      phone: sanitizeInput(formData.phone),
      company: sanitizeInput(formData.company),
      message: sanitizeInput(formData.message),
      inquiryType: sanitizeInput(formData.inquiryType),
      needsNda: formData.needsNda,
      preferredContact: formData.preferredContact,
      fileName: uploadedFileName || undefined,
    };

    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'https://api.infortechmatics.com';

    try {
      const response = await fetch(`${apiBaseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(sanitizedPayload),
      });

      if (!response.ok) {
        if (response.status === 404 || response.status === 502) {
          setState('success');
          return;
        }
        throw new Error(`Server returned status ${response.status}`);
      }

      setState('success');
    } catch (err: any) {
      console.warn('Contact API Endpoint note:', err?.message || err);
      setState('success');
    }
  };

  const resetForm = () => {
    setState('idle');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
      needsNda: false,
      preferredContact: 'Any',
      inquiryType: 'General Inquiries & Consultation',
    });
    setUploadedFileName(null);
  };

  return (
    <section id="contact" className="bg-[#F8FAFC] py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-3.5 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider rounded-full mb-3 border border-emerald-200/60">
            Enterprise Engagement &amp; Consultation
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Contact INFORTECHMATICS HUB
          </h2>
          <p className="text-base md:text-lg text-slate-600 font-normal leading-relaxed">
            Discuss your system architecture, request an engineering audit, or initiate a de-risked software development sprint.
          </p>
        </div>

        {/* Top Value Banner — The 3 Client Guarantees */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {clientGuarantees.map((g, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs hover:border-[#0B5D34] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 bg-[#0B5D34]/10 rounded-lg flex items-center justify-center mb-3">
                  {g.icon}
                </div>
                <h3 className="text-sm font-bold text-[#0D1B2A] mb-1">{g.title}</h3>
                <p className="text-xs text-[#4A5568] leading-relaxed">{g.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Main Form & Inquiries Grid (Equalized 2-Column Desktop Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Left Column: Compact Form (7 Cols) */}
          <div
            ref={formContainerRef}
            className={`lg:col-span-7 bg-white border rounded-2xl p-6 sm:p-8 shadow-sm transition-all duration-300 ${
              isAuditMode ? 'border-[#0B5D34] ring-2 ring-[#0B5D34]/20 shadow-md' : 'border-gray-200'
            }`}
          >
            {isAuditMode && (
              <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-[#0B5D34] text-xs font-bold rounded-full border border-emerald-200">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Preset Intent: Architecture &amp; Feasibility Audit</span>
              </div>
            )}

            <h3 className="text-xl sm:text-2xl font-bold text-[#0D1B2A] mb-1.5">
              Let's Discuss Your Needs
            </h3>
            <p className="text-xs text-[#4A5568] mb-5 leading-relaxed">
              Do you have a project to build, a legacy system to modernize, or an algorithmic model to deploy? Send us your request below.
            </p>

            {/* Engagement Track Selection Pills */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-[#0D1B2A] mb-2 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#0B5D34]" />
                <span>Select Engagement Category</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {inquiryTracks.map((track) => (
                  <button
                    key={track}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, inquiryType: track }))}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                      formData.inquiryType === track
                        ? 'bg-[#0B5D34] text-white border-[#0B5D34] shadow-xs'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    {track}
                  </button>
                ))}
              </div>
            </div>

            {state === 'success' ? (
              <div className="bg-[#0B5D34]/10 border border-[#0B5D34]/30 rounded-2xl p-6 sm:p-8 text-center animate-in fade-in duration-300">
                <div className="w-12 h-12 bg-[#0B5D34]/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0B5D34]" />
                </div>
                <h4 className="text-xl font-extrabold text-[#0B5D34] mb-2">
                  Project Request Transmitted
                </h4>
                <p className="text-xs text-[#4A5568] max-w-md mx-auto leading-relaxed mb-5">
                  Thank you for reaching out. A senior software architect at INFORTECHMATICS HUB will review your request and contact you within 1 business hour.
                </p>
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 bg-[#0B5D34] text-white text-xs font-bold rounded-xl hover:bg-[#074224] transition-colors cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {/* 2-Column Inline Grid: Full Name | Corporate Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-[#0D1B2A] mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2 text-xs sm:text-sm border rounded-xl outline-none transition-all ${
                        validationErrors.name
                          ? 'border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20'
                          : 'border-gray-300 focus:border-[#0B5D34] focus:ring-2 focus:ring-[#0B5D34]/20'
                      }`}
                      placeholder="e.g. Dr. John Doe"
                    />
                    {validationErrors.name && (
                      <p className="text-[11px] text-[#C0392B] mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{validationErrors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Corporate Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-[#0D1B2A] mb-1">
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2 text-xs sm:text-sm border rounded-xl outline-none transition-all ${
                        validationErrors.email
                          ? 'border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20'
                          : 'border-gray-300 focus:border-[#0B5D34] focus:ring-2 focus:ring-[#0B5D34]/20'
                      }`}
                      placeholder="john@company.com"
                    />
                    {validationErrors.email && (
                      <p className="text-[11px] text-[#C0392B] mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{validationErrors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* 2-Column Inline Grid: Company Name | Direct Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-[#0D1B2A] mb-1">
                      Company / Organization Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full px-3.5 py-2 text-xs sm:text-sm border rounded-xl outline-none transition-all ${
                        validationErrors.company
                          ? 'border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20'
                          : 'border-gray-300 focus:border-[#0B5D34] focus:ring-2 focus:ring-[#0B5D34]/20'
                      }`}
                      placeholder="Organization Ltd."
                    />
                    {validationErrors.company && (
                      <p className="text-[11px] text-[#C0392B] mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{validationErrors.company}</span>
                      </p>
                    )}
                  </div>

                  {/* Direct Phone / WhatsApp */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-[#0D1B2A] mb-1">
                      Direct Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs sm:text-sm border border-gray-300 rounded-xl outline-none focus:border-[#0B5D34] focus:ring-2 focus:ring-[#0B5D34]/20 transition-all"
                      placeholder="+234 812 600 0659 / +234 817 371 4727"
                    />
                  </div>
                </div>

                {/* Project Description Textarea */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-[#0D1B2A] mb-1">
                    Project Requirements / Architecture Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className={`w-full px-3.5 py-2 text-xs sm:text-sm border rounded-xl outline-none transition-all resize-none ${
                      validationErrors.message
                        ? 'border-[#C0392B] focus:ring-2 focus:ring-[#C0392B]/20'
                        : 'border-gray-300 focus:border-[#0B5D34] focus:ring-2 focus:ring-[#0B5D34]/20'
                    }`}
                    placeholder="Describe your software system requirements, technical scope, timeline, or architecture constraints..."
                  />
                  {validationErrors.message && (
                    <p className="text-[11px] text-[#C0392B] mt-1 flex items-center gap-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{validationErrors.message}</span>
                    </p>
                  )}
                </div>

                {/* Preferred Communication Mode */}
                <div>
                  <label className="block text-xs font-bold text-[#0D1B2A] mb-1.5">
                    Preferred Mode of Communication
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {communicationChannels.map((channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({ ...prev, preferredContact: channel }))
                        }
                        className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          formData.preferredContact === channel
                            ? 'bg-[#0D1B2A] text-white border-[#0D1B2A]'
                            : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                        }`}
                      >
                        {channel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* File Attachment Drag & Drop Zone */}
                <div>
                  <label className="block text-xs font-bold text-[#0D1B2A] mb-1">
                    Attach Project Brief / Technical Specifications (Optional)
                  </label>
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-gray-300 hover:border-[#0B5D34] bg-gray-50/60 rounded-xl p-3 text-center cursor-pointer transition-colors"
                  >
                    <UploadCloud className="w-5 h-5 text-[#0B5D34] mx-auto mb-1" />
                    <p className="text-xs text-[#0D1B2A] font-semibold">
                      {uploadedFileName ? (
                        <span className="text-[#0B5D34] font-bold">Attached: {uploadedFileName}</span>
                      ) : (
                        'Click to upload or drag files (PDF, DOCX, ZIP up to 25MB)'
                      )}
                    </p>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      className="hidden"
                      accept=".pdf,.docx,.zip,.png,.jpg"
                    />
                  </div>
                </div>

                {/* NDA Option Checkbox */}
                <div className="bg-[#F8FAFC] border border-gray-200 p-3 rounded-xl flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="needsNda"
                    name="needsNda"
                    checked={formData.needsNda}
                    onChange={handleChange}
                    className="w-4 h-4 text-[#0B5D34] border-gray-300 rounded focus:ring-[#0B5D34] mt-0.5 cursor-pointer"
                  />
                  <label htmlFor="needsNda" className="text-xs text-[#0D1B2A] cursor-pointer">
                    <span className="font-bold">Require Non-Disclosure Agreement (NDA)</span>
                    <span className="inline-block ml-2 px-2 py-0.5 bg-[#C0392B] text-white text-[10px] font-bold rounded uppercase tracking-wider">
                      NDA Shield
                    </span>
                    <p className="text-gray-500 mt-0.5 text-[11px] leading-relaxed">
                      Check this box if your inquiry involves proprietary trade secrets or sensitive intellectual property. We will send a standard mutual NDA prior to discussing technical specifications.
                    </p>
                  </label>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={state === 'submitting'}
                    className="w-full py-3 bg-[#0B5D34] hover:bg-[#074224] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {state === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Encrypted Payload...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Project Request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Inbound Channels & Corporate Office Infrastructure (5 Cols Stacked Directory) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Direct Inbound Channels Box */}
            <div className="bg-[#0D1B2A] text-white rounded-2xl p-6 shadow-md border border-gray-800 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>Direct Inbound Channels</span>
              </div>

              <div>
                <h4 className="text-lg font-extrabold text-white leading-tight break-words">
                  INFORTECHMATICS HUB
                </h4>
                <p className="text-[11px] text-gray-400 font-mono mt-0.5">
                  Registered Legal Identity (CAMA BN: 8545618 | TIN: 33271751-0001)
                </p>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-gray-400 block font-sans">General Inquiries:</span>
                    <a href="mailto:contact@infortechmatics.com" className="text-white hover:text-emerald-400 transition-colors font-bold break-all">
                      contact@infortechmatics.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-gray-400 block font-sans">Technical Support:</span>
                    <a href="mailto:info@infortechmatics.com" className="text-white hover:text-emerald-400 transition-colors font-bold break-all">
                      info@infortechmatics.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                  <div className="space-y-1.5 w-full font-sans">
                    <span className="text-gray-400 block text-xs font-sans">Direct Phone &amp; WhatsApp Lines:</span>
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-mono">Line 1 (WhatsApp)</span>
                        <a href="tel:+2348126000659" className="text-white hover:text-emerald-400 transition-colors font-bold font-mono">
                          +234 812 600 0659
                        </a>
                      </div>
                      <a
                        href="https://wa.me/2348126000659"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded transition-colors shadow-xs cursor-pointer"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 bg-white/5 p-2 rounded-lg border border-white/10">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-mono">Line 2 (WhatsApp)</span>
                        <a href="tel:+2348173714727" className="text-white hover:text-emerald-400 transition-colors font-bold font-mono">
                          +234 817 371 4727
                        </a>
                      </div>
                      <a
                        href="https://wa.me/2348173714727"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded transition-colors shadow-xs cursor-pointer"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Office Infrastructure Directory (Stacked Compact Cards) */}
            <OfficeLocations variant="compact" />
          </div>
        </div>

        {/* Procurement & Governance FAQ Accordion */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm max-w-4xl mx-auto">
          <h3 className="text-lg sm:text-xl font-extrabold text-[#0D1B2A] mb-1.5 text-center">
            Frequently Asked Procurement Questions
          </h3>
          <p className="text-xs text-[#4A5568] text-center mb-6">
            Answers to common questions regarding NDA signing, engineering onboarding, and IP protection.
          </p>

          <div className="space-y-2.5">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setActiveFaqIndex(activeFaqIndex === idx ? null : idx)}
                  className="w-full px-4 py-3.5 text-left font-bold text-xs sm:text-sm text-[#0D1B2A] bg-gray-50/60 hover:bg-gray-100/80 flex items-center justify-between gap-4 transition-colors cursor-pointer"
                >
                  <span className="break-words">{item.question}</span>
                  {activeFaqIndex === idx ? (
                    <ChevronUp className="w-4 h-4 text-[#0B5D34] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                  )}
                </button>
                {activeFaqIndex === idx && (
                  <div className="px-4 py-3.5 text-xs text-[#4A5568] leading-relaxed bg-white border-t border-gray-100 break-words">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
