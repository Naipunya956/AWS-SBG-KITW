import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPLETED_EVENTS, CompletedEvent, UPCOMING_EVENT } from '../../data/sbgData';
import { BehindTheBuildsDrawer } from './BehindTheBuildsSection';

interface EventsSectionProps {
  onSelectEvent: (eventId: CompletedEvent['id']) => void;
}

export function formatEventTitle(raw: string): string {
  return raw
    .split(' ')
    .map((word) => {
      if (word === 'AWS') return 'AWS';
      if (word === 'SIMULEARN') return 'SimuLearn';
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

export const EventsSection: React.FC<EventsSectionProps> = ({ onSelectEvent }) => {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="bg-[#190B2B] text-[#F4F0F5] py-24 sm:py-28 scroll-mt-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-white/12">
          <div>
            <p className="text-xs font-mono-tabular text-[#B9A4D6]">
              activity archive · 02
            </p>
            <h2
              id="events-heading"
              className="mt-3 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF]"
            >
              Events
            </h2>
          </div>
          <p className="text-xs font-mono-tabular text-[#9F91B2]">
            1 upcoming · {COMPLETED_EVENTS.length} completed entries
          </p>
        </div>

        {/* Featured UPCOMING EVENT — Cloud Carnival */}
        <article
          aria-labelledby="upcoming-event-heading"
          className="mt-10 bg-[#080808] border border-[#7626B8]/65"
        >
          <div className="px-5 sm:px-8 py-3 border-b border-white/10 bg-[#11081E] flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-tabular">
            <span className="inline-flex items-center gap-2 text-[#FFFFFF] tracking-[0.12em]">
              <span className="w-2 h-2 bg-[#7626B8]" aria-hidden="true" />
              <span>{UPCOMING_EVENT.status}</span>
            </span>
            <span className="text-[#D4B8FA]">{UPCOMING_EVENT.date}</span>
          </div>

          <div className="p-6 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono-tabular text-[#9D71F9]">
                featured · {UPCOMING_EVENT.date}
              </p>
              <h3
                id="upcoming-event-heading"
                className="mt-2.5 font-sans text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FFFFFF]"
              >
                {UPCOMING_EVENT.title}
              </h3>
              <p className="mt-4 text-sm sm:text-[15px] leading-[1.72] text-[#D1C7DF] max-w-xl">
                {UPCOMING_EVENT.description}
              </p>
            </div>

            <dl className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10 font-mono-tabular text-xs">
              <div className="py-3 grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-[#8E80A1]">date</dt>
                <dd className="text-[#FFFFFF]">{UPCOMING_EVENT.date}</dd>
              </div>
              <div className="py-3 grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-[#8E80A1]">venue</dt>
                <dd className="text-[#FFFFFF]">{UPCOMING_EVENT.venue}</dd>
              </div>
              <div className="py-3 grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-[#8E80A1]">organised by</dt>
                <dd className="text-[#F4F0F5]">{UPCOMING_EVENT.organisedBy}</dd>
              </div>
              <div className="py-3 grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-[#8E80A1]">entry pass</dt>
                <dd className="text-[#FFFFFF]">{UPCOMING_EVENT.entryPass}</dd>
              </div>
              <div className="py-3 grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-[#8E80A1]">dress code</dt>
                <dd className="text-[#F4F0F5]">{UPCOMING_EVENT.dressCode}</dd>
              </div>
            </dl>
          </div>
        </article>

        {/* Completed events label */}
        <p className="mt-14 pb-3 border-b border-white/12 text-[11px] font-mono-tabular text-[#8E80A1]">
          completed events
        </p>

        {/* Technical log / archive rows with verified event photographs */}
        <div className="divide-y divide-white/10">
          {COMPLETED_EVENTS.map((event, idx) => {
            const metricsSummary = event.stats
              .filter((s) => s.label !== 'Dates' && s.label !== 'Date')
              .map((s) => `${s.value} ${s.label.toLowerCase()}`);
            const leadPhoto = event.photos[0];

            return (
              <button
                key={event.id}
                type="button"
                onClick={() => onSelectEvent(event.id)}
                className="group w-full text-left py-8 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start transition-colors hover:bg-white/[0.025] -mx-3 px-3 sm:-mx-4 sm:px-4 cursor-pointer"
              >
                <div className="lg:col-span-2 flex lg:flex-col justify-between gap-1 font-mono-tabular text-xs">
                  <span className="text-[#9D71F9]">0{idx + 1}</span>
                  <span className="text-[#8E80A1]">
                    {event.dateInfo ?? 'Completed'}
                  </span>
                </div>

                {leadPhoto && (
                  <div className="lg:col-span-3 w-full">
                    <div className="aspect-video w-full overflow-hidden bg-[#11081E] border border-white/12 group-hover:border-[#7626B8]/70 transition-colors">
                      <img
                        src={leadPhoto.src}
                        alt={leadPhoto.alt}
                        width={leadPhoto.width}
                        height={leadPhoto.height}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover block transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                          leadPhoto.objectPositionClass ?? 'object-center'
                        }`}
                      />
                    </div>
                  </div>
                )}

                <div className={leadPhoto ? 'lg:col-span-4' : 'lg:col-span-6'}>
                  <h3 className="font-sans text-lg sm:text-xl font-semibold text-[#FFFFFF] group-hover:text-[#D4B8FA] transition-colors tracking-[-0.015em]">
                    {formatEventTitle(event.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-[1.65] text-[#C4B9D3] max-w-xl">
                    {event.shortTagline}
                  </p>
                  <p className="mt-2.5 text-xs font-mono-tabular text-[#9F91B2]">
                    venue: <span className="text-[#E6DFF0]">{event.venue}</span>
                  </p>
                </div>

                <div
                  className={`${
                    leadPhoto ? 'lg:col-span-2' : 'lg:col-span-3'
                  } text-xs font-mono-tabular text-[#A99CBE] space-y-1`}
                >
                  {metricsSummary.length > 0 ? (
                    metricsSummary.map((line) => (
                      <p key={line} className="text-[#E6DFF0]">
                        {line}
                      </p>
                    ))
                  ) : (
                    <p className="text-[#8E80A1]">Completed activity</p>
                  )}
                </div>

                <div className="lg:col-span-1 flex lg:justify-end pt-0.5">
                  <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-[#C9A8F5] group-hover:text-white">
                    <span className="lg:hidden">open</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Optional expandable visual archive for verified workshop & event memories */}
        <BehindTheBuildsDrawer />
      </div>
    </section>
  );
};
