import React from 'react';
import { ArrowLeft, ImageOff } from 'lucide-react';
import { CompletedEvent } from '../../data/sbgData';
import { formatEventTitle } from './EventsSection';

interface EventDetailViewProps {
  event: CompletedEvent;
  onBack: () => void;
  onNavigateEvent: (eventId: CompletedEvent['id']) => void;
  allEvents: CompletedEvent[];
}

export const EventDetailView: React.FC<EventDetailViewProps> = ({
  event,
  onBack,
  onNavigateEvent,
  allEvents,
}) => {
  const otherEvents = allEvents.filter((e) => e.id !== event.id);
  const leadPhoto = event.photos[0];
  const extraPhotos = event.photos.slice(1);

  return (
    <article className="min-h-screen bg-[#080808] text-[#F4F0F5] pt-24 pb-24 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#B9A4D6] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>back to events</span>
        </button>

        <header className="mt-10 pb-10 border-b border-white/12">
          <p className="text-xs font-mono-tabular text-[#9D71F9]">
            {event.status.toLowerCase()}
            {event.dateInfo ? ` · ${event.dateInfo}` : ''}
          </p>
          <h1 className="mt-3 font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#FFFFFF]">
            {formatEventTitle(event.title)}
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#C4B9D3] max-w-2xl">
            {event.summary}
          </p>

          {leadPhoto && (
            <figure className="mt-8 bg-[#11081E] border border-white/12 overflow-hidden">
              <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#0B0613]">
                <img
                  src={leadPhoto.src}
                  alt={leadPhoto.alt}
                  width={leadPhoto.width}
                  height={leadPhoto.height}
                  decoding="async"
                  className={`w-full h-full object-cover block ${
                    leadPhoto.objectPositionClass ?? 'object-center'
                  }`}
                />
              </div>
              {leadPhoto.caption && (
                <figcaption className="px-4 sm:px-5 py-3 border-t border-white/10 text-xs font-mono-tabular text-[#B9A4D6]">
                  {leadPhoto.caption}
                </figcaption>
              )}
            </figure>
          )}
        </header>

        {/* Verified details strip */}
        <dl className="py-8 border-b border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tabular">
          {event.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="text-[11px] text-[#8E80A1]">{stat.label.toLowerCase()}</dt>
              <dd className="mt-1 text-lg text-[#FFFFFF]">{stat.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-[11px] text-[#8E80A1]">venue</dt>
            <dd className="mt-1 text-base text-[#FFFFFF] leading-snug">{event.venue}</dd>
          </div>
        </dl>

        {/* Overview & highlights */}
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-white/12">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xs font-mono-tabular text-[#B9A4D6]">overview</h2>
            {event.overview.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-[15px] leading-[1.72] text-[#D7CDE4]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-xs font-mono-tabular text-[#B9A4D6]">notes</h2>
            <ul className="mt-4 divide-y divide-white/10">
              {event.highlights.map((highlight, idx) => (
                <li
                  key={idx}
                  className="py-3 text-[13px] leading-[1.6] text-[#C4B9D3] flex items-start gap-3"
                >
                  <span className="font-mono-tabular text-[11px] text-[#9D71F9] pt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Ready-to-populate real event gallery */}
        <section aria-labelledby="gallery-heading" className="py-12 border-b border-white/12">
          <h2 id="gallery-heading" className="text-xs font-mono-tabular text-[#B9A4D6]">
            photographs
          </h2>

          {extraPhotos.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {extraPhotos.map((photo, idx) => (
                <figure key={idx} className="border border-white/12 bg-[#11081E] overflow-hidden">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0613]">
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
                  {photo.caption && (
                    <figcaption className="px-4 py-3 text-xs text-[#C4B9D3]">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : leadPhoto ? (
            <p className="mt-4 text-xs font-mono-tabular text-[#9F91B2]">
              Official photograph from {formatEventTitle(event.title)} is featured above.
              Additional verified photographs will be added here as they are shared.
            </p>
          ) : (
            <div className="mt-6 p-8 border border-dashed border-white/15 bg-[#11081E] flex items-center gap-4">
              <ImageOff className="w-4 h-4 text-[#9D71F9] shrink-0" aria-hidden="true" />
              <p className="text-xs font-mono-tabular text-[#9F91B2]">
                No official photographs added for {formatEventTitle(event.title)} yet.
              </p>
            </div>
          )}
        </section>

        {/* Other archive entries */}
        <nav aria-label="Other archive entries" className="pt-10">
          <p className="text-xs font-mono-tabular text-[#8E80A1] mb-4">other entries</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherEvents.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigateEvent(other.id)}
                className="text-left p-5 bg-[#11081E] border border-white/12 hover:border-[#7626B8] transition-colors cursor-pointer"
              >
                <p className="text-[11px] font-mono-tabular text-[#9D71F9]">
                  {other.dateInfo ?? 'Completed'}
                </p>
                <p className="mt-1.5 text-base font-medium text-[#FFFFFF]">
                  {formatEventTitle(other.title)}
                </p>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </article>
  );
};
