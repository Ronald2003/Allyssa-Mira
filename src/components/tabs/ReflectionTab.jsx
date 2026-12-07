import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROFILE, REFLECTION_DATA } from '../../data/portfolioData';

export default function ReflectionTab({ onNavigate }) {
  return (
    <div className="animate-tab-enter mx-auto max-w-[840px] px-4 py-10 sm:px-6 sm:py-14">
      {/* Barbie Executive Framed Essay Sheet */}
      <div className="glam-frame">
        <article className="overflow-hidden rounded-[10px] bg-white">
          {/* Royal Amethyst -> Deep Orchid Luxury Header */}
          <header className="bg-gradient-to-r from-[#4C1D95] via-[#6B21A8] to-[#86198F] px-7 py-8 text-white sm:px-11 sm:py-10">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.16em] text-pink-200">
              <span>Section 03 · Course Reflection</span>
              <span>1st Semester · 2026</span>
            </div>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              {REFLECTION_DATA.title}
            </h1>
            <p className="mt-1.5 font-display text-xl italic text-purple-100 sm:text-2xl">
              {REFLECTION_DATA.subtitle}
            </p>
          </header>

          <div className="p-7 sm:p-11">
            {/* Soft Lavender Pull-Quote */}
            <blockquote className="rounded-lg border border-[#7E22CE]/20 bg-[#EFE5FF]/70 px-6 py-5 font-display text-xl italic font-semibold leading-relaxed text-[#4C1D95] sm:text-2xl">
              {REFLECTION_DATA.pullQuote}
            </blockquote>

            {/* Verbatim Essay Prose (65ch measure) */}
            <div className="mt-8 max-w-[65ch] space-y-6 text-base leading-[1.88] text-[#3F2A5E] sm:text-[17px]">
              {REFLECTION_DATA.paragraphs.map((para, idx) => (
                <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                  {para}
                </p>
              ))}
            </div>

            {/* Signature */}
            <div className="mt-10 border-t border-[#7E22CE]/15 pt-6">
              <p className="font-display text-3xl font-bold italic text-[#5B21B6]">
                {PROFILE.name}
              </p>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#6B4E96]">
                {PROFILE.program} · {PROFILE.section}
              </p>
            </div>

            {/* Key Takeaways Ledger */}
            <div className="mt-10 border-t border-[#7E22CE]/15 pt-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
                Key Takeaways
              </p>
              <div className="mt-4 grid gap-4">
                {REFLECTION_DATA.takeaways.map((item) => (
                  <div
                    key={item.num}
                    className="flex flex-col gap-2 rounded-lg border border-[#7E22CE]/14 bg-[#F7F1FF] p-5 sm:flex-row sm:items-baseline sm:gap-5"
                  >
                    <span className="font-display text-2xl font-bold italic text-[#7E22CE]">
                      {item.num}
                    </span>
                    <div className="flex-1">
                      <h2 className="text-lg font-extrabold text-[#230C42]">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-[#3F2A5E]">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#7E22CE]/15 pt-6">
              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#7E22CE]/25 bg-white px-5 py-2 text-sm font-semibold text-[#5B21B6] transition hover:bg-[#EFE5FF] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Browse Activities</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('author')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-6 py-2 text-sm font-semibold text-white transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                <span>About the Author</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
