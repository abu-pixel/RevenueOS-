import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { ALL_SKILLS, type SkillEntry, type WorkbenchTab } from '../data/skillsCatalog';

interface SkillMatrixSectionProps {
  onJumpToTab: (tab: WorkbenchTab) => void;
}

const CATEGORIES: Array<'All' | SkillEntry['category']> = [
  'All',
  'Automation & DevOps',
  'AI & LLM Systems',
  'CRM & Sales',
  'Commerce & Growth',
  'Digital Products & Ops',
];

export const SkillMatrixSection: React.FC<SkillMatrixSectionProps> = ({ onJumpToTab }) => {
  const [query, setQuery] = useState<string>('');
  const [category, setCategory] = useState<'All' | SkillEntry['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_SKILLS.filter((item) => {
      const matchesCat = category === 'All' || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.deliverable.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <section id="capabilities" className="py-16 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-slate-500">
              Complete Capability Architecture · <span className="font-mono tabular-nums">{ALL_SKILLS.length}</span> Integrated Modules
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mt-1.5 text-balance">
              Every Skill Packaged as a Working System
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Filter or search any capability below. Selecting any row navigates directly to the live interactive workbench module that executes and exports that deliverable.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Zapier, SAP, EPUB, HighLevel..."
              aria-label="Search capabilities"
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20 focus:border-[#1E40AF]"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Hairline Grid — Zero Pills */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <p className="text-sm text-slate-600">No capabilities match "{query}".</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('All');
              }}
              className="mt-3 px-4 py-2 text-xs font-medium rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-slate-200 bg-white rounded-xl overflow-hidden">
            {filtered.map((skill) => (
              <button
                key={skill.id}
                type="button"
                onClick={() => onJumpToTab(skill.tab)}
                className="text-left p-4 border-r border-b border-slate-200 hover:bg-[#FAFAFA] transition-colors flex flex-col justify-between gap-2 group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    {skill.name}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#1E40AF] shrink-0 mt-0.5" />
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {skill.deliverable}
                </div>
                <div className="text-[11px] text-slate-500 pt-1">
                  {skill.category}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
