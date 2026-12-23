import React from 'react';

interface SbgPixelMarkProps {
  className?: string;
  invert?: boolean;
}

/**
 * Geometric pixel-notched square brand mark drawn from the
 * AWS Student Builder Group · KITW identity poster.
 */
export const SbgPixelMark: React.FC<SbgPixelMarkProps> = ({
  className = 'w-7 h-7',
  invert = false,
}) => {
  const outer = invert ? '#F5F2FA' : '#0B0613';
  const accent = invert ? '#7C2AE8' : '#8A3FFC';

  return (
    <svg
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="18" height="18" fill={outer} />
      {/* Notched violet square ring */}
      <rect x="4" y="2" width="2" height="2" fill={accent} />
      <rect x="8" y="2" width="2" height="2" fill={accent} />
      <rect x="12" y="2" width="2" height="2" fill={accent} />

      <rect x="4" y="14" width="2" height="2" fill={accent} />
      <rect x="8" y="14" width="2" height="2" fill={accent} />
      <rect x="12" y="14" width="2" height="2" fill={accent} />

      <rect x="2" y="4" width="2" height="2" fill={accent} />
      <rect x="2" y="8" width="2" height="2" fill={accent} />
      <rect x="2" y="12" width="2" height="2" fill={accent} />

      <rect x="14" y="4" width="2" height="2" fill={accent} />
      <rect x="14" y="8" width="2" height="2" fill={accent} />
      <rect x="14" y="12" width="2" height="2" fill={accent} />

      {/* Solid inner ring */}
      <rect x="4" y="4" width="10" height="2" fill={accent} />
      <rect x="4" y="12" width="10" height="2" fill={accent} />
      <rect x="4" y="6" width="2" height="6" fill={accent} />
      <rect x="12" y="6" width="2" height="6" fill={accent} />
    </svg>
  );
};
