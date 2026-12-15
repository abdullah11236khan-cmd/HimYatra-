import {
  ShieldCheck,
  MountainSnow,
  Headphones,
  Award,
  Star,
  ChevronDown,
} from 'lucide-react';
import { TESTIMONIALS, FAQS, HERO_ASSETS } from '../data/travelData';

export default function AboutAndTrustSection({ onOpenPlanner }) {
  const pillars = [
    {
      icon: MountainSnow,
      title: 'Born in Shimla, Rooted in the Hills',
      desc: 'Unlike aggregator marketplaces, our ground team, drivers, and trek leaders live in Himachal & Uttarakhand year-round.',
    },
    {
      icon: ShieldCheck,
      title: 'Verified Stays & Mountain-Safe Fleets',
      desc: 'Every hotel, homestay, and Innova/Tempo Traveller is personally inspected for winter heating, hygiene, and hill-driving safety.',
    },
    {
      icon: Headphones,
      title: '24/7 Local Trip Captain Support',
      desc: 'Live WhatsApp & call support from our Shimla and Rishikesh desks—whether you need a permit, route update, or medical aid.',
    },
    {
      icon: Award,
      title: 'Transparent INR Pricing, Zero Surprises',
      desc: 'Clear GST, toll, parking, and meal inclusions upfront with zero upfront inquiry fees and flexible weather rescheduling.',
    },
  ];

  return (
    <>
      {/* About Us Section */}
      <section id="about" className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl bg-sky-900 aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] shadow-xl">
                <img
                  src={HERO_ASSETS.horizonCard}
                  alt="Local HimYatra mountain guide overlooking snow-clad ridge"
                  loading="lazy"
                  width={600}
                  height={750}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-2 rounded-2xl bg-white/95 p-4 backdrop-blur-md text-center shadow-lg">
                  <div>
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#0b63b8]">
                      12.4k+
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      Happy Travellers
                    </span>
                  </div>
                  <div className="border-x border-slate-200">
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#0b63b8]">
                      4.9★
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      Google Rating
                    </span>
                  </div>
                  <div>
                    <span className="block font-display text-xl sm:text-2xl font-extrabold text-[#0b63b8]">
                      9+ Yrs
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      Himachal Ops
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b63b8]">
                  About HimYatra
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                  Crafted by Mountain Locals for Indian Explorers
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Headquartered in Shimla with dedicated base camps in Manali, Kaza, Rishikesh, and Joshimath, we bridge warm Himachali hospitality with seamless nationwide logistics—from Delhi Volvo boarding to private Chardham family yatras.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pillars.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200/80 bg-sky-50/45 p-5 transition-colors hover:border-sky-200 hover:bg-sky-50"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b63b8] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-3.5 font-display text-base font-extrabold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenPlanner}
                  className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#0b63b8] cursor-pointer"
                >
                  Customize a Private Family or Group Tour
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & FAQ Band */}
      <section className="py-16 sm:py-22 bg-gradient-to-b from-sky-50/60 to-white border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 space-y-16">
          {/* Reviews */}
          <div>
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0b63b8]">
                Verified Indian Travellers
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                Stories From the Mountains
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm text-slate-700 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-display text-sm font-extrabold text-slate-900">
                      {t.name}
                    </p>
                    <p className="text-xs font-medium text-slate-500">
                      {t.city} • <span className="text-[#0b63b8]">{t.trip}</span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Native <details> FAQ */}
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-7 space-y-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition-colors open:border-sky-300 open:bg-sky-50/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm sm:text-base font-bold text-slate-900">
                    <span>{faq.q}</span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-[#0b63b8] transition-transform duration-200 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
