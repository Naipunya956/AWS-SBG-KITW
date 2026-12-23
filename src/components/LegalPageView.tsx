import React from 'react';
import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { CLUB_INFO } from '../data/sbgData';

export type LegalPageId = 'privacy' | 'terms' | 'accessibility' | 'contact';

interface LegalPageViewProps {
  page: LegalPageId;
  onBack: () => void;
  onNavigateLegal: (page: LegalPageId) => void;
}

const LEGAL_TABS: { id: LegalPageId; label: string }[] = [
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Use' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'contact', label: 'Contact' },
];

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  page,
  onBack,
  onNavigateLegal,
}) => {
  const discordUrl =
    CLUB_INFO.socialLinks.find((s) => s.label === 'Discord')?.url ??
    CLUB_INFO.officialJoinUrl ??
    null;
  const linkedinUrl =
    CLUB_INFO.socialLinks.find((s) => s.label === 'LinkedIn')?.url ?? null;

  return (
    <section
      aria-labelledby="legal-page-heading"
      className="min-h-[75svh] bg-[#080808] text-[#F4F0F5] pt-24 pb-20 px-5 sm:px-8 border-b border-white/10"
    >
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-mono-tabular text-[#D4B8FA] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>back to website</span>
          </button>

          <nav aria-label="Website information pages" className="flex flex-wrap gap-2">
            {LEGAL_TABS.map((tab) => {
              const active = tab.id === page;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigateLegal(tab.id)}
                  className={`px-3 py-1 text-[11px] font-mono-tabular border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#7626B8] border-[#7626B8] text-white'
                      : 'border-white/12 text-[#9F91B2] hover:text-white hover:border-white/30'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* =================== PRIVACY POLICY =================== */}
        {page === 'privacy' && (
          <article className="mt-10 space-y-8">
            <header>
              <p className="text-xs font-mono-tabular text-[#9D71F9]">
                website information · privacy
              </p>
              <h1
                id="legal-page-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white"
              >
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[#C4B9D3]">
                This notice reflects the actual technical implementation of the AWS Student
                Builder Group (KITW) website as currently built.
              </p>
            </header>

            <div className="space-y-6 text-sm leading-[1.75] text-[#D1C7DF]">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  1. Data collected directly by this website
                </h2>
                <p>
                  This website runs as a static client-side application. It does not operate a
                  user-account system, database, login flow, or backend form processor, and it
                  does not set application analytics or advertising cookies.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  2. How the “Share an Idea” terminal works
                </h2>
                <p>
                  When you enter a name, email address, and idea in the Share an Idea section,
                  basic validation happens strictly inside your browser. Submitting the form
                  does not upload data to a server — instead, it opens your device&apos;s
                  default email application via a{' '}
                  <code className="font-mono-tabular text-xs text-[#D4B8FA]">mailto:</code>{' '}
                  link (up to 1,200 characters for the idea field) addressed to{' '}
                  {CLUB_INFO.contactEmail}. Clicking &ldquo;copy draft&rdquo; uses your
                  browser&apos;s clipboard API locally. Any email you choose to send is then
                  handled by your email provider and the club&apos;s inbox.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  3. Third-party services and external requests
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Google Fonts:</strong> The site loads font stylesheets and font
                    files from <code className="font-mono-tabular text-xs">fonts.googleapis.com</code>{' '}
                    and <code className="font-mono-tabular text-xs">fonts.gstatic.com</code>.
                    When your browser fetches these fonts, Google may receive standard network
                    metadata such as your IP address and browser user-agent.
                  </li>
                  <li>
                    <strong>Location map:</strong> The location map is rendered locally as
                    vector SVG graphics bundled with the website. It does not call an external
                    map tile server or tracking API.
                  </li>
                  <li>
                    <strong>External community links:</strong> Links to Discord, LinkedIn, and
                    AWS Community open external platforms governed by their own privacy
                    policies and terms.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  4. Hosting logs and items pending confirmation
                </h2>
                <p className="text-[#E6DFF0]">
                  Depending on where this site is deployed, the hosting provider may record
                  standard technical access logs (such as IP address, timestamp, and requested
                  URL) for security and reliability. Details regarding hosting-provider log
                  retention and any formal college-level privacy requirements should be
                  confirmed by the AWS Student Builder Group team and Kakatiya Institute of
                  Technology and Science for Women.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  5. Privacy questions
                </h2>
                <p>
                  For questions about information sent to the club or this website, contact{' '}
                  <a
                    href={`mailto:${CLUB_INFO.contactEmail}`}
                    className="text-[#D4B8FA] underline underline-offset-4 hover:text-white"
                  >
                    {CLUB_INFO.contactEmail}
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        )}

        {/* =================== TERMS OF USE =================== */}
        {page === 'terms' && (
          <article className="mt-10 space-y-8">
            <header>
              <p className="text-xs font-mono-tabular text-[#9D71F9]">
                website information · terms
              </p>
              <h1
                id="legal-page-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white"
              >
                Terms of Use
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[#C4B9D3]">
                Basic guidelines for browsing and using the AWS Student Builder Group (KITW)
                community website.
              </p>
            </header>

            <div className="space-y-6 text-sm leading-[1.75] text-[#D1C7DF]">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  1. Acceptable use
                </h2>
                <p>
                  Please use this website respectfully and only for lawful purposes related to
                  learning about the student community, its events, and contacting the team. Do
                  not attempt to disrupt the site or misuse contact channels.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  2. Event information may change
                </h2>
                <p>
                  Schedules, dates, venues, entry pass details, dress codes, and activities
                  listed on this website are shared for informational purposes and may be
                  updated or changed by the organizers. Always confirm final event details
                  through the official club email or Discord community.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  3. External links
                </h2>
                <p>
                  This site links to external services including Discord, LinkedIn, and the
                  AWS Community site. Those platforms are operated independently and governed
                  by their own terms and community guidelines.
                </p>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  4. Pending institutional confirmation
                </h2>
                <p className="text-[#E6DFF0]">
                  Any formal college branding permissions, trademark guidance (including
                  references to AWS Student Builder Group), or additional campus policies
                  should be confirmed directly by the club leads and Kakatiya Institute of
                  Technology and Science for Women.
                </p>
              </section>
            </div>
          </article>
        )}

        {/* =================== ACCESSIBILITY =================== */}
        {page === 'accessibility' && (
          <article className="mt-10 space-y-8">
            <header>
              <p className="text-xs font-mono-tabular text-[#9D71F9]">
                website information · accessibility
              </p>
              <h1
                id="legal-page-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white"
              >
                Accessibility Statement
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[#C4B9D3]">
                An honest summary of the accessibility features currently implemented on this
                website.
              </p>
            </header>

            <div className="space-y-6 text-sm leading-[1.75] text-[#D1C7DF]">
              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  What is currently implemented
                </h2>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Keyboard navigation:</strong> Interactive controls, header links,
                    the command palette (<code className="font-mono-tabular text-xs">⌘K</code> /{' '}
                    <code className="font-mono-tabular text-xs">Ctrl+K</code>), desk object
                    popups, and dialogs respond to keyboard focus, Enter, arrow keys where
                    applicable, and <code className="font-mono-tabular text-xs">Escape</code>{' '}
                    to close.
                  </li>
                  <li>
                    <strong>Visible focus outlines:</strong> Focused controls display a violet
                    outline using <code className="font-mono-tabular text-xs">:focus-visible</code>.
                  </li>
                  <li>
                    <strong>Readable dark contrast:</strong> Primary text uses light off-white
                    and white tones on dark black and deep plum backgrounds.
                  </li>
                  <li>
                    <strong>Responsive layouts:</strong> Sections adapt across mobile,
                    tablet, and desktop screen widths with a mobile navigation menu.
                  </li>
                  <li>
                    <strong>Reduced-motion support:</strong> When your operating system or
                    browser prefers reduced motion (<code className="font-mono-tabular text-xs">prefers-reduced-motion: reduce</code>),
                    the scroll-driven camera sequence is skipped automatically, boot delays
                    are bypassed, and decorative CSS animations are disabled.
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h2 className="text-base font-semibold text-white">
                  Known limitations &amp; feedback
                </h2>
                <p>
                  This site has not undergone a formal third-party accessibility audit and
                  does not claim formal WCAG certification. Small decorative screen previews
                  inside the pixel-art workstation illustration are marked hidden from
                  assistive technology so screen readers focus on the real website content. If
                  you encounter an accessibility barrier, please email{' '}
                  <a
                    href={`mailto:${CLUB_INFO.contactEmail}`}
                    className="text-[#D4B8FA] underline underline-offset-4 hover:text-white"
                  >
                    {CLUB_INFO.contactEmail}
                  </a>
                  .
                </p>
              </section>
            </div>
          </article>
        )}

        {/* =================== CONTACT INFORMATION =================== */}
        {page === 'contact' && (
          <article className="mt-10 space-y-8">
            <header>
              <p className="text-xs font-mono-tabular text-[#9D71F9]">
                website information · contact
              </p>
              <h1
                id="legal-page-heading"
                className="mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-white"
              >
                Contact Information
              </h1>
              <p className="mt-3 text-sm leading-[1.7] text-[#C4B9D3]">
                Verified channels for reaching the AWS Student Builder Group at KITW.
              </p>
            </header>

            <dl className="divide-y divide-white/10 border-y border-white/10 font-mono-tabular text-xs sm:text-sm">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2">
                <dt className="text-[#8E80A1]">email</dt>
                <dd>
                  <a
                    href={`mailto:${CLUB_INFO.contactEmail}`}
                    className="inline-flex items-center gap-2 text-[#D4B8FA] hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{CLUB_INFO.contactEmail}</span>
                  </a>
                </dd>
              </div>
              {discordUrl && (
                <div className="py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2">
                  <dt className="text-[#8E80A1]">discord</dt>
                  <dd>
                    <a
                      href={discordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#D4B8FA] hover:text-white transition-colors break-all"
                    >
                      <span>{discordUrl}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              )}
              {linkedinUrl && (
                <div className="py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2">
                  <dt className="text-[#8E80A1]">linkedin</dt>
                  <dd>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#D4B8FA] hover:text-white transition-colors break-all"
                    >
                      <span>{linkedinUrl}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              )}
              <div className="py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2">
                <dt className="text-[#8E80A1]">institution</dt>
                <dd className="text-[#F4F0F5] font-sans text-sm">
                  {CLUB_INFO.college}
                </dd>
              </div>
              <div className="py-4 grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-2">
                <dt className="text-[#8E80A1]">location</dt>
                <dd className="text-[#F4F0F5] font-sans text-sm">
                  Nizamabad, Telangana, India
                </dd>
              </div>
            </dl>
          </article>
        )}
      </div>
    </section>
  );
};
