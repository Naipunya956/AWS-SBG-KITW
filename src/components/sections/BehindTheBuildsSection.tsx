import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Image as ImageIcon } from 'lucide-react';
import { COMPLETED_EVENTS, EventPhoto, UPCOMING_EVENT } from '../../data/sbgData';
import { formatEventTitle } from './EventsSection';

interface ArchiveBucket {
  id: string;
  label: string;
  date: string;
  venue: string;
  photos: EventPhoto[];
  upcoming?: boolean;
}

const ARCHIVE_BUCKETS: ArchiveBucket[] = [
  ...COMPLETED_EVENTS.map((ev) => ({
    id: ev.id,
    label: formatEventTitle(ev.title),
    date: ev.dateInfo ?? 'Completed',
    venue: ev.venue,
    photos: ev.photos,
  })),
  {
    id: UPCOMING_EVENT.id,
    label: UPCOMING_EVENT.title,
    date: UPCOMING_EVENT.date,
    venue: UPCOMING_EVENT.venue,
    photos: [],
    upcoming: true,
  },
];

export const BehindTheBuildsDrawer: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [activeId, setActiveId] = useState<string>(ARCHIVE_BUCKETS[0].id);

  const active =
    ARCHIVE_BUCKETS.find((b) => b.id === activeId) ?? ARCHIVE_BUCKETS[0];

  return (
    <div className="mt-12 pt-6 border-t border-white/10">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-mono-tabular text-[#D4B8FA] group-hover:text-white transition-colors">
            behind the builds
          </span>
          <span className="text-[11px] font-mono-tabular text-[#8E80A1]">
            visual archive · workshop &amp; event memories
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
        <div className="mt-6 bg-[#080808] border border-white/12 p-5 sm:p-7">
          <div
            role="tablist"
            aria-label="Behind the Builds event archive"
            className="flex flex-wrap gap-2 pb-5 border-b border-white/10"
          >
            {ARCHIVE_BUCKETS.map((bucket) => {
              const selected = bucket.id === active.id;
              return (
                <button
                  key={bucket.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveId(bucket.id)}
                  className={`px-3 py-1.5 text-[11px] font-mono-tabular border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#7626B8] border-[#7626B8] text-[#FFFFFF]'
                      : 'border-white/12 text-[#9F91B2] hover:text-[#FFFFFF] hover:border-white/25'
                  }`}
                >
                  {bucket.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
              <h3 className="font-sans text-base font-semibold text-[#FFFFFF]">
                {active.label}
              </h3>
              <p className="text-[11px] font-mono-tabular text-[#9F91B2]">
                {active.date} · {active.venue}
              </p>
            </div>

            {active.photos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {active.photos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="bg-[#11081E] border border-white/10 overflow-hidden"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-[#0B0613]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover block ${
                          photo.objectPositionClass ?? 'object-center'
                        }`}
                      />
                    </div>
                    <figcaption className="px-3 py-2 text-[11px] font-mono-tabular text-[#B9A4D6]">
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="bg-[#0D0716] border border-dashed border-white/15 px-5 py-10 text-center">
                <ImageIcon
                  className="w-5 h-5 text-[#7E7091] mx-auto mb-3"
                  aria-hidden="true"
                />
                <p className="text-xs font-mono-tabular text-[#CFC3E4]">
                  {active.upcoming
                    ? 'Memories from Cloud Carnival will be added after the event.'
                    : 'No verified event photographs have been uploaded to this archive yet.'}
                </p>
                <p className="mt-1.5 text-[11px] font-mono-tabular text-[#7E7091]">
                  Real workshop photographs from the KITW team will appear here as they are shared.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
