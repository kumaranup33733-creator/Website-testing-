import { useState, useMemo } from 'react';
import { ArrowRight, Check, RotateCcw, Smartphone, Globe, Layers } from 'lucide-react';
import {
  INITIAL_CRM_DEALS,
  type CrmDeal,
  type DealStage,
  formatCurrency,
} from '../data/procoData';

type ShowcaseTab = 'crm' | 'web' | 'app';

const STAGE_ORDER: DealStage[] = ['Lead', 'Qualified', 'Proposal', 'Won'];

const WEBSITE_MODES = {
  corporate: {
    title: 'Corporate Lead-Gen Website',
    url: 'harborview-millwork.com',
    summary:
      'Built for service businesses, manufacturers, and B2B firms that need clear positioning and direct CRM-connected quote requests.',
    specs: [
      { label: 'Core Web Vitals', value: '99 / 100' },
      { label: 'Page Load Time', value: '0.7s' },
      { label: 'CMS Editing', value: 'Inline blocks' },
      { label: 'Lead Routing', value: 'Direct to CRM' },
    ],
    highlights: [
      'Structured case study & service directory templates',
      'Mobile-first RFQ forms with automatic email & Slack alerts',
      'Clean technical SEO metadata & schema markup',
    ],
  },
  ecommerce: {
    title: 'B2B & Retail Commerce Platform',
    url: 'kestrel-supply-store.com',
    summary:
      'Tailored online storefronts supporting custom pricing tiers, bulk order sheets, inventory sync, and fast mobile checkout.',
    specs: [
      { label: 'Checkout Steps', value: '2 steps' },
      { label: 'Inventory Sync', value: 'Live API' },
      { label: 'Payment Options', value: 'Cards & ACH' },
      { label: 'Order Export', value: 'ERP ready' },
    ],
    highlights: [
      'Wholesale account login with negotiated tier pricing',
      'Fast SKU search and filterable specification catalogs',
      'Automated GST/tax invoices & shipping label triggers',
    ],
  },
} as const;

const APP_MODES = {
  booking: {
    label: 'Customer Booking',
    screenTitle: 'Upcoming Visit',
    primaryCard: 'Annual HVAC Inspection',
    meta: 'Thursday · 10:30 AM · Assigned: Alex R.',
    steps: ['Confirmed with customer', 'Parts reserved in warehouse', 'Arrival reminder queued'],
    summary: 'Customers schedule appointments, receive reminders, and pay invoices straight from iOS or Android.',
  },
  field: {
    label: 'Field Operations',
    screenTitle: 'Work Order #418',
    primaryCard: 'Westside Medical Annex',
    meta: 'Offline mode ready · 4 checklist items left',
    steps: ['Verify rooftop condenser unit', 'Capture before & after photos', 'Collect site manager signature'],
    summary: 'Technicians log jobs, photos, and signatures even in low-signal basements; records sync automatically later.',
  },
  alerts: {
    label: 'Manager Alerts',
    screenTitle: 'Daily Summary',
    primaryCard: '18 Jobs Completed Today',
    meta: '16 signed off · 2 rescheduled · $14,200 billed',
    steps: ['Invoice batch sent to accounting', 'Low filter stock flagged (Unit B)', 'Customer rating avg: 4.9 / 5'],
    summary: 'Operations managers track crew progress, stalled tickets, and daily revenue from a single calm screen.',
  },
} as const;

export function InteractiveShowcase() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('crm');
  const [deals, setDeals] = useState<CrmDeal[]>(INITIAL_CRM_DEALS);
  const [stageFilter, setStageFilter] = useState<DealStage | 'All'>('All');
  const [webMode, setWebMode] = useState<'corporate' | 'ecommerce'>('corporate');
  const [appMode, setAppMode] = useState<'booking' | 'field' | 'alerts'>('field');

  const visibleDeals = useMemo(() => {
    if (stageFilter === 'All') return deals;
    return deals.filter((deal) => deal.stage === stageFilter);
  }, [deals, stageFilter]);

  const totals = useMemo(() => {
    const pipeline = deals.reduce((sum, d) => sum + d.value, 0);
    const won = deals
      .filter((d) => d.stage === 'Won')
      .reduce((sum, d) => sum + d.value, 0);
    return { pipeline, won };
  }, [deals]);

  const advanceDealStage = (id: string) => {
    setDeals((prev) =>
      prev.map((deal) => {
        if (deal.id !== id) return deal;
        const currentIndex = STAGE_ORDER.indexOf(deal.stage);
        const nextStage = STAGE_ORDER[Math.min(currentIndex + 1, STAGE_ORDER.length - 1)];
        return {
          ...deal,
          stage: nextStage,
          updated: nextStage === deal.stage ? deal.updated : 'Just now',
        };
      }),
    );
  };

  const resetDeals = () => {
    setDeals(INITIAL_CRM_DEALS);
    setStageFilter('All');
  };

  const activeWeb = WEBSITE_MODES[webMode];
  const activeApp = APP_MODES[appMode];

  return (
    <section
      id="preview"
      className="bg-[#101216] py-20 md:py-28 text-[#F3F4F6] border-y border-white/10"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-white/12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#93C5FD] mb-3">
              Interactive Capability Preview
            </p>
            <h2 className="font-display text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-tight leading-[1.12] text-white text-balance">
              Explore the software we build before we scope yours.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Software capability preview"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#1A1E26] p-1 self-start lg:self-auto"
          >
            {[
              { id: 'crm' as const, label: 'CRM Pipeline', icon: Layers },
              { id: 'web' as const, label: 'Web Platforms', icon: Globe },
              { id: 'app' as const, label: 'Mobile Apps', icon: Smartphone },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#101216]'
                      : 'text-[#CBD5E1] hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10">
          {activeTab === 'crm' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['All', ...STAGE_ORDER] as const).map((stage) => {
                    const count =
                      stage === 'All'
                        ? deals.length
                        : deals.filter((d) => d.stage === stage).length;
                    const active = stageFilter === stage;
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setStageFilter(stage)}
                        className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#1D4ED8] text-white'
                            : 'bg-[#171A21] text-[#CBD5E1] border border-white/10 hover:text-white hover:border-white/25'
                        }`}
                      >
                        {stage} <span className="font-mono tabular-nums text-xs opacity-80">({count})</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div className="text-sm text-[#CBD5E1]">
                    Total Pipeline{' '}
                    <span className="font-mono tabular-nums text-white font-medium ml-1">
                      {formatCurrency(totals.pipeline)}
                    </span>
                  </div>
                  <div className="text-sm text-[#CBD5E1]">
                    Closed Won{' '}
                    <span className="font-mono tabular-nums text-[#93C5FD] font-medium ml-1">
                      {formatCurrency(totals.won)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={resetDeals}
                    className="inline-flex items-center gap-1.5 text-sm text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-white/12 bg-[#171A21]">
                <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs font-medium text-[#94A3B8]">
                      <th className="py-3.5 px-5">Account</th>
                      <th className="py-3.5 px-4">Service</th>
                      <th className="py-3.5 px-4 text-right">Value</th>
                      <th className="py-3.5 px-4">Stage</th>
                      <th className="py-3.5 px-4">Next Action</th>
                      <th className="py-3.5 px-5 text-right">Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8">
                    {visibleDeals.map((deal) => {
                      const isWon = deal.stage === 'Won';
                      return (
                        <tr
                          key={deal.id}
                          className="hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="py-4 px-5">
                            <div className="font-medium text-white">{deal.company}</div>
                            <div className="text-xs text-[#94A3B8]">
                              {deal.contact} · {deal.updated}
                            </div>
                          </td>
                          <td className="py-4 px-4 text-[#CBD5E1] whitespace-nowrap">
                            {deal.service}
                          </td>
                          <td className="py-4 px-4 text-right font-mono tabular-nums text-white whitespace-nowrap">
                            {formatCurrency(deal.value)}
                          </td>
                          <td className="py-4 px-4 whitespace-nowrap">
                            <span
                              className={`text-sm font-medium ${
                                isWon ? 'text-[#93C5FD]' : 'text-[#E2E8F0]'
                              }`}
                            >
                              {deal.stage}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-[#CBD5E1] max-w-[240px] truncate">
                            {deal.nextStep}
                          </td>
                          <td className="py-4 px-5 text-right whitespace-nowrap">
                            {isWon ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD]">
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                Signed
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => advanceDealStage(deal.id)}
                                className="inline-flex items-center gap-1 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] hover:border-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Advance Stage
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {visibleDeals.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-10 px-5 text-center text-sm text-[#94A3B8]"
                        >
                          No sample deals in the {stageFilter} stage right now.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Click “Advance Stage” on any row to see how Proco-built CRMs keep deal totals and next actions synchronized for sales managers. Sample data shown for demonstration.
              </p>
            </div>
          )}

          {activeTab === 'web' && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-1 rounded-lg bg-[#1A1E26] p-1">
                  <button
                    type="button"
                    onClick={() => setWebMode('corporate')}
                    className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      webMode === 'corporate'
                        ? 'bg-white text-[#101216]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    Corporate Site
                  </button>
                  <button
                    type="button"
                    onClick={() => setWebMode('ecommerce')}
                    className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      webMode === 'ecommerce'
                        ? 'bg-white text-[#101216]'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    E-Commerce
                  </button>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {activeWeb.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                    {activeWeb.summary}
                  </p>
                </div>

                <ul className="space-y-3 border-t border-white/10 pt-5">
                  {activeWeb.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#E2E8F0]">
                      <Check
                        className="w-4 h-4 mt-0.5 text-[#93C5FD] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 rounded-lg border border-white/12 bg-[#171A21] overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 bg-[#13161C]">
                  <span className="font-mono text-xs text-[#94A3B8]">{activeWeb.url}</span>
                  <span className="text-xs text-[#94A3B8]">Desktop &amp; mobile responsive</span>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-b border-white/10 pb-6">
                    {activeWeb.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="font-mono tabular-nums text-lg font-medium text-white">
                          {spec.value}
                        </div>
                        <div className="mt-1 text-xs text-[#94A3B8]">{spec.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="sm:col-span-2 rounded-md border border-white/10 bg-[#101216] p-5">
                      <div className="text-xs text-[#94A3B8] mb-2">
                        {webMode === 'corporate' ? 'Structured Service Page' : 'Live Product Catalog'}
                      </div>
                      <div className="h-3 w-3/4 rounded bg-white/15 mb-2.5" />
                      <div className="h-2.5 w-full rounded bg-white/10 mb-2" />
                      <div className="h-2.5 w-5/6 rounded bg-white/10 mb-5" />
                      <div className="inline-block rounded bg-[#1D4ED8] px-3 py-1.5 text-xs font-medium text-white">
                        {webMode === 'corporate' ? 'Request Quote' : 'Proceed to Checkout'}
                      </div>
                    </div>
                    <div className="rounded-md border border-white/10 bg-[#101216] p-5 flex flex-col justify-between">
                      <div className="text-xs text-[#94A3B8]">
                        {webMode === 'corporate' ? 'CRM Capture' : 'Order Sync'}
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="h-2 w-full rounded bg-white/12" />
                        <div className="h-2 w-4/5 rounded bg-white/12" />
                        <div className="h-2 w-2/3 rounded bg-[#93C5FD]/40" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'app' && (
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap gap-2">
                  {(['booking', 'field', 'alerts'] as const).map((key) => {
                    const active = appMode === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAppMode(key)}
                        className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white text-[#101216]'
                            : 'bg-[#171A21] text-[#CBD5E1] border border-white/10 hover:text-white'
                        }`}
                      >
                        {APP_MODES[key].label}
                      </button>
                    );
                  })}
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {activeApp.label} workflows built for thumbs and poor signal
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#CBD5E1]">
                    {activeApp.summary}
                  </p>
                </div>
                <p className="text-sm text-[#94A3B8]">
                  Single codebase delivered for both iOS App Store and Google Play, connected directly to your CRM and backend database.
                </p>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="w-full max-w-[340px] rounded-[28px] border border-white/15 bg-[#171A21] p-4">
                  <div className="rounded-[20px] bg-[#FFFFFF] text-[#111317] p-5 space-y-5">
                    <div className="flex items-center justify-between text-xs font-medium text-[#647080]">
                      <span>9:41</span>
                      <span>Proco Mobile</span>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#1D4ED8]">
                        {activeApp.screenTitle}
                      </div>
                      <div className="mt-1 font-display text-xl font-semibold text-[#111317]">
                        {activeApp.primaryCard}
                      </div>
                      <div className="mt-1 text-xs text-[#647080]">{activeApp.meta}</div>
                    </div>
                    <div className="divide-y divide-[#ECEFF3] border-y border-[#ECEFF3]">
                      {activeApp.steps.map((step) => (
                        <div key={step} className="flex items-center gap-3 py-3 text-sm text-[#111317]">
                          <Check className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setAppMode((prev) =>
                          prev === 'booking' ? 'field' : prev === 'field' ? 'alerts' : 'booking',
                        )
                      }
                      className="w-full rounded-md bg-[#111317] py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      View Next Screen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
