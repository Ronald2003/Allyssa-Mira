import { useState } from 'react';
import { ExternalLink, GalleryHorizontalEnd, Heart, LayoutGrid, Mountain } from 'lucide-react';
import { AUTHOR_DATA, PROFILE } from '../../data/portfolioData';
import PolaroidSlideshow from '../PolaroidSlideshow';

export default function AboutAuthorTab({ onOpenImage }) {
  const [galleryMode, setGalleryMode] = useState('masonry'); // 'masonry' | 'slideshow'

  return (
    <div className="animate-tab-enter mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-14">
      {/* Section Header */}
      <div className="border-b border-[#7E22CE]/20 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
          <span>Section 04 · The Author</span>
          <span>{AUTHOR_DATA.photos.length} Photographs</span>
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#230C42] sm:text-5xl">
          {AUTHOR_DATA.title}
        </h1>
      </div>

      {/* Author Profile Spread — Mobile Full-Bleed Faded Card / Desktop Side Portrait */}
      <section className="editorial-sheet mt-8 overflow-hidden rounded-xl">
        {/* Mobile Full-Bleed Top Portrait + Smooth Bottom Fade into Centered Name */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => onOpenImage(AUTHOR_DATA.photos, 4)}
            aria-label={`View ${AUTHOR_DATA.photos[4].alt}`}
            className="relative block w-full overflow-hidden focus:outline-none cursor-zoom-in"
          >
            <img
              src={AUTHOR_DATA.photos[4].src}
              alt={AUTHOR_DATA.photos[4].alt}
              className="aspect-[4/3.8] w-full object-cover object-[50%_68%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/85 to-transparent"
            />
          </button>

          <div className="relative z-10 -mt-6 px-6 pb-4 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
              {PROFILE.program} · {PROFILE.section}
            </p>
            <h2 className="font-barbie-script mt-1 bg-gradient-to-r from-[#3B1178] via-[#6B21A8] to-[#9333EA] bg-clip-text py-0.5 text-4xl font-bold text-transparent">
              About Allyssa
            </h2>
          </div>
        </div>

        <div className="grid gap-8 p-6 pt-2 sm:p-9 lg:grid-cols-12 lg:items-start lg:pt-9">
          {/* Desktop Left Opener Portrait */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="glam-frame">
              <button
                type="button"
                onClick={() => onOpenImage(AUTHOR_DATA.photos, 4)}
                className="group block w-full overflow-hidden rounded-[10px] bg-white p-2 text-left transition cursor-zoom-in"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-lg bg-[#EFE5FF]">
                  <img
                    src={AUTHOR_DATA.photos[4].src}
                    alt={AUTHOR_DATA.photos[4].alt}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Right Bio + Faith Anchor */}
          <div className="lg:col-span-8">
            <div className="max-w-[65ch] space-y-4 text-base leading-[1.84] text-[#3F2A5E]">
              {AUTHOR_DATA.introParagraphs.map((p, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {AUTHOR_DATA.traits.map((trait) => (
                <span
                  key={trait}
                  className="rounded-lg border border-[#7E22CE]/20 bg-[#EFE5FF] px-3.5 py-1 text-xs font-semibold text-[#5B21B6]"
                >
                  {trait}
                </span>
              ))}
            </div>

            {/* Deep Royal Amethyst & Orchid Faith Anchor */}
            <div className="mt-7 rounded-lg bg-gradient-to-br from-[#3B1178] via-[#5B21B6] to-[#7E22CE] p-6 text-white shadow-md">
              <p className="text-xs leading-relaxed text-purple-100/90 sm:text-sm">
                {AUTHOR_DATA.faithLead}
              </p>
              <blockquote className="mt-3 font-display text-2xl italic font-semibold leading-snug text-white sm:text-3xl">
                {AUTHOR_DATA.scriptureVerse}
              </blockquote>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-pink-200">
                — {AUTHOR_DATA.scriptureRef}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white ring-1 ring-inset ring-white/25 transition hover:brightness-110"
              >
                <span>Connect on Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Photo Journal — Toggleable Masonry Grid / 3D Polaroid Slideshow */}
      <section className="mt-12">
        <div className="mb-6 flex flex-col gap-4 border-b border-[#7E22CE]/20 pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DB2777]">
              Photo Journal
            </p>
            <h2 className="mt-1 text-3xl font-extrabold text-[#230C42]">
              Moments Through the Years
            </h2>
          </div>

          {/* View Mode Toggle Button */}
          <div
            role="group"
            aria-label="Photo gallery display mode"
            className="inline-flex self-start rounded-lg border border-[#7E22CE]/25 bg-white p-1 shadow-xs sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setGalleryMode('masonry')}
              aria-pressed={galleryMode === 'masonry'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                galleryMode === 'masonry'
                  ? 'bg-[#5B21B6] text-white shadow-xs'
                  : 'text-[#3F2A5E] hover:text-[#5B21B6]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Masonry Grid</span>
            </button>

            <button
              type="button"
              onClick={() => setGalleryMode('slideshow')}
              aria-pressed={galleryMode === 'slideshow'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                galleryMode === 'slideshow'
                  ? 'bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] text-white shadow-xs'
                  : 'text-[#3F2A5E] hover:text-[#5B21B6]'
              }`}
            >
              <GalleryHorizontalEnd className="h-3.5 w-3.5" />
              <span>Polaroid Slideshow</span>
            </button>
          </div>
        </div>

        {galleryMode === 'masonry' ? (
          <div className="columns-2 gap-4 space-y-4 sm:columns-3">
            {AUTHOR_DATA.photos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => onOpenImage(AUTHOR_DATA.photos, idx)}
                className="group block w-full break-inside-avoid overflow-hidden rounded-lg border border-[#7E22CE]/18 bg-white p-2 text-left shadow-sm transition-all duration-300 hover:border-[#7E22CE]/45 hover:shadow-[0_14px_34px_-12px_rgba(91,33,182,0.28)] cursor-zoom-in"
              >
                <div className="overflow-hidden rounded-lg bg-[#EFE5FF]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                {photo.caption && (
                  <p className="mt-2 px-1.5 pb-0.5 font-display text-sm italic font-semibold text-[#5B21B6]">
                    {photo.caption}
                  </p>
                )}
              </button>
            ))}
          </div>
        ) : (
          <PolaroidSlideshow
            photos={AUTHOR_DATA.photos}
            onOpenImage={onOpenImage}
          />
        )}
      </section>

      {/* "At the End of Picture" — Modern Barbie Executive / Royal Glam Card */}
      <section className="glam-frame mt-12">
        <div className="overflow-hidden rounded-[10px] bg-white">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#5B21B6] via-[#7E22CE] to-[#A21CAF] px-7 py-4 text-white sm:px-9">
            <div className="flex items-center gap-2.5">
              <Mountain className="h-4 w-4 text-pink-200" />
              <h2 className="text-sm font-bold uppercase tracking-[0.16em]">
                {AUTHOR_DATA.endOfPictureTitle}
              </h2>
            </div>
            <span className="hidden rounded-lg bg-white/15 px-3 py-0.5 text-[11px] font-semibold text-pink-100 sm:inline">
              Royal Glam · Personal Favorites
            </span>
          </div>

          <div className="p-6 pb-8 sm:p-9">
            <p className="max-w-[65ch] text-base leading-[1.86] text-[#3F2A5E] sm:text-[17px]">
              {AUTHOR_DATA.endOfPictureText}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {AUTHOR_DATA.favorites.map((fav) => (
                <span
                  key={fav}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DB2777]/25 bg-[#FDF2F8] px-3 py-1.5 text-xs font-semibold text-[#BE185D]"
                >
                  <Heart className="h-3 w-3 fill-[#DB2777] text-[#DB2777]" />
                  <span>{fav}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
