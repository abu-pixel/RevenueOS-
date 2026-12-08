import React, { useState } from 'react';
import { X, Download, CheckCircle2, Loader2 } from 'lucide-react';
import { downloadTurnkeyProductBundle } from '../utils/exporters';
import { ALL_SKILLS } from '../data/skillsCatalog';

interface ExportKitModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultBrand?: string;
}

export const ExportKitModal: React.FC<ExportKitModalProps> = ({
  isOpen,
  onClose,
  defaultBrand = 'RevenueOS',
}) => {
  const [brandName, setBrandName] = useState<string>(defaultBrand);
  const [downloading, setDownloading] = useState<boolean>(false);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleExport = async (e: React.FormEvent) => {
    e.preventDefault();
    setDownloading(true);
    try {
      await downloadTurnkeyProductBundle(brandName);
      setDownloaded(true);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-lg">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <h3 id="export-modal-title" className="text-lg font-semibold text-slate-900">
              Export Turnkey Digital Product Kit
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Packages all <span className="font-mono tabular-nums">{ALL_SKILLS.length}</span> capabilities into a white-label ZIP bundle ready to sell or deploy.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleExport} className="mt-5 space-y-4">
          <div>
            <label htmlFor="whitelabel-brand" className="block text-xs font-medium text-slate-700 mb-1.5">
              White-Label Brand / Agency Name
            </label>
            <input
              id="whitelabel-brand"
              type="text"
              value={brandName}
              onChange={(e) => {
                setBrandName(e.target.value);
                setDownloaded(false);
              }}
              placeholder="Your Digital Brand Name"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
              required
            />
          </div>

          <div className="p-4 rounded-lg border border-slate-200 bg-[#FAFAFA] space-y-2 text-xs text-slate-700">
            <div className="font-semibold text-slate-900">Included in Bundle (.zip)</div>
            <ul className="space-y-1 text-slate-600">
              <li>1. n8n, Make.com &amp; Zapier JSON Workflow Blueprints</li>
              <li>2. Python ETL, Instagram API &amp; DevOps Deployment Scripts</li>
              <li>3. ChatGPT API, Claude API, AgentCore &amp; Bedrock Configs</li>
              <li>4. Cold Email, Cold Calling &amp; High-Ticket Closing Playbooks</li>
              <li>5. Complete {ALL_SKILLS.length}-Capability Manifest JSON</li>
            </ul>
          </div>

          {downloaded && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Your white-label Digital Product Kit ZIP has been downloaded.</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              Close
            </button>
            <button
              type="submit"
              disabled={downloading}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] disabled:opacity-60"
            >
              {downloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
              {downloading ? 'Packaging ZIP...' : 'Download Full Kit (.zip)'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
