import React, { useEffect, useState } from 'react';
import { PixelKiroLogo } from './phase1/PixelKiroLogo';

interface KiroTerminalTransitionProps {
  active: boolean;
  onComplete: () => void;
}

/**
 * Brief, atmospheric terminal activation overlay featuring the Kiro pixel emblem.
 * Automatically transitions into the main website within ~1.2s, and can be skipped anytime.
 */
export const KiroTerminalTransition: React.FC<KiroTerminalTransitionProps> = ({
  active,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'boot' | 'ready' | 'fade'>('boot');

  useEffect(() => {
    if (!active) {
      setPhase('boot');
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('ready'), 420);
    const t2 = window.setTimeout(() => setPhase('fade'), 1050);
    const t3 = window.setTimeout(() => onComplete(), 1420);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [active, onComplete]);

  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Entering AWS Student Builder Group"
      onClick={onComplete}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0B0613]/96 backdrop-blur-sm transition-opacity duration-300 cursor-pointer ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-full max-w-md mx-5 p-8 sm:p-10 bg-[#120920] editorial-frame-dark animate-terminal-reveal overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 crt-scanlines opacity-40"
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-full flex items-center justify-between text-[11px] font-mono-tabular tracking-[0.14em] uppercase text-[#A398B8] border-b border-white/10 pb-3 mb-7">
            <span>aws sbg · kitw</span>
            <span>{phase === 'boot' ? 'opening' : 'ready'}</span>
          </div>

          <PixelKiroLogo poweredOn={phase !== 'boot'} />

          <p className="mt-6 font-mono-tabular text-xs sm:text-sm text-[#E5DDF3] tracking-[0.04em]">
            {phase === 'boot' ? 'Opening builder archive' : 'Welcome to KITW'}
            <span
              aria-hidden="true"
              className="inline-block w-2 h-3.5 bg-[#9D71F9] ml-1.5 align-middle animate-cursor-blink"
            />
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onComplete();
            }}
            className="mt-7 text-[11px] font-mono-tabular tracking-[0.14em] uppercase text-[#A398B8] hover:text-[#F5F2FA] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
};
