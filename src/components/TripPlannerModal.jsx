import { useEffect, useRef, useState } from 'react';
import { X, Compass, CheckCircle2, Sparkles } from 'lucide-react';
import { submitCustomTripPlan } from '../lib/supabaseClient';
import { attachLightDismissFallback } from '../utils/dialogHelpers';

const SPOT_CHIPS = [
  'Manali & Solang',
  'Spiti Valley',
  'Shimla & Narkanda',
  'Bir Billing & Triund',
  'Kasol & Tosh',
  'Rishikesh',
  'Auli & Chopta',
  'Kedarnath / Do Dham',
  'Mussoorie & Landour',
  'Nainital & Corbett',
];

export default function TripPlannerModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [region, setRegion] = useState('Himachal & Uttarakhand');
  const [selectedSpots, setSelectedSpots] = useState(['Manali & Solang', 'Spiti Valley']);
  const [style, setStyle] = useState('Family / Comfort');
  const [budget, setBudget] = useState('₹15,000 – ₹25,000 / person');
  const [month, setMonth] = useState('May – June');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSubmitError('');
    }
  }, [isOpen]);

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

  const toggleSpot = (spot) => {
    setSelectedSpots((prev) =>
      prev.includes(spot) ? prev.filter((s) => s !== spot) : [...prev, spot]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);
    try {
      await submitCustomTripPlan({
        region,
        selectedSpots,
        style,
        month,
        budget,
        name,
        phone,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Could not submit your custom trip plan. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="planner-modal-title"
      className="alpine-modal"
    >
      <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-200 flex max-h-[90dvh] flex-col">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#064a94] to-[#0b63b8] px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Compass className="h-5 w-5 text-sky-200" aria-hidden="true" />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-sky-200">
                Custom Mountain Itinerary
              </span>
              <h1 id="planner-modal-title" className="font-display text-lg sm:text-xl font-extrabold">
                Plan Your Himalayan Journey
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close trip planner"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                Custom Plan Request Received!
              </h2>
              <p className="mx-auto max-w-md text-sm text-slate-600 leading-relaxed">
                Thank you, <strong>{name}</strong>. Our Shimla route specialist will WhatsApp your custom{' '}
                <strong>{region}</strong> itinerary ({selectedSpots.join(', ') || 'Curated Hills'}) to{' '}
                <strong>{phone}</strong> within 30 minutes.
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="mt-2 rounded-full bg-[#0b63b8] px-7 py-3 text-sm font-bold text-white hover:bg-[#084e94] cursor-pointer"
              >
                Back to Explore
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
                  1. Which state(s) would you like to explore?
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {['Himachal Pradesh', 'Uttarakhand', 'Himachal & Uttarakhand'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRegion(r)}
                      className={`rounded-xl border px-3 py-2.5 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                        region === r
                          ? 'border-[#0b63b8] bg-sky-50 text-[#0b63b8]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-600">
                  2. Pick places on your wishlist
                </span>
                <div className="flex flex-wrap gap-2">
                  {SPOT_CHIPS.map((spot) => {
                    const active = selectedSpots.includes(spot);
                    return (
                      <button
                        key={spot}
                        type="button"
                        onClick={() => toggleSpot(spot)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0b63b8] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {spot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="tp-style" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Trip Style
                  </label>
                  <select
                    id="tp-style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="field-input text-sm"
                  >
                    <option>Family / Comfort</option>
                    <option>Honeymoon Boutique</option>
                    <option>Adventure &amp; Treks</option>
                    <option>Spiritual Yatra</option>
                    <option>Friends Road Trip</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tp-month" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Travel Window
                  </label>
                  <select
                    id="tp-month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    className="field-input text-sm"
                  >
                    <option>This Month / Next 30 Days</option>
                    <option>May – June (Summer)</option>
                    <option>Jul – Sep (Monsoon Greens)</option>
                    <option>Oct – Nov (Autumn Clear Peaks)</option>
                    <option>Dec – Feb (Snowfall)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="tp-budget" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600">
                    Budget / Person
                  </label>
                  <select
                    id="tp-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="field-input text-sm"
                  >
                    <option>₹8,000 – ₹15,000 / person</option>
                    <option>₹15,000 – ₹25,000 / person</option>
                    <option>₹25,000 – ₹45,000 / person</option>
                    <option>₹45,000+ Luxury Private</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-slate-100 pt-4">
                <div>
                  <label htmlFor="tp-name" className="mb-1 block text-xs font-bold text-slate-700">
                    Your Name
                  </label>
                  <span id="tp-name-hint" className="mb-1 block text-[11px] text-slate-500">
                    So our trip captain knows who to address
                  </span>
                  <input
                    id="tp-name"
                    type="text"
                    required
                    minLength={2}
                    autofocus
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-describedby="tp-name-hint"
                    placeholder="e.g. Ananya Deshmukh"
                    className="field-input"
                  />
                  <div className="field-error">Please enter your name.</div>
                </div>

                <div>
                  <label htmlFor="tp-phone" className="mb-1 block text-xs font-bold text-slate-700">
                    WhatsApp / Phone Number
                  </label>
                  <span id="tp-phone-hint" className="mb-1 block text-[11px] text-slate-500">
                    10-digit Indian mobile number
                  </span>
                  <input
                    id="tp-phone"
                    type="tel"
                    required
                    pattern="(\+91[\-\s]?)?[6-9]\d{9}"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    aria-describedby="tp-phone-hint"
                    placeholder="9816044210"
                    className="field-input"
                  />
                  <div className="field-error">Enter a valid 10-digit Indian phone number.</div>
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
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0b63b8] py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#084e94] disabled:opacity-60 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{isSubmitting ? 'Submitting Plan...' : 'Get My Free Custom Plan & Quote'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}
