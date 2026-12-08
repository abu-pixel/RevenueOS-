import React, { useState } from 'react';
import { BookOpen, Download, Loader2, Calculator } from 'lucide-react';
import { EBOOK_MODULES, type EbookModule } from '../data/skillsCatalog';
import { downloadEpubFile, downloadTextFile } from '../utils/exporters';

export const EbookTrainingStudio: React.FC = () => {
  const [modules, setModules] = useState<EbookModule[]>(EBOOK_MODULES);
  const [selectedId, setSelectedId] = useState<EbookModule['id']>('fashion');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);

  // Financial Management & Unit Economics Calculator
  const [monthlyTraffic, setMonthlyTraffic] = useState<number>(2500);
  const [conversionRate, setConversionRate] = useState<number>(3.2);
  const [partnerSharePct, setPartnerSharePct] = useState<number>(20);

  const [aiDrafting, setAiDrafting] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string>('');
  const [exportingEpub, setExportingEpub] = useState<boolean>(false);

  const activeModule = modules.find((m) => m.id === selectedId) ?? modules[0];
  const activeChapter = activeModule.chapters[activeChapterIdx] ?? activeModule.chapters[0];

  const monthlySalesCount = Math.round(monthlyTraffic * (conversionRate / 100));
  const grossRevenue = monthlySalesCount * activeModule.priceUsd;
  const partnerPayout = Math.round(grossRevenue * (partnerSharePct / 100));
  const netOperatingMargin = grossRevenue - partnerPayout;

  const handleUpdateChapterBody = (newBody: string) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === activeModule.id
          ? {
              ...m,
              chapters: m.chapters.map((ch, idx) =>
                idx === activeChapterIdx ? { ...ch, body: newBody } : ch
              ),
            }
          : m
      )
    );
  };

  const handleAiExpandChapter = async () => {
    setAiDrafting(true);
    setAiError('');
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'ebook',
          niche: activeModule.vertical,
          objective: `${activeModule.title} — ${activeChapter.heading}`,
          context: `Price point: $${activeModule.priceUsd}. Specs: ${activeModule.canvaSpec}.`,
        }),
      });
      const data = (await res.json()) as { output?: string; error?: string };
      if (!res.ok || !data.output) {
        throw new Error(data.error || 'Failed to generate chapter copy.');
      }
      handleUpdateChapterBody(data.output);
    } catch (err: unknown) {
      setAiError(err instanceof Error ? err.message : 'Unable to generate content.');
    } finally {
      setAiDrafting(false);
    }
  };

  const handleDownloadEpub = async () => {
    setExportingEpub(true);
    try {
      await downloadEpubFile(activeModule);
    } finally {
      setExportingEpub(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* 3 Vertical Training Module Cards (Fashion & Beauty, Health & Wellness, Personal Development) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {modules.map((mod) => {
          const isSelected = mod.id === activeModule.id;
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => {
                setSelectedId(mod.id);
                setActiveChapterIdx(0);
                setAiError('');
              }}
              className={`text-left rounded-xl border bg-white overflow-hidden transition-colors flex flex-col ${
                isSelected ? 'border-[#1E40AF] ring-1 ring-[#1E40AF]/20' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                <img
                  src={mod.coverImage}
                  alt={`${mod.vertical} digital ebook and training kit`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs text-slate-500">
                    {mod.vertical} · <span className="font-mono tabular-nums">${mod.priceUsd}</span> Retail SKU
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 mt-1">
                    {mod.title}
                  </h4>
                </div>
                <div className="text-[11px] text-slate-500 mt-3 truncate">
                  {mod.canvaSpec}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Ebook/EPUB Builder + Financial Operations Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                05. Ebook Design, EPUB Packager &amp; Copywriting Studio
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Graphic Design · Canva Specs · Content Creation · Product &amp; Market Research
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAiExpandChapter}
                disabled={aiDrafting}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                {aiDrafting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <BookOpen className="w-3.5 h-3.5 text-[#1E40AF]" />}
                {aiDrafting ? 'Drafting Copy...' : 'AI Copywrite Chapter'}
              </button>
              <button
                type="button"
                onClick={handleDownloadEpub}
                disabled={exportingEpub}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {exportingEpub ? 'Building EPUB...' : 'Download .EPUB'}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {activeModule.chapters.map((ch, idx) => (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeChapterIdx === idx ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {ch.number}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  `${activeModule.id}-canva-copy-brief.md`,
                  `# ${activeModule.title}\n\n${activeModule.subtitle}\n\nCanva Spec: ${activeModule.canvaSpec}\n\n${activeModule.chapters
                    .map((c) => `## ${c.number}: ${c.heading}\n\n${c.body}`)
                    .join('\n\n')}`,
                  'text/markdown'
                )
              }
              className="text-xs font-medium text-[#1E40AF] hover:underline whitespace-nowrap"
            >
              Export Canva Copy (.md)
            </button>
          </div>

          {aiError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
              {aiError}
            </div>
          )}

          <div>
            <div className="text-xs font-semibold text-slate-900 mb-1.5">
              {activeChapter.heading}
            </div>
            <textarea
              rows={7}
              value={activeChapter.body}
              onChange={(e) => handleUpdateChapterBody(e.target.value)}
              className="w-full p-3.5 text-sm text-slate-800 bg-[#FAFAFA] border border-slate-200 rounded-lg leading-relaxed focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>

        {/* Right: Financial Management, Business Operations & Partnership Development */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2 text-base font-semibold text-slate-900">
                <Calculator className="w-4 h-4 text-[#1E40AF]" />
                <h4>Financial Management &amp; Partnership Model</h4>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Business Planning &amp; Strategy · Business Management · Business Operations
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-700 mb-1">
                <span>Monthly Storefront / Content Traffic</span>
                <span className="font-mono tabular-nums">{monthlyTraffic.toLocaleString()} visitors</span>
              </div>
              <input
                type="range"
                min={500}
                max={15000}
                step={250}
                value={monthlyTraffic}
                onChange={(e) => setMonthlyTraffic(Number(e.target.value))}
                className="w-full accent-[#1E40AF]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-700 mb-1">
                <span>Self-Serve Checkout Conversion</span>
                <span className="font-mono tabular-nums">{conversionRate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={0.2}
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full accent-[#1E40AF]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-700 mb-1">
                <span>Partnership Development Affiliate Split</span>
                <span className="font-mono tabular-nums">{partnerSharePct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={partnerSharePct}
                onChange={(e) => setPartnerSharePct(Number(e.target.value))}
                className="w-full accent-[#1E40AF]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-[11px] text-slate-500">Automated Sales / Mo</div>
                <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                  {monthlySalesCount} units
                </div>
              </div>
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-[11px] text-slate-500">Gross Digital Revenue</div>
                <div className="text-xl font-semibold text-slate-900 font-mono tabular-nums mt-0.5">
                  ${grossRevenue.toLocaleString()}
                </div>
              </div>
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-[11px] text-slate-500">Partner Payouts</div>
                <div className="text-lg font-semibold text-slate-700 font-mono tabular-nums mt-0.5">
                  ${partnerPayout.toLocaleString()}
                </div>
              </div>
              <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                <div className="text-[11px] text-slate-500">Net Operating Profit</div>
                <div className="text-lg font-semibold text-emerald-700 font-mono tabular-nums mt-0.5">
                  ${netOperatingMargin.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
            Zero manual fulfillment: checkout triggers instant EPUB delivery &amp; QuickBooks Online bookkeeping.
          </div>
        </div>
      </div>
    </div>
  );
};
