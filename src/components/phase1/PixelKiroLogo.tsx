import React, { useEffect, useState } from 'react';

interface PixelKiroLogoProps {
  poweredOn?: boolean;
  className?: string;
}

/**
 * Crisp pixel-art rendering of the Kiro ghost logo mark:
 * Smooth rounded top silhouette, subtle tilted ghost profile,
 * signature wavy bottom tails, two dark vertical eyes, and subtle purple glow.
 */
export const PixelKiroLogo: React.FC<PixelKiroLogoProps> = ({
  poweredOn = false,
  className = '',
}) => {
  const [blinking, setBlinking] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 160);
    }, 3800);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <div className="relative animate-kiro-idle">
        {/* Crisp 24x26 Pixel Kiro Ghost Icon */}
        <svg
          viewBox="0 0 24 26"
          shapeRendering="crispEdges"
          className="pixel-render w-20 h-22 sm:w-24 sm:h-26"
          role="img"
          aria-label="Kiro pixel logo"
        >
          {/* Subtle Purple Outer Pixel Halo */}
          <rect x="8" y="1" width="9" height="1" fill="#54218C" />
          <rect x="6" y="2" width="13" height="1" fill="#54218C" />
          <rect x="5" y="3" width="15" height="1" fill="#9D71F9" opacity="0.45" />

          {/* Ghost Head & Body (#FAFAFA with subtle #9D71F9 edge highlight) */}
          <rect x="8" y="2" width="9" height="2" fill="#FAFAFA" />
          <rect x="6" y="4" width="13" height="2" fill="#FAFAFA" />
          <rect x="5" y="6" width="15" height="5" fill="#FAFAFA" />
          <rect x="4" y="11" width="16" height="6" fill="#FAFAFA" />
          <rect x="3" y="17" width="16" height="3" fill="#FAFAFA" />

          {/* Subtle Left Purple Rim Shading for Pixel Depth */}
          <rect x="6" y="4" width="1" height="2" fill="#9D71F9" />
          <rect x="5" y="6" width="1" height="5" fill="#9D71F9" />
          <rect x="4" y="11" width="1" height="6" fill="#9D71F9" />
          <rect x="3" y="17" width="1" height="3" fill="#9D71F9" />

          {/* Signature Kiro Ghost Bottom Lobes / Tails */}
          {/* Left tail */}
          <rect x="3" y="20" width="3" height="3" fill="#FAFAFA" />
          <rect x="3" y="23" width="2" height="1" fill="#9D71F9" />
          {/* Middle tail */}
          <rect x="8" y="20" width="4" height="2" fill="#FAFAFA" />
          <rect x="9" y="22" width="2" height="1" fill="#9D71F9" />
          {/* Right tail */}
          <rect x="14" y="20" width="4" height="3" fill="#FAFAFA" />
          <rect x="15" y="23" width="2" height="1" fill="#9D71F9" />

          {/* Iconic Vertical Ghost Eyes (right-center aligned) */}
          {blinking ? (
            <>
              <rect x="11" y="10" width="2" height="1" fill="#08070D" />
              <rect x="15" y="10" width="2" height="1" fill="#08070D" />
            </>
          ) : (
            <>
              <rect x="11" y="8" width="2" height="4" fill="#08070D" />
              <rect x="15" y="8" width="2" height="4" fill="#08070D" />
            </>
          )}

          {/* Subtle Blinking Sparkle Pixels around Kiro */}
          <rect
            x="2"
            y="6"
            width="1"
            height="1"
            fill={poweredOn ? '#5CBFA8' : '#9D71F9'}
            className="animate-star-twinkle"
          />
          <rect
            x="21"
            y="14"
            width="1"
            height="1"
            fill={poweredOn ? '#FD982D' : '#9D71F9'}
            className="animate-star-twinkle"
          />
        </svg>
      </div>

      {/* Crisp Pixel Wordmark below Kiro Ghost */}
      <span className="mt-1 font-pixel text-xs sm:text-sm tracking-[0.25em] text-[#9D71F9]">
        KIRO
      </span>
    </div>
  );
};
