import { useEffect, useRef, useState } from 'react';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Users,
  Calendar,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { TOUR_PACKAGES } from '../data/travelData';
import { submitTourInquiry } from '../lib/supabaseClient';
import {
  attachLightDismissFallback,
  formatINR,
  getTodayISO,
} from '../utils/dialogHelpers';

const ROOM_TIERS = [
  { id: 'standard', label: 'Standard Comfort', extraPerAdult: 0 },
  { id: 'deluxe', label: 'Boutique Deluxe', extraPerAdult: 2500 },
  { id: 'luxury', label: 'Alpine Luxury', extraPerAdult: 5500 },
];

export default function BookingModal({
  isOpen,
  initialPackage,
  onClose,
  onConfirmBooking,
}) {
  const dialogRef = useRef(null);
  const [selectedPkgId, setSelectedPkgId] = useState(
    initialPackage?.id || TOUR_PACKAGES[0].id
  );
  const [travelDate, setTravelDate] = useState('');
  const [pickupHub, setPickupHub] = useState('Delhi');
  const [roomTier, setRoomTier] = useState('standard');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (initialPackage) {
      setSelectedPkgId(initialPackage.id);
      setPickupHub(initialPackage.pickupHubs[0] || 'Delhi');
    }
    setConfirmedBooking(null);
    setSubmitError('');
  }, [initialPackage, isOpen]);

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

  const currentPkg =
    TOUR_PACKAGES.find((p) => p.id === selectedPkgId) || TOUR_PACKAGES[0];
  const tierObj = ROOM_TIERS.find((t) => t.id === roomTier) || ROOM_TIERS[0];

  const perAdultPrice = currentPkg.price + tierObj.extraPerAdult;
  const perChildPrice = Math.round(perAdultPrice * 0.55);
  const subtotal = adults * perAdultPrice + children * perChildPrice;
  const gst = Math.round(subtotal * 0.05); // 5% Indian Tour Operator GST
  const grandTotal = subtotal + gst;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    const stateCode = currentPkg.state === 'Himachal Pradesh' ? 'HP' : 'UK';
    const refId = `SHK-${stateCode}-${Math.floor(1000 + Math.random() * 9000)}`;

    const reservation = {
      id: refId,
      packageId: currentPkg.id,
      packageTitle: currentPkg.title,
      state: currentPkg.state,
      durationLabel: currentPkg.durationLabel,
      travelDate,
      pickupHub,
      roomTier: tierObj.label,
      adults,
      children,
      fullName,
      phone,
      email,
      city,
      notes,
      grandTotal,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      await submitTourInquiry(reservation);
      setConfirmedBooking(reservation);
      onConfirmBooking(reservation);
    } catch (err) {
      setSubmitError(err.message || 'Could not save your inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="booking-modal-title"
      className="alpine-modal"
    >
      <div className="flex max-h-[90dvh] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-[#064a94] to-[#0b63b8] px-5 py-4 text-white sm:px-7">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-200">
              Himachal &amp; Uttarakhand Tour Inquiry
            </span>
            <h1
              id="booking-modal-title"
              className="font-display text-lg sm:text-xl font-extrabold"
            >
              {confirmedBooking ? 'Inquiry Sent!' : 'Book & Send Tour Inquiry'}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close booking dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {confirmedBooking ? (
            <div className="mx-auto max-w-xl py-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                Namaste {confirmedBooking.fullName}! Your inquiry has been sent.
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Our Shimla / Rishikesh trip desk has received your request and sent the itinerary details to{' '}
                <strong className="text-slate-900">{confirmedBooking.email}</strong>.
              </p>

              <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-5 text-left space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sky-200/70 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Inquiry Reference
                  </span>
                  <span className="rounded-full bg-[#0b63b8] px-3.5 py-1 font-mono text-sm font-bold text-white">
                    {confirmedBooking.id}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">Package</span>
                    <span className="font-bold text-slate-900">{confirmedBooking.packageTitle}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Departure Date</span>
                    <span className="font-bold text-slate-900">{confirmedBooking.travelDate}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Pickup Hub</span>
                    <span className="font-bold text-slate-900">{confirmedBooking.pickupHub}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Travellers &amp; Stay</span>
                    <span className="font-bold text-slate-900">
                      {confirmedBooking.adults} Adults
                      {confirmedBooking.children > 0 ? `, ${confirmedBooking.children} Child` : ''} •{' '}
                      {confirmedBooking.roomTier}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-sky-200/70 pt-3">
                  <div>
                    <span className="block text-xs text-slate-500">
                      Callback Status
                    </span>
                    <span className="font-display text-base font-extrabold text-emerald-700">
                      Desk Assigned (Zero Upfront Fee)
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-slate-500">Estimated Package Total</span>
                    <span className="font-bold text-slate-900">
                      {formatINR(confirmedBooking.grandTotal)} (incl. 5% GST)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="rounded-full bg-[#0b63b8] px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-[#084e94] cursor-pointer"
                >
                  Done &amp; Return to Site
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-7 lg:grid-cols-12">
              {/* Left Form Fields */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <label htmlFor="bk-package" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Selected Tour Package
                  </label>
                  <select
                    id="bk-package"
                    value={selectedPkgId}
                    onChange={(e) => {
                      const next = TOUR_PACKAGES.find((p) => p.id === e.target.value);
                      setSelectedPkgId(e.target.value);
                      if (next) setPickupHub(next.pickupHubs[0]);
                    }}
                    className="field-input font-semibold"
                    autofocus
                  >
                    {TOUR_PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.durationLabel} — {formatINR(p.price)}/p)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="bk-date" className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <Calendar className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                      Departure Date
                    </label>
                    <span id="bk-date-hint" className="mb-1.5 block text-xs text-slate-500">
                      Choose your preferred start date
                    </span>
                    <input
                      id="bk-date"
                      type="date"
                      required
                      min={getTodayISO()}
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      aria-describedby="bk-date-hint"
                      className="field-input"
                    />
                    <div className="field-error">Please select a valid upcoming departure date.</div>
                  </div>

                  <div>
                    <label htmlFor="bk-hub" className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <MapPin className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                      Pickup Hub
                    </label>
                    <span id="bk-hub-hint" className="mb-1.5 block text-xs text-slate-500">
                      Boarding city for Volvo or SUV
                    </span>
                    <select
                      id="bk-hub"
                      value={pickupHub}
                      onChange={(e) => setPickupHub(e.target.value)}
                      aria-describedby="bk-hub-hint"
                      className="field-input"
                    >
                      {currentPkg.pickupHubs.map((hub) => (
                        <option key={hub} value={hub}>
                          {hub}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Room Tier & Travellers */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Stay Comfort Tier
                    </span>
                    <div className="space-y-2">
                      {ROOM_TIERS.map((tier) => (
                        <label
                          key={tier.id}
                          className={`flex cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                            roomTier === tier.id
                              ? 'border-[#0b63b8] bg-sky-50 text-[#0b63b8]'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="radio"
                              name="roomTier"
                              value={tier.id}
                              checked={roomTier === tier.id}
                              onChange={() => setRoomTier(tier.id)}
                              className="accent-[#0b63b8]"
                            />
                            {tier.label}
                          </span>
                          <span className="text-xs font-bold">
                            {tier.extraPerAdult === 0
                              ? 'Included'
                              : `+${formatINR(tier.extraPerAdult)}/p`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <Users className="h-3.5 w-3.5 text-[#0b63b8]" aria-hidden="true" />
                      Travellers
                    </span>
                    <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="block text-sm font-bold text-slate-900">Adults</span>
                          <span className="text-xs text-slate-500">Age 12+ yrs</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setAdults((v) => Math.max(1, v - 1))}
                            aria-label="Decrease adults"
                            className="h-8 w-8 rounded-full border border-slate-300 bg-white font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-5 text-center text-sm font-bold">{adults}</span>
                          <button
                            type="button"
                            onClick={() => setAdults((v) => Math.min(20, v + 1))}
                            aria-label="Increase adults"
                            className="h-8 w-8 rounded-full border border-slate-300 bg-white font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-slate-200 pt-2.5">
                        <div>
                          <span className="block text-sm font-bold text-slate-900">Children</span>
                          <span className="text-xs text-slate-500">5–11 yrs (45% off)</span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setChildren((v) => Math.max(0, v - 1))}
                            aria-label="Decrease children"
                            className="h-8 w-8 rounded-full border border-slate-300 bg-white font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-5 text-center text-sm font-bold">{children}</span>
                          <button
                            type="button"
                            onClick={() => setChildren((v) => Math.min(10, v + 1))}
                            aria-label="Increase children"
                            className="h-8 w-8 rounded-full border border-slate-300 bg-white font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lead Traveller Details */}
                <div className="border-t border-slate-100 pt-4 space-y-4">
                  <h2 className="font-display text-base font-extrabold text-slate-900">
                    Lead Traveller Contact
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="mb-1 block text-xs font-bold text-slate-700">
                        Full Name
                      </label>
                      <span id="bk-name-hint" className="mb-1 block text-[11px] text-slate-500">
                        As per Aadhaar / ID card
                      </span>
                      <input
                        id="bk-name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        aria-describedby="bk-name-hint"
                        placeholder="e.g. Siddharth Kapoor"
                        className="field-input"
                      />
                      <div className="field-error">Please enter your full name (at least 2 characters).</div>
                    </div>

                    <div>
                      <label htmlFor="bk-phone" className="mb-1 block text-xs font-bold text-slate-700">
                        WhatsApp / Mobile Number
                      </label>
                      <span id="bk-phone-hint" className="mb-1 block text-[11px] text-slate-500">
                        10-digit Indian mobile number
                      </span>
                      <input
                        id="bk-phone"
                        type="tel"
                        required
                        pattern="(\+91[\-\s]?)?[6-9]\d{9}"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        aria-describedby="bk-phone-hint"
                        placeholder="9816044210"
                        className="field-input"
                      />
                      <div className="field-error">Enter a valid 10-digit Indian mobile number.</div>
                    </div>

                    <div>
                      <label htmlFor="bk-email" className="mb-1 block text-xs font-bold text-slate-700">
                        Email Address
                      </label>
                      <span id="bk-email-hint" className="mb-1 block text-[11px] text-slate-500">
                        Format: name@example.com
                      </span>
                      <input
                        id="bk-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-describedby="bk-email-hint"
                        placeholder="siddharth@example.com"
                        className="field-input"
                      />
                      <div className="field-error">Enter a valid email address for your voucher.</div>
                    </div>

                    <div>
                      <label htmlFor="bk-city" className="mb-1 block text-xs font-bold text-slate-700">
                        Origin City
                      </label>
                      <span id="bk-city-hint" className="mb-1 block text-[11px] text-slate-500">
                        Where you are travelling from
                      </span>
                      <input
                        id="bk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        aria-describedby="bk-city-hint"
                        placeholder="e.g. Mumbai / Bengaluru / Delhi"
                        className="field-input"
                      />
                      <div className="field-error">Please enter your origin city.</div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="bk-notes" className="mb-1 block text-xs font-bold text-slate-700">
                      Special Requests (Optional)
                    </label>
                    <input
                      id="bk-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Jain meals, honeymoon decor, ground-floor room for elders..."
                      className="field-input"
                    />
                  </div>
                </div>
              </div>

              {/* Right Live Fare Summary */}
              <div className="lg:col-span-5">
                <div className="sticky top-0 rounded-2xl border border-sky-200 bg-sky-50/75 p-5 space-y-4">
                  <div className="flex items-center gap-3 border-b border-sky-200/70 pb-4">
                    <img
                      src={currentPkg.image}
                      alt={currentPkg.title}
                      width={120}
                      height={90}
                      className="h-16 w-20 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0b63b8]">
                        {currentPkg.state} • {currentPkg.durationLabel}
                      </span>
                      <h3 className="font-display text-sm font-extrabold text-slate-900 leading-snug">
                        {currentPkg.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-700">
                      <span>
                        {adults} Adult{adults > 1 ? 's' : ''} × {formatINR(perAdultPrice)}
                      </span>
                      <span className="font-semibold">{formatINR(adults * perAdultPrice)}</span>
                    </div>
                    {children > 0 && (
                      <div className="flex justify-between text-slate-700">
                        <span>
                          {children} Child{children > 1 ? 'ren' : ''} × {formatINR(perChildPrice)}
                        </span>
                        <span className="font-semibold">
                          {formatINR(children * perChildPrice)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600 text-xs">
                      <span>GST (5%) &amp; Mountain Permits</span>
                      <span className="font-semibold">{formatINR(gst)}</span>
                    </div>
                    <div className="flex justify-between border-t border-sky-200 pt-2.5 font-display text-lg font-extrabold text-slate-900">
                      <span>Total Package Cost</span>
                      <span>{formatINR(grandTotal)}</span>
                    </div>
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0b63b8] py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#084e94] disabled:opacity-60 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}</span>
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Free rescheduling for weather / pass closures
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
