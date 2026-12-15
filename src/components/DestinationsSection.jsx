import { useState } from 'react';
import { Mountain, Calendar, ArrowRight, MapPin } from 'lucide-react';
import { DESTINATIONS } from '../data/travelData';
import { formatINR } from '../utils/dialogHelpers';

export default function DestinationsSection({ onSelectDestination }) {
  const [stateFilter, setStateFilter] = useState('All');

  const filtered =
    stateFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.state === stateFilter);

  return (
    <section id="discover" className="py-16 sm:py-22 bg-gradient-to-b from-white via-sky-50/35 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0b63b8]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Discover Devbhoomi
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Iconic Valleys Across Himachal &amp; Uttarakhand
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Handpicked alpine circuits, glacial lakes, spiritual dhams, and pine-forest retreats designed for Indian travellers.
            </p>
          </div>

          {/* State Toggle Pills */}
          <div
            role="tablist"
            aria-label="Filter destinations by state"
            className="inline-flex rounded-full bg-slate-100 p-1.5 self-start md:self-auto"
          >
            {['All', 'Himachal Pradesh', 'Uttarakhand'].map((tab) => {
              const active = stateFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStateFilter(tab)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0b63b8] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab === 'All' ? 'All States' : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((dest) => (
            <article
              key={dest.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-sky-200"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sky-100">
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  width={480}
                  height={360}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-slate-900 backdrop-blur-sm">
                  {dest.state}
                </span>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <h3 className="font-display text-lg font-extrabold leading-snug">
                    {dest.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-sky-100 line-clamp-1">
                    {dest.tagline}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Mountain className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                      {dest.altitude}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                      {dest.bestTime}
                    </span>
                  </div>

                  <p className="mt-3 text-xs sm:text-[13px] text-slate-600 leading-relaxed line-clamp-3">
                    {dest.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-900"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Packages from
                    </span>
                    <span className="font-display text-base font-extrabold text-slate-900">
                      {formatINR(dest.startingPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0b63b8] cursor-pointer"
                  >
                    <span>Explore Tours</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
