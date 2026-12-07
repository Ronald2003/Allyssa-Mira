import { ExternalLink } from 'lucide-react';
import { COURSE_DATA, PROFILE, TABS } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-20 bg-[#230C42] text-purple-100">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#5B21B6] via-[#9333EA] to-[#DB2777]" />
      <div className="mx-auto max-w-[1180px] px-4 pb-24 pt-12 sm:px-6 sm:pb-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          {/* Identity (No Monogram Box) */}
          <div className="max-w-md">
            <span className="text-xl font-extrabold text-white">
              {PROFILE.firstName}{' '}
              <span className="font-display text-2xl italic font-bold text-[#F0ABFC]">
                {PROFILE.lastName}
              </span>
            </span>
            <p className="mt-3 text-sm text-purple-200/90">
              {PROFILE.program} — {PROFILE.section} · {PROFILE.campus}
            </p>
            <p className="mt-1 text-xs font-medium text-purple-300/80">
              {COURSE_DATA.code} · {COURSE_DATA.semester} · Instructor: {COURSE_DATA.instructor}
            </p>
          </div>

          {/* 5 Navigational Paths */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className="text-sm font-semibold text-purple-200 transition hover:text-white cursor-pointer"
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Connect */}
          <div className="lg:text-right">
            <p className="font-display text-lg italic text-purple-200/90">
              {PROFILE.tagline}
            </p>
            <a
              href={PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg border border-purple-300/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
            >
              <span>Facebook Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-6 text-xs font-medium text-purple-300/80 sm:flex-row">
          <p>© 2026 {PROFILE.name} · Academic Digital Portfolio</p>
          <p>Modern Barbie Executive · Royal Amethyst &amp; Deep Orchid</p>
        </div>
      </div>
    </footer>
  );
}
