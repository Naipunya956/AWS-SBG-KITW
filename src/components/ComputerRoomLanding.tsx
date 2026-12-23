import React, { useCallback, useEffect, useState } from 'react';
import computerRoomStage from '../assets/images/computer_room_stage_1797950649644.jpg';
import { CLUB_INFO } from '../data/sbgData';
import { SbgPixelMark } from './SbgPixelMark';
import { computeQuadMatrix3d } from '../utils/homography';

const ROOM_W = 1376;
const ROOM_H = 768;

// Exact measured inner CRT glass corners inside computer_room_stage_1797950649644.jpg
const LEFT_CRT_W = 198;
const LEFT_CRT_H = 176;
const LEFT_CRT_MATRIX = computeQuadMatrix3d(
  LEFT_CRT_W,
  LEFT_CRT_H,
  { x: 122, y: 345 },
  { x: 318, y: 340 },
  { x: 318, y: 509 },
  { x: 122, y: 527 },
);

const RIGHT_CRT_W = 142;
const RIGHT_CRT_H = 126;
const RIGHT_CRT_MATRIX = computeQuadMatrix3d(
  RIGHT_CRT_W,
  RIGHT_CRT_H,
  { x: 1125, y: 403 },
  { x: 1264, y: 409 },
  { x: 1264, y: 535 },
  { x: 1125, y: 524 },
);

interface ComputerRoomLandingProps {
  onEnter: () => void;
}

type BootPhase = 'idle' | 'power' | 'boot' | 'exit';

export const ComputerRoomLanding: React.FC<ComputerRoomLandingProps> = ({ onEnter }) => {
  const [phase, setPhase] = useState<BootPhase>('idle');
  const [bootStep, setBootStep] = useState<number>(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const roomScale = Math.max(viewport.w / ROOM_W, viewport.h / ROOM_H);
  const roomTx = (viewport.w - ROOM_W * roomScale) / 2;
  const roomTy = (viewport.h - ROOM_H * roomScale) / 2;

  const finishEnter = useCallback(() => {
    setPhase('idle');
    setBootStep(0);
    onEnter();
  }, [onEnter]);

  const startBoot = useCallback(() => {
    if (phase !== 'idle') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      finishEnter();
      return;
    }

    setPhase('power');
  }, [phase, finishEnter]);

  useEffect(() => {
    if (phase === 'idle') return;

    const timers: number[] = [];

    if (phase === 'power') {
      timers.push(
        window.setTimeout(() => {
          setPhase('boot');
          setBootStep(1);
        }, 280),
      );
    } else if (phase === 'boot') {
      timers.push(window.setTimeout(() => setBootStep(2), 260));
      timers.push(window.setTimeout(() => setBootStep(3), 560));
      timers.push(window.setTimeout(() => setPhase('exit'), 920));
    } else if (phase === 'exit') {
      timers.push(window.setTimeout(() => finishEnter(), 340));
    }

    return () => {
      for (const id of timers) {
        window.clearTimeout(id);
      }
    };
  }, [phase, finishEnter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === 'idle') {
        if (
          e.key === 'Enter' &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.altKey &&
          !e.repeat
        ) {
          const target = e.target as HTMLElement | null;
          if (target?.closest('button, a, input, textarea, select')) return;
          e.preventDefault();
          startBoot();
        }
        return;
      }
      if (e.key === 'Escape') {
        finishEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, finishEnter, startBoot]);

  return (
    <section
      aria-label="AWS Student Builder Group retro computer room landing page"
      className={`relative min-h-[100svh] w-full overflow-hidden bg-[#0B0613] flex items-center justify-center transition-opacity duration-300 ${
        phase === 'exit' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Full-bleed pixel-art computer room backdrop with perspective-locked side CRT content */}
      <div className="pointer-events-none absolute inset-0 select-none overflow-hidden">
        <div
          className="absolute top-0 left-0 origin-top-left"
          style={{
            width: `${ROOM_W}px`,
            height: `${ROOM_H}px`,
            transform: `translate3d(${roomTx}px, ${roomTy}px, 0) scale(${roomScale})`,
          }}
        >
          <img
            src={computerRoomStage}
            alt="Dark plum pixel-art computer room with two secondary retro CRT monitors resting on a long wooden lab desk"
            className="w-full h-full block pixel-render"
          />

          {/* Left CRT screen — quiet developer status terminal replacing faint garbled lines */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 origin-top-left bg-[#0C0615] overflow-hidden rounded-[6px] font-mono-tabular"
            style={{
              width: `${LEFT_CRT_W}px`,
              height: `${LEFT_CRT_H}px`,
              transform: LEFT_CRT_MATRIX,
              boxShadow: 'inset 0 0 22px rgba(118, 38, 184, 0.16)',
            }}
          >
            <div className="h-full px-4 py-3.5 flex flex-col justify-between text-[8.5px] leading-[1.6] text-[#B9A4D6]">
              <div className="space-y-1">
                <p className="text-[7.5px] text-[#7E7091] border-b border-white/10 pb-1">
                  aws-sbg@kitw ~
                </p>
                <p className="pt-0.5 text-[#C9C0D6]">
                  <span className="text-[#9D71F9]">$</span> sbg status
                </p>
                <p className="text-[#9F91B2]">chapter: KITW</p>
                <p className="text-[#9F91B2]">city: Nizamabad</p>
                <p className="text-[#D4B8FA]">next: Cloud Carnival</p>
              </div>
              <p className="text-[8px] text-[#8E80A1]">
                <span className="text-[#9D71F9]">&gt;</span> ready{' '}
                <span className="inline-block w-[5px] h-[8px] bg-[#9D71F9] align-middle animate-cursor-blink" />
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.3]" />
          </div>

          {/* Right CRT screen — restrained project directory replacing random dot grid */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 origin-top-left bg-[#0C0615] overflow-hidden rounded-[5px] font-mono-tabular"
            style={{
              width: `${RIGHT_CRT_W}px`,
              height: `${RIGHT_CRT_H}px`,
              transform: RIGHT_CRT_MATRIX,
              boxShadow: 'inset 0 0 18px rgba(118, 38, 184, 0.14)',
            }}
          >
            <div className="h-full px-3.5 py-3 flex flex-col justify-between text-[8px] leading-[1.65] text-[#B9A4D6]">
              <div>
                <p className="text-[7px] text-[#7E7091] border-b border-white/10 pb-1 mb-1">
                  ~/sbg-kitw
                </p>
                <p className="text-[#D4B8FA]">├ about.md</p>
                <p className="text-[#CFC3E4]">├ events.ts</p>
                <p className="text-[#CFC3E4]">├ team.ts</p>
                <p className="text-[#9F91B2]">└ location</p>
              </div>
              <p className="text-[7px] text-[#7E7091]">active</p>
            </div>
            <div className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.3]" />
          </div>
        </div>

        {/* Subtle atmospheric edge vignette framing the desk toward the center monitor */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,transparent_28%,rgba(11,6,19,0.52)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0B0613]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0613]/75 to-transparent"
        />

        {/* Very subtle ambient phosphor pulse anchored softly over each side monitor (desktop only) */}
        <span
          aria-hidden="true"
          className="hidden lg:block absolute left-[15.5%] top-[53%] -translate-x-1/2 -translate-y-1/2 w-[15vw] h-[18vh] rounded-full bg-[#7C2AE8]/[0.06] blur-2xl animate-star-twinkle"
          style={{ animationDuration: '5.2s' }}
        />
        <span
          aria-hidden="true"
          className="hidden lg:block absolute left-[87%] top-[57%] -translate-x-1/2 -translate-y-1/2 w-[12vw] h-[14vh] rounded-full bg-[#E5DCF5]/[0.04] blur-2xl animate-star-twinkle"
          style={{ animationDuration: '6.4s', animationDelay: '1.4s' }}
        />
      </div>

      {/* Minimal quiet brand mark in upper-left corner */}
      <div className="absolute top-6 left-6 sm:left-8 z-20 inline-flex items-center gap-2.5 select-none">
        <SbgPixelMark className="w-5 h-5 opacity-95" />
        <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#D8CEE8]/85">
          {CLUB_INFO.shortName} · {CLUB_INFO.collegeShort}
        </span>
      </div>

      {/* Subtle room ambience / location note in upper-right corner (desktop) */}
      <div className="hidden sm:block absolute top-6 right-8 z-20 select-none">
        <span className="text-[11px] font-mono-tabular tracking-[0.14em] uppercase text-[#A99CBE]/75">
          Nizamabad, India
        </span>
      </div>

      {/* Sculptural Central Retro CRT Monitor grounded on the lab desk */}
      <div
        className={`relative z-10 w-[min(92vw,500px)] md:w-[min(46vw,520px)] lg:w-[min(42vw,540px)] xl:w-[min(40vw,570px)] transition-transform duration-500 ease-out md:translate-y-[6%] ${
          phase === 'exit' ? 'scale-[1.04]' : 'scale-100'
        }`}
      >
        <div className="relative flex flex-col items-center">
          {/* Outer Monitor Chassis — colors matched directly to room artwork */}
          <div
            className="w-full relative rounded-[6px] p-3.5 sm:p-5 lg:p-6 bg-[#3E334F]"
            style={{
              border: '3px solid #120B1D',
              boxShadow:
                'inset 3px 3px 0px #5B4D70, inset -4px -5px 0px #251C33, 0 24px 60px rgba(7, 3, 14, 0.72), 0 0 80px rgba(124, 42, 232, 0.12)',
            }}
          >
            {/* Subtle top ventilation slots on CRT shell */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center justify-center gap-2 mb-2.5 opacity-45"
            >
              {Array.from({ length: 10 }).map((_, idx) => (
                <span key={idx} className="w-4 h-[2px] bg-[#160E23] rounded-full" />
              ))}
            </div>

            {/* Inner recessed bezel lip */}
            <div
              className="relative rounded-[5px] p-2 sm:p-2.5 bg-[#1E162B]"
              style={{
                border: '2px solid #0E0817',
                boxShadow: 'inset 2px 2px 0px #0B0613, inset -2px -2px 0px #332944',
              }}
            >
              {/* CRT Glass Screen */}
              <div
                className={`relative rounded-[4px] bg-[#0D0716] overflow-hidden min-h-[300px] sm:min-h-[325px] lg:min-h-[340px] flex flex-col justify-between px-6 py-7 sm:px-9 sm:py-9 ${
                  phase === 'idle' ? 'animate-crt-hum' : ''
                }`}
                style={{
                  boxShadow:
                    'inset 0 0 42px rgba(124, 42, 232, 0.13), inset 0 0 90px rgba(0, 0, 0, 0.85)',
                }}
              >
                {/* Delicate CRT scanlines inside glass only */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.26]"
                />

                {/* Restrained diagonal glass sheen highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -left-10 w-56 h-40 rotate-[-18deg] bg-gradient-to-b from-white/[0.045] to-transparent blur-sm"
                />

                {/* Screen Power-On Flash Line */}
                {phase === 'power' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#F5F2FA] animate-crt-flash z-30"
                  />
                )}

                {/* Screen Content: Idle Welcome vs. Short Boot Sequence */}
                {phase === 'idle' ? (
                  <>
                    {/* Quiet top strip inside CRT */}
                    <div className="relative z-10 flex items-center justify-between text-[10px] sm:text-[11px] font-mono-tabular tracking-[0.14em] uppercase text-[#9E90B8]">
                      <span>AWS SBG · KITW</span>
                      <span>MAIN TERMINAL</span>
                    </div>

                    {/* Primary Centered Editorial Typography */}
                    <div className="relative z-10 my-6 sm:my-7 text-center">
                      <h1 className="font-serif-display text-[clamp(1.8rem,3.6vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FFFFFF]">
                        AWS Student
                        <br />
                        Builder Group
                      </h1>

                      <p className="mt-3.5 text-[11px] sm:text-xs font-medium tracking-[0.1em] uppercase text-[#D8CEE8] max-w-sm mx-auto leading-relaxed">
                        {CLUB_INFO.college}
                      </p>

                      <p className="mt-3 font-mono-tabular text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#B794F6]">
                        {CLUB_INFO.tagline}
                      </p>
                    </div>

                    {/* Single clear ENTER action */}
                    <div className="relative z-10 flex flex-col items-center">
                      <button
                        type="button"
                        onClick={startBoot}
                        className="group inline-flex items-center justify-center min-w-[148px] px-8 py-2.5 bg-[#F3F1F7] text-[#140B24] text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase rounded-[2px] border border-[#FFFFFF] hover:bg-[#FFFFFF] active:translate-y-[1px] transition-all duration-150 cursor-pointer"
                        style={{
                          boxShadow: '0 4px 0 #1F1233, 0 0 22px rgba(157, 113, 249, 0.2)',
                        }}
                      >
                        ENTER
                      </button>
                    </div>
                  </>
                ) : (
                  /* Short Intentional Boot-Up Sequence Inside the Monitor */
                  <div className="relative z-10 my-auto py-4 px-2 sm:px-6 font-mono-tabular text-xs sm:text-[13px] text-[#E8E1F4] flex flex-col gap-3">
                    <div className="flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#9E90B8] border-b border-white/10 pb-2.5 mb-2">
                      <span>AWS SBG · KITW</span>
                      <span>Starting</span>
                    </div>

                    {bootStep >= 1 && (
                      <p className="animate-boot-line text-[#CFC3E4]">
                        &gt; Connecting to studio workspace
                      </p>
                    )}
                    {bootStep >= 2 && (
                      <p className="animate-boot-line text-[#E5DDF5]">
                        &gt; Loading events, team &amp; archive
                      </p>
                    )}
                    {bootStep >= 3 && (
                      <p className="animate-boot-line text-[#FFFFFF] flex items-center gap-2">
                        <span>&gt; Ready.</span>
                        <span
                          aria-hidden="true"
                          className="inline-block w-2 h-3.5 bg-[#9D71F9] animate-cursor-blink"
                        />
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={finishEnter}
                      className="self-start mt-5 text-[10px] tracking-[0.16em] uppercase text-[#9E90B8] hover:text-white transition-colors cursor-pointer"
                    >
                      Skip
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Lower Monitor Bezel Bar with Emblem, Ventilation & Subtle Power LED */}
            <div className="mt-3 px-1 flex items-center justify-between select-none">
              <div className="inline-flex items-center gap-2">
                <SbgPixelMark className="w-3.5 h-3.5 opacity-90" />
                <span className="font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-[#C9BDD9]/80">
                  {CLUB_INFO.shortName}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden sm:flex items-center gap-1 opacity-55" aria-hidden="true">
                  <span className="w-1 h-2.5 bg-[#1A1226]" />
                  <span className="w-1 h-2.5 bg-[#1A1226]" />
                  <span className="w-1 h-2.5 bg-[#1A1226]" />
                </div>
                <span
                  aria-hidden="true"
                  className={`w-2.5 h-2.5 rounded-[1px] border border-[#120B1D] transition-all duration-200 ${
                    phase === 'idle'
                      ? 'bg-[#8A3FFC]/85 shadow-[0_0_8px_rgba(138,63,252,0.6)]'
                      : 'bg-[#F5F2FA] shadow-[0_0_12px_rgba(245,242,250,0.9)]'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Monitor Swivel Neck */}
          <div
            aria-hidden="true"
            className="w-28 sm:w-36 h-5 bg-[#2A2038] relative"
            style={{
              borderLeft: '3px solid #120B1D',
              borderRight: '3px solid #120B1D',
              boxShadow: 'inset 0 4px 0 #1B1326',
            }}
          />

          {/* Monitor Wide Flat Stand Base planted on the desk */}
          <div
            aria-hidden="true"
            className="w-48 sm:w-64 h-4 bg-[#3E334F] rounded-b-[4px] relative"
            style={{
              border: '3px solid #120B1D',
              boxShadow: 'inset 0 2px 0 #5C4E73, inset 0 -2px 0 #241B31',
            }}
          />

          {/* Soft contact shadow directly underneath stand onto wooden desk */}
          <div
            aria-hidden="true"
            className="w-60 sm:w-80 h-3 -mt-1 rounded-full bg-[#07030D]/75 blur-[5px]"
          />
        </div>
      </div>

      {/* Subtle centered floor-level hint below desk */}
      <div className="pointer-events-none absolute bottom-5 inset-x-0 z-20 flex justify-center select-none">
        <span className="text-[11px] font-mono-tabular tracking-[0.16em] uppercase text-[#A99CBE]/70">
          Press Enter to open the workspace
        </span>
      </div>
    </section>
  );
};
