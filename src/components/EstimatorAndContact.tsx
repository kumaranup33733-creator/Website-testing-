import { useState, useEffect, type FormEvent } from 'react';
import { Check, ArrowRight, Trash2 } from 'lucide-react';
import {
  calculateEstimate,
  formatCurrency,
  type EstimatorConfig,
} from '../data/procoData';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  estimateSummary: string;
  message: string;
  submittedAt: string;
}

interface EstimatorAndContactProps {
  preselectedService: EstimatorConfig['service'] | null;
}

const STORAGE_KEY = 'proco_technology_inquiries_v1';

const SERVICE_OPTIONS: EstimatorConfig['service'][] = [
  'Website Development',
  'CRM Software',
  'Mobile App',
  'Full Digital Suite',
];

const COMPLEXITY_OPTIONS: EstimatorConfig['complexity'][] = [
  'Standard',
  'Custom',
  'Enterprise',
];

const TIMELINE_OPTIONS: EstimatorConfig['timeline'][] = ['Standard', 'Accelerated'];

export function EstimatorAndContact({ preselectedService }: EstimatorAndContactProps) {
  const [config, setConfig] = useState<EstimatorConfig>({
    service: 'CRM Software',
    complexity: 'Custom',
    timeline: 'Standard',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState<EstimatorConfig['service']>('CRM Software');
  const [message, setMessage] = useState('');
  const [attachedEstimate, setAttachedEstimate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedInquiries(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  useEffect(() => {
    if (preselectedService) {
      setConfig((prev) => ({ ...prev, service: preselectedService }));
      setService(preselectedService);
    }
  }, [preselectedService]);

  const estimate = calculateEstimate(config);

  const handleApplyEstimate = () => {
    const summary = `${config.service} (${config.complexity}, ${config.timeline}) · Est. ${formatCurrency(
      estimate.min,
    )}–${formatCurrency(estimate.max)} · ${estimate.weeksRange}`;
    setService(config.service);
    setAttachedEstimate(summary);
    const nameInput = document.getElementById('inquiry-name');
    nameInput?.focus();
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim()) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[0-9+()\-\s]{7,20}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Share a short summary of your project (at least 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: SavedInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service,
      estimateSummary:
        attachedEstimate ||
        `${service} · Est. ${formatCurrency(estimate.min)}–${formatCurrency(estimate.max)}`,
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...savedInquiries].slice(0, 5);
    setSavedInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }

    setSubmittedNotice(entry);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setAttachedEstimate('');
    setErrors({});
  };

  const handleDeleteSaved = (id: string) => {
    const updated = savedInquiries.filter((item) => item.id !== id);
    setSavedInquiries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#F8F9FA]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1D4ED8] mb-3">
            Scope &amp; Inquiries
          </p>
          <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-tight leading-[1.12] text-[#111317] text-balance">
            Estimate your project range and send us a brief.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Use the quick estimator to gauge investment and timeline, then send details. We respond within one business day with a clear next step.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Estimator Column */}
          <div className="lg:col-span-5 rounded-lg border border-[#E2E5E9] bg-white p-6 md:p-8 space-y-7">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#111317]">
                Project Scope Estimator
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                Ballpark planning guide before our scoping call.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#111317] mb-2.5">
                  What are we building?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICE_OPTIONS.map((option) => {
                    const active = config.service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, service: option }))}
                        className={`rounded-md border px-3.5 py-2.5 text-sm font-medium text-left transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                            : 'border-[#E2E5E9] bg-[#F8F9FA] text-[#111317] hover:border-[#1D4ED8]/50'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111317] mb-2.5">
                  Feature depth
                </label>
                <div className="grid grid-cols-3 gap-1 rounded-lg bg-[#F1F3F5] p-1">
                  {COMPLEXITY_OPTIONS.map((level) => {
                    const active = config.complexity === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, complexity: level }))}
                        className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#111317] shadow-sm'
                            : 'text-[#4B5563] hover:text-[#111317]'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#111317] mb-2.5">
                  Delivery pace
                </label>
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#F1F3F5] p-1">
                  {TIMELINE_OPTIONS.map((pace) => {
                    const active = config.timeline === pace;
                    return (
                      <button
                        key={pace}
                        type="button"
                        onClick={() => setConfig((prev) => ({ ...prev, timeline: pace }))}
                        className={`rounded-md py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#111317] shadow-sm'
                            : 'text-[#4B5563] hover:text-[#111317]'
                        }`}
                      >
                        {pace}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E5E9] pt-6 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#4B5563]">Estimated range</span>
                <span className="font-mono tabular-nums text-2xl font-medium text-[#111317]">
                  {formatCurrency(estimate.min)}–{formatCurrency(estimate.max)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#4B5563]">Typical duration</span>
                <span className="font-mono tabular-nums text-sm font-medium text-[#1D4ED8]">
                  {estimate.weeksRange}
                </span>
              </div>
              <button
                type="button"
                onClick={handleApplyEstimate}
                className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-[#111317] bg-[#111317] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] hover:border-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Use Estimate in Brief
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7 space-y-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#E2E5E9] bg-white p-6 md:p-8 space-y-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#111317]">
                  Tell us about your project
                </h3>
                <span className="text-sm text-[#647080]">
                  hello@procotechnology.com
                </span>
              </div>

              {submittedNotice && (
                <div
                  role="status"
                  className="rounded-md border border-[#1D4ED8]/25 bg-[#EFF6FF] p-4 flex items-start gap-3"
                >
                  <Check className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm text-[#1E3A8A]">
                    <p className="font-medium text-[#111317]">
                      Inquiry saved for {submittedNotice.name}
                    </p>
                    <p className="mt-1 text-[#334155]">
                      We recorded your brief for {submittedNotice.service}. Our team replies to{' '}
                      <span className="font-medium">{submittedNotice.email}</span> within one business day.
                    </p>
                  </div>
                </div>
              )}

              {attachedEstimate && (
                <div className="flex items-center justify-between gap-3 rounded-md bg-[#F8F9FA] border border-[#E2E5E9] px-3.5 py-2.5 text-sm text-[#111317]">
                  <span className="truncate">{attachedEstimate}</span>
                  <button
                    type="button"
                    onClick={() => setAttachedEstimate('')}
                    className="text-xs font-medium text-[#4B5563] hover:text-[#111317] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#111317] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] transition-colors ${
                      errors.name ? 'border-[#DC2626]' : 'border-[#E2E5E9] focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-[#DC2626]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm font-medium text-[#111317] mb-1.5"
                  >
                    Work email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] transition-colors ${
                      errors.email ? 'border-[#DC2626]' : 'border-[#E2E5E9] focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#DC2626]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-phone"
                    className="block text-sm font-medium text-[#111317] mb-1.5"
                  >
                    Phone number (optional)
                  </label>
                  <input
                    id="inquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 234 5678"
                    className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] transition-colors ${
                      errors.phone ? 'border-[#DC2626]' : 'border-[#E2E5E9] focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#DC2626]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="block text-sm font-medium text-[#111317] mb-1.5"
                  >
                    Primary service
                  </label>
                  <select
                    id="inquiry-service"
                    value={service}
                    onChange={(e) =>
                      setService(e.target.value as EstimatorConfig['service'])
                    }
                    className="w-full rounded-md border border-[#E2E5E9] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#1D4ED8] transition-colors"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-medium text-[#111317] mb-1.5"
                >
                  Project summary
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you want to build, key workflows or CRM features needed, and your target launch window."
                  className={`w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] transition-colors ${
                    errors.message ? 'border-[#DC2626]' : 'border-[#E2E5E9] focus:border-[#1D4ED8]'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-[#DC2626]">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                <p className="text-xs text-[#647080]">
                  Your brief is saved locally in this browser for your reference.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-md bg-[#1D4ED8] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Send Project Brief
                </button>
              </div>
            </form>

            {savedInquiries.length > 0 && (
              <div className="rounded-lg border border-[#E2E5E9] bg-white p-5 space-y-3">
                <div className="text-sm font-medium text-[#111317]">
                  Saved briefs ({savedInquiries.length})
                </div>
                <div className="divide-y divide-[#ECEFF3]">
                  {savedInquiries.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <div className="font-medium text-[#111317] truncate">
                          {item.service} · {item.name}
                        </div>
                        <div className="text-xs text-[#647080] mt-0.5 truncate">
                          {item.submittedAt} · {item.estimateSummary}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        className="inline-flex items-center justify-center rounded-md p-1.5 text-[#647080] hover:text-[#DC2626] hover:bg-[#FEF2F2] transition-colors shrink-0 cursor-pointer"
                        aria-label={`Delete saved brief for ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
