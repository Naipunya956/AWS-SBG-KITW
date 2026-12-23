import React, { useState } from 'react';
import { ArrowLeft, Coffee, Leaf, Monitor } from 'lucide-react';
import { COMPLETED_EVENTS, UPCOMING_EVENT } from '../data/sbgData';
import { formatEventTitle } from './sections/EventsSection';
import { SbgPixelMark } from './SbgPixelMark';

interface SecretRoomViewProps {
  onBack: () => void;
  onReturnHome: () => void;
}

interface RoomObjectNote {
  id: 'monitor' | 'coffee' | 'plant';
  label: string;
  note: string;
}

const ROOM_OBJECTS: RoomObjectNote[] = [
  {
    id: 'monitor',
    label: 'Old terminal',
    note: 'A quiet reminder from the first session: every cloud architect started with one curious question.',
  },
  {
    id: 'coffee',
    label: 'Warm mug',
    note: 'You found the midnight builders break spot. Take a breath, drink water, then ship the next idea.',
  },
  {
    id: 'plant',
    label: 'Desk plant',
    note: 'Grown slowly across sessions — from AWS Fundamentals to Build with Kiro, SimuLearn Week, and beyond.',
  },
];

const WALL_NOTES = [
  '“Learn. Build. Connect.” — KITW',
  'Always check IAM permissions twice.',
  'Good communities leave space for beginners.',
  'Next stop: Cloud Carnival · 29 Dec 2026',
] as const;

export const SecretRoomView: React.FC<SecretRoomViewProps> = ({
  onBack,
  onReturnHome,
}) => {
  const [selectedObj, setSelectedObj] = useState<RoomObjectNote['id']>('monitor');
  const activeObj =
    ROOM_OBJECTS.find((o) => o.id === selectedObj) ?? ROOM_OBJECTS[0];

  return (
    <section
      aria-labelledby="secret-room-heading"
      className="min-h-[82svh] bg-[#0B0613] text-[#F4F0F5] pt-24 pb-20 px-5 sm:px-8 border-b border-white/10"
    >
      <div className="mx-auto max-w-5xl">
        {/* Subtle top navigation strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#D4B8FA] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>back to main site</span>
          </button>
          <span className="text-[11px] font-mono-tabular text-[#8E80A1]">
            hidden room · #/secret
          </span>
        </div>

        {/* Heading */}
        <div className="mt-10 flex items-start gap-4">
          <div className="p-2.5 bg-[#190B2B] border border-[#7626B8] shrink-0">
            <SbgPixelMark className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-mono-tabular text-[#9D71F9] uppercase tracking-[0.14em]">
              optional discovery
            </p>
            <h1
              id="secret-room-heading"
              className="mt-2 font-pixel text-3xl sm:text-4xl text-[#FFFFFF] tracking-wide"
            >
              The Quiet Builder Room
            </h1>
            <p className="mt-3 text-sm leading-[1.7] text-[#C4B9D3] max-w-xl">
              You unlocked the small backroom behind the AWS SBG workstation. Browse the
              event memory wall, pinned notes, and a few quiet desk objects.
            </p>
          </div>
        </div>

        {/* Pixel-inspired room stage: Memory wall + pinned sticky notes */}
        <div className="mt-12 bg-[#11081E] border border-white/12 p-6 sm:p-8 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.12]"
          />

          <div className="relative z-10">
            <p className="text-[11px] font-mono-tabular text-[#B9A4D6] mb-5">
              memory wall · verified timeline
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {COMPLETED_EVENTS.map((ev, idx) => (
                <div
                  key={ev.id}
                  className="bg-[#080808] border border-white/15 p-4 flex flex-col justify-between min-h-[138px]"
                >
                  <div>
                    <span className="text-[10px] font-mono-tabular text-[#9D71F9]">
                      0{idx + 1} · COMPLETED
                    </span>
                    <h2 className="mt-1.5 text-sm font-semibold text-[#FFFFFF]">
                      {formatEventTitle(ev.title)}
                    </h2>
                    <p className="mt-1.5 text-[11px] font-mono-tabular text-[#9F91B2]">
                      {ev.dateInfo}
                    </p>
                  </div>
                  <p className="mt-3 pt-2 border-t border-white/10 text-[10px] font-mono-tabular text-[#B9A4D6]">
                    {ev.venue}
                  </p>
                </div>
              ))}

              <div className="bg-[#190B2B] border border-[#7626B8] p-4 flex flex-col justify-between min-h-[138px]">
                <div>
                  <span className="text-[10px] font-mono-tabular text-[#D4B8FA]">
                    NEXT · {UPCOMING_EVENT.status}
                  </span>
                  <h2 className="mt-1.5 text-sm font-semibold text-[#FFFFFF]">
                    {UPCOMING_EVENT.title}
                  </h2>
                  <p className="mt-1.5 text-[11px] font-mono-tabular text-[#D4B8FA]">
                    {UPCOMING_EVENT.date}
                  </p>
                </div>
                <p className="mt-3 pt-2 border-t border-white/15 text-[10px] font-mono-tabular text-[#EAE3F5]">
                  {UPCOMING_EVENT.venue}
                </p>
              </div>
            </div>

            {/* Small pinned notes */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <p className="text-[11px] font-mono-tabular text-[#8E80A1] mb-4">
                pinned notes
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {WALL_NOTES.map((note, idx) => (
                  <p
                    key={note}
                    className={`bg-[#0D0716] border border-white/12 px-3.5 py-3 text-xs font-mono-tabular text-[#DDD5E8] leading-relaxed ${
                      idx % 2 === 0 ? 'sm:-rotate-[0.6deg]' : 'sm:rotate-[0.6deg]'
                    }`}
                  >
                    {note}
                  </p>
                ))}
              </div>
            </div>

            {/* Interactive pixel objects */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5 flex flex-wrap gap-2.5">
                {ROOM_OBJECTS.map((obj) => {
                  const active = obj.id === selectedObj;
                  return (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => setSelectedObj(obj.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono-tabular border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#7626B8] border-[#7626B8] text-white'
                          : 'bg-[#080808] border-white/15 text-[#CFC3E4] hover:border-white/35'
                      }`}
                    >
                      {obj.id === 'monitor' ? (
                        <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : obj.id === 'coffee' ? (
                        <Coffee className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{obj.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="md:col-span-7 bg-[#080808] border border-white/12 px-4 py-3.5 font-mono-tabular text-xs leading-relaxed text-[#E6DFF0]">
                <span className="text-[#9D71F9] mr-2">&gt;</span>
                {activeObj.note}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 bg-[#7626B8] text-white text-xs font-mono-tabular hover:bg-[#8B33D4] transition-colors cursor-pointer"
          >
            return to website
          </button>
          <button
            type="button"
            onClick={onReturnHome}
            className="px-4 py-2 border border-white/15 text-xs font-mono-tabular text-[#DDD5E8] hover:border-white/35 transition-colors cursor-pointer"
          >
            return to landing room
          </button>
        </div>
      </div>
    </section>
  );
};
