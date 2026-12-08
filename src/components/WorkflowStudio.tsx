import React, { useState } from 'react';
import { Download, Play, CheckCircle2, Code2, Server, ArrowRight } from 'lucide-react';
import { WORKFLOW_BLUEPRINTS, type WorkflowBlueprint } from '../data/skillsCatalog';
import { downloadTextFile } from '../utils/exporters';

export const WorkflowStudio: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(WORKFLOW_BLUEPRINTS[0].id);
  const [platform, setPlatform] = useState<'n8n' | 'Make.com' | 'Zapier' | 'Python'>('n8n');
  const [viewMode, setViewMode] = useState<'flow' | 'json' | 'python'>('flow');
  const [completedSteps, setCompletedSteps] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const activeWorkflow: WorkflowBlueprint =
    WORKFLOW_BLUEPRINTS.find((w) => w.id === selectedId) ?? WORKFLOW_BLUEPRINTS[0];

  const handleRunSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setCompletedSteps(0);
    activeWorkflow.nodes.forEach((_node, idx) => {
      setTimeout(() => {
        setCompletedSteps(idx + 1);
        if (idx === activeWorkflow.nodes.length - 1) {
          setIsRunning(false);
        }
      }, (idx + 1) * 180);
    });
  };

  const generatedJson = JSON.stringify(
    {
      platform,
      blueprint: activeWorkflow.title,
      trigger: activeWorkflow.trigger,
      integrations: activeWorkflow.tags,
      nodes: activeWorkflow.nodes,
      samplePayload: activeWorkflow.samplePayload,
    },
    null,
    2
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left rail: Blueprint selector */}
      <div className="lg:col-span-4 space-y-3">
        <div className="pb-2 border-b border-slate-200">
          <h3 className="text-sm font-semibold text-slate-900">
            01. Ready-to-Deploy Workflow Blueprints
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            n8n · Make.com · Zapier · Python · DevOps &amp; ERP Sync
          </p>
        </div>

        <div className="space-y-2.5">
          {WORKFLOW_BLUEPRINTS.map((wf) => {
            const isSelected = wf.id === activeWorkflow.id;
            return (
              <button
                key={wf.id}
                type="button"
                onClick={() => {
                  setSelectedId(wf.id);
                  setCompletedSteps(0);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors ${
                  isSelected
                    ? 'bg-white border-[#1E40AF] shadow-xs'
                    : 'bg-white/70 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900">{wf.title}</div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{wf.summary}</p>
                <div className="mt-3 text-[11px] text-slate-500 font-mono truncate">
                  {wf.tags.slice(0, 4).join(' · ')}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
            <Server className="w-4 h-4 text-[#1E40AF]" />
            <span>Infrastructure &amp; API Coverage</span>
          </div>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            Includes Server Setup, Deployment Automation, DevOps Docker manifests, Supabase schemas, Jotform Workflow &amp; Automation webhooks, HubSpot, HighLevel, QuickBooks Online, and SAP OData bridges.
          </p>
        </div>
      </div>

      {/* Right pane: Interactive Inspector */}
      <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <div className="text-xs text-slate-500">
                {activeWorkflow.trigger}
              </div>
              <h4 className="text-lg font-semibold text-slate-900 mt-0.5">
                {activeWorkflow.title}
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['n8n', 'Make.com', 'Zapier', 'Python'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      platform === p
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sub-navigation & Run / Export Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setViewMode('flow')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'flow' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Pipeline Nodes
              </button>
              <button
                type="button"
                onClick={() => setViewMode('json')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'json' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {platform} JSON
              </button>
              <button
                type="button"
                onClick={() => setViewMode('python')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'python' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Python Worker
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRunSimulation}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <Play className="w-3.5 h-3.5 text-[#1E40AF]" />
                {isRunning ? 'Running Payload...' : 'Test Execution'}
              </button>
              <button
                type="button"
                onClick={() =>
                  viewMode === 'python'
                    ? downloadTextFile(`${activeWorkflow.id}.py`, activeWorkflow.pythonScript, 'text/x-python')
                    : downloadTextFile(`${activeWorkflow.id}-${platform.toLowerCase()}.json`, generatedJson, 'application/json')
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                {viewMode === 'python' ? 'Download .py' : `Export ${platform} JSON`}
              </button>
            </div>
          </div>

          {viewMode === 'flow' && (
            <div className="space-y-2.5 mt-1">
              {activeWorkflow.nodes.map((node, index) => {
                const isDone = completedSteps > index;
                return (
                  <div
                    key={node.step}
                    className={`flex items-center justify-between gap-4 p-3.5 rounded-lg border transition-colors ${
                      isDone ? 'border-emerald-300 bg-emerald-50/40' : 'border-slate-200 bg-[#FAFAFA]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                        {node.step}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                          <span className="truncate">{node.system}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="font-normal text-slate-600 truncate">{platform} Adapter</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5 truncate">{node.action}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {node.latencyMs}ms
                      </span>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Verified
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Ready</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {viewMode === 'json' && (
            <div className="mt-1">
              <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-80 leading-relaxed">
                {generatedJson}
              </pre>
            </div>
          )}

          {viewMode === 'python' && (
            <div className="mt-1">
              <div className="flex items-center gap-2 mb-2 text-xs text-slate-500">
                <Code2 className="w-3.5 h-3.5" />
                <span>Production Python API Integration &amp; Data Extraction Handler</span>
              </div>
              <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-80 leading-relaxed">
                {activeWorkflow.pythonScript}
              </pre>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Active Stack: {activeWorkflow.tags.join(' · ')}</span>
          <span className="font-mono tabular-nums">
            Total Pipeline Latency: {activeWorkflow.nodes.reduce((acc, n) => acc + n.latencyMs, 0)}ms
          </span>
        </div>
      </div>
    </div>
  );
};
