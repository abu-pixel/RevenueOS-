import React, { useState } from 'react';
import { ArrowRight, Download, Layers, Users, BookOpen, Grid, Check, Copy } from 'lucide-react';
import { ALL_SKILLS, type WorkbenchTab } from './data/skillsCatalog';
import { WorkflowStudio } from './components/WorkflowStudio';
import { AiAgentsStudio } from './components/AiAgentsStudio';
import { CrmSalesEngine } from './components/CrmSalesEngine';
import { CommerceReviewsHub } from './components/CommerceReviewsHub';
import { EbookTrainingStudio } from './components/EbookTrainingStudio';
import { SkillMatrixSection } from './components/SkillMatrixSection';
import { ExportKitModal } from './components/ExportKitModal';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallButton';

const WORKBENCH_TABS: Array<{ id: WorkbenchTab; label: string }> = [
  { id: 'workflow', label: '01. Workflows & DevOps' },
  { id: 'agents', label: '02. AI Agents & LLMs' },
  { id: 'crm', label: '03. CRM & Outbound' },
  { id: 'commerce', label: '04. Commerce & Reviews' },
  { id: 'ebooks', label: '05. Ebook & EPUB Studio' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('workflow');
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [selectedLicense, setSelectedLicense] = useState<'solo' | 'agency'>('agency');
  const [copiedDeploy, setCopiedDeploy] = useState<boolean>(false);

  const handleJumpToTab = (tab: WorkbenchTab) => {
    setActiveTab(tab);
    const el = document.getElementById('workbench');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyDeployCmd = async () => {
    const cmd = 'npm install && npm run build && npm start';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(cmd);
      } else {
        throw new Error('fallback');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = cmd;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedDeploy(true);
    setTimeout(() => setCopiedDeploy(false), 1800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-slate-900 overflow-x-hidden">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            RevenueOS
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#workbench"
              onClick={() => setActiveTab('workflow')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Workbench
            </a>
            <a
              href="#workbench"
              onClick={() => setActiveTab('crm')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              CRM Pipeline
            </a>
            <a
              href="#workbench"
              onClick={() => setActiveTab('ebooks')}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Ebook Studio
            </a>
            <a
              href="#capabilities"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Capabilities
            </a>
            <a
              href="#licensing"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Licensing
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setExportModalOpen(true)}
              className="min-h-[40px] px-4 py-2 text-xs font-medium text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              Export Product Kit
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Section 1: Hero Proposition + Architectural Studio Visual */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Web · Android 9+ &amp; iOS Installable App · Turnkey Digital Product
                </div>
                <h1
                  className="font-display font-semibold tracking-tight text-slate-900 mt-3 text-balance"
                  style={{ fontSize: 'clamp(2rem, 3.6vw, 3.4rem)', lineHeight: 1.08 }}
                >
                  Sell-Ready Automation, CRM &amp; Digital Commerce Suite
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed max-w-xl">
                  A self-contained digital product built to generate revenue with minimal buyer friction across desktop, Android 9+, and iOS devices. Launch instant self-serve EPUB training kits, deploy n8n, Make.com, and Zapier pipelines, and run automated CRM and e-commerce review engines from one workspace.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  href="#workbench"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                >
                  Open Workbench
                  <ArrowRight className="w-4 h-4" />
                </a>
                <PWAInstallButton />
                <a
                  href="#capabilities"
                  className="inline-flex items-center min-h-[44px] px-3 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
                >
                  All {ALL_SKILLS.length} Capabilities
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[240px] sm:min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src="/src/assets/images/hero_agency_workbench_1796732130579.jpg"
                  alt="RevenueOS architectural automation studio workstation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Outcome Strip Below Hero Split */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl mt-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">Integrated Capabilities</div>
              <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
                {ALL_SKILLS.length}
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Live in interactive modules
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">Turnkey Vertical Kits</div>
              <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
                3
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Fashion, Wellness &amp; Executive EPUBs
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">Cross-Platform App</div>
              <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
                Web + Mobile
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Android 9+ &amp; iOS Safari installable
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <div className="text-xs text-slate-500">Fulfillment Model</div>
              <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
                24/7
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Offline-ready workspace &amp; checkout
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Digital Product Workbench */}
        <section id="workbench" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6">
            <div>
              <div className="text-xs font-medium text-slate-500">
                Interactive Product Workbench
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1">
                Configure, Test &amp; Export Every Deliverable
              </h2>
            </div>

            {/* Segmented Tab Control */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
              {WORKBENCH_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            {activeTab === 'workflow' && <WorkflowStudio />}
            {activeTab === 'agents' && <AiAgentsStudio />}
            {activeTab === 'crm' && <CrmSalesEngine />}
            {activeTab === 'commerce' && <CommerceReviewsHub />}
            {activeTab === 'ebooks' && <EbookTrainingStudio />}
          </div>
        </section>

        {/* Section 3: Complete Searchable Capabilities Index (All Skills Verified) */}
        <SkillMatrixSection onJumpToTab={handleJumpToTab} />

        {/* Section 4: Zero-Hustle Monetization, Mobile Install & One-Command Deployment */}
        <section id="licensing" className="py-12 sm:py-16 border-t border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl pb-8">
              <div className="text-xs font-medium text-slate-500">
                Self-Serve Monetization &amp; Partnership Development
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1.5 text-balance">
                Productized Pricing Built for Automated Sales
              </h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Sell the bundle directly as a downloadable digital product or deploy it white-label across web, Android 9+, and iOS devices with zero custom configuration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className={`p-6 rounded-xl border transition-colors flex flex-col justify-between ${
                  selectedLicense === 'solo'
                    ? 'border-[#1E40AF] bg-[#FAFAFA]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-slate-500">For solo operators &amp; creators</div>
                      <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
                        Operator Digital Product Bundle
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                        $199
                      </span>
                      <span className="block text-[11px] text-slate-500">One-time license</span>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">Automation Blueprints</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">n8n, Make.com &amp; Zapier JSONs</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">Ebook &amp; Training Kits</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">3 Vertical EPUB + Canva Packs</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">CRM &amp; Outbound Playbooks</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">Lead Scoring + Cold Email/Call</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                      <dt className="text-slate-500">Commerce Review Widgets</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">1 Storefront (Shopify / Woo)</dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedLicense('solo');
                    setExportModalOpen(true);
                  }}
                  className="mt-6 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download Operator Sample Kit
                </button>
              </div>

              <div
                className={`p-6 rounded-xl border transition-colors flex flex-col justify-between ${
                  selectedLicense === 'agency'
                    ? 'border-[#1E40AF] bg-[#FAFAFA]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <div className="text-xs text-slate-500">For scaling agencies &amp; B2B resellers</div>
                      <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
                        Agency White-Label &amp; Partner OS
                      </h3>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-semibold font-mono tabular-nums text-slate-900">
                        $499
                      </span>
                      <span className="block text-[11px] text-slate-500">Commercial resale rights</span>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">White-Label Rights</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">Unlimited Client Deployments</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">Enterprise ERP &amp; DevOps</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">SAP, QuickBooks, Server Setup</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1 border-b border-slate-100">
                      <dt className="text-slate-500">AI Agent Architectures</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">Bedrock, AgentCore, Claude, GPT</dd>
                    </div>
                    <div className="flex justify-between gap-4 py-1">
                      <dt className="text-slate-500">Partnership Affiliate Kit</dt>
                      <dd className="font-medium text-slate-900 font-mono tabular-nums">20%–40% Automated Payout Split</dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedLicense('agency');
                    setExportModalOpen(true);
                  }}
                  className="mt-6 w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export White-Label Commercial Kit
                </button>
              </div>
            </div>

            {/* Cross-Platform Install & One-Command Deployment Bar */}
            <div className="mt-8 p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-1.5">
                <div className="text-sm font-semibold text-slate-900">
                  Cross-Platform Distribution &amp; 1-Command Cloud Deployment
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Install directly onto Android 9+ and iOS Safari home screens with offline caching, or deploy the full-stack Node + Express + Docker bundle to Cloud Run, Railway, Render, or any VPS.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <code className="px-3 py-2 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono">
                    npm install &amp;&amp; npm run build &amp;&amp; npm start
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyDeployCmd}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                  >
                    {copiedDeploy ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedDeploy ? 'Copied' : 'Copy Command'}
                  </button>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
                <PWAInstallButton variant="primary" />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer (extra bottom padding on mobile for thumb nav bar) */}
      <footer className="border-t border-slate-200 bg-[#FAFAFA] pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="font-display font-semibold text-slate-900">RevenueOS</div>
          <div className="flex items-center gap-6">
            <a href="#workbench" className="hover:text-slate-900">Workbench</a>
            <a href="#capabilities" className="hover:text-slate-900">Capabilities</a>
            <a href="#licensing" className="hover:text-slate-900">Licensing</a>
          </div>
          <div>© 2026 RevenueOS Digital Systems</div>
        </div>
      </footer>

      {/* Mobile Thumb-Zone Bottom Tab Bar (Android 9+ & iOS Ergonomic Navigation) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-4 h-14">
          <button
            type="button"
            onClick={() => handleJumpToTab('workflow')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'workflow' || activeTab === 'agents' ? 'text-[#1E40AF]' : 'text-slate-600'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Workflows</span>
          </button>
          <button
            type="button"
            onClick={() => handleJumpToTab('crm')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'crm' ? 'text-[#1E40AF]' : 'text-slate-600'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>CRM</span>
          </button>
          <button
            type="button"
            onClick={() => handleJumpToTab('ebooks')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              activeTab === 'ebooks' || activeTab === 'commerce' ? 'text-[#1E40AF]' : 'text-slate-600'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Studio</span>
          </button>
          <a
            href="#capabilities"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-slate-600"
          >
            <Grid className="w-4 h-4" />
            <span>Skills</span>
          </a>
        </div>
      </nav>

      <OfflineIndicator />

      <ExportKitModal
        isOpen={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
      />
    </div>
  );
}
