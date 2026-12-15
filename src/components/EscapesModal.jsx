import { useEffect, useRef } from 'react';
import { X, Flame, Calendar, ArrowRight } from 'lucide-react';
import { TOUR_PACKAGES } from '../data/travelData';
import { attachLightDismissFallback, formatINR } from '../utils/dialogHelpers';

export default function EscapesModal({ isOpen, onClose, onBookPackage }) {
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
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const limitedBatches = [
    {
      pkg: TOUR_PACKAGES[1],
      departure: 'Every Saturday from Chandigarh / Shimla',
      seatsLeft: 4,
    },
    {
      pkg: TOUR_PACKAGES[0],
      departure: 'Every Friday Evening from Delhi Majnu Ka Tilla',
      seatsLeft: 6,
    },
    {
      pkg: TOUR_PACKAGES[2],
      departure: 'Every Friday from Delhi / Haridwar',
      seatsLeft: 5,
    },
  ];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="escapes-modal-title"
      className="alpine-modal"
    >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200 flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between bg-slate-950 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-amber-400" aria-hidden="true" />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-sky-300">
                Fixed Weekly Departures
              </span>
              <h1 id="escapes-modal-title" className="font-display text-lg sm:text-xl font-extrabold">
                Limited Escapes — Upcoming Batches
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            autofocus
            aria-label="Close limited escapes dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {limitedBatches.map(({ pkg, departure, seatsLeft }) => (
            <div
              key={pkg.id}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-slate-200 p-4 hover:border-sky-300 transition-colors"
            >
              <img
                src={pkg.image}
                alt={pkg.title}
                width={200}
                height={150}
                className="h-32 sm:h-28 w-full sm:w-36 rounded-xl object-cover shrink-0"
              />
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0b63b8] uppercase tracking-wider">
                      {pkg.state} • {pkg.durationLabel}
                    </span>
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                      Only {seatsLeft} seats left
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-base font-extrabold text-slate-900">
                    {pkg.title}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Calendar className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                    {departure}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                  <span className="font-display text-lg font-extrabold text-slate-900">
                    {formatINR(pkg.price)}
                    <span className="text-xs font-medium text-slate-500"> / person</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      dialogRef.current?.close();
                      onBookPackage(pkg);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0b63b8] px-4 py-2 text-xs font-bold text-white hover:bg-[#084e94] cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
}
