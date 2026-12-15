import { Play, ArrowRight } from 'lucide-react';
import { HERO_ASSETS } from '../data/travelData';

export default function Hero({ onOpenPlanner, onOpenEscapes }) {
  return (
    <section
      id="top"
      className="relative min-h-[92svh] lg:min-h-[95svh] w-full overflow-hidden hero-sky-bg flex flex-col justify-between pt-28 sm:pt-30 pb-8 sm:pb-10"
    >
      {/* Full-bleed Himalayan alpine hero visual (LCP candidate) */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src={HERO_ASSETS.heroImage}
          alt="Snowboarder and mountain adventurer soaring over sunlit Himalayan peaks in Himachal Pradesh"
          fetchPriority="high"
          width={1600}
          height={900}
          className="h-full w-full object-cover object-[72%_center] sm:object-center"
        />
        {/* Left-side alpine blue gradient & bottom mist fade matching the reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(7, 74, 152, 0.88) 0%, rgba(11, 99, 184, 0.52) 42%, rgba(11, 99, 184, 0.08) 76%, rgba(11, 99, 184, 0) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 sm:h-52"
          style={{
            background:
              'linear-gradient(to top, rgba(244, 249, 255, 0.96) 0%, rgba(235, 245, 255, 0.68) 45%, rgba(255, 255, 255, 0) 100%)',
          }}
        />
      </div>

      {/* Center / Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 lg:pt-12">
        <div className="max-w-2xl lg:max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-md border border-white/25">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden="true" />
            Himachal Pradesh &amp; Uttarakhand Specialists
          </div>

          {/* Oversized staggered display headline matching the reference */}
          <h1 className="font-display font-extrabold uppercase tracking-[-0.03em] text-white leading-[0.94] drop-shadow-sm">
            <span className="block text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              JOURNEYS
            </span>
            <span className="block text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] sm:pl-16 md:pl-24 lg:pl-32">
              DESIGNED
            </span>
            <span className="block text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              AROUND YOU
            </span>
          </h1>

          <p className="mt-4 max-w-md text-sm sm:text-base text-sky-50/95 font-medium leading-relaxed">
            Curated Himachal &amp; Uttarakhand tours from Delhi, Chandigarh &amp; Shimla—crafted by locals who know every pass, valley, and hidden stay.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenPlanner}
              className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-slate-900 hero-pill-shadow transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sky-50 cursor-pointer"
            >
              Plan Your Trip
            </button>
            <a
              href="#tours"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900/35 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md border border-white/30 transition-colors hover:bg-slate-900/50"
            >
              <span>Browse Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Hero Row: Limited Escapes badge on left + Floating Chase New Horizons card on right */}
        <div className="mt-10 sm:mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          {/* Bottom-left Play / Limited Escapes trigger */}
          <button
            type="button"
            onClick={onOpenEscapes}
            className="group inline-flex items-center gap-3.5 text-left self-start cursor-pointer focus:outline-none"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-600/45 text-white backdrop-blur-md border border-white/40 transition-transform group-hover:scale-105 group-hover:bg-[#0b63b8]">
              <Play className="h-4 w-4 fill-current translate-x-0.5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-900">
                Limited Escapes
              </span>
              <span className="block text-sm font-medium text-slate-800">
                Your next Escape Starts Here
              </span>
            </span>
          </button>

          {/* Bottom-right Floating White Featured Card matching reference */}
          <div className="w-full sm:w-[410px] md:w-[440px] rounded-2xl bg-white/95 p-3.5 sm:p-4 backdrop-blur-md alpine-card-shadow border border-white flex items-stretch gap-3.5 sm:gap-4">
            <div className="w-28 sm:w-40 shrink-0 overflow-hidden rounded-xl bg-sky-100">
              <img
                src={HERO_ASSETS.horizonCard}
                alt="Alpine trekker overlooking snow-covered Himalayan ridges"
                width={320}
                height={200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between py-0.5">
              <div>
                <h2 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                  Chase New Horizons
                </h2>
                <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-snug">
                  Wake up somewhere extraordinary. Hike higher, dive deeper across Himachal &amp; Uttarakhand.
                </p>
              </div>
              <a
                href="#discover"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 underline decoration-slate-400 underline-offset-4 hover:text-[#0b63b8] hover:decoration-[#0b63b8] transition-colors self-start"
              >
                <span>Explore More</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
