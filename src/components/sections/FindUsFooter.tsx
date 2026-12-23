import React, { Suspense, lazy } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { CLUB_INFO } from '../../data/sbgData';
import { SbgPixelMark } from '../SbgPixelMark';
import type { LegalPageId } from '../LegalPageView';

const LocationMap = lazy(() =>
  import('../LocationMap').then((mod) => ({ default: mod.LocationMap })),
);

interface FindUsFooterProps {
  onNavigate: (sectionId: string) => void;
  onNavigateLegal?: (page: LegalPageId) => void;
}

export const FindUsFooter: React.FC<FindUsFooterProps> = ({
  onNavigate,
  onNavigateLegal,
}) => {
  const activeSocials = CLUB_INFO.socialLinks.filter((link) => Boolean(link.url));

  return (
    <footer
      id="find-us"
      aria-labelledby="find-us-heading"
      className="bg-[#080808] text-[#F4F0F5] scroll-mt-14"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Structured technical location readout */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono-tabular text-[#B9A4D6]">
              system location · 06
            </p>
            <h2
              id="find-us-heading"
              className="mt-3 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF]"
            >
              Find us
            </h2>

            <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 font-mono-tabular text-xs">
              <div className="py-3 grid grid-cols-[100px_1fr] gap-3">
                <dt className="text-[#8E80A1]">institution</dt>
                <dd className="text-[#F4F0F5]">{CLUB_INFO.college}</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-3">
                <dt className="text-[#8E80A1]">city</dt>
                <dd className="text-[#F4F0F5]">Nizamabad</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-3">
                <dt className="text-[#8E80A1]">state</dt>
                <dd className="text-[#F4F0F5]">Telangana, India</dd>
              </div>
              <div className="py-3 grid grid-cols-[100px_1fr] gap-3">
                <dt className="text-[#8E80A1]">email</dt>
                <dd>
                  <a
                    href={`mailto:${CLUB_INFO.contactEmail}`}
                    className="inline-flex items-center gap-1.5 text-[#D4B8FA] hover:text-white transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{CLUB_INFO.contactEmail}</span>
                  </a>
                </dd>
              </div>
            </dl>

            {/* Real social links */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              {activeSocials.map((link) => (
                <a
                  key={link.label}
                  href={link.url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono-tabular text-[#EAE3F5] hover:text-white transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Accurate geographical location map (code-split to shrink initial bundle) */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-[#050505] border border-white/12 p-4 sm:p-5">
                  <div className="mb-3 h-[30px] flex items-center text-[11px] font-mono-tabular text-[#8E80A1]">
                    India / Telangana / Nizamabad
                  </div>
                  <div className="aspect-[16/9] w-full bg-[#07050C] border border-white/8 flex items-center justify-center text-xs font-mono-tabular text-[#7E7091]">
                    loading map...
                  </div>
                  <div className="mt-3 h-[16px]" aria-hidden="true" />
                </div>
              }
            >
              <LocationMap />
            </Suspense>
          </div>
        </div>

        {/* Quiet footer bar */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="inline-flex items-center gap-2.5">
            <SbgPixelMark className="w-4 h-4" />
            <span className="text-xs font-mono-tabular text-[#CFC6DC]">
              {CLUB_INFO.shortName} · {CLUB_INFO.collegeShort}
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            {['about', 'events', 'team', 'ideas', 'community'].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className="text-xs font-mono-tabular text-[#8E80A1] hover:text-white transition-colors cursor-pointer"
              >
                {id}
              </button>
            ))}
          </nav>

          <p className="text-[11px] font-mono-tabular text-[#7E7091]">
            © {new Date().getFullYear()} AWS SBG · KITW
          </p>
        </div>

        {/* Minimal website info & legal links */}
        {onNavigateLegal && (
          <nav
            aria-label="Legal and website information"
            className="mt-5 pt-4 border-t border-white/6 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono-tabular text-[#7E7091]"
          >
            <div className="flex flex-wrap items-center gap-5">
              {(
                [
                  { id: 'privacy', label: 'privacy policy' },
                  { id: 'terms', label: 'terms of use' },
                  { id: 'accessibility', label: 'accessibility' },
                  { id: 'contact', label: 'contact' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateLegal(item.id)}
                  className="hover:text-[#D4B8FA] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span>static site · no analytics cookies</span>
          </nav>
        )}
      </div>
    </footer>
  );
};
