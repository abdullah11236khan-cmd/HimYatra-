import { Search, MapPin, Compass, Clock } from 'lucide-react';

export default function QuickFinderBar({
  selectedState,
  setSelectedState,
  selectedCategory,
  setSelectedCategory,
  selectedDuration,
  setSelectedDuration,
  onFindTours,
}) {
  return (
    <section aria-label="Quick trip finder" className="relative z-20 mx-auto -mt-4 max-w-6xl px-4 sm:px-6 lg:px-8">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onFindTours();
        }}
        className="rounded-3xl bg-white p-4 sm:p-5 alpine-card-shadow border border-sky-100 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 items-end"
      >
        <div>
          <label htmlFor="qf-state" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
            Destination State
          </label>
          <select
            id="qf-state"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="field-input bg-slate-50/70 font-medium"
          >
            <option value="All">Himachal &amp; Uttarakhand (All)</option>
            <option value="Himachal Pradesh">Himachal Pradesh</option>
            <option value="Uttarakhand">Uttarakhand</option>
          </select>
        </div>

        <div>
          <label htmlFor="qf-category" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Compass className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
            Travel Style
          </label>
          <select
            id="qf-category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="field-input bg-slate-50/70 font-medium"
          >
            <option value="All">All Experiences</option>
            <option value="Adventure & Treks">Adventure &amp; Treks</option>
            <option value="Honeymoon">Honeymoon Escapes</option>
            <option value="Family">Family Holidays</option>
            <option value="Spiritual">Spiritual &amp; Dham Yatra</option>
            <option value="Road Trips">Himalayan Road Trips</option>
          </select>
        </div>

        <div>
          <label htmlFor="qf-duration" className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Clock className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
            Trip Duration
          </label>
          <select
            id="qf-duration"
            value={selectedDuration}
            onChange={(e) => setSelectedDuration(e.target.value)}
            className="field-input bg-slate-50/70 font-medium"
          >
            <option value="All">Any Duration</option>
            <option value="short">Weekend (3–4 Days)</option>
            <option value="medium">Classic (5–6 Days)</option>
            <option value="long">Expedition (7+ Days)</option>
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0b63b8] px-5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#084e94] cursor-pointer"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>Show Matching Tours</span>
        </button>
      </form>
    </section>
  );
}
