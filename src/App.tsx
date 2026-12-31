import { useState, useMemo } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Header } from './components/Header';
import { ResilientImage } from './components/ResilientImage';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { EstimatorAndContact } from './components/EstimatorAndContact';
import {
  IMAGES,
  PROOF_METRICS,
  SERVICES,
  CASE_STUDIES,
  PROCESS_STEPS,
  type ServiceCategory,
  type CaseStudy,
  type EstimatorConfig,
} from './data/procoData';

function mapCategoryToEstimatorService(
  category: string,
): EstimatorConfig['service'] {
  if (category === 'Websites') return 'Website Development';
  if (category === 'CRM Software') return 'CRM Software';
  if (category === 'Mobile Apps') return 'Mobile App';
  return 'Full Digital Suite';
}

export default function App() {
  const [workFilter, setWorkFilter] = useState<'All' | ServiceCategory>('All');
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [preselectedService, setPreselectedService] = useState<
    EstimatorConfig['service'] | null
  >(null);

  const filteredStudies = useMemo(() => {
    if (workFilter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((study) => study.category === workFilter);
  }, [workFilter]);

  const scrollToContact = (service?: EstimatorConfig['service']) => {
    if (service) {
      setPreselectedService(service);
    }
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div id="top" className="min-h-screen bg-[#F8F9FA] text-[#111317] flex flex-col">
      <Header onStartProject={() => scrollToContact()} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-16 md:pt-14 md:pb-20 bg-[#F8F9FA]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-sm font-medium text-[#4B5563] mb-4">
                  Proco Technology · Web, CRM &amp; Mobile Engineering
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.55rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111317] text-balance">
                  Websites, CRM software, and mobile apps built for real operations.
                </h1>
                <p className="mt-5 max-w-[56ch] text-base md:text-lg leading-relaxed text-[#4B5563]">
                  We design and ship dependable digital systems for growing companies — turning slow manual workflows into fast websites, clear sales pipelines, and everyday mobile tools.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToContact()}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1D4ED8] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Start a Project
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111317] hover:text-[#1D4ED8] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Selected Work
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-[#E2E5E9] bg-[#ECEFF3] aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]">
                  <ResilientImage
                    src={IMAGES.hero}
                    alt="Proco Technology software engineering workspace with natural daylight and architectural concrete walls"
                    fallbackLabel="Proco Technology Studio"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column Proof Strip below hero split */}
            <div className="mt-10 md:mt-14 grid grid-cols-2 lg:grid-cols-4 border border-[#E2E5E9] rounded-lg overflow-hidden bg-white">
              {PROOF_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-5 md:p-6 border-[#E2E5E9] ${
                    idx < 2 ? 'border-b lg:border-b-0' : ''
                  } ${idx % 2 === 0 ? 'border-r' : ''} ${
                    idx < 3 ? 'lg:border-r' : 'lg:border-r-0'
                  }`}
                >
                  <div className="font-mono tabular-nums text-2xl md:text-[1.75rem] font-medium tracking-tight text-[#111317]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-[#111317]">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#647080]">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities / Asymmetric Bento Grid */}
        <section id="services" className="py-20 md:py-28 bg-white border-t border-[#E2E5E9]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#1D4ED8] mb-3">
                  Core Capabilities
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-tight leading-[1.12] text-[#111317] text-balance">
                  Three connected practices under one engineering team.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[#4B5563]">
                Hire us for a single flagship build or connect your website, CRM, and mobile app into one shared data layer.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {SERVICES.map((service) => {
                const isWide = service.span === 'wide';
                const hasImage = Boolean(service.image);
                return (
                  <article
                    key={service.id}
                    className={`rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] overflow-hidden flex flex-col ${
                      isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                    }`}
                  >
                    {isWide && hasImage ? (
                      <div className="grid h-full md:grid-cols-12 items-stretch">
                        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                          <div>
                            <div className="text-sm font-medium text-[#647080]">
                              {service.index} {service.category} · {service.typicalTimeline}
                            </div>
                            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#111317]">
                              {service.title}
                            </h3>
                            <p className="mt-3 text-sm md:text-base leading-relaxed text-[#4B5563]">
                              {service.summary}
                            </p>
                            <ul className="mt-5 space-y-2.5">
                              {service.deliverables.map((item) => (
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
                          <div className="mt-6 pt-5 border-t border-[#E2E5E9]">
                            <button
                              type="button"
                              onClick={() =>
                                scrollToContact(
                                  mapCategoryToEstimatorService(service.category),
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
                            >
                              Estimate {service.category} Scope
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        <div className="md:col-span-5 bg-[#ECEFF3] border-t md:border-t-0 md:border-l border-[#E2E5E9] min-h-[220px]">
                          <ResilientImage
                            src={service.image!}
                            alt={service.imageAlt!}
                            fallbackLabel={service.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex h-full flex-col">
                        {hasImage && (
                          <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E2E5E9] bg-[#ECEFF3]">
                            <ResilientImage
                              src={service.image!}
                              alt={service.imageAlt!}
                              fallbackLabel={service.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                          <div>
                            <div className="text-sm font-medium text-[#647080]">
                              {service.index} {service.category} · {service.typicalTimeline}
                            </div>
                            <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#111317]">
                              {service.title}
                            </h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                              {service.summary}
                            </p>
                            <ul className="mt-4 space-y-2">
                              {service.deliverables.map((item) => (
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
                          <div className="mt-6 pt-4 border-t border-[#E2E5E9]">
                            <button
                              type="button"
                              onClick={() =>
                                scrollToContact(
                                  mapCategoryToEstimatorService(service.category),
                                )
                              }
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:text-[#1E40AF] transition-colors cursor-pointer"
                            >
                              {service.category === 'Support'
                                ? 'Discuss Ongoing Care'
                                : `Estimate ${service.category} Scope`}
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Dark Band: CRM, Web & Mobile Preview */}
        <InteractiveShowcase />

        {/* Selected Work / Case Studies */}
        <section id="work" className="py-20 md:py-28 bg-white border-b border-[#E2E5E9]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
              <div className="max-w-xl">
                <p className="text-sm font-medium text-[#1D4ED8] mb-3">
                  Selected Work
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-tight leading-[1.12] text-[#111317] text-balance">
                  Measured outcomes across client builds.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter case studies"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F3F5] p-1 self-start md:self-auto"
              >
                {(['All', 'Websites', 'CRM Software', 'Mobile Apps'] as const).map(
                  (filter) => {
                    const active = workFilter === filter;
                    return (
                      <button
                        key={filter}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() => setWorkFilter(filter)}
                        className={`rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#111317] shadow-sm'
                            : 'text-[#4B5563] hover:text-[#111317]'
                        }`}
                      >
                        {filter === 'All' ? 'All Work' : filter}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="space-y-8">
              {filteredStudies.map((study, idx) => (
                <article
                  key={study.id}
                  className="grid gap-0 lg:grid-cols-12 items-stretch rounded-lg border border-[#E2E5E9] bg-[#F8F9FA] overflow-hidden"
                >
                  <div
                    className={`lg:col-span-6 bg-[#ECEFF3] aspect-[16/10] lg:aspect-auto ${
                      idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    } border-b lg:border-b-0 border-[#E2E5E9]`}
                  >
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      fallbackLabel={study.client}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="lg:col-span-6 p-6 md:p-8 lg:p-10 flex flex-col justify-between">
                    <div>
                      <div className="text-sm text-[#647080]">
                        <span>{study.category}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{study.client}</span>
                        <span className="mx-2" aria-hidden="true">·</span>
                        <span>{study.year}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight leading-snug text-[#111317]">
                        {study.title}
                      </h3>
                      <p className="mt-3 text-sm md:text-base leading-relaxed text-[#4B5563]">
                        {study.summary}
                      </p>

                      <div className="mt-6 pt-5 border-t border-[#E2E5E9] flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="font-mono tabular-nums text-xl font-medium text-[#1D4ED8]">
                          {study.headlineMetric}
                        </span>
                        <span className="text-sm text-[#4B5563]">
                          {study.metricContext}
                        </span>
                      </div>
                    </div>

                    <div className="mt-7 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveStudy(study)}
                        className="inline-flex items-center gap-2 rounded-md border border-[#111317] bg-white px-4 py-2 text-sm font-medium text-[#111317] hover:bg-[#111317] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Read Case Study
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="text-xs text-[#647080] whitespace-nowrap">
                        Delivered in {study.timeline}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section id="process" className="py-20 md:py-24 bg-[#FFFFFF] border-b border-[#E2E5E9]">
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-xl mb-12">
              <p className="text-sm font-medium text-[#1D4ED8] mb-3">
                Delivery Process
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-tight leading-[1.12] text-[#111317] text-balance">
                Clear milestones from first call to launch day.
              </h2>
            </div>

            <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2E5E9] rounded-lg overflow-hidden bg-[#F8F9FA]">
              {PROCESS_STEPS.map((step, idx) => (
                <div
                  key={step.index}
                  className={`p-6 flex flex-col justify-between border-[#E2E5E9] ${
                    idx < 3 ? 'border-b' : ''
                  } ${idx < 2 ? 'sm:border-b' : 'sm:border-b-0'} lg:border-b-0 ${
                    idx % 2 === 0 ? 'sm:border-r' : ''
                  } ${idx < 3 ? 'lg:border-r' : 'lg:border-r-0'}`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-mono font-medium text-[#1D4ED8]">
                        {step.index}
                      </span>
                      <span className="text-xs text-[#647080]">{step.duration}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-[#111317]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                      {step.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E2E5E9] text-xs font-medium text-[#111317]">
                    Output: {step.output}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Estimator & Validated Contact Form */}
        <EstimatorAndContact preselectedService={preselectedService} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E5E9] bg-white py-12">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-[#111317]"
              >
                Proco Technology
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#4B5563]">
                Custom website development, CRM software engineering, and mobile app builds for ambitious businesses.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-medium text-[#111317] mb-3">Site</h4>
              <ul className="space-y-2 text-sm text-[#4B5563]">
                <li>
                  <a href="#services" className="hover:text-[#111317] transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#preview" className="hover:text-[#111317] transition-colors">
                    CRM Preview
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#111317] transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#111317] transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#111317] transition-colors">
                    Estimator
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-sm font-medium text-[#111317] mb-3">Contact</h4>
              <ul className="space-y-2 text-sm text-[#4B5563]">
                <li>
                  <a
                    href="mailto:hello@procotechnology.com"
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    hello@procotechnology.com
                  </a>
                </li>
                <li>Mon–Fri · 9:00 AM – 6:00 PM</li>
                <li>Remote delivery worldwide</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#ECEFF3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#647080]">
            <span>© 2026 Proco Technology. All rights reserved.</span>
            <span>Websites · CRM Software · Mobile Applications</span>
          </div>
        </div>
      </footer>

      <CaseStudyDrawer
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
        onRequestSimilar={(category) =>
          scrollToContact(mapCategoryToEstimatorService(category))
        }
      />
    </div>
  );
}
