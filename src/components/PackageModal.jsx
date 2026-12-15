import { useEffect, useRef } from 'react';
import {
  X,
  MapPin,
  Clock,
  Star,
  Calendar,
  CheckCircle2,
  XCircle,
  Bus,
} from 'lucide-react';
import { attachLightDismissFallback, formatINR } from '../utils/dialogHelpers';

export default function PackageModal({ pkg, onClose, onBook }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const cleanup = attachLightDismissFallback(dialog);

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    return () => {
      cleanup();
      dialog.removeEventListener('close', handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (pkg && !dialog.open) {
      dialog.showModal();
    } else if (!pkg && dialog.open) {
      dialog.close();
    }
  }, [pkg]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="pkg-modal-title"
      className="alpine-modal"
    >
      {pkg && (
        <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200">
          {/* Modal Hero */}
          <div className="relative h-52 sm:h-64 shrink-0 overflow-hidden bg-sky-900">
            <img
              src={pkg.image}
              alt={pkg.title}
              fetchPriority="low"
              width={900}
              height={420}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/20" />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              autofocus
              aria-label="Close package details"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md hover:bg-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="absolute bottom-4 left-5 right-5 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-[#0b63b8] px-3 py-1">
                  {pkg.state}
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                  {pkg.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {pkg.durationLabel}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-slate-950">
                  <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  {pkg.rating}
                </span>
              </div>
              <h1
                id="pkg-modal-title"
                className="mt-2.5 font-display text-xl sm:text-2xl font-extrabold leading-tight"
              >
                {pkg.title}
              </h1>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-7">
            {/* Quick Meta Strip */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-2xl bg-sky-50/80 p-4 border border-sky-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0b63b8]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Route
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900">
                    {pkg.route}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Bus className="mt-0.5 h-4 w-4 shrink-0 text-[#0b63b8]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Pickup Hubs
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900">
                    {pkg.pickupHubs.join(' • ')}
                  </span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#0b63b8]" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Best Season
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-900">
                    {pkg.bestSeason}
                  </span>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Trip Highlights
              </h2>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {pkg.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0b63b8]"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Day-by-Day Itinerary
              </h2>
              <div className="mt-3 space-y-3 border-l-2 border-sky-200 pl-4 ml-1.5">
                {pkg.itinerary.map((step) => (
                  <div key={step.day} className="relative">
                    <span
                      className="absolute -left-[23px] top-1.5 h-3 w-3 rounded-full border-2 border-[#0b63b8] bg-white"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#0b63b8]">
                      {step.day}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4">
                <h3 className="font-display text-sm font-extrabold text-emerald-900">
                  What&apos;s Included
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {pkg.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-4">
                <h3 className="font-display text-sm font-extrabold text-rose-900">
                  Exclusions
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {pkg.exclusions.map((exc) => (
                    <li
                      key={exc}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <XCircle className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Modal Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-7">
            <div>
              <span className="block text-xs font-medium text-slate-500">
                Starting Package Price
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-2xl font-extrabold text-slate-900">
                  {formatINR(pkg.price)}
                </span>
                <span className="text-xs text-slate-500">/ per person</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const selected = pkg;
                  dialogRef.current?.close();
                  onBook(selected);
                }}
                className="rounded-full bg-[#0b63b8] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#084e94] cursor-pointer"
              >
                Send Inquiry
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
