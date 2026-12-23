import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FolderOpen, Mail } from 'lucide-react';
import { CLUB_INFO } from '../../data/sbgData';

type ContributionCategory =
  | 'projects'
  | 'milestones'
  | 'experiments'
  | 'community';

const CATEGORIES: { id: ContributionCategory; label: string; note: string }[] = [
  {
    id: 'projects',
    label: 'Student projects',
    note: 'Real web apps, cloud prototypes, and open builds shared by KITW students will appear here.',
  },
  {
    id: 'milestones',
    label: 'Learning milestones',
    note: 'Verified learning progress and workshop completions from community members will be featured here.',
  },
  {
    id: 'experiments',
    label: 'Technical experiments',
    note: 'Small AWS service demos, architecture notes, and sandbox experiments will be archived here.',
  },
  {
    id: 'community',
    label: 'Community contributions',
    note: 'Talks, study notes, event coordination, and peer mentorship contributions will appear here.',
  },
];

export const CommunityContributionsDrawer: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [activeCat, setActiveCat] = useState<ContributionCategory>('projects');

  const current =
    CATEGORIES.find((c) => c.id === activeCat) ?? CATEGORIES[0];

  return (
    <div className="mt-6 border border-white/10 bg-[#0B0613]">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono-tabular text-[#D4B8FA] group-hover:text-white transition-colors">
            community contributions
          </span>
          <span className="text-[11px] font-mono-tabular text-[#8E80A1]">
            projects · milestones · experiments
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular text-[#9F91B2] group-hover:text-white shrink-0">
          <span>{expanded ? 'collapse' : 'expand'}</span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </span>
      </button>

      {expanded && (
        <div className="px-5 sm:px-7 pb-7 pt-2 border-t border-white/10">
          <div
            role="tablist"
            aria-label="Community contribution categories"
            className="flex flex-wrap gap-2 py-4"
          >
            {CATEGORIES.map((cat) => {
              const selected = cat.id === current.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCat(cat.id)}
                  className={`px-3 py-1.5 text-[11px] font-mono-tabular border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#7626B8] border-[#7626B8] text-[#FFFFFF]'
                      : 'border-white/12 text-[#9F91B2] hover:text-[#FFFFFF] hover:border-white/25'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="bg-[#080808] border border-dashed border-white/15 px-5 py-10 text-center">
            <FolderOpen
              className="w-5 h-5 text-[#7E7091] mx-auto mb-3"
              aria-hidden="true"
            />
            <p className="text-xs font-mono-tabular text-[#CFC3E4]">
              {current.label} — contributions coming soon
            </p>
            <p className="mt-2 text-[11px] leading-relaxed font-mono-tabular text-[#8E80A1] max-w-md mx-auto">
              {current.note}
            </p>
            <a
              href={`mailto:${CLUB_INFO.contactEmail}?subject=${encodeURIComponent(
                `[AWS SBG Contribution] ${current.label}`,
              )}`}
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-mono-tabular text-[#D4B8FA] hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>share real work via {CLUB_INFO.contactEmail}</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
