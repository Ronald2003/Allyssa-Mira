import { ArrowRight, BookOpen, Calendar, GraduationCap, UserCheck } from 'lucide-react';
import { COURSE_DATA } from '../../data/portfolioData';

export default function CourseSubjectTab({ onNavigate }) {
  return (
    <div className="animate-tab-enter mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-14">
      {/* Section Header */}
      <div className="border-b border-[#7E22CE]/20 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7E22CE]">
          <span>Section 01 · Course Overview</span>
          <span>{COURSE_DATA.code} · {COURSE_DATA.semester}</span>
        </div>

        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#230C42] sm:text-5xl">
          About the Course
        </h1>
        <p className="mt-2 font-display text-2xl italic font-semibold text-[#7E22CE]">
          {COURSE_DATA.title}
        </p>
      </div>

      {/* 2-Column Spread */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: UCN Seal + Narrative + 2-Column Competency Index */}
        <div className="lg:col-span-7">
          <div className="editorial-sheet flex items-center gap-4 rounded-lg p-4 sm:p-5">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#7E22CE]/30 bg-white p-1 shadow-xs">
              <img
                src={COURSE_DATA.logo}
                alt="University of Camarines Norte Seal"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7E22CE]">
                Institution
              </p>
              <p className="text-lg font-extrabold text-[#230C42] sm:text-xl">
                {COURSE_DATA.institution}
              </p>
              <p className="text-xs font-medium text-[#6B4E96]">{COURSE_DATA.program}</p>
            </div>
          </div>

          <div className="editorial-sheet mt-6 rounded-xl p-6 sm:p-8">
            <div className="max-w-[65ch] text-base leading-[1.85] text-[#3F2A5E] sm:text-[17px]">
              <p className="editorial-dropcap">{COURSE_DATA.description}</p>
            </div>
          </div>

          {/* 2-Column Pedagogical Pillars */}
          <div className="mt-10 border-t border-[#7E22CE]/20 pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#DB2777]">
              Core Competencies
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#230C42] sm:text-3xl">
              Six Pedagogical Pillars
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {COURSE_DATA.pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="editorial-sheet rounded-lg p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFE5FF] font-display text-base font-bold italic text-[#5B21B6]">
                      {pillar.num}
                    </span>
                    <h3 className="text-lg font-bold text-[#230C42]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#3F2A5E]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Royal Glam Executive Dossier Card (NO thin AI stripe border) */}
        <aside className="glam-frame lg:col-span-5">
          <div className="overflow-hidden rounded-[10px] bg-white">
            {/* Full-Width Royal Amethyst -> Deep Orchid Banner */}
            <div className="bg-gradient-to-r from-[#4C1D95] via-[#6B21A8] to-[#86198F] px-6 py-5 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-pink-200">
                Syllabus Information
              </p>
              <h2 className="mt-1 text-2xl font-extrabold">
                Course Dossier
              </h2>
            </div>

            <div className="p-6 sm:p-7">
              <div className="divide-y divide-[#7E22CE]/12">
                <div className="flex items-center gap-3 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE5FF] text-[#5B21B6]">
                    <BookOpen className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
                      Course Code
                    </p>
                    <p className="text-sm font-bold text-[#230C42]">
                      {COURSE_DATA.code} · Technology for Teaching &amp; Learning 1
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE5FF] text-[#5B21B6]">
                    <UserCheck className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
                      Instructor
                    </p>
                    <p className="text-sm font-bold text-[#230C42]">
                      {COURSE_DATA.instructor}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE5FF] text-[#5B21B6]">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
                      Academic Term
                    </p>
                    <p className="text-sm font-bold text-[#230C42]">
                      {COURSE_DATA.semester}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 py-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFE5FF] text-[#5B21B6]">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B4E96]">
                      Program &amp; Block
                    </p>
                    <p className="text-sm font-bold text-[#230C42]">
                      {COURSE_DATA.program}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Tabular Stats */}
              <div className="mt-5 grid grid-cols-3 gap-2 rounded-lg bg-[#EFE5FF] p-4 text-center">
                {COURSE_DATA.stats.map((st) => (
                  <div key={st.label}>
                    <p className="text-2xl font-extrabold tabular-nums-meta text-[#5B21B6]">
                      {st.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#3F2A5E]">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('activities')}
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#5B21B6] to-[#7E22CE] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 active:scale-[0.98] cursor-pointer"
              >
                <span>Browse Coursework Archive</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
