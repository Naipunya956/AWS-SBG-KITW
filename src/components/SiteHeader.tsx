import React, { useEffect, useState } from 'react';
import { Command, Menu, Terminal, X } from 'lucide-react';
import { SbgPixelMark } from './SbgPixelMark';

interface SiteHeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onLogoClick: () => void;
  onOpenPalette?: () => void;
  solid?: boolean;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'events', label: 'Events' },
  { id: 'team', label: 'Team' },
  { id: 'ideas', label: 'Ideas' },
  { id: 'find-us', label: 'Location' },
] as const;

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  activeSection,
  onNavigate,
  onLogoClick,
  onOpenPalette,
  solid = false,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const showOpaqueBar = solid || scrolled || menuOpen;

  const handleNav = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        showOpaqueBar
          ? 'bg-[#080808]/96 border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Zone 1: Brand identifier */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onLogoClick();
          }}
          className="inline-flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
        >
          <SbgPixelMark className="w-5 h-5" />
          <span className="font-mono-tabular text-xs font-semibold tracking-[0.06em] text-[#FFFFFF]">
            aws-sbg
          </span>
        </button>

        {/* Zone 2: Minimal navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-xs font-mono-tabular whitespace-nowrap shrink-0 cursor-pointer transition-colors relative py-1 ${
                  isActive ? 'text-[#FFFFFF]' : 'text-[#9F91B2] hover:text-[#FFFFFF]'
                }`}
              >
                {item.label.toLowerCase()}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#7626B8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Optional command palette shortcut + Join link */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onOpenPalette && (
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono-tabular text-[#A99CBE] hover:text-[#FFFFFF] border border-white/15 hover:border-white/30 transition-colors cursor-pointer"
            >
              <Command className="w-3 h-3" aria-hidden="true" />
              <span>K</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleNav('community')}
            className="hidden md:inline-flex items-center px-3.5 py-1 text-xs font-mono-tabular whitespace-nowrap shrink-0 bg-[#7626B8] text-[#FFFFFF] hover:bg-[#8B33D4] transition-colors cursor-pointer"
          >
            join
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#FFFFFF] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#080808] px-5 py-4"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left py-2.5 text-sm font-mono-tabular border-b border-white/8 cursor-pointer transition-colors ${
                  activeSection === item.id ? 'text-[#C9A8F5]' : 'text-[#CFC6DC]'
                }`}
              >
                {item.label.toLowerCase()}
              </button>
            ))}
            {onOpenPalette && (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenPalette();
                }}
                className="flex items-center justify-between py-2.5 text-sm font-mono-tabular border-b border-white/8 text-[#CFC6DC] hover:text-[#FFFFFF] cursor-pointer transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#9D71F9]" aria-hidden="true" />
                  <span>terminal / commands</span>
                </span>
                <span className="text-[11px] text-[#8E80A1]" aria-hidden="true">
                  open
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleNav('community')}
              className="mt-4 w-full py-2.5 text-center text-xs font-mono-tabular bg-[#7626B8] text-[#FFFFFF] cursor-pointer"
            >
              join community
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
