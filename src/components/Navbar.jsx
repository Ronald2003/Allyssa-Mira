import { Music2 } from 'lucide-react';
import { PROFILE, TABS } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate, isPlaying, onTogglePlay }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#7E22CE]/20 bg-[#EFE5FF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Clean Brand Wordmark (No Monogram Box) */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="group flex shrink-0 items-center gap-2.5 text-left transition active:scale-[0.98] cursor-pointer"
        >
          <span className="text-lg font-extrabold tracking-tight text-[#111111] sm:text-xl">
            {PROFILE.firstName}{' '}
            <span className="font-display text-[1.35rem] italic font-bold text-[#111111]">
              {PROFILE.lastName}
            </span>
          </span>
          <span className="hidden border-l border-[#7E22CE]/25 pl-2.5 text-[11px] font-medium text-[#6B4E96] lg:inline">
            e-portfolio
          </span>
        </button>

        {/* Desktop 5-Tab Navigation */}
        <nav aria-label="Primary Portfolio Navigation" className="hidden md:flex items-center gap-1.5">
          {TABS.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[#5B21B6] text-white shadow-sm shadow-purple-900/25'
                    : 'text-[#3F2A5E] hover:bg-[#E4D2FF]/80 hover:text-[#5B21B6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Compact Mobile Audio Shortcut */}
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause theme song Fancy' : 'Play theme song Fancy'}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition md:hidden cursor-pointer ${
            isPlaying
              ? 'border-[#DB2777] bg-[#FDF2F8] text-[#BE185D]'
              : 'border-[#7E22CE]/30 bg-white/90 text-[#5B21B6]'
          }`}
        >
          <Music2 className={`h-3.5 w-3.5 ${isPlaying ? 'text-[#DB2777]' : ''}`} />
          <span>{isPlaying ? 'Playing' : 'Fancy'}</span>
        </button>
      </div>

      {/* Mobile Horizontal 5-Tab Strip */}
      <nav
        aria-label="Mobile Portfolio Navigation"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar border-t border-[#7E22CE]/12 px-4 py-2 md:hidden"
      >
        {TABS.map((tab) => {
          const active = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                active
                  ? 'bg-[#5B21B6] text-white shadow-xs'
                  : 'border border-[#7E22CE]/20 bg-white/90 text-[#3F2A5E] hover:text-[#5B21B6]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
