import React, { useState } from 'react';
import { Bot, Download, Loader2, Copy, Check } from 'lucide-react';
import { downloadTextFile } from '../utils/exporters';

const PROVIDER_TARGETS = [
  'ChatGPT API + Webhook Tools',
  'Claude API (XML Tool Use)',
  'Amazon Bedrock + Guardrails',
  'AgentCore Managed Runtime',
] as const;

const AGENT_TEMPLATES = [
  {
    id: 'lead-qual',
    label: 'AI Chatbot & Lead Qualifier',
    objective: 'Qualify inbound website & WhatsApp leads, score budget fit, and book discovery calls into HighLevel/HubSpot.',
    niche: 'B2B Automation & SaaS',
  },
  {
    id: 'crm-followup',
    label: 'AI-Powered CRM Follow-Up Agent',
    objective: 'Draft personalized cold email & SMS follow-ups for stalled deals based on CRM activity and objection history.',
    niche: 'Agency Sales & Client Acquisition',
  },
  {
    id: 'ecom-concierge',
    label: 'E-Commerce Review & Support Agent',
    objective: 'Handle Shopify/WooCommerce order inquiries, trigger post-purchase review capture, and recommend bundle upsells.',
    niche: 'Fashion & Beauty / Health & Wellness',
  },
] as const;

export const AiAgentsStudio: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<string>(AGENT_TEMPLATES[0].id);
  const [providerTarget, setProviderTarget] = useState<string>(PROVIDER_TARGETS[0]);
  const [niche, setNiche] = useState<string>(AGENT_TEMPLATES[0].niche);
  const [objective, setObjective] = useState<string>(AGENT_TEMPLATES[0].objective);
  const [output, setOutput] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSelectTemplate = (tpl: (typeof AGENT_TEMPLATES)[number]) => {
    setSelectedTemplate(tpl.id);
    setNiche(tpl.niche);
    setObjective(tpl.objective);
    setError('');
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'agent',
          niche,
          providerTarget,
          objective,
        }),
      });
      const data = (await res.json()) as { output?: string; error?: string };
      if (!res.ok || !data.output) {
        throw new Error(data.error || 'Unable to generate AI Agent specification.');
      }
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setLoading(false);
    }
  };

  const agentExportConfig = JSON.stringify(
    {
      system: 'RevenueOS AI Agent Architecture',
      providerTarget,
      niche,
      objective,
      capabilities: [
        'AI Agent Development',
        'AI Chatbot',
        'Chatbot Development',
        'LLM API Integration',
        'ChatGPT API',
        'Claude API',
        'AgentCore',
        'Amazon Bedrock',
        'AI Model Integration',
      ],
      generatedSpec: output || 'Run generator to populate custom prompt & webhook schema.',
    },
    null,
    2
  );

  const handleCopy = async () => {
    if (!output) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(output);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const ta = document.createElement('textarea');
      ta.value = output;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Configuration Form */}
      <form onSubmit={handleGenerate} className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="pb-4 border-b border-slate-200">
          <h3 className="text-base font-semibold text-slate-900">
            02. AI Agent &amp; LLM Integration Studio
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            ChatGPT API · Claude API · AgentCore · Amazon Bedrock · AI Chatbot
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-2">
            Agent Blueprint
          </label>
          <div className="space-y-2">
            {AGENT_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors ${
                  selectedTemplate === tpl.id
                    ? 'border-[#1E40AF] bg-[#1E40AF]/5 text-slate-900 font-medium'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                {tpl.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="provider-select" className="block text-xs font-medium text-slate-700 mb-1.5">
            Target LLM Runtime / Model Layer
          </label>
          <select
            id="provider-select"
            value={providerTarget}
            onChange={(e) => setProviderTarget(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
          >
            {PROVIDER_TARGETS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="agent-niche" className="block text-xs font-medium text-slate-700 mb-1.5">
            Target Business Vertical
          </label>
          <input
            id="agent-niche"
            type="text"
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
            required
          />
        </div>

        <div>
          <label htmlFor="agent-objective" className="block text-xs font-medium text-slate-700 mb-1.5">
            Agent Objective &amp; CRM Hooks
          </label>
          <textarea
            id="agent-objective"
            rows={3}
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
            required
          />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bot className="w-4 h-4" />}
            {loading ? 'Synthesizing Spec...' : 'Generate Live Agent Spec'}
          </button>
          <button
            type="button"
            onClick={() => downloadTextFile('ai-agent-blueprint.json', agentExportConfig, 'application/json')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </div>
      </form>

      {/* Output & Architecture Viewer */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h4 className="text-sm font-semibold text-slate-900">
              AI Systems &amp; Automation Specification
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Ready for deployment on {providerTarget}
            </p>
          </div>
          {output && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Spec'}
            </button>
          )}
        </div>

        <div className="flex-1 mt-4">
          {error && (
            <div className="p-4 rounded-lg border border-red-200 bg-red-50 text-xs text-red-800">
              {error}
            </div>
          )}

          {loading && (
            <div className="space-y-3 py-6">
              <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-slate-100 rounded w-full animate-pulse" />
              <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse" />
              <div className="h-4 bg-slate-100 rounded w-2/3 animate-pulse" />
            </div>
          )}

          {!loading && !error && output && (
            <div className="p-4 rounded-lg bg-[#FAFAFA] border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto">
              {output}
            </div>
          )}

          {!loading && !error && !output && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Select a template or customize your vertical, then click <strong className="font-medium text-slate-900">Generate Live Agent Spec</strong> to build a complete system prompt, CRM tool-calling webhook schema, and qualification conversation flow.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                  <div className="text-xs font-semibold text-slate-900">Multi-Model Routing</div>
                  <p className="text-xs text-slate-600 mt-1">
                    Compatible schemas for ChatGPT API, Claude API, Amazon Bedrock, and AgentCore runtimes.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg border border-slate-200 bg-[#FAFAFA]">
                  <div className="text-xs font-semibold text-slate-900">Chatbot Development</div>
                  <p className="text-xs text-slate-600 mt-1">
                    Includes intent classification, lead scoring triggers, and automated calendar booking handoff.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
