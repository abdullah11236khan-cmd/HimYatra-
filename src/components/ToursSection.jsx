import { useMemo } from 'react';
import {
  Star,
  Clock,
  MapPin,
  CheckCircle2,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { DESTINATIONS, TOUR_PACKAGES } from '../data/travelData';
import { formatINR } from '../utils/dialogHelpers';

const CATEGORIES = [
  'All',
  'Adventure & Treks',
  'Honeymoon',
  'Family',
  'Spiritual',
  'Road Trips',
];

export default function ToursSection({
  selectedState,
  setSelectedState,
  selectedCategory,
  setSelectedCategory,
  selectedDuration,
  setSelectedDuration,
  selectedDestinationId,
  setSelectedDestinationId,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onViewPackage,
  onBookPackage,
}) {
  const activeDestination = DESTINATIONS.find(
    (d) => d.id === selectedDestinationId
  );

  const filteredTours = useMemo(() => {
    let list = [...TOUR_PACKAGES];

    if (selectedState !== 'All') {
      list = list.filter((p) => p.state === selectedState);
    }

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedDestinationId) {
      list = list.filter((p) => p.destinationId === selectedDestinationId);
    }

    if (selectedDuration === 'short') {
      list = list.filter((p) => p.durationDays <= 4);
    } else if (selectedDuration === 'medium') {
      list = list.filter((p) => p.durationDays >= 5 && p.durationDays <= 6);
    } else if (selectedDuration === 'long') {
      list = list.filter((p) => p.durationDays >= 7);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.route.toLowerCase().includes(q) ||
          p.state.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [
    selectedState,
    selectedCategory,
    selectedDuration,
    selectedDestinationId,
    searchQuery,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setSelectedState('All');
    setSelectedCategory('All');
    setSelectedDuration('All');
    setSelectedDestinationId(null);
    setSearchQuery('');
    setSortBy('recommended');
  };

  return (
    <section id="tours" className="py-16 sm:py-22 bg-slate-50/70 border-y border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0b63b8]">
              Curated Packages
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Himachal &amp; Uttarakhand Tour Packages
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
              Transparent INR pricing with verified hill stays, mountain captains, and flexible pickups from Delhi, Chandigarh, Shimla &amp; Haridwar.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="tour-sort" className="sr-only">
              Sort tour packages
            </label>
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
              <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <select
                id="tour-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Box */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Manali, Spiti, Kedarnath, Auli, Rishikesh..."
                aria-label="Search tour packages"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0b63b8] focus:bg-white focus:outline-none"
              />
            </div>

            {/* State & Duration Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              {['All', 'Himachal Pradesh', 'Uttarakhand'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setSelectedState(st);
                    setSelectedDestinationId(null);
                  }}
                  className={`rounded-full px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
                    selectedState === st
                      ? 'bg-[#0b63b8] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {st === 'All' ? 'Both States' : st}
                </button>
              ))}

              <select
                aria-label="Filter by duration"
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="All">All Durations</option>
                <option value="short">3–4 Days</option>
                <option value="medium">5–6 Days</option>
                <option value="long">7+ Days</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-sky-50/80 text-slate-700 hover:bg-sky-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}

            {activeDestination && (
              <button
                type="button"
                onClick={() => setSelectedDestinationId(null)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-200 cursor-pointer"
              >
                <span>Location: {activeDestination.name}</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Packages Grid */}
        {filteredTours.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h3 className="font-display text-xl font-bold text-slate-900">
              No packages match your current filters
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing a filter or let our Himachal team craft a custom itinerary for your dates.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 rounded-full bg-[#0b63b8] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#084e94] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTours.map((tour) => (
              <article
                key={tour.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Card Media */}
                <div className="relative aspect-[16/10] overflow-hidden bg-sky-100">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#0b63b8] px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                      {tour.state}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-slate-900">
                      {tour.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/65 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                      <Clock className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      {tour.durationLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/65 px-2.5 py-1 text-xs font-semibold backdrop-blur-sm">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      {tour.rating} ({tour.reviewsCount})
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#0b63b8]">
                      <span>{tour.category}</span>
                      <span className="text-slate-500">{tour.groupType}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                      {tour.title}
                    </h3>

                    <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-slate-600">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0b63b8]" aria-hidden="true" />
                      <span>{tour.route}</span>
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {tour.inclusions.slice(0, 3).map((inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2
                            className="h-3.5 w-3.5 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing & Actions */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-slate-400 line-through">
                            {formatINR(tour.originalPrice)}
                          </span>
                          <span className="rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                            Save {formatINR(tour.originalPrice - tour.price)}
                          </span>
                        </div>
                        <div className="mt-0.5 flex items-baseline gap-1">
                          <span className="font-display text-2xl font-extrabold text-slate-900">
                            {formatINR(tour.price)}
                          </span>
                          <span className="text-xs font-medium text-slate-500">
                            / person
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => onViewPackage(tour)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-50 cursor-pointer"
                      >
                        View Itinerary
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookPackage(tour)}
                        className="rounded-xl bg-[#0b63b8] px-3 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#084e94] cursor-pointer"
                      >
                        Send Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
