import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { submitContactInquiry } from '../lib/supabaseClient';

export default function ContactFooter() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);
    try {
      await submitContactInquiry({ name, phone, message });
      setSent(true);
      setName('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setSubmitError(err.message || 'Could not send callback request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="bg-slate-950 text-slate-200">
      {/* Contact Inquiry Band */}
      <div className="border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center rounded-full bg-[#0b63b8]/25 border border-[#338ce0]/40 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-300">
                Talk to Our Shimla &amp; Rishikesh Desk
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Ready for the Mountains? Let&apos;s Plan Your Escape.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed max-w-xl">
                Have questions about winter road conditions, Kedarnath helicopter bookings, honeymoon upgrades, or corporate group departures? Drop your details for a quick callback.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div className="flex items-start gap-3 rounded-2xl bg-slate-900/90 p-4 border border-slate-800">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Himachal Head Office</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Lower Mall Road, Near Scandal Point, Shimla, HP 171001
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl bg-slate-900/90 p-4 border border-slate-800">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-white">Uttarakhand Base Desk</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Nainital, Haldwani , Rishikesh, UK 263139
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-sm">
                <a
                  href="tel:+919368358932"
                  className="inline-flex items-center gap-2 font-semibold text-white hover:text-sky-300"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  +91 9368358932
                </a>
                <a
                  href="mailto:Abdullahtrip@HimYatra.com"
                  className="inline-flex items-center gap-2 font-semibold text-white hover:text-sky-300"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  Abdullahtrip@HimYatra
                </a>
              </div>
            </div>

            {/* Callback Form */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white p-6 sm:p-8 text-slate-900 shadow-2xl">
                {sent ? (
                  <div className="py-10 text-center space-y-3">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      Callback Request Sent!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Our Himachal travel advisor will reach out to you shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-2 rounded-full bg-[#0b63b8] px-5 py-2 text-xs font-bold text-white hover:bg-[#084e94] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      Request a Quick Callback
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="ct-name" className="mb-1 block text-xs font-bold text-slate-700">
                          Full Name
                        </label>
                        <span id="ct-name-hint" className="mb-1 block text-[11px] text-slate-500">
                          Your first and last name
                        </span>
                        <input
                          id="ct-name"
                          type="text"
                          required
                          minLength={2}
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          aria-describedby="ct-name-hint"
                          placeholder="Vikram Chauhan"
                          className="field-input"
                        />
                        <div className="field-error">Please enter your name.</div>
                      </div>

                      <div>
                        <label htmlFor="ct-phone" className="mb-1 block text-xs font-bold text-slate-700">
                          Mobile / WhatsApp
                        </label>
                        <span id="ct-phone-hint" className="mb-1 block text-[11px] text-slate-500">
                          10-digit Indian number
                        </span>
                        <input
                          id="ct-phone"
                          type="tel"
                          required
                          pattern="(\+91[\-\s]?)?[6-9]\d{9}"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          aria-describedby="ct-phone-hint"
                          placeholder="9816044210"
                          className="field-input"
                        />
                        <div className="field-error">Enter a valid 10-digit mobile number.</div>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="ct-msg" className="mb-1 block text-xs font-bold text-slate-700">
                        Where would you like to travel?
                      </label>
                      <span id="ct-msg-hint" className="mb-1 block text-[11px] text-slate-500">
                        Mention dates, group size, and pickup city
                      </span>
                      <textarea
                        id="ct-msg"
                        rows={3}
                        required
                        minLength={8}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        aria-describedby="ct-msg-hint"
                        placeholder="Looking for a 6-day Spiti or Auli tour from Chandigarh in May for 4 friends..."
                        className="field-input resize-none"
                      />
                      <div className="field-error">Please share a few details about your trip.</div>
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
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b63b8] py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#084e94] disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{isSubmitting ? 'Sending...' : 'Request Free Callback'}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b63b8] text-white">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 3L2 19h6.2l3.8-6.4L15.8 19H22L12 3z" />
                </svg>
              </span>
              <span className="font-display text-lg font-extrabold text-white">
                HimYatra
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              Himachal Tourism registered travel outfit crafting authentic Himalayan holidays across Himachal Pradesh and Uttarakhand.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-300">
              Himachal Highlights
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li><a href="#tours" className="hover:text-white">Manali &amp; Solang Snow Tours</a></li>
              <li><a href="#tours" className="hover:text-white">Spiti Valley Circuits</a></li>
              <li><a href="#tours" className="hover:text-white">Shimla &amp; Mashobra Honeymoons</a></li>
              <li><a href="#tours" className="hover:text-white">Dharamshala &amp; Bir Paragliding</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-300">
              Uttarakhand Highlights
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li><a href="#tours" className="hover:text-white">Auli &amp; Chopta–Tungnath</a></li>
              <li><a href="#tours" className="hover:text-white">Kedarnath &amp; Badrinath Yatra</a></li>
              <li><a href="#tours" className="hover:text-white">Rishikesh Rafting &amp; Landour</a></li>
              <li><a href="#tours" className="hover:text-white">Nainital &amp; Corbett Family</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-300">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li><a href="#discover" className="hover:text-white">Discover Destinations</a></li>
              <li><a href="#tours" className="hover:text-white">All Tour Packages</a></li>
              <li><a href="#about" className="hover:text-white">About Us &amp; Safety</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Shimla Desk</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} HimYatra Holidays Pvt. Ltd. (Shimla, Himachal Pradesh). All rights reserved.</p>
          <p>HP Tourism Reg. No: HPT-SML-2026-418 • Prices in INR (₹)</p>
        </div>
      </div>
    </footer>
  );
}
