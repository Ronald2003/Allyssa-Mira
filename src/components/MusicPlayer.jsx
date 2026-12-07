import { useState } from 'react';
import { ChevronDown, ChevronUp, Disc3, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function MusicPlayer({
  isPlaying,
  isMuted,
  currentTime,
  duration,
  onTogglePlay,
  onToggleMute,
  onSeek,
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const pct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  if (!isExpanded) {
    return (
      <aside aria-label="Theme Song Toggle" className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-label="Show theme song player"
          className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#5B21B6] via-[#7E22CE] to-[#A21CAF] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_-6px_rgba(91,33,182,0.45)] ring-1 ring-white/25 transition hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
        >
          <Disc3 className={`h-4 w-4 ${isPlaying ? 'spin-vinyl' : ''}`} />
          <span>{isPlaying ? 'Playing: Fancy' : 'Fancy'}</span>
          {isPlaying && (
            <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
              <span className="eq-bar h-3 w-0.5 rounded-full bg-pink-200" style={{ animationDelay: '0ms' }} />
              <span className="eq-bar h-2 w-0.5 rounded-full bg-white" style={{ animationDelay: '180ms' }} />
              <span className="eq-bar h-3 w-0.5 rounded-full bg-pink-200" style={{ animationDelay: '340ms' }} />
            </span>
          )}
          <ChevronUp className="h-3.5 w-3.5 opacity-85" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Theme Song Audio Player"
      className="fixed bottom-4 right-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg border border-[#7E22CE]/25 bg-white/95 px-3.5 py-2.5 shadow-[0_18px_38px_-10px_rgba(91,33,182,0.35)] backdrop-blur-md"
    >
      {/* Spinning Vinyl / Play Button */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause theme song' : 'Play theme song'}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5B21B6] via-[#7E22CE] to-[#DB2777] text-white shadow-sm transition-transform hover:scale-105 active:scale-[0.96] cursor-pointer"
      >
        <Disc3 className={`h-9 w-9 opacity-30 ${isPlaying ? 'spin-vinyl' : ''}`} />
        <span className="absolute inset-0 flex items-center justify-center">
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px] fill-current" />
          )}
        </span>
      </button>

      {/* Track Info & Scrubber */}
      <div className="min-w-[140px] sm:min-w-[175px]">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-xs font-bold text-[#230C42]">
            {PROFILE.song.title}
          </p>
          {isPlaying && (
            <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
              <span className="eq-bar h-3 w-0.5 rounded-full bg-[#DB2777]" style={{ animationDelay: '0ms' }} />
              <span className="eq-bar h-2 w-0.5 rounded-full bg-[#7E22CE]" style={{ animationDelay: '180ms' }} />
              <span className="eq-bar h-3 w-0.5 rounded-full bg-[#DB2777]" style={{ animationDelay: '340ms' }} />
            </span>
          )}
        </div>
        <p className="truncate text-[11px] font-medium text-[#6B4E96]">{PROFILE.song.artist}</p>

        <div className="mt-1.5 flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Audio seek slider"
            className="h-1 w-full cursor-pointer accent-[#5B21B6]"
            style={{
              background: `linear-gradient(to right, #5B21B6 ${pct}%, #E4D2FF ${pct}%)`,
            }}
          />
          <span className="shrink-0 text-[10px] font-semibold tabular-nums-meta text-[#6B4E96]">
            {formatTime(currentTime)}
          </span>
        </div>
      </div>

      {/* Mute & Hide Controls */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#3F2A5E] transition hover:bg-[#EFE5FF] hover:text-[#5B21B6] cursor-pointer"
        >
          {isMuted ? <VolumeX className="h-4 w-4 text-[#DB2777]" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => setIsExpanded(false)}
          aria-label="Hide music player"
          title="Hide player"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#3F2A5E] transition hover:bg-[#EFE5FF] hover:text-[#5B21B6] cursor-pointer"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
