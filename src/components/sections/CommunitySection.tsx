import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CLUB_INFO } from '../../data/sbgData';
import { CommunityContributionsDrawer } from './CommunityContributionsDrawer';

export const CommunitySection: React.FC = () => {
  const hasOfficialJoinUrl = Boolean(CLUB_INFO.officialJoinUrl);

  const inquiryHref = `mailto:${CLUB_INFO.contactEmail}?subject=${encodeURIComponent(
    'Joining AWS Student Builder Group — KITW',
  )}&body=${encodeURIComponent(
    'Hello AWS Student Builder Group team,\n\nI am a student at KITW and would like to know about upcoming sessions and how to join.\n\nName:\nBranch / Year:\n',
  )}`;

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="bg-[#080808] text-[#F4F0F5] py-24 sm:py-28 scroll-mt-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="bg-[#11081E] border border-white/12 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#D4B8FA]">
              <span className="w-1.5 h-1.5 bg-[#7626B8]" aria-hidden="true" />
              <span>connection · 05 · open to KITW students</span>
            </div>

            <h2
              id="community-heading"
              className="mt-4 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF]"
            >
              Join the community
            </h2>

            <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#C4B9D3] max-w-xl">
              {hasOfficialJoinUrl
                ? 'Join the official AWS Student Builder Group Discord community to connect with fellow KITW builders, stay updated on sessions, and collaborate on ideas.'
                : 'Reach out by email to hear about upcoming sessions and participation at KITW.'}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            {hasOfficialJoinUrl && CLUB_INFO.officialJoinUrl ? (
              <a
                href={CLUB_INFO.officialJoinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7626B8] text-[#FFFFFF] text-xs font-mono-tabular hover:bg-[#8B33D4] transition-colors"
              >
                <span>join community</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={inquiryHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7626B8] text-[#FFFFFF] text-xs font-mono-tabular hover:bg-[#8B33D4] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>contact via email</span>
              </a>
            )}
            <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono-tabular">
              <a
                href={`mailto:${CLUB_INFO.contactEmail}`}
                className="text-[#B9A4D6] hover:text-[#FFFFFF] transition-colors"
              >
                {CLUB_INFO.contactEmail}
              </a>
              <a
                href={
                  CLUB_INFO.socialLinks.find((s) => s.label === 'LinkedIn')?.url ??
                  undefined
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#B9A4D6] hover:text-[#FFFFFF] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Optional expandable community showcase (honest empty state, zero fake data) */}
        <CommunityContributionsDrawer />
      </div>
    </section>
  );
};
