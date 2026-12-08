import React, { useEffect, useMemo, useState } from 'react';
import { Plus, Mail, PhoneCall, Calendar, Loader2, Download } from 'lucide-react';
import { INITIAL_CRM_LEADS, type CrmLead } from '../data/skillsCatalog';
import { downloadTextFile } from '../utils/exporters';

const STORAGE_KEY = 'revenueos_crm_leads_v1';

const STAGES: CrmLead['stage'][] = [
  'New Lead',
  'Sequence Active',
  'Appointment Set',
  'Negotiation',
  'Closed Won',
];

export const CrmSalesEngine: React.FC = () => {
  const [leads, setLeads] = useState<CrmLead[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CrmLead[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CRM_LEADS;
  });

  const [selectedLeadId, setSelectedLeadId] = useState<string>(leads[0]?.id ?? '');
  const [stageFilter, setStageFilter] = useState<string>('All');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Scoring weights (adjustable lead-scoring engine)
  const [budgetWeight, setBudgetWeight] = useState<number>(40);
  const [intentWeight, setIntentWeight] = useState<number>(35);
  const [urgencyWeight, setUrgencyWeight] = useState<number>(25);

  // New lead form state
  const [newCompany, setNewCompany] = useState<string>('');
  const [newContact, setNewContact] = useState<string>('');
  const [newEmail, setNewEmail] = useState<string>('');
  const [newDealValue, setNewDealValue] = useState<string>('3200');
  const [newChannel, setNewChannel] = useState<CrmLead['channel']>('Cold Email');
  const [newNiche, setNewNiche] = useState<CrmLead['niche']>('Fashion & Beauty');

  // Outbound AI sequence generator state
  const [generatedPlaybook, setGeneratedPlaybook] = useState<string>('');
  const [generating, setGenerating] = useState<boolean>(false);
  const [genError, setGenError] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // ignore storage errors
    }
  }, [leads]);

  const computeScore = (lead: CrmLead): number => {
    const totalWeight = budgetWeight + intentWeight + urgencyWeight || 100;
    const weighted =
      (lead.budgetFit * budgetWeight +
        lead.engagementSignals * intentWeight +
        lead.urgency * urgencyWeight) /
      totalWeight;
    return Math.round(weighted * 10);
  };

  const filteredLeads = useMemo(() => {
    return leads
      .filter((l) => stageFilter === 'All' || l.stage === stageFilter)
      .sort((a, b) => computeScore(b) - computeScore(a));
  }, [leads, stageFilter, budgetWeight, intentWeight, urgencyWeight]);

  const activeLead = leads.find((l) => l.id === selectedLeadId) ?? filteredLeads[0] ?? leads[0];

  const totalPipelineValue = leads.reduce((sum, l) => sum + l.dealValue, 0);
  const appointmentsCount = leads.filter(
    (l) => l.stage === 'Appointment Set' || l.stage === 'Negotiation' || l.stage === 'Closed Won'
  ).length;

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newContact.trim() || !newEmail.trim()) return;
    const created: CrmLead = {
      id: `ld-${Date.now()}`,
      company: newCompany.trim(),
      contact: newContact.trim(),
      email: newEmail.trim(),
      channel: newChannel,
      niche: newNiche,
      dealValue: Math.max(500, Number(newDealValue) || 2500),
      budgetFit: 8,
      engagementSignals: 8,
      urgency: 7,
      stage: 'New Lead',
      nextTouch: 'Automated Cold Email + WhatsApp Step 1 queued',
    };
    setLeads((prev) => [created, ...prev]);
    setSelectedLeadId(created.id);
    setNewCompany('');
    setNewContact('');
    setNewEmail('');
    setShowAddForm(false);
  };

  const handleStageChange = (id: string, nextStage: CrmLead['stage']) => {
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              stage: nextStage,
              nextTouch:
                nextStage === 'Sequence Active'
                  ? '3-step automated email sequence running'
                  : nextStage === 'Appointment Set'
                  ? 'Calendar confirmed · Pre-call qualification sent'
                  : nextStage === 'Negotiation'
                  ? 'High-ticket closing proposal & SLA shared'
                  : nextStage === 'Closed Won'
                  ? 'QuickBooks Online invoice & onboarding triggered'
                  : l.nextTouch,
            }
          : l
      )
    );
  };

  const handleGenerateOutboundKit = async () => {
    if (!activeLead) return;
    setGenerating(true);
    setGenError('');
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'outbound',
          niche: `${activeLead.niche} (${activeLead.company})`,
          objective: `Convert ${activeLead.contact} via ${activeLead.channel} into a booked appointment and close a $${activeLead.dealValue} digital automation package.`,
          context: `Lead score: ${computeScore(activeLead)}/100. Current stage: ${activeLead.stage}.`,
        }),
      });
      const data = (await res.json()) as { output?: string; error?: string };
      if (!res.ok || !data.output) {
        throw new Error(data.error || 'Failed to generate outbound sequence.');
      }
      setGeneratedPlaybook(data.output);
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : 'Unable to generate sequence.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top KPI Summary & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Active Pipeline Value</div>
          <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            ${totalPipelineValue.toLocaleString()}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Qualified Leads</div>
          <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {leads.length}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <div className="text-xs text-slate-500">Booked / Closing Stages</div>
          <div className="text-2xl font-semibold text-slate-900 font-mono tabular-nums mt-1">
            {appointmentsCount}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500">Client Acquisition</div>
            <div className="text-sm font-semibold text-slate-900 mt-1">Add Prospect</div>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            {showAddForm ? 'Close' : 'New Lead'}
          </button>
        </div>
      </div>

      {/* Add Lead Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddLead}
          className="bg-white border border-slate-200 rounded-xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
        >
          <div>
            <label htmlFor="lead-company" className="block text-xs font-medium text-slate-700 mb-1">
              Company
            </label>
            <input
              id="lead-company"
              type="text"
              value={newCompany}
              onChange={(e) => setNewCompany(e.target.value)}
              placeholder="Lumiere Atelier"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
              required
            />
          </div>
          <div>
            <label htmlFor="lead-contact" className="block text-xs font-medium text-slate-700 mb-1">
              Decision Maker
            </label>
            <input
              id="lead-contact"
              type="text"
              value={newContact}
              onChange={(e) => setNewContact(e.target.value)}
              placeholder="Claire Moreau"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
              required
            />
          </div>
          <div>
            <label htmlFor="lead-email" className="block text-xs font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              id="lead-email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="claire@atelier.com"
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
              required
            />
          </div>
          <div>
            <label htmlFor="lead-channel" className="block text-xs font-medium text-slate-700 mb-1">
              Acquisition Channel
            </label>
            <select
              id="lead-channel"
              value={newChannel}
              onChange={(e) => setNewChannel(e.target.value as CrmLead['channel'])}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#1E40AF]"
            >
              <option value="Cold Email">Cold Email</option>
              <option value="Instagram API">Instagram API</option>
              <option value="Cold Calling">Cold Calling</option>
              <option value="WordPress Funnel">WordPress Funnel</option>
              <option value="Referral">Referral</option>
            </select>
          </div>
          <div>
            <label htmlFor="lead-value" className="block text-xs font-medium text-slate-700 mb-1">
              Deal Value (USD)
            </label>
            <input
              id="lead-value"
              type="number"
              min={500}
              value={newDealValue}
              onChange={(e) => setNewDealValue(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            Add &amp; Score Lead
          </button>
        </form>
      )}

      {/* Main Split: CRM Table + Sequence & Closing Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  03. Lead Scoring CRM &amp; Automated Email Sequences
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  AI-Powered CRM &amp; Follow-Up Automation · Outbound Sales · B2B Sales
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto max-w-full">
                {(['All', ...STAGES] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStageFilter(st)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      stageFilter === st
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Lead Scoring Formula Calibration */}
            <div className="grid grid-cols-3 gap-4 py-3.5 border-b border-slate-100 text-xs">
              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Budget Fit Weight</span>
                  <span className="font-mono tabular-nums">{budgetWeight}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  value={budgetWeight}
                  onChange={(e) => setBudgetWeight(Number(e.target.value))}
                  className="w-full accent-[#1E40AF]"
                />
              </div>
              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Engagement Weight</span>
                  <span className="font-mono tabular-nums">{intentWeight}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  value={intentWeight}
                  onChange={(e) => setIntentWeight(Number(e.target.value))}
                  className="w-full accent-[#1E40AF]"
                />
              </div>
              <div>
                <div className="flex justify-between text-slate-600 mb-1">
                  <span>Urgency Weight</span>
                  <span className="font-mono tabular-nums">{urgencyWeight}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={70}
                  value={urgencyWeight}
                  onChange={(e) => setUrgencyWeight(Number(e.target.value))}
                  className="w-full accent-[#1E40AF]"
                />
              </div>
            </div>

            {/* Dense CRM Table */}
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500">
                    <th className="py-2.5 pr-3">Account &amp; Contact</th>
                    <th className="py-2.5 px-3">Channel</th>
                    <th className="py-2.5 px-3 text-right">Score</th>
                    <th className="py-2.5 px-3 text-right">Value</th>
                    <th className="py-2.5 pl-3">Pipeline Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredLeads.map((lead) => {
                    const score = computeScore(lead);
                    const isSelected = activeLead?.id === lead.id;
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLeadId(lead.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#1E40AF]/5' : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-3 pr-3">
                          <div className="font-semibold text-slate-900">{lead.company}</div>
                          <div className="text-slate-500">
                            {lead.contact} · {lead.niche}
                          </div>
                        </td>
                        <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                          {lead.channel}
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">
                          {score}/100
                        </td>
                        <td className="py-3 px-3 text-right font-mono tabular-nums text-slate-800">
                          ${lead.dealValue.toLocaleString()}
                        </td>
                        <td className="py-3 pl-3" onClick={(e) => e.stopPropagation()}>
                          <select
                            aria-label={`Stage for ${lead.company}`}
                            value={lead.stage}
                            onChange={(e) =>
                              handleStageChange(lead.id, e.target.value as CrmLead['stage'])
                            }
                            className="px-2 py-1 text-xs border border-slate-200 rounded-md bg-white text-slate-800 focus:outline-none focus:border-[#1E40AF]"
                          >
                            {STAGES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>Sales Management · Sales Development · Scheduling Funnel Optimization</span>
            <button
              type="button"
              onClick={() =>
                downloadTextFile(
                  'crm-pipeline-export.csv',
                  [
                    'Company,Contact,Email,Channel,Niche,Score,DealValue,Stage',
                    ...leads.map(
                      (l) =>
                        `"${l.company}","${l.contact}","${l.email}","${l.channel}","${l.niche}",${computeScore(l)},${l.dealValue},"${l.stage}"`
                    ),
                  ].join('\n'),
                  'text/csv'
                )
              }
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              Export CRM CSV
            </button>
          </div>
        </div>

        {/* Right: Outbound Sales, Cold Calling, Appointment Setting & High-Ticket Closing */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
          {activeLead && (
            <>
              <div>
                <div className="pb-3 border-b border-slate-200 flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs text-slate-500">
                      Selected Prospect · Score {computeScore(activeLead)}/100
                    </div>
                    <h4 className="text-base font-semibold text-slate-900 mt-0.5">
                      {activeLead.company}
                    </h4>
                    <div className="text-xs text-slate-600 mt-0.5">
                      {activeLead.nextTouch}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerateOutboundKit}
                    disabled={generating}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
                  >
                    {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />}
                    {generating ? 'Drafting...' : 'Draft AI Sequence'}
                  </button>
                </div>

                {genError && (
                  <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                    {genError}
                  </div>
                )}

                {generatedPlaybook ? (
                  <div className="mt-3 p-3.5 rounded-lg bg-[#FAFAFA] border border-slate-200 text-xs text-slate-800 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                    {generatedPlaybook}
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 text-xs">
                    <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <Mail className="w-3.5 h-3.5 text-[#1E40AF]" />
                        <span>Cold Email &amp; Automated Sequence</span>
                      </div>
                      <p className="text-slate-600 mt-1.5 leading-relaxed">
                        Subject: Quick automation gap for {activeLead.company} — Sent automatically when score reaches 75+. Follow-ups branch on open &amp; reply webhooks.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <PhoneCall className="w-3.5 h-3.5 text-[#1E40AF]" />
                        <span>Cold Calling &amp; Telemarketing Opener</span>
                      </div>
                      <p className="text-slate-600 mt-1.5 leading-relaxed">
                        “Hi {activeLead.contact}, noticed {activeLead.company} is scaling in {activeLead.niche}. We install self-running CRM &amp; review automations—worth 30 seconds to see if it fits Q1?”
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                      <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                        <Calendar className="w-3.5 h-3.5 text-[#1E40AF]" />
                        <span>Appointment Setting &amp; High-Ticket Closing</span>
                      </div>
                      <p className="text-slate-600 mt-1.5 leading-relaxed">
                        Scheduling Funnel Optimization routes qualified leads straight to a 20-minute Sales Negotiation &amp; Deal Closing call with automated WhatsApp reminders 24h and 1h prior.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500">
                Includes: Sales &amp; Business Development · Client Acquisition · Deal Closing SOPs
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
