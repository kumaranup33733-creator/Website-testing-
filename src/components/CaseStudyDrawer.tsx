import { useEffect } from 'react';
import { X, Check, ArrowRight } from 'lucide-react';
import type { CaseStudy } from '../data/procoData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyDrawerProps {
  study: CaseStudy | null;
  onClose: () => void;
  onRequestSimilar: (category: string) => void;
}

export function CaseStudyDrawer({
  study,
  onClose,
  onRequestSimilar,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!study) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
    >
      <div
        className="absolute inset-0 bg-[#101216]/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-white text-[#111317] shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#E2E5E9] bg-white/95 backdrop-blur-sm px-6 py-4">
          <div className="text-sm text-[#4B5563] truncate">
            <span>{study.category}</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>{study.client}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E5E9] text-[#111317] hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer"
            aria-label="Close case study details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-6 md:p-8 space-y-8">
          <div className="space-y-3">
            <div className="text-sm text-[#647080]">
              {study.industry} · Delivered {study.year} · {study.timeline}
            </div>
            <h2
              id="case-study-drawer-title"
              className="font-display text-2xl md:text-3xl font-semibold tracking-tight leading-tight text-[#111317] text-balance"
            >
              {study.title}
            </h2>
          </div>

          <div className="overflow-hidden rounded-lg border border-[#E2E5E9] aspect-[16/9]">
            <ResilientImage
              src={study.image}
              alt={study.imageAlt}
              fallbackLabel={study.client}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 border-y border-[#E2E5E9] py-5">
            <div>
              <div className="font-mono tabular-nums text-2xl font-medium text-[#1D4ED8]">
                {study.headlineMetric}
              </div>
              <div className="mt-1 text-sm text-[#4B5563]">{study.metricContext}</div>
            </div>
            <div>
              <div className="font-mono tabular-nums text-2xl font-medium text-[#111317]">
                {study.timeline}
              </div>
              <div className="mt-1 text-sm text-[#4B5563]">
                End-to-end delivery from kickoff to launch
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111317]">
                The challenge
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#4B5563]">
                {study.challenge}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111317]">
                What Proco Technology built
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[#4B5563]">
                {study.solution}
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111317]">
                Key deliverables
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {study.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#111317]"
                  >
                    <Check
                      className="w-4 h-4 mt-0.5 text-[#1D4ED8] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <figure className="rounded-lg bg-[#F8F9FA] border border-[#E2E5E9] p-6">
            <blockquote className="text-base leading-relaxed text-[#111317]">
              “{study.quote.text}”
            </blockquote>
            <figcaption className="mt-4 text-sm text-[#4B5563]">
              <span className="font-medium text-[#111317]">{study.quote.author}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>
                {study.quote.role}, {study.quote.organization}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="sticky bottom-0 border-t border-[#E2E5E9] bg-white px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <span className="text-sm text-[#4B5563]">
            Planning a similar {study.category.toLowerCase()} project?
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestSimilar(study.category);
            }}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request a Similar Quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
