/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { COMPLETED_EVENTS, CompletedEvent } from './data/sbgData';
import { SiteHeader } from './components/SiteHeader';
import { CommandPalette } from './components/CommandPalette';
import { ComputerRoomLanding } from './components/ComputerRoomLanding';
import { DeskLaptopSequence } from './components/DeskLaptopSequence';
import { NotFoundView } from './components/NotFoundView';
import type { LegalPageId } from './components/LegalPageView';
import { AboutSection } from './components/sections/AboutSection';
import { EventsSection, formatEventTitle } from './components/sections/EventsSection';
import { TeamSection } from './components/sections/TeamSection';
import { IdeaSection } from './components/sections/IdeaSection';
import { CommunitySection } from './components/sections/CommunitySection';
import { FindUsFooter } from './components/sections/FindUsFooter';

const SecretRoomView = lazy(() =>
  import('./components/SecretRoomView').then((mod) => ({ default: mod.SecretRoomView })),
);
const LegalPageView = lazy(() =>
  import('./components/LegalPageView').then((mod) => ({ default: mod.LegalPageView })),
);
const EventDetailView = lazy(() =>
  import('./components/sections/EventDetailView').then((mod) => ({ default: mod.EventDetailView })),
);

const SITE_TITLE = 'AWS Student Builder Group — KITW';
const SECTION_TITLES: Record<string, string> = {
  about: 'About — AWS Student Builder Group, KITW',
  events: 'Events — AWS Student Builder Group, KITW',
  team: 'Team — AWS Student Builder Group, KITW',
  ideas: 'Share an Idea — AWS Student Builder Group, KITW',
  community: 'Community — AWS Student Builder Group, KITW',
  'find-us': 'Find Us — AWS Student Builder Group, KITW',
};
const LEGAL_TITLES: Record<LegalPageId, string> = {
  privacy: 'Privacy Policy — AWS SBG KITW',
  terms: 'Terms of Use — AWS SBG KITW',
  accessibility: 'Accessibility Statement — AWS SBG KITW',
  contact: 'Contact — AWS SBG KITW',
};

const SubViewFallback = () => (
  <div
    role="status"
    aria-live="polite"
    className="min-h-[75svh] bg-[#080808] text-[#9F91B2] pt-28 pb-20 px-5 sm:px-8 border-b border-white/10 font-mono-tabular text-xs"
  >
    <div className="mx-auto max-w-5xl">loading view...</div>
  </div>
);

const TRACKED_SECTIONS = ['about', 'events', 'team', 'ideas', 'community', 'find-us'] as const;
const LEGAL_PAGES: readonly LegalPageId[] = ['privacy', 'terms', 'accessibility', 'contact'];

type ResolvedRoute =
  | { kind: 'home' }
  | { kind: 'section'; sectionId: string }
  | { kind: 'event'; eventId: CompletedEvent['id'] }
  | { kind: 'secret' }
  | { kind: 'legal'; page: LegalPageId }
  | { kind: 'not-found'; missingPath: string };

function getRouteKey(route: ResolvedRoute): string {
  switch (route.kind) {
    case 'home':
      return 'home';
    case 'section':
      return `section:${route.sectionId}`;
    case 'event':
      return `event:${route.eventId}`;
    case 'secret':
      return 'secret';
    case 'legal':
      return `legal:${route.page}`;
    case 'not-found':
      return `not-found:${route.missingPath}`;
  }
}

function pushUrlIfChanged(target: string) {
  const current = `${window.location.pathname}${window.location.hash}`;
  if (current !== target) {
    window.history.pushState(null, '', target);
  }
}

function resolveRoute(): ResolvedRoute {
  if (typeof window === 'undefined') return { kind: 'home' };

  const pathname = window.location.pathname;
  // Support clean single-segment legal/secret pathnames too, else invalid non-root path -> 404
  if (pathname && pathname !== '/' && pathname !== '/index.html') {
    const cleanPath = pathname.replace(/\/+$/, '').toLowerCase();
    if (cleanPath === '/secret') return { kind: 'secret' };
    const legalMatch = cleanPath.slice(1) as LegalPageId;
    if (LEGAL_PAGES.includes(legalMatch)) {
      return { kind: 'legal', page: legalMatch };
    }
    return { kind: 'not-found', missingPath: pathname };
  }

  const hash = window.location.hash;
  if (!hash || hash === '#' || hash === '#/') {
    return { kind: 'home' };
  }

  if (hash.startsWith('#/events/')) {
    const slug = hash.replace('#/events/', '').replace(/\/+$/, '') as CompletedEvent['id'];
    if (COMPLETED_EVENTS.some((ev) => ev.id === slug)) {
      return { kind: 'event', eventId: slug };
    }
    return { kind: 'not-found', missingPath: hash };
  }

  if (hash === '#/secret' || hash === '#secret') {
    return { kind: 'secret' };
  }

  if (hash.startsWith('#/')) {
    const slug = hash.replace('#/', '').replace(/\/+$/, '').toLowerCase() as LegalPageId;
    if (LEGAL_PAGES.includes(slug)) {
      return { kind: 'legal', page: slug };
    }
    return { kind: 'not-found', missingPath: hash };
  }

  const sectionId = hash.replace(/^#/, '');
  if ((TRACKED_SECTIONS as readonly string[]).includes(sectionId)) {
    return { kind: 'section', sectionId };
  }

  return { kind: 'not-found', missingPath: hash };
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function App() {
  const initialRoute = resolveRoute();

  const [route, setRoute] = useState<ResolvedRoute>(initialRoute);
  const [enteredWorkspace, setEnteredWorkspace] = useState<boolean>(
    () => initialRoute.kind !== 'home',
  );
  const [activeSection, setActiveSection] = useState<string>(
    initialRoute.kind === 'section' ? initialRoute.sectionId : 'about',
  );
  const [showSequence, setShowSequence] = useState<boolean>(
    () => initialRoute.kind === 'home' && !prefersReducedMotion(),
  );
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const lastSyncedKeyRef = useRef<string>(getRouteKey(initialRoute));

  // Global Cmd/Ctrl+K shortcut once inside the workspace
  useEffect(() => {
    if (!enteredWorkspace || route.kind === 'not-found') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enteredWorkspace, route.kind]);

  // Sync browser back/forward and hash deep links
  useEffect(() => {
    const syncRoute = () => {
      const next = resolveRoute();
      const nextKey = getRouteKey(next);
      // Modern browsers fire both popstate and hashchange for hash navigation;
      // skip duplicate work when both events report the exact same destination.
      if (nextKey === lastSyncedKeyRef.current) {
        return;
      }
      lastSyncedKeyRef.current = nextKey;

      setPaletteOpen(false);
      setRoute(next);

      if (next.kind === 'home') {
        setEnteredWorkspace(false);
        setShowSequence(!prefersReducedMotion());
        setActiveSection('about');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      setEnteredWorkspace(true);
      if (next.kind !== 'section') {
        setShowSequence(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        setShowSequence(false);
        setActiveSection(next.sectionId);
        window.setTimeout(() => {
          document
            .getElementById(next.sectionId)
            ?.scrollIntoView({ behavior: 'auto', block: 'start' });
        }, 40);
      }
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Track active section while scrolling the main website
  useEffect(() => {
    if (!enteredWorkspace) return;
    if (route.kind === 'event') {
      setActiveSection('events');
      return;
    }
    if (route.kind === 'secret' || route.kind === 'legal' || route.kind === 'not-found') {
      setActiveSection('');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0 },
    );

    const elements = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [enteredWorkspace, route.kind, showSequence]);

  // Keep document.title synced across routes, sections, and browser history navigation
  useEffect(() => {
    if (route.kind === 'not-found') {
      document.title = 'Page Not Found (404) — AWS SBG KITW';
      return;
    }
    if (!enteredWorkspace) {
      document.title = SITE_TITLE;
      return;
    }
    if (route.kind === 'event') {
      const ev = COMPLETED_EVENTS.find((item) => item.id === route.eventId);
      document.title = ev
        ? `${formatEventTitle(ev.title)} — AWS SBG KITW`
        : `Event — AWS SBG KITW`;
      return;
    }
    if (route.kind === 'secret') {
      document.title = 'The Quiet Builder Room — AWS SBG KITW';
      return;
    }
    if (route.kind === 'legal') {
      document.title = LEGAL_TITLES[route.page];
      return;
    }
    if (route.kind === 'section') {
      document.title = SECTION_TITLES[route.sectionId] ?? SITE_TITLE;
      return;
    }
    document.title = SECTION_TITLES[activeSection] ?? SITE_TITLE;
  }, [enteredWorkspace, route, activeSection]);

  const handleEnterWorkspace = useCallback(() => {
    const next: ResolvedRoute = { kind: 'home' };
    lastSyncedKeyRef.current = getRouteKey(next);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(!prefersReducedMotion());
    setActiveSection('about');
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      pushUrlIfChanged('/');
    } else if (window.location.hash !== '') {
      window.history.replaceState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const doScroll = () => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      };

      const onSubView =
        route.kind === 'event' ||
        route.kind === 'secret' ||
        route.kind === 'legal' ||
        route.kind === 'not-found';

      const next: ResolvedRoute = { kind: 'section', sectionId };
      lastSyncedKeyRef.current = getRouteKey(next);

      if (onSubView) {
        setPaletteOpen(false);
        setRoute(next);
        setEnteredWorkspace(true);
        setShowSequence(false);
        setActiveSection(sectionId);
        pushUrlIfChanged(`/#${sectionId}`);
        window.requestAnimationFrame(() => {
          window.setTimeout(doScroll, 40);
        });
        return;
      }

      setActiveSection(sectionId);
      if (`${window.location.pathname}${window.location.hash}` !== `/#${sectionId}`) {
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
      doScroll();
    },
    [route.kind],
  );

  const handleSkipToWebsite = useCallback(() => {
    scrollToSection('about');
  }, [scrollToSection]);

  const handleLogoClick = useCallback(() => {
    const next: ResolvedRoute = { kind: 'home' };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(false);
    setShowSequence(!prefersReducedMotion());
    setActiveSection('about');
    pushUrlIfChanged('/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectEvent = useCallback((eventId: CompletedEvent['id']) => {
    const next: ResolvedRoute = { kind: 'event', eventId };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(false);
    pushUrlIfChanged(`/#/events/${eventId}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackFromEvent = useCallback(() => {
    const next: ResolvedRoute = { kind: 'section', sectionId: 'events' };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(false);
    setActiveSection('events');
    pushUrlIfChanged('/#events');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        document.getElementById('events')?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 30);
    });
  }, []);

  const handleOpenSecretRoom = useCallback(() => {
    const next: ResolvedRoute = { kind: 'secret' };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(false);
    pushUrlIfChanged('/#/secret');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateLegal = useCallback((page: LegalPageId) => {
    const next: ResolvedRoute = { kind: 'legal', page };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(false);
    pushUrlIfChanged(`/#/${page}`);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenMainWebsite = useCallback(() => {
    const next: ResolvedRoute = { kind: 'section', sectionId: 'about' };
    lastSyncedKeyRef.current = getRouteKey(next);
    setPaletteOpen(false);
    setRoute(next);
    setEnteredWorkspace(true);
    setShowSequence(false);
    setActiveSection('about');
    pushUrlIfChanged('/#about');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Custom pixel-art 404 page for invalid routes
  if (route.kind === 'not-found') {
    return (
      <NotFoundView
        missingPath={route.missingPath}
        onReturnHome={handleLogoClick}
        onOpenMainWebsite={handleOpenMainWebsite}
      />
    );
  }

  // Approved Computer Room landing page — preserved untouched
  if (!enteredWorkspace) {
    return (
      <main className="min-h-screen bg-[#0B0613] text-[#F5F2FA]">
        <ComputerRoomLanding onEnter={handleEnterWorkspace} />
      </main>
    );
  }

  const selectedEvent =
    route.kind === 'event'
      ? COMPLETED_EVENTS.find((ev) => ev.id === route.eventId) ?? null
      : null;

  const isSubView = Boolean(selectedEvent) || route.kind === 'secret' || route.kind === 'legal';

  return (
    <div className="min-h-screen bg-[#0B0613] text-[#F5F2FA]">
      <SiteHeader
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onLogoClick={handleLogoClick}
        onOpenPalette={() => setPaletteOpen(true)}
        solid={isSubView}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigateSection={scrollToSection}
        onSelectEvent={handleSelectEvent}
        onReturnToRoom={handleLogoClick}
        onOpenSecretRoom={handleOpenSecretRoom}
      />

      {selectedEvent ? (
        <main>
          <Suspense fallback={<SubViewFallback />}>
            <EventDetailView
              event={selectedEvent}
              onBack={handleBackFromEvent}
              onNavigateEvent={handleSelectEvent}
              allEvents={COMPLETED_EVENTS}
            />
          </Suspense>
          <FindUsFooter onNavigate={scrollToSection} onNavigateLegal={handleNavigateLegal} />
        </main>
      ) : route.kind === 'secret' ? (
        <main>
          <Suspense fallback={<SubViewFallback />}>
            <SecretRoomView
              onBack={handleOpenMainWebsite}
              onReturnHome={handleLogoClick}
            />
          </Suspense>
          <FindUsFooter onNavigate={scrollToSection} onNavigateLegal={handleNavigateLegal} />
        </main>
      ) : route.kind === 'legal' ? (
        <main>
          <Suspense fallback={<SubViewFallback />}>
            <LegalPageView
              page={route.page}
              onBack={handleOpenMainWebsite}
              onNavigateLegal={handleNavigateLegal}
            />
          </Suspense>
          <FindUsFooter onNavigate={scrollToSection} onNavigateLegal={handleNavigateLegal} />
        </main>
      ) : (
        <main>
          {showSequence && (
            <DeskLaptopSequence
              onSkipToWebsite={handleSkipToWebsite}
              onOpenSecretRoom={handleOpenSecretRoom}
            />
          )}
          <div className={showSequence ? '' : 'pt-16'}>
            <AboutSection />
            <EventsSection onSelectEvent={handleSelectEvent} />
            <TeamSection />
            <IdeaSection />
            <CommunitySection />
            <FindUsFooter onNavigate={scrollToSection} onNavigateLegal={handleNavigateLegal} />
          </div>
        </main>
      )}
    </div>
  );
}
