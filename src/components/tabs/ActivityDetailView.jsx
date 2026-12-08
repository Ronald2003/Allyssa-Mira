import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  PlayCircle,
  Presentation,
} from 'lucide-react';
import { ACTIVITIES } from '../../data/portfolioData';
import BeforeAfterSlider from '../BeforeAfterSlider';

export default function ActivityDetailView({
  activityNumber,
  onNavigate,
  onOpenImage,
  onOpenDoc,
}) {
  const idx = ACTIVITIES.findIndex((a) => a.number === activityNumber);
  const act = idx >= 0 ? ACTIVITIES[idx] : ACTIVITIES[0];
  const currentIdx = idx >= 0 ? idx : 0;

  const prevAct = ACTIVITIES[(currentIdx - 1 + ACTIVITIES.length) % ACTIVITIES.length];
  const nextAct = ACTIVITIES[(currentIdx + 1) % ACTIVITIES.length];

  const [slideIdx, setSlideIdx] = useState(0);
  const [stageMode, setStageMode] = useState('gallery'); // 'gallery' | 'media'

  const hasPhotos = act.images && act.images.length > 0;
  const hasInlineMedia = Boolean(act.embed || act.doc);
  const isDocThumb =
    act.id === 3 || act.id === 8 || act.id === 9 || act.id === 11 || act.id === 12;
  const isBeforeAfter = Boolean(act.beforeAfter);

  const renderGalleryBox = (compact = false) => (
    <div>
      {compact && (
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#5B21B6]">
          Process Documentation
        </p>
      )}

      {/* Main Carousel Frame */}
      <div className="relative overflow-hidden rounded-lg border border-[#7E22CE]/18 bg-white">
        <button
          type="button"
          onClick={() => onOpenImage(act.images, slideIdx)}
          className="group block w-full cursor-zoom-in focus:outline-none"
        >
          <div className="flex w-full items-center justify-center overflow-hidden bg-white">
            <img
              src={act.images[slideIdx].src}
              alt={act.images[slideIdx].alt}
              className={`h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] ${
                compact ? 'max-h-[360px]' : 'max-h-[460px]'
              } ${isDocThumb ? 'p-2' : ''}`}
            />
          </div>
        </button>

        {act.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                setSlideIdx((slideIdx - 1 + act.images.length) % act.images.length)
              }
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#230C42]/75 text-white backdrop-blur-xs transition hover:bg-[#5B21B6] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((slideIdx + 1) % act.images.length)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#230C42]/75 text-white backdrop-blur-xs transition hover:bg-[#5B21B6] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-lg bg-[#230C42]/75 px-3 py-1 text-xs font-semibold tabular-nums-meta text-white backdrop-blur-xs">
              {slideIdx + 1} / {act.images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {act.images.length > 1 && (
        <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
          {act.images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setSlideIdx(i)}
              aria-label={`Select photo ${i + 1}`}
              className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                i === slideIdx
                  ? 'border-[#5B21B6] ring-2 ring-[#5B21B6]/20'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <img src={img.src} alt={img.alt} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Click-to-zoom hint */}
      <div className="mt-2.5 flex items-center justify-between gap-3 text-xs font-medium text-[#6B4E96]">
        <span className="min-w-0 flex-1 truncate">{act.images[slideIdx].alt}</span>
        <button
          type="button"
          onClick={() => onOpenImage(act.images, slideIdx)}
          className="inline-flex shrink-0 items-center gap-1 font-bold text-[#5B21B6] hover:underline cursor-pointer"
        >
          <Maximize2 className="h-3 w-3" />
          <span>Zoom</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="animate-tab-enter mx-auto max-w-[1180px] overflow-x-clip px-4 py-10 sm:px-6 sm:py-14">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('activities')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#7E22CE]/25 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#5B21B6] transition hover:bg-[#EFE5FF] active:scale-[0.98] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Activities</span>
        </button>

        <span className="rounded-lg bg-white px-3.5 py-1 text-xs font-bold tabular-nums-meta text-[#5B21B6] ring-1 ring-[#7E22CE]/20">
          Entry {act.number} of {ACTIVITIES.length}
        </span>
      </div>

      {/* Case-Study Header */}
      <header className="mt-6 border-b border-[#7E22CE]/20 pb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-lg bg-[#5B21B6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            Activity {act.number}
          </span>
          <span className="rounded-lg bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7E22CE] ring-1 ring-[#7E22CE]/20">
            {act.formatLabel}
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#230C42] sm:text-5xl">
          {act.title}
        </h1>
        <p className="mt-1.5 font-display text-xl italic font-semibold text-[#7E22CE]">
          {act.badge}
        </p>
      </header>

      {/* 2-Column Case-Study Spread (Balanced 6/6 for Before-After, 7/5 with sticky aside for others) */}
      <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Media Stage */}
        <div className={`min-w-0 ${isBeforeAfter ? 'lg:col-span-6' : 'lg:col-span-7'}`}>
          {hasInlineMedia && hasPhotos && !isBeforeAfter && (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStageMode('gallery')}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  stageMode === 'gallery'
                    ? 'bg-[#5B21B6] text-white shadow-xs'
                    : 'border border-[#7E22CE]/20 bg-white text-[#3F2A5E] hover:text-[#5B21B6]'
                }`}
              >
                Visual Gallery
              </button>
              <button
                type="button"
                onClick={() => setStageMode('media')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  stageMode === 'media'
                    ? 'bg-[#5B21B6] text-white shadow-xs'
                    : 'border border-[#7E22CE]/20 bg-white text-[#3F2A5E] hover:text-[#5B21B6]'
                }`}
              >
                {act.doc ? (
                  <>
                    <FileText className="h-3.5 w-3.5" />
                    <span>Inline PDF Reader</span>
                  </>
                ) : act.id === 5 ? (
                  <>
                    <Presentation className="h-3.5 w-3.5" />
                    <span>Embedded Slides</span>
                  </>
                ) : (
                  <>
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>Embedded Video Player</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Before/After Slider Dedicated Left Card (Balanced height with Right Column) */}
          {isBeforeAfter && (
            <div className="editorial-sheet rounded-xl p-4 sm:p-6">
              <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-[#5B21B6]">
                Interactive Before &amp; After Transformation
              </p>
              <BeforeAfterSlider
                beforeSrc={act.beforeAfter.beforeSrc}
                afterSrc={act.beforeAfter.afterSrc}
                beforeLabel={act.beforeAfter.beforeLabel}
                afterLabel={act.beforeAfter.afterLabel}
              />
            </div>
          )}

          {/* Standard Visual Gallery Mode */}
          {!isBeforeAfter && stageMode === 'gallery' && hasPhotos && (
            <div className="editorial-sheet rounded-xl p-4 sm:p-5">
              {renderGalleryBox(false)}
            </div>
          )}

          {/* Stage Mode: Inline PDF or Google Drive/Slides Embed */}
          {!isBeforeAfter && stageMode === 'media' && hasInlineMedia && (
            <div className="editorial-sheet overflow-hidden rounded-xl p-3 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-xs font-bold text-[#5B21B6]">
                  {act.doc ? act.doc.title : act.embed.title}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onOpenDoc(
                      act.doc
                        ? {
                            title: act.doc.title,
                            previewUrl: act.doc.url,
                            downloadUrl: act.doc.url,
                            downloadName: act.doc.downloadName,
                          }
                        : {
                            title: act.embed.title,
                            previewUrl: act.embed.previewUrl,
                            externalUrl: act.embed.externalUrl,
                          }
                    )
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#DB2777] hover:underline cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>Open Fullscreen</span>
                </button>
              </div>

              <div className="overflow-hidden rounded-lg border border-[#7E22CE]/15 bg-[#EFE5FF]">
                <iframe
                  src={act.doc ? act.doc.url : act.embed.previewUrl}
                  title={act.doc ? act.doc.title : act.embed.title}
                  allow="autoplay; fullscreen"
                  className={
                    act.doc
                      ? 'h-[540px] w-full border-0'
                      : 'aspect-video w-full border-0'
                  }
                />
              </div>
            </div>
          )}
        </div>

        {/* Right Context, Process Documentation (if Before/After), & Dossier Column */}
        <aside
          className={`min-w-0 space-y-6 ${
            isBeforeAfter ? 'lg:col-span-6' : 'lg:col-span-5 lg:sticky lg:top-24'
          }`}
        >
          <div className="glam-frame">
            <div className="overflow-hidden rounded-[10px] bg-white">
              <div className="bg-gradient-to-r from-[#5B21B6] via-[#7E22CE] to-[#9333EA] px-6 py-3.5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.16em]">
                  Activity Context
                </p>
              </div>

              <div className="p-6 sm:p-7">
                <p className="max-w-[65ch] text-base leading-[1.82] text-[#3F2A5E]">
                  {act.description}
                </p>

                {act.callout && (
                  <div className="mt-5 rounded-lg border border-[#7E22CE]/20 bg-[#EFE5FF]/70 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#5B21B6]">
                      {act.callout.label}
                    </p>
                    <p className="mt-1.5 text-sm italic leading-relaxed text-[#230C42]">
                      “{act.callout.text}”
                    </p>
                  </div>
                )}

                {act.metaTags && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#7E22CE]/12 pt-4">
                    {act.metaTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EFE5FF] px-3 py-1 text-xs font-semibold text-[#5B21B6]"
                      >
                        <Award className="h-3 w-3 text-[#7E22CE]" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* For Activity 04: Process Documentation sits cleanly right below Activity Context so zero column whitespace is wasted */}
          {isBeforeAfter && hasPhotos && (
            <div className="editorial-sheet rounded-xl p-4 sm:p-5">
              {renderGalleryBox(true)}
            </div>
          )}

          {/* Direct Actions Panel */}
          {(act.embed || act.doc || act.downloadFile || act.externalLink) && (
            <div className="editorial-sheet rounded-xl p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B4E96]">
                Deliverables &amp; Links
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                {act.doc && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDoc({
                          title: act.doc.title,
                          previewUrl: act.doc.url,
                          downloadUrl: act.doc.url,
                          downloadName: act.doc.downloadName,
                        })
                      }
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110 cursor-pointer"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Open Fullscreen PDF</span>
                    </button>

                    <a
                      href={act.doc.url}
                      download={act.doc.downloadName}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#7E22CE]/25 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#5B21B6] transition hover:bg-[#EFE5FF]"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download PDF</span>
                    </a>
                  </>
                )}

                {act.embed && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDoc({
                          title: act.embed.title,
                          previewUrl: act.embed.previewUrl,
                          externalUrl: act.embed.externalUrl,
                        })
                      }
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:brightness-110 cursor-pointer"
                    >
                      {act.id === 5 ? (
                        <Presentation className="h-4 w-4" />
                      ) : (
                        <PlayCircle className="h-4 w-4" />
                      )}
                      <span>{act.embed.label} (Fullscreen)</span>
                    </button>

                    <a
                      href={act.embed.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#7E22CE]/25 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#5B21B6] transition hover:bg-[#EFE5FF]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Open in Google Drive</span>
                    </a>
                  </>
                )}

                {act.downloadFile && (
                  <a
                    href={act.downloadFile.url}
                    download={act.downloadFile.filename}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#DB2777]/35 bg-[#FDF2F8] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#BE185D] transition hover:bg-[#FCE7F3]"
                  >
                    <Download className="h-4 w-4" />
                    <span>{act.downloadFile.label}</span>
                  </a>
                )}

                {act.externalLink && (
                  <a
                    href={act.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#DB2777]/35 bg-[#FDF2F8] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#BE185D] transition hover:bg-[#FCE7F3]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>{act.externalLink.label}</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Prev / Next Case-Study Pagination */}
      <nav
        aria-label="Activity Pagination"
        className="mt-14 grid gap-4 border-t border-[#7E22CE]/18 pt-7 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => onNavigate(`activity/${prevAct.number}`)}
          className="editorial-sheet editorial-sheet-hover flex min-w-0 items-center gap-4 rounded-lg p-4 text-left cursor-pointer"
        >
          <ArrowLeft className="h-5 w-5 shrink-0 text-[#5B21B6]" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
              Previous · {prevAct.number}
            </p>
            <p className="truncate text-lg font-bold text-[#230C42]">
              {prevAct.title}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(`activity/${nextAct.number}`)}
          className="editorial-sheet editorial-sheet-hover flex min-w-0 items-center justify-end gap-4 rounded-lg p-4 text-right cursor-pointer"
        >
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
              Next · {nextAct.number}
            </p>
            <p className="truncate text-lg font-bold text-[#230C42]">
              {nextAct.title}
            </p>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#5B21B6]" />
        </button>
      </nav>
    </div>
  );
}
