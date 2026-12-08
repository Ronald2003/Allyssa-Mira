import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITIES, ACTIVITY_CATEGORIES } from '../../data/portfolioData';

export default function ActivitiesTab({ onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered =
    selectedCategory === 'all'
      ? ACTIVITIES
      : ACTIVITIES.filter((act) => act.category === selectedCategory);

  return (
    <div className="animate-tab-enter mx-auto max-w-[1180px] overflow-x-clip px-4 py-10 sm:px-6 sm:py-14">
      {/* Editorial Section Header */}
      <div className="border-b border-[#7E22CE]/20 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
          <span>Section 02 · Coursework Archive</span>
          <span>PCK2 · {ACTIVITIES.length} Entries</span>
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#230C42] sm:text-5xl">
          Learning Activities
        </h1>
        <p className="mt-2 max-w-[65ch] text-base text-[#3F2A5E]">
          Select any entry below to open its full case study—complete with interactive comparisons, photo galleries, embedded slides, PDF documents, and video demos.
        </p>
      </div>

      {/* Filter Bar + Live Counter */}
      <div className="mt-7 flex flex-col gap-4 border-b border-[#7E22CE]/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {ACTIVITY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] rounded-lg px-4 py-1.5 text-xs font-semibold transition active:scale-[0.98] cursor-pointer ${
                  active
                    ? 'bg-[#5B21B6] text-white shadow-xs'
                    : 'border border-[#7E22CE]/20 bg-white text-[#3F2A5E] hover:border-[#7E22CE]/45 hover:text-[#5B21B6]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold tabular-nums-meta text-[#6B4E96]">
          Showing {filtered.length} of {ACTIVITIES.length}
        </p>
      </div>

      {/* Editorial Chronicle List */}
      <div className="mt-4 divide-y divide-[#7E22CE]/14">
        {filtered.map((act) => {
          const isDocumentThumb =
            act.id === 3 || act.id === 8 || act.id === 9 || act.id === 11 || act.id === 12;

          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onNavigate(`activity/${act.number}`)}
              className="group flex w-full flex-col gap-4 py-6 text-left transition hover:bg-white/80 sm:flex-row sm:items-center sm:gap-6 sm:px-4 sm:-mx-4 sm:rounded-lg cursor-pointer"
            >
              {/* Italic Display Index */}
              <div className="flex items-center justify-between sm:w-12 sm:shrink-0">
                <span className="font-display text-3xl font-bold italic text-[#7E22CE]">
                  {act.number}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#5B21B6] sm:hidden">
                  <span>Open</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Thumbnail Preview */}
              <div className="h-44 w-full shrink-0 overflow-hidden rounded-lg border border-[#7E22CE]/18 bg-[#EFE5FF] sm:h-20 sm:w-28">
                <img
                  src={act.thumbnail}
                  alt={act.title}
                  loading="lazy"
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.05] ${
                    isDocumentThumb
                      ? 'object-contain bg-white p-1'
                      : 'object-cover'
                  }`}
                />
              </div>

              {/* Title & Excerpt */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#EFE5FF] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#5B21B6]">
                    {act.formatLabel}
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl font-extrabold leading-snug text-[#230C42] transition-colors group-hover:text-[#5B21B6] sm:text-2xl">
                  {act.title}
                </h2>
                <p className="mt-1 line-clamp-2 max-w-[65ch] text-sm leading-relaxed text-[#3F2A5E]">
                  {act.description}
                </p>
              </div>

              {/* Right OPEN CTA */}
              <div className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#5B21B6] ring-1 ring-[#7E22CE]/20 transition group-hover:bg-[#5B21B6] group-hover:text-white sm:inline-flex">
                <span>Open</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
