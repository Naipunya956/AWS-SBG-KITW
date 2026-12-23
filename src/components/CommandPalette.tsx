import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Home,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { CLUB_INFO, COMPLETED_EVENTS, CompletedEvent } from '../data/sbgData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onSelectEvent: (eventId: CompletedEvent['id']) => void;
  onReturnToRoom: () => void;
  onOpenSecretRoom?: () => void;
}

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Archive' | 'Actions' | 'Commands';
  label: string;
  meta: string;
  action: () => void;
  icon: 'nav' | 'event' | 'copy' | 'home' | 'term' | 'secret';
}

interface TerminalEntry {
  cmd: string;
  output: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigateSection,
  onSelectEvent,
  onReturnToRoom,
  onOpenSecretRoom,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [terminalLog, setTerminalLog] = useState<TerminalEntry[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const pushLog = useCallback((cmd: string, output: string) => {
    setTerminalLog((prev) => [...prev.slice(-4), { cmd, output }]);
  }, []);

  const runTerminalCommand = useCallback(
    (raw: string): boolean => {
      const cmd = raw.trim().toLowerCase().replace(/^\/+/, '');
      if (!cmd) return false;

      switch (cmd) {
        case 'help':
          pushLog(
            'help',
            'commands: help · whoami · coffee · about · events · team · secret · clear',
          );
          setQuery('');
          return true;
        case 'whoami':
          pushLog(
            'whoami',
            'student builder @ AWS SBG — Kakatiya Institute of Technology and Science for Women, Nizamabad.',
          );
          setQuery('');
          return true;
        case 'coffee':
          pushLog(
            'coffee',
            'brewing a quiet cup for late-night cloud builds. remember to hydrate between lab steps.',
          );
          setQuery('');
          return true;
        case 'clear':
          setTerminalLog([]);
          setQuery('');
          return true;
        case 'about':
          onNavigateSection('about');
          onClose();
          return true;
        case 'events':
          onNavigateSection('events');
          onClose();
          return true;
        case 'team':
          onNavigateSection('team');
          onClose();
          return true;
        case 'secret':
        case 'room':
        case 'memory':
          if (onOpenSecretRoom) {
            onOpenSecretRoom();
            onClose();
            return true;
          }
          pushLog(cmd, 'hidden room is temporarily unavailable.');
          setQuery('');
          return true;
        default:
          return false;
      }
    },
    [pushLog, onNavigateSection, onClose, onOpenSecretRoom],
  );

  const items = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About / System Info',
        meta: '#about',
        action: () => onNavigateSection('about'),
        icon: 'nav',
      },
      {
        id: 'nav-events',
        group: 'Navigation',
        label: 'Events Archive',
        meta: '#events',
        action: () => onNavigateSection('events'),
        icon: 'nav',
      },
      {
        id: 'nav-team',
        group: 'Navigation',
        label: 'Team Directory',
        meta: '#team',
        action: () => onNavigateSection('team'),
        icon: 'nav',
      },
      {
        id: 'nav-ideas',
        group: 'Navigation',
        label: 'Idea Submission Terminal',
        meta: '#ideas',
        action: () => onNavigateSection('ideas'),
        icon: 'nav',
      },
      {
        id: 'nav-community',
        group: 'Navigation',
        label: 'Community Connection',
        meta: '#community',
        action: () => onNavigateSection('community'),
        icon: 'nav',
      },
      {
        id: 'nav-location',
        group: 'Navigation',
        label: 'System Location',
        meta: '#find-us',
        action: () => onNavigateSection('find-us'),
        icon: 'nav',
      },
    ];

    const eventItems: CommandItem[] = COMPLETED_EVENTS.map((ev, idx) => ({
      id: `event-${ev.id}`,
      group: 'Archive',
      label: ev.title
        .split(' ')
        .map((w) =>
          w === 'AWS' ? 'AWS' : w === 'SIMULEARN' ? 'SimuLearn' : w[0] + w.slice(1).toLowerCase(),
        )
        .join(' '),
      meta: ev.dateInfo ?? `0${idx + 1} · Completed`,
      action: () => onSelectEvent(ev.id),
      icon: 'event',
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Email copied to clipboard' : 'Copy club email',
        meta: CLUB_INFO.contactEmail,
        action: async () => {
          try {
            await navigator.clipboard.writeText(CLUB_INFO.contactEmail);
            setCopiedEmail(true);
            window.setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${CLUB_INFO.contactEmail}`;
          }
        },
        icon: 'copy',
      },
      {
        id: 'action-room',
        group: 'Actions',
        label: 'Return to landing room',
        meta: 'exit',
        action: onReturnToRoom,
        icon: 'home',
      },
    ];

    const commandItems: CommandItem[] = [
      {
        id: 'cmd-help',
        group: 'Commands',
        label: 'help',
        meta: 'list terminal commands',
        action: () => runTerminalCommand('help'),
        icon: 'term',
      },
      {
        id: 'cmd-whoami',
        group: 'Commands',
        label: 'whoami',
        meta: 'builder identity',
        action: () => runTerminalCommand('whoami'),
        icon: 'term',
      },
      {
        id: 'cmd-coffee',
        group: 'Commands',
        label: 'coffee',
        meta: 'late-night fuel',
        action: () => runTerminalCommand('coffee'),
        icon: 'term',
      },
      {
        id: 'cmd-clear',
        group: 'Commands',
        label: 'clear',
        meta: 'clear output log',
        action: () => runTerminalCommand('clear'),
        icon: 'term',
      },
      {
        id: 'cmd-secret',
        group: 'Commands',
        label: 'secret',
        meta: 'hidden memory room',
        action: () => runTerminalCommand('secret'),
        icon: 'secret',
      },
    ];

    return [...navItems, ...eventItems, ...actionItems, ...commandItems];
  }, [
    copiedEmail,
    onNavigateSection,
    onSelectEvent,
    onReturnToRoom,
    runTerminalCommand,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    window.requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const exactCmd = query.trim().toLowerCase();
        if (
          ['help', 'whoami', 'coffee', 'about', 'events', 'team', 'clear', 'secret', 'room', 'memory'].includes(
            exactCmd,
          )
        ) {
          runTerminalCommand(exactCmd);
          return;
        }
        const chosen = filtered[activeIndex];
        if (!chosen) return;
        chosen.action();
        if (
          chosen.id !== 'action-copy-email' &&
          !chosen.id.startsWith('cmd-')
        ) {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose, query, runTerminalCommand]);

  if (!open) return null;

  const groups: Array<CommandItem['group']> = [
    'Navigation',
    'Archive',
    'Actions',
    'Commands',
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-[#080808]/80 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl bg-[#11081E] border border-white/15 shadow-2xl overflow-hidden"
      >
        {/* Search / terminal command input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search className="w-4 h-4 text-[#9D71F9] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder='Jump to section or type a command (try "help")...'
            aria-label="Search or enter command"
            className="w-full bg-transparent text-sm text-[#FFFFFF] placeholder:text-[#7E7091] outline-none font-mono-tabular"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[#9A8CAD] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Optional terminal output area */}
        {terminalLog.length > 0 && (
          <div
            role="log"
            aria-live="polite"
            className="px-4 py-3 bg-[#080808] border-b border-white/10 font-mono-tabular text-[11px] space-y-2 max-h-[140px] overflow-y-auto"
          >
            {terminalLog.map((entry, idx) => (
              <div key={`${entry.cmd}-${idx}`} className="space-y-0.5">
                <p className="text-[#9F91B2]">
                  <span className="text-[#9D71F9]">$</span> {entry.cmd}
                </p>
                <p className="pl-3 text-[#EAE3F5] leading-relaxed">{entry.output}</p>
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[340px] overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-xs font-mono-tabular text-[#8D7F9E]">
              No matching commands. Type &quot;help&quot; for terminal options.
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group);
              if (groupItems.length === 0) return null;
              return (
                <div key={group} className="mb-2 last:mb-0">
                  <p className="px-4 pt-2 pb-1 text-[10px] font-mono-tabular uppercase tracking-[0.14em] text-[#7E7091]">
                    {group}
                  </p>
                  {groupItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isSelected = globalIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={() => {
                          item.action();
                          if (
                            item.id !== 'action-copy-email' &&
                            !item.id.startsWith('cmd-')
                          ) {
                            onClose();
                          }
                        }}
                        className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left text-sm transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#29103F] text-[#FFFFFF]'
                            : 'text-[#CFC6DC] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5 min-w-0">
                          {item.icon === 'copy' ? (
                            <Copy className="w-3.5 h-3.5 text-[#9D71F9] shrink-0" />
                          ) : item.icon === 'home' ? (
                            <Home className="w-3.5 h-3.5 text-[#9D71F9] shrink-0" />
                          ) : item.icon === 'event' ? (
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#9D71F9] shrink-0" />
                          ) : item.icon === 'term' ? (
                            <Terminal className="w-3.5 h-3.5 text-[#9D71F9] shrink-0" />
                          ) : item.icon === 'secret' ? (
                            <Sparkles className="w-3.5 h-3.5 text-[#D4B8FA] shrink-0" />
                          ) : (
                            <CornerDownLeft className="w-3.5 h-3.5 text-[#7626B8] shrink-0" />
                          )}
                          <span className="truncate font-mono-tabular text-[13px]">
                            {item.label}
                          </span>
                        </span>
                        <span className="text-[11px] font-mono-tabular text-[#8E80A1] shrink-0">
                          {item.meta}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {/* Footer key hints */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-[#080808] flex items-center justify-between text-[10px] font-mono-tabular text-[#7E7091]">
          <span>↑↓ navigate · enter run · try &quot;help&quot;</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
};
