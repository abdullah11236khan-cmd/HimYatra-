import { useEffect, useRef, useState } from 'react';
import { Menu, X, CalendarCheck2, ArrowUpRight } from 'lucide-react';
import { attachLightDismissFallback } from '../utils/dialogHelpers';

export default function Navbar({
  onOpenPlanner,
  onOpenReservations,
  reservationsCount,
}) {
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    return attachLightDismissFallback(dialog);
  }, []);

  const openDrawer = () => {
    drawerRef.current?.showModal();
  };

  const closeDrawer = () => {
    drawerRef.current?.close();
  };

  const navLinks = [
    { label: 'Discover', href: '#discover' },
    { label: 'About Us', href: '#about' },
    { label: 'Tours', href: '#tours' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-md shadow-sm border-b border-slate-200/70 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                scrolled
                  ? 'bg-[#0b63b8] text-white'
                  : 'bg-white text-[#0b63b8]'
              }`}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 3L2 19h6.2l3.8-6.4L15.8 19H22L12 3zm0 11.6L9.9 18h4.2L12 14.6z" />
              </svg>
            </span>
            <span
              className={`font-display text-lg sm:text-xl font-extrabold tracking-tight transition-colors ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              HimYatra
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center md:gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-slate-700 hover:text-[#0b63b8]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {reservationsCount > 0 && (
              <button
                type="button"
                onClick={onOpenReservations}
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  scrolled
                    ? 'bg-sky-50 text-[#0b63b8] border border-sky-200 hover:bg-sky-100'
                    : 'bg-white/15 text-white border border-white/30 backdrop-blur-sm hover:bg-white/25'
                }`}
              >
                <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>My Trips ({reservationsCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPlanner}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                scrolled
                  ? 'bg-[#0b63b8] text-white hover:bg-[#084e94] shadow-sm'
                  : 'bg-white text-slate-900 hover:bg-sky-50 hero-pill-shadow'
              }`}
            >
              <span>Let&apos;s Go</span>
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              className={`inline-flex md:hidden items-center justify-center rounded-full p-2.5 transition-colors cursor-pointer ${
                scrolled
                  ? 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  : 'bg-white/20 text-white backdrop-blur-md hover:bg-white/30'
              }`}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native <dialog> Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        closedby="any"
        aria-label="Mobile navigation menu"
        className="nav-drawer"
      >
        <div className="flex h-full w-full justify-end">
          <div className="nav-drawer-panel flex h-full w-full max-w-xs flex-col justify-between bg-white p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b63b8] text-white">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                      <path d="M12 3L2 19h6.2l3.8-6.4L15.8 19H22L12 3z" />
                    </svg>
                  </span>
                  <span className="font-display text-lg font-extrabold text-slate-900">
                    HimYatra
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeDrawer}
                  autofocus
                  aria-label="Close navigation menu"
                  className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1.5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeDrawer}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-semibold text-slate-800 hover:bg-sky-50 hover:text-[#0b63b8]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                ))}
              </nav>

              {reservationsCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    closeDrawer();
                    onOpenReservations();
                  }}
                  className="mt-4 flex w-full items-center justify-between rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-semibold text-[#0b63b8] cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    My Reservations
                  </span>
                  <span className="rounded-full bg-[#0b63b8] px-2 py-0.5 text-xs text-white">
                    {reservationsCount}
                  </span>
                </button>
              )}
            </div>

            <div className="border-t border-slate-100 pt-5">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Shimla &amp; Rishikesh Desk
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                +91 98160 44210
              </p>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  onOpenPlanner();
                }}
                className="mt-4 w-full rounded-full bg-[#0b63b8] py-3 text-sm font-semibold text-white shadow-md hover:bg-[#084e94] cursor-pointer"
              >
                Plan Your Trip
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
