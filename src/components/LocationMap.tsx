import React, { useState } from 'react';
import {
  GEO_VIEWBOX,
  INDIA_VIEW,
  NIZAMABAD_COORDS,
  TELANGANA_VIEW,
  WORLD_VIEW,
} from '../data/geoMapPaths';

type MapScope = 'india' | 'telangana' | 'world';

const SCOPE_OPTIONS: { id: MapScope; label: string }[] = [
  { id: 'india', label: 'India' },
  { id: 'telangana', label: 'Telangana' },
  { id: 'world', label: 'World' },
];

export const LocationMap: React.FC = () => {
  const [scope, setScope] = useState<MapScope>('india');
  const [hoveredDistrict, setHoveredDistrict] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);

  const inspectedDistrict = hoveredDistrict ?? selectedDistrict;

  const activeLabel =
    inspectedDistrict && scope !== 'world'
      ? inspectedDistrict
      : scope === 'world'
        ? 'India · Telangana · Nizamabad'
        : scope === 'telangana'
          ? 'Nizamabad district, Telangana'
          : 'Telangana, India';

  const handleToggleDistrict = (name: string) => {
    const label = `${name}, Telangana`;
    setSelectedDistrict((prev) => (prev === label ? null : label));
  };

  const handleDistrictKeyDown = (e: React.KeyboardEvent<SVGPathElement>, name: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      handleToggleDistrict(name);
    }
  };

  const { inset } = INDIA_VIEW;
  const tgRightEdgeX = INDIA_VIEW.telanganaBox.x + INDIA_VIEW.telanganaBox.w;
  const tgTopY = INDIA_VIEW.telanganaBox.y;
  const tgBottomY = INDIA_VIEW.telanganaBox.y + INDIA_VIEW.telanganaBox.h;

  return (
    <figure className="bg-[#050505] border border-white/12 p-4 sm:p-5">
      {/* Header strip: hierarchy + accurate view toggles */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono-tabular tracking-[0.06em] text-[#9F91B2]">
          <span className="text-[#EAE3F5]">India</span>
          <span aria-hidden="true" className="text-[#5C4E70]">/</span>
          <span className="text-[#EAE3F5]">Telangana</span>
          <span aria-hidden="true" className="text-[#5C4E70]">/</span>
          <span className="text-[#D4B8FA]">Nizamabad</span>
        </div>

        <div
          role="tablist"
          aria-label="Map zoom level"
          className="inline-flex border border-white/12 bg-[#0B0613]"
        >
          {SCOPE_OPTIONS.map((opt) => {
            const selected = scope === opt.id;
            return (
              <button
                key={opt.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => {
                  setScope(opt.id);
                  setHoveredDistrict(null);
                  setSelectedDistrict(null);
                }}
                className={`px-3 py-1.5 text-[11px] font-mono-tabular uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[#7626B8] text-[#FFFFFF]'
                    : 'text-[#9F91B2] hover:text-[#FFFFFF]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive real-geometry SVG map */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07050C] border border-white/8">
        <svg
          viewBox={GEO_VIEWBOX}
          role={scope === 'world' ? 'img' : 'group'}
          aria-label="Geographical map showing Nizamabad, Telangana, India"
          className="w-full h-full block"
          preserveAspectRatio="xMidYMid meet"
          onClick={() => {
            if (selectedDistrict) setSelectedDistrict(null);
          }}
        >
          <defs>
            {/* Subtle pixel-inspired background dot matrix (does not alter geometry) */}
            <pattern
              id="sbg-map-grid"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="1" height="1" fill="rgba(255,255,255,0.065)" />
            </pattern>
            <clipPath id="sbg-india-clip">
              <rect x="0" y="0" width="468" height="450" />
            </clipPath>
            <clipPath id="sbg-inset-clip">
              <rect
                x={inset.box.x}
                y={inset.box.y}
                width={inset.box.w}
                height={inset.box.h}
              />
            </clipPath>
          </defs>

          <rect x="0" y="0" width="800" height="450" fill="url(#sbg-map-grid)" />

          {/* ================= INDIA VIEW (with accurate Telangana inset) ================= */}
          {scope === 'india' && (
            <>
              <g clipPath="url(#sbg-india-clip)">
                {/* Surrounding South Asian landmass for authentic geographic placement */}
                <g aria-hidden="true">
                  {INDIA_VIEW.neighbors.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="#100C17"
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="0.6"
                      strokeLinejoin="round"
                    />
                  ))}
                </g>

                {/* All Indian states & UTs */}
                <g>
                  {INDIA_VIEW.states.map((st) => (
                    <path
                      key={st.name}
                      d={st.d}
                      fill={st.isTelangana ? '#7626B8' : '#1B1328'}
                      fillOpacity={st.isTelangana ? 0.92 : 1}
                      stroke={st.isTelangana ? '#E6D6FC' : '#43335A'}
                      strokeWidth={st.isTelangana ? 1.15 : 0.65}
                      strokeLinejoin="round"
                    />
                  ))}
                </g>

                {/* Crisp outer border of India */}
                <path
                  d={INDIA_VIEW.outline}
                  fill="none"
                  stroke="#957BB8"
                  strokeWidth="0.95"
                  strokeLinejoin="round"
                />

                {/* Real projected point for Nizamabad inside northern Telangana */}
                <g
                  transform={`translate(${INDIA_VIEW.nizamabad.x}, ${INDIA_VIEW.nizamabad.y})`}
                >
                  <rect
                    x="-4.5"
                    y="-4.5"
                    width="9"
                    height="9"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="0.9"
                  />
                  <rect x="-2" y="-2" width="4" height="4" fill="#FFFFFF" />
                </g>

                {/* Quiet ocean region labels for immediate orientation */}
                <text
                  x="64"
                  y="330"
                  fill="rgba(185,164,214,0.48)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.8"
                >
                  ARABIAN SEA
                </text>
                <text
                  x="270"
                  y="338"
                  fill="rgba(185,164,214,0.48)"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.8"
                >
                  BAY OF BENGAL
                </text>
                <text
                  x="28"
                  y="428"
                  fill="rgba(212,184,250,0.82)"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="1.8"
                >
                  INDIA
                </text>
              </g>

              {/* Connecting dashed callout lines from Telangana state to inset */}
              <g aria-hidden="true" stroke="rgba(185,164,214,0.38)" strokeWidth="0.8" strokeDasharray="3 3">
                <line x1={tgRightEdgeX} y1={tgTopY + 4} x2={inset.box.x} y2={inset.box.y} />
                <line
                  x1={tgRightEdgeX}
                  y1={tgBottomY - 4}
                  x2={inset.box.x}
                  y2={inset.box.y + inset.box.h}
                />
              </g>

              {/* Hairline bounding box around Telangana inside India */}
              <rect
                x={INDIA_VIEW.telanganaBox.x - 2}
                y={INDIA_VIEW.telanganaBox.y - 2}
                width={INDIA_VIEW.telanganaBox.w + 4}
                height={INDIA_VIEW.telanganaBox.h + 4}
                fill="none"
                stroke="#D4B8FA"
                strokeWidth="0.7"
                strokeOpacity="0.65"
              />

              {/* Telangana 33-District Inset Panel */}
              <rect
                x={inset.box.x}
                y={inset.box.y}
                width={inset.box.w}
                height={inset.box.h}
                fill="#0B0713"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />

              <text
                x={inset.box.x + 12}
                y={inset.box.y + 20}
                fill="#D4B8FA"
                fontSize="11"
                fontWeight="500"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.4"
              >
                TELANGANA
              </text>

              <g clipPath="url(#sbg-inset-clip)">
                {inset.districts.map((dist) => {
                  const isSelected = selectedDistrict === `${dist.name}, Telangana`;
                  return (
                    <path
                      key={dist.name}
                      d={dist.d}
                      role="button"
                      tabIndex={0}
                      aria-label={`${dist.name}, Telangana`}
                      aria-pressed={isSelected}
                      fill={
                        dist.isNizamabad
                          ? '#7626B8'
                          : isSelected
                            ? '#3D2460'
                            : '#191126'
                      }
                      stroke={
                        dist.isNizamabad
                          ? '#FFFFFF'
                          : isSelected
                            ? '#D4B8FA'
                            : '#403158'
                      }
                      strokeWidth={dist.isNizamabad || isSelected ? 1.25 : 0.6}
                      strokeLinejoin="round"
                      className="transition-colors duration-150 cursor-pointer outline-none focus-visible:stroke-[#FFFFFF]"
                      onMouseEnter={() => setHoveredDistrict(`${dist.name}, Telangana`)}
                      onMouseLeave={() => setHoveredDistrict(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleDistrict(dist.name);
                      }}
                      onKeyDown={(e) => handleDistrictKeyDown(e, dist.name)}
                    />
                  );
                })}

                <path
                  d={inset.outline}
                  fill="none"
                  stroke="#B9A4D6"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />

                {/* Hyderabad reference point */}
                <g
                  transform={`translate(${inset.hyderabad.x}, ${inset.hyderabad.y})`}
                  pointerEvents="none"
                >
                  <rect x="-2" y="-2" width="4" height="4" fill="#CFC3E4" />
                  <text
                    x="8"
                    y="3.5"
                    fill="#CFC3E4"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Hyderabad
                  </text>
                </g>

                {/* Nizamabad / KITW exact pin */}
                <g
                  transform={`translate(${inset.nizamabad.x}, ${inset.nizamabad.y})`}
                  pointerEvents="none"
                >
                  <rect
                    x="-7"
                    y="-7"
                    width="14"
                    height="14"
                    fill="rgba(118,38,184,0.28)"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                  <rect x="-2.5" y="-2.5" width="5" height="5" fill="#FFFFFF" />
                  <line x1="8" y1="0" x2="24" y2="-18" stroke="#FFFFFF" strokeWidth="0.9" />
                  <rect
                    x="24"
                    y="-34"
                    width="144"
                    height="32"
                    fill="#080808"
                    stroke="#7626B8"
                    strokeWidth="1"
                  />
                  <text
                    x="32"
                    y="-20"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    Nizamabad
                  </text>
                  <text
                    x="32"
                    y="-8"
                    fill="#D4B8FA"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    KITW campus area
                  </text>
                </g>
              </g>

              {/* Coordinate stamp beneath inset */}
              <text
                x={inset.box.x}
                y={inset.box.y + inset.box.h + 20}
                fill="#A99CBE"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {NIZAMABAD_COORDS.label}
              </text>
            </>
          )}

          {/* ================= TELANGANA DISTRICT VIEW ================= */}
          {scope === 'telangana' && (
            <>
              {/* Surrounding Indian states for clear geographic context */}
              <g aria-hidden="true">
                {TELANGANA_VIEW.neighbors.map((st) => (
                  <path
                    key={st.name}
                    d={st.d}
                    fill="#100C17"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              <g>
                {TELANGANA_VIEW.districts.map((dist) => {
                  const isSelected = selectedDistrict === `${dist.name}, Telangana`;
                  return (
                    <path
                      key={dist.name}
                      d={dist.d}
                      role="button"
                      tabIndex={0}
                      aria-label={`${dist.name}, Telangana`}
                      aria-pressed={isSelected}
                      fill={
                        dist.isNizamabad
                          ? '#7626B8'
                          : isSelected
                            ? '#3D2460'
                            : '#1B1328'
                      }
                      stroke={
                        dist.isNizamabad
                          ? '#FFFFFF'
                          : isSelected
                            ? '#D4B8FA'
                            : '#46365E'
                      }
                      strokeWidth={dist.isNizamabad || isSelected ? 1.5 : 0.7}
                      strokeLinejoin="round"
                      className="transition-colors duration-150 hover:fill-[#2D1D45] cursor-pointer outline-none focus-visible:stroke-[#FFFFFF]"
                      onMouseEnter={() => setHoveredDistrict(`${dist.name}, Telangana`)}
                      onMouseLeave={() => setHoveredDistrict(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleDistrict(dist.name);
                      }}
                      onKeyDown={(e) => handleDistrictKeyDown(e, dist.name)}
                    />
                  );
                })}
              </g>

              <path
                d={TELANGANA_VIEW.outline}
                fill="none"
                stroke="#C9A8F5"
                strokeWidth="1.2"
                strokeLinejoin="round"
                pointerEvents="none"
              />

              {/* Context labels for neighboring states */}
              <g
                aria-hidden="true"
                fill="rgba(185,164,214,0.52)"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="1.6"
              >
                <text x="58" y="72">MAHARASHTRA</text>
                <text x="64" y="346">KARNATAKA</text>
                <text x="576" y="368">ANDHRA PRADESH</text>
                <text x="598" y="116">CHHATTISGARH</text>
              </g>

              {/* Hyderabad capital reference */}
              <g
                transform={`translate(${TELANGANA_VIEW.hyderabad.x}, ${TELANGANA_VIEW.hyderabad.y})`}
                pointerEvents="none"
              >
                <rect x="-2.5" y="-2.5" width="5" height="5" fill="#D4B8FA" />
                <text
                  x="10"
                  y="4"
                  fill="#EAE3F5"
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Hyderabad
                </text>
              </g>

              {/* Nizamabad / KITW exact pin */}
              <g
                transform={`translate(${TELANGANA_VIEW.nizamabad.x}, ${TELANGANA_VIEW.nizamabad.y})`}
                pointerEvents="none"
              >
                <rect
                  x="-9"
                  y="-9"
                  width="18"
                  height="18"
                  fill="rgba(118,38,184,0.3)"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <rect x="-3" y="-3" width="6" height="6" fill="#FFFFFF" />
                <line x1="-10" y1="0" x2="-34" y2="-28" stroke="#FFFFFF" strokeWidth="1" />
                <rect
                  x="-224"
                  y="-50"
                  width="190"
                  height="40"
                  fill="#080808"
                  stroke="#7626B8"
                  strokeWidth="1.1"
                />
                <text
                  x="-212"
                  y="-32"
                  fill="#FFFFFF"
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  Nizamabad
                </text>
                <text
                  x="-212"
                  y="-17"
                  fill="#D4B8FA"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  KITW · {NIZAMABAD_COORDS.label}
                </text>
              </g>
            </>
          )}

          {/* ================= WORLD VIEW (Natural Earth + official India) ================= */}
          {scope === 'world' && (
            <>
              <g aria-hidden="true">
                {WORLD_VIEW.countries.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="#181224"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="0.55"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Official India outline highlighted on world projection */}
              <path
                d={WORLD_VIEW.india}
                fill="#3E1E6B"
                stroke="#C9A8F5"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <path
                d={WORLD_VIEW.telangana}
                fill="#7626B8"
                stroke="#FFFFFF"
                strokeWidth="0.5"
                strokeLinejoin="round"
              />

              {/* Exact projected Nizamabad marker */}
              <g
                transform={`translate(${WORLD_VIEW.nizamabad.x}, ${WORLD_VIEW.nizamabad.y})`}
                pointerEvents="none"
              >
                <rect
                  x="-7"
                  y="-7"
                  width="14"
                  height="14"
                  fill="rgba(118,38,184,0.3)"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />
                <rect x="-2" y="-2" width="4" height="4" fill="#FFFFFF" />
                <line x1="8" y1="0" x2="30" y2="-24" stroke="#FFFFFF" strokeWidth="0.9" />
                <rect
                  x="30"
                  y="-44"
                  width="166"
                  height="38"
                  fill="#080808"
                  stroke="#7626B8"
                  strokeWidth="1"
                />
                <text
                  x="40"
                  y="-27"
                  fill="#FFFFFF"
                  fontSize="11.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  Nizamabad, India
                </text>
                <text
                  x="40"
                  y="-13"
                  fill="#D4B8FA"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  Telangana · {NIZAMABAD_COORDS.label}
                </text>
              </g>
            </>
          )}
        </svg>
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular text-[#A99CBE]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[#EAE3F5]">{activeLabel}</span>
          {scope !== 'world' && selectedDistrict && (
            <button
              type="button"
              onClick={() => setSelectedDistrict(null)}
              className="text-[10px] uppercase tracking-[0.08em] text-[#B9A4D6] hover:text-[#FFFFFF] underline underline-offset-2 cursor-pointer"
            >
              clear
            </button>
          )}
          {scope !== 'world' && !selectedDistrict && (
            <span className="text-[#7E7091]">· tap a district to inspect</span>
          )}
        </div>
        <span className="text-[#9F91B2]">{NIZAMABAD_COORDS.label}</span>
      </figcaption>
    </figure>
  );
};
