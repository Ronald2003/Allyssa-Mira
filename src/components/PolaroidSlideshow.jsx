import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function PolaroidSlideshow({ photos, onOpenImage }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });

  const total = photos.length;

  useEffect(() => {
    if (!isPlaying || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPlaying, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const activeNum = String(activeIndex + 1).padStart(2, '0');
  const totalNum = String(total).padStart(2, '0');
  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#7E22CE]/35 bg-gradient-to-b from-[#3B1178] via-[#2B0C59] to-[#1D073E] px-4 py-6 shadow-[0_24px_60px_-16px_rgba(59,17,120,0.45)] sm:px-8 sm:py-8">
      {/* Subtle Orchid Radial Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(192,132,252,0.22),transparent_65%)]"
      />

      {/* 3D Stacked Polaroid Stage */}
      <div className="relative mx-auto h-[310px] w-full select-none sm:h-[400px]">
        {photos.map((photo, idx) => {
          let offset = (idx - activeIndex + total) % total;
          if (offset > total / 2) offset -= total;

          const abs = Math.abs(offset);
          const visible = abs <= 3;

          let tx = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 30;

          if (offset === 0) {
            tx = 0;
            scale = 1;
            opacity = 1;
            zIndex = 30;
          } else if (abs === 1) {
            tx = offset * 54;
            scale = 0.86;
            opacity = 0.92;
            zIndex = 20;
          } else if (abs === 2) {
            tx = offset * 48;
            scale = 0.74;
            opacity = 0.72;
            zIndex = 10;
          } else if (abs === 3) {
            tx = offset * 44;
            scale = 0.62;
            opacity = 0.44;
            zIndex = 5;
          } else {
            tx = offset * 44;
            scale = 0.5;
            opacity = 0;
            zIndex = 0;
          }

          const isCenter = offset === 0;

          return (
            <button
              key={photo.src}
              type="button"
              onClick={() => {
                if (isCenter) {
                  onOpenImage(photos, idx);
                } else {
                  setActiveIndex(idx);
                }
              }}
              aria-hidden={!visible}
              tabIndex={visible ? 0 : -1}
              aria-label={
                isCenter
                  ? `Zoom ${photo.caption || photo.alt}`
                  : `View ${photo.caption || photo.alt}`
              }
              style={{
                zIndex,
                opacity,
                transform: `translate3d(calc(-50% + ${tx}%), -50%, 0) scale(${scale})`,
                pointerEvents: visible ? 'auto' : 'none',
              }}
              className={`group absolute left-1/2 top-1/2 w-[72%] rounded-xl bg-[#FDFBF7] p-2 pb-3 text-left shadow-[0_20px_44px_rgba(10,3,22,0.55)] ring-1 ring-black/10 transition-all duration-500 ease-out sm:w-[44%] md:w-[39%] sm:p-2.5 sm:pb-3.5 ${
                isCenter ? 'cursor-zoom-in' : 'cursor-pointer hover:brightness-105'
              }`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#EFE5FF]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-2 truncate text-center font-display text-sm italic font-semibold text-[#5B21B6] sm:mt-2.5 sm:text-base">
                {photo.caption || `Personal Moment · ${String(idx + 1).padStart(2, '0')}`}
              </p>
            </button>
          );
        })}

        {/* Left & Right Circular Navigation Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous Polaroid photo"
          className="absolute left-1 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1D073E]/75 text-white backdrop-blur-xs transition hover:border-pink-300 hover:bg-[#5B21B6] active:scale-[0.96] sm:left-3 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next Polaroid photo"
          className="absolute right-1 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#1D073E]/75 text-white backdrop-blur-xs transition hover:border-pink-300 hover:bg-[#5B21B6] active:scale-[0.96] sm:right-3 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Slim Horizontal Progress Track */}
      <div className="relative z-20 mt-4 h-[2px] w-full overflow-hidden rounded-lg bg-white/15">
        <div
          style={{ width: `${progressPct}%` }}
          className="h-full bg-gradient-to-r from-[#E9D5FF] via-[#F9A8D4] to-[#FFFFFF] transition-all duration-500 ease-out"
        />
      </div>

      {/* Bottom Slideshow Controls Bar */}
      <div className="relative z-20 mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-lg border border-[#A855F7]/50 bg-[#4C1D95] px-3 py-1 text-[11px] font-bold uppercase tracking-wider tabular-nums-meta text-purple-100">
            Photo {activeNum}
          </span>
          <span className="text-xs font-semibold tabular-nums-meta text-purple-200/90">
            {activeNum} / {totalNum}
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slideshow frames">
          {photos.map((photo, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={photo.src}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Go to photo ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  active
                    ? 'w-6 bg-[#F3E8FF]'
                    : 'w-1.5 bg-white/35 hover:bg-white/65'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:border-white/45 hover:bg-white/20 active:scale-[0.98] cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="h-3.5 w-3.5" />
              <span>Pause Slideshow</span>
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" />
              <span>Play Slideshow</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
