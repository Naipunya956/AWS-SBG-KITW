import React, { useState } from 'react';
import { Check, Copy, CornerDownLeft } from 'lucide-react';
import { CLUB_INFO } from '../../data/sbgData';

const MAX_NAME_LENGTH = 80;
const MAX_EMAIL_LENGTH = 120;
const MAX_IDEA_LENGTH = 1200;

export const IdeaSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'opened' | 'copied'>('idle');

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedIdea = idea.trim();

  const buildDraftText = () =>
    [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      '',
      'Idea:',
      trimmedIdea,
      '',
      '— Sent from the AWS Student Builder Group (KITW) website',
    ].join('\n');

  const validate = (): string | null => {
    if (!trimmedName) return 'Name is required.';
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return 'Enter a valid email address.';
    }
    if (trimmedIdea.length < 10) {
      return 'Include at least 10 characters describing your idea.';
    }
    if (idea.length > MAX_IDEA_LENGTH) {
      return `Keep your idea under ${MAX_IDEA_LENGTH} characters so the email draft opens cleanly.`;
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setStatus('idle');
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`[AWS SBG Idea] ${trimmedName}`);
    const body = encodeURIComponent(buildDraftText());
    window.location.href = `mailto:${CLUB_INFO.contactEmail}?subject=${subject}&body=${body}`;
    setStatus('opened');
  };

  const handleCopyDraft = async () => {
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      setStatus('idle');
      return;
    }

    setError(null);
    try {
      await navigator.clipboard.writeText(
        `To: ${CLUB_INFO.contactEmail}\nSubject: [AWS SBG Idea] ${trimmedName}\n\n${buildDraftText()}`,
      );
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 3000);
    } catch {
      setError(`Copy failed. Email ${CLUB_INFO.contactEmail} directly.`);
    }
  };

  return (
    <section
      id="ideas"
      aria-labelledby="ideas-heading"
      className="bg-[#190B2B] text-[#F4F0F5] py-24 sm:py-28 scroll-mt-14 border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left prompt context */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono-tabular text-[#B9A4D6]">
              submission terminal · 04
            </p>
            <h2
              id="ideas-heading"
              className="mt-3 font-sans text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#FFFFFF]"
            >
              Share an idea
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#C4B9D3] max-w-md">
              Propose a workshop, study session, or student build. Nothing is stored on this
              site — submitting opens your email app with a draft addressed to the team.
            </p>
            <p className="mt-6 text-xs font-mono-tabular text-[#9F91B2]">
              destination:{' '}
              <a
                href={`mailto:${CLUB_INFO.contactEmail}`}
                className="text-[#FFFFFF] underline underline-offset-4 decoration-white/25 hover:decoration-[#9D71F9] transition-colors"
              >
                {CLUB_INFO.contactEmail}
              </a>
            </p>
          </div>

          {/* Right minimal interactive terminal form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#080808] border border-white/15"
            >
              <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[11px] font-mono-tabular text-[#8E80A1]">
                <span>sbg submit --idea</span>
                <span>mailto</span>
              </div>

              <div className="p-6 sm:p-8 space-y-6 font-mono-tabular text-xs sm:text-[13px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="idea-name"
                      className="block text-[#B9A4D6] mb-2"
                    >
                      <span className="text-[#7626B8] mr-1.5">&gt;</span>name
                    </label>
                    <input
                      id="idea-name"
                      type="text"
                      maxLength={MAX_NAME_LENGTH}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Your name"
                      autoComplete="name"
                      className="w-full bg-[#11081E] border border-white/12 focus:border-[#7626B8] px-3.5 py-2.5 text-sm font-sans text-[#FFFFFF] placeholder:text-[#6E6080] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="idea-email"
                      className="block text-[#B9A4D6] mb-2"
                    >
                      <span className="text-[#7626B8] mr-1.5">&gt;</span>email
                    </label>
                    <input
                      id="idea-email"
                      type="email"
                      maxLength={MAX_EMAIL_LENGTH}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@example.com"
                      autoComplete="email"
                      className="w-full bg-[#11081E] border border-white/12 focus:border-[#7626B8] px-3.5 py-2.5 text-sm font-sans text-[#FFFFFF] placeholder:text-[#6E6080] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <label
                      htmlFor="idea-text"
                      className="block text-[#B9A4D6]"
                    >
                      <span className="text-[#7626B8] mr-1.5">&gt;</span>your idea
                    </label>
                    <span
                      aria-live="polite"
                      className={`text-[11px] font-mono-tabular ${
                        idea.length >= MAX_IDEA_LENGTH
                          ? 'text-[#FD982D]'
                          : idea.length >= MAX_IDEA_LENGTH - 100
                            ? 'text-[#D4B8FA]'
                            : 'text-[#7E7091]'
                      }`}
                    >
                      {idea.length}/{MAX_IDEA_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="idea-text"
                    rows={4}
                    maxLength={MAX_IDEA_LENGTH}
                    aria-describedby="idea-length-hint"
                    value={idea}
                    onChange={(e) => {
                      setIdea(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Describe the session, topic, or project idea..."
                    className="w-full bg-[#11081E] border border-white/12 focus:border-[#7626B8] px-3.5 py-2.5 text-sm font-sans leading-relaxed text-[#FFFFFF] placeholder:text-[#6E6080] outline-none resize-y transition-colors"
                  />
                  <p id="idea-length-hint" className="mt-2 text-[11px] font-sans text-[#8E80A1]">
                    {idea.length >= MAX_IDEA_LENGTH
                      ? 'Limit reached (1,200 characters) to help email drafts open cleanly. If your email app truncates long drafts, use copy draft below.'
                      : `Up to ${MAX_IDEA_LENGTH.toLocaleString()} characters. Sent through your email client — nothing is stored here.`}
                  </p>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#FCA5A5]">
                    error: {error}
                  </p>
                )}

                {status === 'opened' && (
                  <p role="status" className="text-xs text-[#D4B8FA] inline-flex items-center gap-2">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Email draft opened for {CLUB_INFO.contactEmail}.</span>
                  </p>
                )}

                {status === 'copied' && (
                  <p role="status" className="text-xs text-[#D4B8FA] inline-flex items-center gap-2">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Draft copied to clipboard.</span>
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7626B8] text-[#FFFFFF] text-xs hover:bg-[#8B33D4] transition-colors cursor-pointer"
                  >
                    <span>open email draft</span>
                    <CornerDownLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs text-[#CFC6DC] hover:text-[#FFFFFF] border border-white/15 hover:border-white/35 transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>copy draft</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
