import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, X } from 'lucide-react';
import workspaceStationFg from '../assets/images/workspace_cozy_v4_fg.webp';
import { CLUB_INFO } from '../data/sbgData';
import { SbgPixelMark } from './SbgPixelMark';
import { computeQuadMatrix3d } from '../utils/homography';

interface DeskLaptopSequenceProps {
  onSkipToWebsite: () => void;
  onOpenSecretRoom?: () => void;
}

// Native artwork dimensions of src/assets/images/workspace_cozy_v4_fg.webp
const IMG_W = 1376;
const IMG_H = 768;

// Exact measured straight-on flat central monitor cutout bounds (px)
const MONITOR = {
  x: 483,
  y: 283,
  w: 411,
  h: 204,
};

const SCREEN_CENTER_X = MONITOR.x + MONITOR.w / 2;
const SCREEN_CENTER_Y = MONITOR.y + MONITOR.h / 2;

// Logical resolution of the live website interface embedded behind the foreground cutout
const PORTAL_W = 1233;
const PORTAL_H = 612;
const PORTAL_SCALE = MONITOR.w / PORTAL_W;

// Exact perspective-fitted inner glass quads for the 2 supporting displays
const LEFT_MON_W = 182;
const LEFT_MON_H = 132;
const LEFT_MON_MATRIX = computeQuadMatrix3d(
  LEFT_MON_W,
  LEFT_MON_H,
  { x: 274, y: 352 },
  { x: 455, y: 352 },
  { x: 455, y: 476 },
  { x: 274, y: 492 },
);

const RIGHT_MON_W = 152;
const RIGHT_MON_H = 112;
const RIGHT_MON_MATRIX = computeQuadMatrix3d(
  RIGHT_MON_W,
  RIGHT_MON_H,
  { x: 928, y: 392 },
  { x: 1080, y: 397 },
  { x: 1080, y: 513 },
  { x: 928, y: 501 },
);

interface DeskHotspot {
  id: 'notebook' | 'mug' | 'wall-art' | 'lamp';
  label: string;
  message: string;
  actionLabel?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  noteX: number;
  noteY: number;
}

const DESK_HOTSPOTS: DeskHotspot[] = [
  {
    id: 'notebook',
    label: 'Notebook',
    message: 'Field notes from late-night cloud sessions. Try typing "secret" in Cmd+K.',
    x: 308,
    y: 540,
    w: 118,
    h: 58,
    noteX: 224,
    noteY: 468,
  },
  {
    id: 'mug',
    label: 'Coffee mug',
    message: 'Still warm. Fuel for debugging IAM policies and building workshops.',
    x: 444,
    y: 512,
    w: 62,
    h: 66,
    noteX: 354,
    noteY: 438,
  },
  {
    id: 'wall-art',
    label: 'Framed mark',
    message: 'A quiet door behind the AWS SBG wall mark.',
    actionLabel: 'enter hidden room',
    x: 1054,
    y: 224,
    w: 108,
    h: 108,
    noteX: 984,
    noteY: 146,
  },
  {
    id: 'lamp',
    label: 'Desk lamp',
    message: 'Night-shift lighting — quiet room, focused builds, Nizamabad.',
    x: 1236,
    y: 220,
    w: 72,
    h: 78,
    noteX: 1106,
    noteY: 150,
  },
];

function clamp(val: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, val));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const DeskLaptopSequence: React.FC<DeskLaptopSequenceProps> = ({
  onSkipToWebsite,
  onOpenSecretRoom,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [activeNote, setActiveNote] = useState<DeskHotspot['id'] | null>(null);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const handleResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!activeNote) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveNote(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeNote]);

  // Continuous scroll-linked camera progress using requestAnimationFrame (zero scroll locking)
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - viewport.h);
      const raw = clamp(-rect.top / scrollable, 0, 1);
      setProgress(raw);
      if (raw > 0.25) {
        setActiveNote(null);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [viewport.h]);

  const isMobile = viewport.w < 768;

  // Base cover scale so the 1376x768 artwork fills 100% of the viewport cleanly
  const coverScale = Math.max(viewport.w / IMG_W, viewport.h / IMG_H);

  // Target zoom where the central monitor screen itself completely fills the browser viewport
  const fillScaleX = viewport.w / (MONITOR.w * coverScale);
  const fillScaleY = viewport.h / (MONITOR.h * coverScale);
  const targetFillScale = Math.max(fillScaleX, fillScaleY) * 1.16;

  // Two-stage continuous dolly: gentle approach toward workstation -> smooth push into screen
  const approachT = smoothstep(0.0, 0.58, progress);
  const diveT = smoothstep(0.50, 0.94, progress);

  const midScale = isMobile ? 1.55 : 1.72;
  const cameraScale =
    lerp(1.0, midScale, approachT) *
    Math.pow(targetFillScale / midScale, diveT);

  const startFocusX = 0.5 * IMG_W;
  const startFocusY = isMobile ? 0.49 * IMG_H : 0.48 * IMG_H;

  const focusLockT = smoothstep(0.04, 0.68, progress);
  const focusX = lerp(startFocusX, SCREEN_CENTER_X, focusLockT);
  const focusY = lerp(startFocusY, SCREEN_CENTER_Y, focusLockT);

  const tx = viewport.w / 2 - focusX * coverScale * cameraScale;
  const ty = viewport.h / 2 - focusY * coverScale * cameraScale;

  const activation = smoothstep(0.18, 0.64, progress);
  const brightnessLift = lerp(0.84, 1.0, activation);
  const overlayDissolve = smoothstep(0.76, 0.96, progress);
  const captionFade = 1 - smoothstep(0.04, 0.24, progress);
  const roomMaskFade = 1 - smoothstep(0.82, 0.98, progress);
  const interactiveObjectsActive = progress < 0.22;

  // Detect portrait/narrow viewports where cover-scaling crops side desk objects (notebook, framed mark, lamp).
  // Wide desktop viewports keep the exact scene-anchored hotspots and framing untouched.
  const visibleHalfW = viewport.w / (2 * coverScale);
  const visibleLeft = IMG_W / 2 - visibleHalfW;
  const visibleRight = IMG_W / 2 + visibleHalfW;
  const hotspotsCropped =
    isMobile ||
    DESK_HOTSPOTS.some(
      (spot) =>
        spot.id !== 'lamp' &&
        (spot.x < visibleLeft || spot.x + spot.w > visibleRight),
    );

  const activeSpot = DESK_HOTSPOTS.find((s) => s.id === activeNote) ?? null;

  return (
    <div
      ref={trackRef}
      aria-label="Scroll-driven camera sequence approaching the workstation monitor"
      className="relative w-full bg-[#0B0613]"
      style={{ height: isMobile ? '200svh' : '255svh' }}
    >
      {/* Sticky full-viewport camera stage */}
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#0B0613]"
        onClick={() => {
          if (activeNote) setActiveNote(null);
        }}
      >
        {/* Unified camera rig: live website portal sits physically BEHIND the foreground person cutout */}
        <div
          className="absolute top-0 left-0 origin-top-left will-change-transform"
          style={{
            width: `${IMG_W}px`,
            height: `${IMG_H}px`,
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${coverScale * cameraScale})`,
            opacity: roomMaskFade,
          }}
        >
          {/* Layer 1: Real dark AWS SBG website preview rendered inside exact central monitor bounds */}
          <div
            className="absolute overflow-hidden bg-[#080808]"
            style={{
              left: `${MONITOR.x}px`,
              top: `${MONITOR.y}px`,
              width: `${MONITOR.w}px`,
              height: `${MONITOR.h}px`,
              filter: `brightness(${brightnessLift})`,
            }}
          >
            <div
              className="origin-top-left bg-[#080808] text-[#F4F0F5] flex flex-col justify-between px-12 py-7 select-none border border-white/8"
              style={{
                width: `${PORTAL_W}px`,
                height: `${PORTAL_H}px`,
                transform: `scale(${PORTAL_SCALE})`,
              }}
            >
              {/* Top navigation bar — completely unobstructed above the smaller character */}
              <div className="flex items-center justify-between border-b border-white/12 pb-5">
                <div className="inline-flex items-center gap-3">
                  <SbgPixelMark className="w-6 h-6" />
                  <span className="font-mono-tabular text-[15px] font-semibold tracking-[0.06em] text-[#FFFFFF]">
                    aws-sbg
                  </span>
                </div>
                <div className="flex items-center gap-9 font-mono-tabular text-[13px] text-[#9F91B2]">
                  <span className="text-[#FFFFFF] border-b-2 border-[#7626B8] pb-1">about</span>
                  <span>events</span>
                  <span>team</span>
                  <span>ideas</span>
                  <span>location</span>
                </div>
                <span className="px-4 py-1.5 bg-[#7626B8] text-[#FFFFFF] font-mono-tabular text-[13px]">
                  join
                </span>
              </div>

              {/* Left & right website panels flanking the centered pixel-art character */}
              <div className="my-auto grid grid-cols-12 gap-6 items-start pt-4">
                <div className="col-span-4 pr-2">
                  <div className="inline-flex items-center gap-2 font-mono-tabular text-[13px] text-[#B9A4D6]">
                    <span className="w-2 h-2 bg-[#7626B8]" aria-hidden="true" />
                    <span>system info · 01</span>
                  </div>
                  <h2 className="mt-4 font-sans text-[42px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#FFFFFF]">
                    AWS Student
                    <br />
                    Builder Group
                  </h2>
                  <p className="mt-3 font-mono-tabular text-[13px] text-[#B9A4D6] leading-snug">
                    {CLUB_INFO.collegeShort} — Nizamabad, India
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="px-4 py-2 bg-[#7626B8] text-[#FFFFFF] font-mono-tabular text-[13px]">
                      view events -&gt;
                    </span>
                    <span className="px-4 py-2 border border-white/18 text-[#DDD5E8] font-mono-tabular text-[13px]">
                      team
                    </span>
                  </div>
                </div>

                {/* Open center space directly behind the character so zero content is occluded */}
                <div className="col-span-4" aria-hidden="true" />

                <div className="col-span-4 pl-2">
                  <div className="bg-[#11081E] border border-white/14">
                    <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between font-mono-tabular text-[12px] text-[#8E80A1]">
                      <span>aws-sbg — info</span>
                      <span className="inline-flex items-center gap-1.5 text-[#D4B8FA]">
                        <span className="w-2 h-2 bg-[#7626B8]" aria-hidden="true" />
                        active
                      </span>
                    </div>
                    <div className="p-5 font-mono-tabular text-[13px] space-y-2.5">
                      <p className="text-[#9F91B2]">
                        <span className="text-[#9D71F9]">$</span> sbg info
                      </p>
                      <div className="pt-2 border-t border-white/10 space-y-2">
                        <div className="grid grid-cols-[74px_1fr] gap-2">
                          <span className="text-[#8E80A1]">campus</span>
                          <span className="text-[#F4F0F5]">KITW, Nizamabad</span>
                        </div>
                        <div className="grid grid-cols-[74px_1fr] gap-2">
                          <span className="text-[#8E80A1]">state</span>
                          <span className="text-[#F4F0F5]">Telangana, IN</span>
                        </div>
                        <div className="grid grid-cols-[74px_1fr] gap-2">
                          <span className="text-[#8E80A1]">next</span>
                          <span className="text-[#D4B8FA]">Cloud Carnival</span>
                        </div>
                        <div className="grid grid-cols-[74px_1fr] gap-2">
                          <span className="text-[#8E80A1]">date</span>
                          <span className="text-[#F4F0F5]">29 Dec 2026</span>
                        </div>
                      </div>
                      <p className="pt-1 text-[#9F91B2]">
                        <span className="text-[#9D71F9]">$</span>{' '}
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-3.5 bg-[#7626B8] align-middle"
                        />
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/12 pt-4 font-mono-tabular text-[12px] text-[#8E80A1]">
                <span>IT Towers · KITW Campus</span>
                <span className="tracking-[0.14em] uppercase text-[#B9A4D6]">
                  Learn · Build · Connect
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#080808]/16 via-transparent to-white/6"
              style={{ opacity: lerp(0.7, 0, activation) }}
            />
          </div>

          {/* Layer 2: Cozy pixel-art room (1 central + 2 smaller supporting displays, quiet right corner) */}
          <img
            src={workspaceStationFg}
            alt="Cozy dark-plum pixel-art student workspace with one main monitor and two supporting displays"
            draggable={false}
            className="relative z-10 w-full h-full block pixel-render select-none"
          />

          {/* Layer 2b: Perspective-locked displays inside the 2 supporting monitors only */}
          {/* Left secondary monitor — compact code editor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 origin-top-left z-20 overflow-hidden bg-[#0C0615] border border-[#190B2B] select-none font-mono-tabular"
            style={{
              width: `${LEFT_MON_W}px`,
              height: `${LEFT_MON_H}px`,
              transform: LEFT_MON_MATRIX,
              boxShadow: 'inset 0 0 18px rgba(118, 38, 184, 0.12)',
              filter: `brightness(${lerp(0.84, 0.96, activation)})`,
            }}
          >
            <div className="h-[15px] px-2 flex items-center justify-between bg-[#140B24] border-b border-white/8 text-[5.8px] text-[#8E80A1]">
              <div className="flex items-center gap-2">
                <span className="text-[#EAE3F5] border-b border-[#7626B8] leading-[14px]">
                  sbgData.ts
                </span>
                <span>events.ts</span>
              </div>
              <span className="text-[#9D71F9]">TS</span>
            </div>
            <div className="px-2.5 py-2 text-[6.1px] leading-[1.68] text-[#B9A4D6] space-y-[0.5px]">
              <p>
                <span className="text-[#5C4E70] mr-1.5">1</span>
                <span className="text-[#9D71F9]">export const</span>{' '}
                <span className="text-[#EAE3F5]">UPCOMING_EVENT</span> = {'{'}
              </p>
              <p>
                <span className="text-[#5C4E70] mr-1.5">2</span>
                <span className="pl-2 text-[#9F91B2]">title:</span>{' '}
                <span className="text-[#D4B8FA]">&apos;Cloud Carnival&apos;</span>,
              </p>
              <p>
                <span className="text-[#5C4E70] mr-1.5">3</span>
                <span className="pl-2 text-[#9F91B2]">date:</span>{' '}
                <span className="text-[#D4B8FA]">&apos;29 December 2026&apos;</span>,
              </p>
              <p>
                <span className="text-[#5C4E70] mr-1.5">4</span>
                <span className="pl-2 text-[#9F91B2]">venue:</span>{' '}
                <span className="text-[#D4B8FA]">&apos;IT Towers, Nizamabad&apos;</span>,
              </p>
              <p>
                <span className="text-[#5C4E70] mr-1.5">5</span>
                <span className="pl-2 text-[#9F91B2]">status:</span>{' '}
                <span className="text-[#9D71F9]">&apos;UPCOMING&apos;</span>,
              </p>
              <p>
                <span className="text-[#5C4E70] mr-1.5">6</span>
                {'}'};
              </p>
              <p className="pt-0.5 text-[#6D5E82]">
                <span className="mr-1.5">7</span>
                {'// AWS SBG · KITW, Telangana'}
              </p>
            </div>
            <div className="absolute bottom-0 inset-x-0 h-[12px] px-2 bg-[#140B24] border-t border-white/8 flex items-center justify-between text-[5px] text-[#8E80A1]">
              <span>UTF-8 · main</span>
              <span className="text-[#B9A4D6]">Ln 7, Col 28</span>
            </div>
            <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.18]" />
          </div>

          {/* Right secondary monitor — subtle readable terminal event list */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 origin-top-left z-20 overflow-hidden bg-[#0C0615] border border-[#190B2B] select-none font-mono-tabular"
            style={{
              width: `${RIGHT_MON_W}px`,
              height: `${RIGHT_MON_H}px`,
              transform: RIGHT_MON_MATRIX,
              boxShadow: 'inset 0 0 16px rgba(118, 38, 184, 0.12)',
              filter: `brightness(${lerp(0.84, 0.96, activation)})`,
            }}
          >
            <div className="h-[14px] px-2 flex items-center justify-between bg-[#140B24] border-b border-white/8 text-[5.6px] text-[#8E80A1]">
              <span>zsh — events</span>
              <span className="text-[#B9A4D6]">kitw</span>
            </div>
            <div className="p-2 text-[5.9px] leading-[1.68] text-[#CFC3E4] space-y-[1px]">
              <p className="text-[#9F91B2]">
                <span className="text-[#9D71F9]">$</span> sbg events --list
              </p>
              <div className="pt-1 space-y-[2px] border-t border-white/8">
                <p className="flex justify-between gap-1">
                  <span className="text-[#D4B8FA]">cloud-carnival</span>
                  <span className="text-[#9D71F9]">next</span>
                </p>
                <p className="flex justify-between gap-1">
                  <span>simulearn-week</span>
                  <span className="text-[#7E7091]">done</span>
                </p>
                <p className="flex justify-between gap-1">
                  <span>build-with-kiro</span>
                  <span className="text-[#7E7091]">done</span>
                </p>
                <p className="flex justify-between gap-1">
                  <span>aws-fundamentals</span>
                  <span className="text-[#7E7091]">done</span>
                </p>
              </div>
              <p className="pt-0.5 text-[#9F91B2]">
                <span className="text-[#9D71F9]">$</span>{' '}
                <span className="inline-block w-[4px] h-[6px] bg-[#9D71F9] align-middle animate-cursor-blink" />
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.2]" />
          </div>

          {/* Layer 2c: Subtle optional interactive desk objects (desktop scene-anchored hotspots) */}
          {interactiveObjectsActive &&
            !hotspotsCropped &&
            DESK_HOTSPOTS.map((spot) => {
              const isSelected = activeNote === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  aria-label={`Inspect ${spot.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveNote((prev) => (prev === spot.id ? null : spot.id));
                  }}
                  className={`absolute z-30 bg-transparent border border-transparent hover:border-[#D4B8FA]/35 focus-visible:border-[#D4B8FA] transition-colors cursor-pointer ${
                    isSelected ? 'border-[#D4B8FA]/50 bg-[#7626B8]/10' : ''
                  }`}
                  style={{
                    left: `${spot.x}px`,
                    top: `${spot.y}px`,
                    width: `${spot.w}px`,
                    height: `${spot.h}px`,
                  }}
                />
              );
            })}

          {/* Compact restrained pixel-art note popup (desktop scene-anchored) */}
          {activeSpot && interactiveObjectsActive && !hotspotsCropped && (
            <div
              role="dialog"
              aria-label={activeSpot.label}
              onClick={(e) => e.stopPropagation()}
              className="absolute z-40 w-[190px] bg-[#0B0613]/96 border border-[#7626B8] p-2.5 text-[#F4F0F5] font-mono-tabular shadow-[3px_3px_0_rgba(8,8,8,0.8)]"
              style={{
                left: `${activeSpot.noteX}px`,
                top: `${activeSpot.noteY}px`,
              }}
            >
              <div className="flex items-center justify-between gap-2 pb-1 mb-1 border-b border-white/10">
                <span className="text-[7px] uppercase tracking-[0.12em] text-[#D4B8FA]">
                  {activeSpot.label}
                </span>
                <button
                  type="button"
                  aria-label="Close note"
                  onClick={() => setActiveNote(null)}
                  className="text-[#9F91B2] hover:text-white cursor-pointer"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </div>
              <p className="text-[7.5px] leading-[1.55] text-[#DDD5E8]">
                {activeSpot.message}
              </p>
              {activeSpot.actionLabel && onOpenSecretRoom && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveNote(null);
                    onOpenSecretRoom();
                  }}
                  className="mt-2 inline-flex items-center px-2 py-0.5 bg-[#7626B8] text-white text-[7px] uppercase tracking-[0.08em] hover:bg-[#8B33D4] transition-colors cursor-pointer"
                >
                  {activeSpot.actionLabel}
                </button>
              )}
            </div>
          )}

          {/* Subtle ambient desk/wall violet-white light cast around the monitor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-30 mix-blend-screen"
            style={{
              left: `${SCREEN_CENTER_X - 280}px`,
              top: `${SCREEN_CENTER_Y - 190}px`,
              width: '560px',
              height: '380px',
              background:
                'radial-gradient(ellipse at center, rgba(157,113,249,0.14) 0%, rgba(124,42,232,0.05) 52%, transparent 78%)',
              opacity: lerp(0.24, 0.6, activation),
            }}
          />
        </div>

        {/* Seamless dark crossfade handing straight off into AboutSection below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#080808]"
          style={{ opacity: overlayDissolve }}
        />

        {/* Mobile / narrow-viewport desk object tray so cropped objects & hidden room stay discoverable */}
        {hotspotsCropped && interactiveObjectsActive && (
          <div
            className="absolute bottom-36 sm:bottom-28 left-5 right-5 z-30 flex flex-col items-start gap-2.5 transition-opacity duration-200"
            style={{ opacity: captionFade }}
            onClick={(e) => e.stopPropagation()}
          >
            {activeSpot && (
              <div
                role="dialog"
                aria-label={activeSpot.label}
                className="w-full max-w-[320px] bg-[#0B0613]/96 border border-[#7626B8] p-3.5 text-[#F4F0F5] font-mono-tabular shadow-[4px_4px_0_rgba(8,8,8,0.85)]"
              >
                <div className="flex items-center justify-between gap-2 pb-1.5 mb-2 border-b border-white/10">
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#D4B8FA]">
                    {activeSpot.label}
                  </span>
                  <button
                    type="button"
                    aria-label="Close note"
                    onClick={() => setActiveNote(null)}
                    className="p-0.5 text-[#9F91B2] hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs leading-[1.6] text-[#DDD5E8]">
                  {activeSpot.message}
                </p>
                {activeSpot.actionLabel && onOpenSecretRoom && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveNote(null);
                      onOpenSecretRoom();
                    }}
                    className="mt-3 inline-flex items-center px-3 py-1.5 bg-[#7626B8] text-white text-[11px] uppercase tracking-[0.08em] hover:bg-[#8B33D4] transition-colors cursor-pointer"
                  >
                    {activeSpot.actionLabel}
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Workspace objects">
              <span className="mr-1 text-[10px] font-mono-tabular uppercase tracking-[0.14em] text-[#A99CBE]/80">
                desk:
              </span>
              {DESK_HOTSPOTS.map((spot) => {
                const isSelected = activeNote === spot.id;
                const isSecretDoor = spot.id === 'wall-art';
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setActiveNote((prev) => (prev === spot.id ? null : spot.id))
                    }
                    className={`px-2.5 py-1 text-[10px] font-mono-tabular border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#7626B8] border-[#D4B8FA] text-[#FFFFFF]'
                        : isSecretDoor
                          ? 'bg-[#190B2B]/90 border-[#7626B8]/80 text-[#EAE3F5] hover:border-[#D4B8FA]'
                          : 'bg-[#0B0613]/82 border-white/15 text-[#CFC6DC] hover:border-white/35'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quiet atmospheric opening caption */}
        <div
          className="pointer-events-none absolute bottom-10 left-5 sm:left-8 right-5 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20 transition-opacity duration-200"
          style={{ opacity: captionFade }}
        >
          <div>
            <p className="text-[11px] font-mono-tabular tracking-[0.18em] uppercase text-[#D5C9EA]/85">
              {CLUB_INFO.shortName} · Workspace
            </p>
            <p className="mt-1.5 font-serif-display text-lg sm:text-xl text-white">
              Scroll to step closer to the screen
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-[11px] font-mono-tabular tracking-[0.16em] uppercase text-[#CFC3E4]">
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-gentle-drift" />
          </div>
        </div>

        {/* Subtle progress hairline along bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-30"
          style={{ opacity: 1 - smoothstep(0.92, 1.0, progress) }}
        >
          <div
            className="h-full bg-[#9D71F9] origin-left"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        {/* Persistent Skip control inside the sequence */}
        <button
          type="button"
          onClick={onSkipToWebsite}
          className="absolute top-20 right-5 sm:right-8 z-30 text-[11px] font-mono-tabular tracking-[0.14em] uppercase text-[#E2DAF0] hover:text-white bg-[#0B0613]/65 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 rounded-sm transition-opacity duration-200 cursor-pointer"
          style={{ opacity: 1 - smoothstep(0.75, 0.92, progress) }}
        >
          Skip intro
        </button>
      </div>
    </div>
  );
};
