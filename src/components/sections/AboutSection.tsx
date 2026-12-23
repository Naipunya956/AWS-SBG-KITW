import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_MODULES, CLUB_INFO } from '../../data/sbgData';
import { useReveal } from '../../hooks/useReveal';

const BOOT_LINES = [
  { key: 'group', value: 'AWS Student Builder Group' },
  { key: 'campus', value: 'KITW — Nizamabad, Telangana, India' },
  { key: 'status', value: 'Active' },
  { key: 'purpose', value: 'Learn / Build / Connect' },
] as const;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export const AboutSection: React.FC = () => {
  const { ref, visible } = useReveal<HTMLElement>(0.08);
  const [typedCount, setTypedCount] = useState<number>(() =>
    prefersReducedMotion() ? BOOT_LINES.length : 0,
  );
  const hasCompletedRef = useRef<boolean>(prefersReducedMotion());

  // One-time reveal of the 4 system lines when entering the section (no flash or re-type)
  useEffect(() => {
    if (!visible) return;

    if (prefersReducedMotion() || hasCompletedRef.current) {
      hasCompletedRef.current = true;
      setTypedCount(BOOT_LINES.length);
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setTypedCount(current);
      if (current >= BOOT_LINES.length) {
        hasCompletedRef.current = true;
        window.clearInterval(interval);
      }
    }, 110);

    return () => window.clearInterval(interval);
  }, [visible]);

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="bg-[#080808] text-[#F4F0F5] pt-24 pb-24 sm:pt-32 sm:pb-28 scroll-mt-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Minimal developer homepage command-centre split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Strong restrained heading & concise community overview */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#A99CBE]">
              <span className="w-1.5 h-1.5 bg-[#7626B8]" aria-hidden="true" />
              <span>system info · 01</span>
            </div>

            <h1
              id="about-heading"
              className="mt-5 font-sans text-[clamp(2rem,4vw,3.15rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#FFFFFF]"
            >
              AWS Student Builder Group
            </h1>

            <p className="mt-3 text-sm font-mono-tabular text-[#B9A4D6]">
              {CLUB_INFO.college}
            </p>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#C9C0D6] max-w-xl">
              {CLUB_INFO.purpose}
            </p>

            {/* Direct navigation links */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#events"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#7626B8] text-[#FFFFFF] text-xs font-mono-tabular hover:bg-[#8B33D4] transition-colors"
              >
                <span>view events</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="#team"
                className="px-4 py-2 text-xs font-mono-tabular text-[#DDD5E8] border border-white/15 hover:border-white/35 transition-colors"
              >
                team directory
              </a>
              <a
                href="#ideas"
                className="px-4 py-2 text-xs font-mono-tabular text-[#DDD5E8] border border-white/15 hover:border-white/35 transition-colors"
              >
                submit idea
              </a>
            </div>
          </div>

          {/* Right: Minimal terminal readout (factual fields only, zero fake data) */}
          <div className="lg:col-span-5">
            <div className="bg-[#11081E] border border-white/12">
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px] font-mono-tabular text-[#8E80A1]">
                <span>aws-sbg — info</span>
                <span className="inline-flex items-center gap-1.5 text-[#D4B8FA]">
                  <span className="w-1.5 h-1.5 bg-[#7626B8]" aria-hidden="true" />
                  active
                </span>
              </div>

              <div className="p-5 sm:p-6 font-mono-tabular text-xs sm:text-[13px] space-y-2.5">
                <p className="text-[#9F91B2]">
                  <span className="text-[#9D71F9]">$</span> sbg info
                </p>

                <dl className="pt-2 space-y-2 border-t border-white/8">
                  {BOOT_LINES.map((line, idx) => {
                    const shown = idx < typedCount;
                    return (
                      <div
                        key={line.key}
                        aria-hidden={!shown}
                        className={`grid grid-cols-[88px_1fr] gap-3 items-baseline transition-opacity duration-150 ${
                          shown ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <dt className="text-[#8E80A1]">{line.key}</dt>
                        <dd className="text-[#F4F0F5]">{line.value}</dd>
                      </div>
                    );
                  })}
                </dl>

                <p className="pt-2 text-[#9F91B2]">
                  <span className="text-[#9D71F9]">$</span>{' '}
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-3.5 bg-[#7626B8] align-middle animate-cursor-blink"
                  />
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline-ruled system focus index */}
        <div className="mt-20 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ABOUT_MODULES.map((item, idx) => (
            <div key={item.id} className="space-y-2">
              <span className="text-[11px] font-mono-tabular text-[#9D71F9]">
                0{idx + 1}
              </span>
              <h2 className="text-sm font-semibold text-[#FFFFFF] tracking-[-0.01em]">
                {item.title}
              </h2>
              <p className="text-[13px] leading-[1.65] text-[#A99CBE]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
