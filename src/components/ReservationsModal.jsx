import { useEffect, useRef } from 'react';
import { X, CalendarCheck2, Trash2, MapPin } from 'lucide-react';
import { attachLightDismissFallback, formatINR } from '../utils/dialogHelpers';

export default function ReservationsModal({
  isOpen,
  reservations,
  onClose,
  onCancelReservation,
}) {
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

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="reservations-modal-title"
      className="alpine-modal"
    >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200 flex max-h-[88dvh] flex-col">
        <div className="flex items-center justify-between bg-[#0b63b8] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <CalendarCheck2 className="h-5 w-5 text-sky-200" aria-hidden="true" />
            <h1 id="reservations-modal-title" className="font-display text-lg sm:text-xl font-extrabold">
              Your Tour Inquiries ({reservations.length})
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            autofocus
            aria-label="Close reservations"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {reservations.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-600">
              You have no active inquiries yet. Pick any Himachal or Uttarakhand tour to send an inquiry!
            </p>
          ) : (
            reservations.map((res) => (
              <div
                key={res.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0b63b8] px-3 py-1 font-mono text-xs font-bold text-white">
                    {res.id}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                    Inquiry Submitted • {res.createdAt}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-base font-extrabold text-slate-900">
                    {res.packageTitle}
                  </h2>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                    Pickup: {res.pickupHub} • Date: {res.travelDate} • {res.adults} Adults
                    {res.children > 0 ? `, ${res.children} Child` : ''}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-xs">
                  <span className="text-slate-600">
                    Estimated Total: <strong className="text-slate-900">{formatINR(res.grandTotal)}</strong> ({res.roomTier})
                  </span>
                  <button
                    type="button"
                    onClick={() => onCancelReservation(res.id)}
                    className="inline-flex items-center gap-1 font-bold text-rose-600 hover:text-rose-800 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove Inquiry
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </dialog>
  );
}
