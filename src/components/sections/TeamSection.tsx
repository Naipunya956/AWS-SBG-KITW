import React from 'react';
import { CORE_TEAM } from '../../data/sbgData';

export const TeamSection: React.FC = () => {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="bg-[#080808] text-[#F4F0F5] py-24 sm:py-28 scroll-mt-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/12">
          <div>
            <p className="text-xs font-mono-tabular text-[#B9A4D6]">
              contributor directory · 03
            </p>
            <h2
              id="team-heading"
              className="mt-3 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF]"
            >
              Team
            </h2>
          </div>
          <p className="text-xs font-mono-tabular text-[#9F91B2]">
            {CORE_TEAM.length} core members · KITW
          </p>
        </div>

        {/* Column header (desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:grid grid-cols-12 gap-6 py-3 border-b border-white/10 text-[11px] font-mono-tabular text-[#7E7091]"
        >
          <span className="col-span-1">#</span>
          <span className="col-span-4">name</span>
          <span className="col-span-3">role</span>
          <span className="col-span-4">scope</span>
        </div>

        {/* Clean typographic contributor rows (renders photoSrc only when supplied) */}
        <ul className="divide-y divide-white/10">
          {CORE_TEAM.map((member, index) => (
            <li
              key={member.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-baseline"
            >
              <span className="md:col-span-1 text-xs font-mono-tabular text-[#9D71F9]">
                0{index + 1}
              </span>

              <div className="md:col-span-4 flex items-center gap-3.5 min-w-0">
                {member.photoSrc && (
                  <img
                    src={member.photoSrc}
                    alt={`${member.name}, ${member.role}`}
                    className="w-9 h-9 object-cover object-top border border-white/15 shrink-0"
                  />
                )}
                <h3 className="text-base font-medium text-[#FFFFFF] tracking-[-0.01em] truncate">
                  {member.name}
                </h3>
              </div>

              <p className="md:col-span-3 text-xs font-mono-tabular text-[#D4B8FA]">
                {member.role}
              </p>

              <p className="md:col-span-4 text-[13px] leading-[1.6] text-[#9F91B2]">
                {member.focusArea}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
