import { useState } from 'react';
import { ArrowRight, Music2, Pause } from 'lucide-react';
import {
  ACTIVITIES,
  FEATURED_ACTIVITY_IDS,
  PROFILE,
  TOC_ITEMS,
} from '../../data/portfolioData';

const QUALITIES = [
  { id: 'patience', label: 'Patience' },
  { id: 'creativity', label: 'Creativity' },
  { id: 'dedication', label: 'Dedication' },
];

export default function HomeTab({
  onNavigate,
  isPlaying,
  onTogglePlay,
  onOpenImage,
}) {
  const [activeQuality, setActiveQuality] = useState('dedication');
  const featured = FEATURED_ACTIVITY_IDS.map((id) =>
    ACTIVITIES.find((a) => a.id === id)
  ).filter(Boolean);
  const leadFeature = featured[0];
  const pairedFeatures = featured.slice(1);

  const openHeroPortrait = () =>
    onOpenImage(
      [
        {
          src: PROFILE.heroImage,
          alt: `${PROFILE.name} — Royal Amethyst executive portrait`,
          caption: `${PROFILE.name} · ${PROFILE.program}`,
        },
      ],
      0
    );

  return (
    <div className="animate-tab-enter">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-[#7E22CE]/15 bg-gradient-to-br from-[#E6D6FF] via-[#F2E8FF] to-[#F6DDFB]">
        {/* Decorative Soft Lavender-Orchid Halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full bg-[#9333EA]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#DB2777]/12 blur-3xl"
        />

        {/* Desktop Subtle Right-Edge Royal Glam Backdrop (Pic 1) */}
        <img
          src="/images/home/glam-bg.webp"
          alt=""
          aria-hidden="true"
          style={{
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.48) 45%, rgba(0,0,0,0.95) 100%)',
            maskImage:
              'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.48) 45%, rgba(0,0,0,0.95) 100%)',
          }}
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[38%] object-cover object-left opacity-[0.20] mix-blend-multiply lg:block"
        />

        {/* MOBILE HERO (< lg): Full-Bleed Top Portrait + Smooth Bottom Fade into Name */}
        <div className="relative lg:hidden">
          <button
            type="button"
            onClick={openHeroPortrait}
            aria-label={`View ${PROFILE.name} portrait`}
            className="relative block w-full overflow-hidden focus:outline-none cursor-zoom-in"
          >
            <img
              src={PROFILE.heroImage}
              alt={`${PROFILE.name} wearing Royal Amethyst dress and black blazer`}
              className="aspect-[4/3.8] w-full object-cover object-[50%_75%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#EFE5FF] via-[#EFE5FF]/85 to-transparent"
            />
          </button>

          <div className="relative z-10 -mt-8 px-4 pb-10 text-center sm:px-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7E22CE]">
              BTLED – Home Economics 3A · PCK 2
            </p>

            <h1 className="font-barbie-script mt-1 bg-gradient-to-r from-[#3B1178] via-[#6B21A8] to-[#9333EA] bg-clip-text py-1 text-5xl font-bold leading-[1.1] text-transparent sm:text-6xl">
              {PROFILE.name}
            </h1>

            <blockquote className="mx-auto mt-3 max-w-lg rounded-lg border border-[#7E22CE]/20 bg-white/85 px-4 py-3 font-display text-lg italic font-semibold leading-snug text-[#5B21B6] shadow-xs">
              {PROFILE.tagline}
            </blockquote>

            <p className="mx-auto mt-4 max-w-[60ch] text-left text-sm leading-[1.78] text-[#3F2A5E] sm:text-base">
              {PROFILE.homeBio[0]}
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 text-left">
              {PROFILE.specBar.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-[#7E22CE]/20 bg-white/90 px-3 py-2.5 shadow-xs"
                >
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#7E22CE]">
                    {spec.label}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#230C42]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-purple-900/25 ring-1 ring-inset ring-white/25 transition active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Activities</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onTogglePlay}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] cursor-pointer ${
                  isPlaying
                    ? 'border-[#DB2777] bg-[#FDF2F8] text-[#BE185D]'
                    : 'border-[#7E22CE]/30 bg-white text-[#5B21B6]'
                }`}
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Music2 className="h-3.5 w-3.5 text-[#DB2777]" />
                )}
                <span>{isPlaying ? 'Pause “Fancy”' : 'Play “Fancy”'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* DESKTOP HERO (lg+): Clean 5fr Portrait Left (No Caption Bar) / 7fr Masthead Right */}
        <div className="relative mx-auto hidden max-w-[1180px] px-6 pb-16 pt-12 lg:block">
          <div className="grid grid-cols-12 items-center gap-12">
            {/* Left Clean Portrait inside .glam-frame (5 cols) */}
            <div className="col-span-5">
              <div className="glam-frame">
                <button
                  type="button"
                  onClick={openHeroPortrait}
                  className="group block w-full overflow-hidden rounded-[10px] bg-white p-2 transition cursor-zoom-in"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[#EFE5FF]">
                    <img
                      src={PROFILE.heroImage}
                      alt={`${PROFILE.name} wearing Royal Amethyst dress and black blazer`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
              </div>
            </div>

            {/* Right Masthead & Spec Column (7 cols) */}
            <div className="col-span-7">
              <span className="inline-flex items-center rounded-lg border border-[#7E22CE]/25 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5B21B6] shadow-xs">
                PCK 2 · Technology for Teaching &amp; Learning 1
              </span>

              <h1 className="font-barbie-script mt-4 bg-gradient-to-r from-[#3B1178] via-[#6B21A8] to-[#9333EA] bg-clip-text py-1 text-[4.6rem] font-bold leading-[1.1] text-transparent">
                {PROFILE.name}
              </h1>

              <blockquote className="mt-4 rounded-lg border border-[#7E22CE]/20 bg-white/85 px-5 py-3.5 font-display text-2xl italic font-semibold leading-snug text-[#5B21B6] shadow-xs backdrop-blur-xs">
                {PROFILE.tagline}
              </blockquote>

              <p className="mt-5 max-w-[62ch] text-base leading-[1.78] text-[#3F2A5E]">
                {PROFILE.homeBio[0]}
              </p>

              {/* 3-Column Royal Lavender Spec Tiles */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                {PROFILE.specBar.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg border border-[#7E22CE]/20 bg-white/92 px-4 py-3 shadow-xs backdrop-blur-xs"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7E22CE]">
                      {spec.label}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#230C42]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Hero Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('activities')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-purple-900/25 ring-1 ring-inset ring-white/25 transition hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] cursor-pointer"
                >
                  <span>Explore Activities</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onTogglePlay}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                    isPlaying
                      ? 'border-[#DB2777] bg-[#FDF2F8] text-[#BE185D]'
                      : 'border-[#7E22CE]/30 bg-white text-[#5B21B6] hover:border-[#7E22CE]'
                  }`}
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Music2 className="h-4 w-4 text-[#DB2777]" />
                  )}
                  <span>{isPlaying ? 'Pause “Fancy”' : 'Play “Fancy”'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('reflection')}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#E4D2FF]/85 px-4 py-2 text-sm font-semibold text-[#5B21B6] transition hover:bg-[#D8B4FE] cursor-pointer"
                >
                  <span>Course Reflection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Two-Panel Welcome Statement + Full-Width Table of Contents */}
      <section className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-14">
        <div className="mb-12 grid overflow-hidden rounded-xl border border-[#7E22CE]/30 shadow-[0_24px_54px_-18px_rgba(30,11,59,0.45)] lg:grid-cols-12">
          {/* Left Panel: Deep Royal Amethyst Narrative */}
          <div className="bg-[#1E0B3B] p-7 text-white sm:p-10 lg:col-span-8">
            <span
              aria-hidden="true"
              className="block font-display text-6xl font-bold leading-[0.55] text-purple-300/25 select-none"
            >
              “
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome statement
            </h2>
            <p className="mt-1.5 text-sm font-medium text-purple-300/90 sm:text-base">
              Educator in the making
            </p>

            <p className="mt-6 max-w-[65ch] text-base leading-[1.85] text-purple-100/95">
              {(() => {
                const text = PROFILE.homeBio[1];
                const marker = 'patience, creativity, and dedication';
                const parts = text.split(marker);
                if (parts.length !== 2) return text;
                const badgeCls = (id) =>
                  `inline-block rounded transition-colors duration-200 cursor-pointer ${
                    activeQuality === id
                      ? 'bg-[#B48A1E]/45 px-1.5 py-0.5 font-semibold text-[#FEF08A]'
                      : 'hover:text-white'
                  }`;
                return (
                  <>
                    {parts[0]}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveQuality('patience')}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveQuality('patience')
                      }
                      className={badgeCls('patience')}
                    >
                      patience
                    </span>
                    ,{' '}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveQuality('creativity')}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveQuality('creativity')
                      }
                      className={badgeCls('creativity')}
                    >
                      creativity
                    </span>
                    , and{' '}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={() => setActiveQuality('dedication')}
                      onKeyDown={(e) =>
                        (e.key === 'Enter' || e.key === ' ') && setActiveQuality('dedication')
                      }
                      className={badgeCls('dedication')}
                    >
                      dedication
                    </span>
                    {parts[1]}
                  </>
                );
              })()}
            </p>
          </div>

          {/* Right Panel: Soft Lavender -> Deep Orchid Qualities Selector */}
          <div className="flex flex-col justify-center bg-gradient-to-b from-[#CFA9FF] via-[#A970F7] to-[#8743E6] p-7 sm:p-9 lg:col-span-4">
            <p className="text-sm font-semibold text-white/95">
              Qualities I’m building
            </p>
            <div className="mt-4 flex flex-col gap-3" role="group" aria-label="Qualities I am building">
              {QUALITIES.map((q) => {
                const active = activeQuality === q.id;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setActiveQuality(q.id)}
                    aria-pressed={active}
                    className={`w-full rounded-lg px-4 py-3 text-left text-sm font-bold transition cursor-pointer ${
                      active
                        ? 'bg-white text-[#1E0B3B] shadow-md'
                        : 'border border-white/45 bg-white/12 text-white hover:bg-white/22'
                    }`}
                  >
                    {q.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Row IN THIS ISSUE TOC */}
        <div className="editorial-sheet overflow-hidden rounded-xl p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#7E22CE]/15 pb-4">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B21B6]">
              In This Issue · Portfolio Contents
            </p>
            <span className="rounded-lg bg-[#EFE5FF] px-3 py-1 text-xs font-semibold text-[#7E22CE]">
              5 Sections
            </span>
          </div>

          <div className="divide-y divide-[#7E22CE]/12">
            {TOC_ITEMS.map((item) => (
              <button
                key={item.index}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group flex w-full flex-col gap-2 py-5 text-left transition hover:bg-[#F5EDFF] sm:flex-row sm:items-center sm:gap-6 sm:px-3 sm:-mx-3 sm:rounded-lg cursor-pointer"
              >
                <span className="font-display text-3xl font-bold italic text-[#7E22CE] sm:w-12">
                  {item.index}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold leading-snug text-[#230C42] group-hover:text-[#5B21B6] sm:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#6B4E96]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#EFE5FF] px-3.5 py-1.5 text-xs font-semibold text-[#5B21B6] transition group-hover:bg-[#5B21B6] group-hover:text-white">
                  <span>{item.meta}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selected Coursework (Highlighted Outputs) */}
      <section className="mx-auto max-w-[1180px] px-4 pt-2 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7E22CE]/20 pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
              Selected Coursework
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#230C42] sm:text-4xl">
              Highlighted Entries
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('activities')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#5B21B6] ring-1 ring-[#7E22CE]/25 transition hover:bg-[#5B21B6] hover:text-white cursor-pointer"
          >
            <span>View all 14 activities</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Wide Lead Feature Card (Act 04) */}
        {leadFeature && (
          <button
            type="button"
            onClick={() => onNavigate(`activity/${leadFeature.number}`)}
            className="editorial-sheet editorial-sheet-hover group mt-8 grid w-full overflow-hidden rounded-xl text-left lg:grid-cols-12 cursor-pointer"
          >
            <div className="grid grid-cols-2 gap-2 bg-[#E4D2FF]/60 p-3.5 lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-white">
                <img
                  src={leadFeature.beforeAfter.beforeSrc}
                  alt="Original portrait before AI restyling"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-white">
                <img
                  src={leadFeature.beforeAfter.afterSrc}
                  alt="Studio Ghibli inspired AI illustration"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7E22CE]">
                  <span className="rounded-lg bg-[#EFE5FF] px-2.5 py-0.5 text-[#5B21B6]">
                    No. {leadFeature.number}
                  </span>
                  <span>{leadFeature.formatLabel}</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-[#230C42] group-hover:text-[#5B21B6] sm:text-3xl">
                  {leadFeature.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#3F2A5E] sm:text-base">
                  {leadFeature.description}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#7E22CE]/12 pt-4">
                <span className="text-xs font-semibold text-[#6B4E96]">
                  Interactive Before / After Comparison
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B21B6]">
                  <span>Open Entry</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </button>
        )}

        {/* 2-Column Paired Feature Cards (Acts 03 & 14) */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {pairedFeatures.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={() => onNavigate(`activity/${act.number}`)}
              className="editorial-sheet editorial-sheet-hover group flex flex-col justify-between overflow-hidden rounded-xl p-6 text-left cursor-pointer"
            >
              <div>
                <div className="aspect-[16/9] overflow-hidden rounded-lg border border-[#7E22CE]/15 bg-[#EFE5FF]">
                  <img
                    src={act.thumbnail}
                    alt={act.title}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      act.id === 3
                        ? 'object-contain bg-white p-2'
                        : 'object-cover'
                    }`}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7E22CE]">
                  <span className="rounded-lg bg-[#EFE5FF] px-2.5 py-0.5 text-[#5B21B6]">
                    No. {act.number}
                  </span>
                  <span>{act.formatLabel}</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold text-[#230C42] group-hover:text-[#5B21B6]">
                  {act.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#3F2A5E]">
                  {act.description}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#7E22CE]/12 pt-3.5 text-xs font-bold uppercase tracking-wider text-[#5B21B6]">
                <span>Open Entry</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
