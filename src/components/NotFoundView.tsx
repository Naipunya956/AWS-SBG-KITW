import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { SbgPixelMark } from './SbgPixelMark';

interface NotFoundViewProps {
  missingPath: string;
  onReturnHome: () => void;
  onOpenMainWebsite: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({
  missingPath,
  onReturnHome,
  onOpenMainWebsite,
}) => {
  return (
    <main className="min-h-[100svh] bg-[#080808] text-[#F4F0F5] flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg">
        {/* Retro pixel-art computer terminal chassis */}
        <div
          className="bg-[#241A33] p-3 sm:p-4 border-2 border-[#0F0918]"
          style={{
            boxShadow:
              'inset 2px 2px 0 #423359, inset -3px -3px 0 #150E20, 0 24px 60px rgba(0,0,0,0.65)',
          }}
        >
          <div className="bg-[#0B0613] border border-white/12 relative overflow-hidden">
            {/* Subtle CRT scanlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 crt-scanlines opacity-[0.22]"
            />

            {/* Terminal header */}
            <div className="relative z-10 px-4 py-2.5 border-b border-white/10 bg-[#120920] flex items-center justify-between text-[11px] font-mono-tabular text-[#9F91B2]">
              <span className="inline-flex items-center gap-2">
                <SbgPixelMark className="w-3.5 h-3.5" />
                <span>aws-sbg terminal</span>
              </span>
              <span className="text-[#D4B8FA]">status: 404</span>
            </div>

            {/* Terminal screen body */}
            <div className="relative z-10 p-6 sm:p-8 font-mono-tabular">
              <p className="text-xs text-[#9D71F9]">
                $ locate {missingPath || '/unknown'}
              </p>

              <h1 className="mt-5 font-pixel text-4xl sm:text-5xl text-[#FFFFFF] tracking-wide">
                ERROR 404
              </h1>
              <p className="mt-2 text-sm tracking-[0.16em] uppercase text-[#D4B8FA]">
                PAGE NOT FOUND
              </p>

              <p className="mt-5 text-sm font-sans leading-relaxed text-[#C9C0D6]">
                The requested page could not be located.
              </p>

              <p className="mt-4 text-xs text-[#8E80A1] flex items-center gap-2">
                <span className="text-[#9D71F9]">&gt;</span>
                <span>awaiting next command</span>
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-3.5 bg-[#7626B8] animate-cursor-blink"
                />
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onReturnHome}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7626B8] text-[#FFFFFF] text-xs font-mono-tabular hover:bg-[#8B33D4] transition-colors cursor-pointer"
                >
                  <Home className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>return home</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenMainWebsite}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 text-xs font-mono-tabular text-[#DDD5E8] hover:border-white/35 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>main website</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
