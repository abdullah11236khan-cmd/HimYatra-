import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickFinderBar from './components/QuickFinderBar';
import DestinationsSection from './components/DestinationsSection';
import ToursSection from './components/ToursSection';
import AboutAndTrustSection from './components/AboutAndTrustSection';
import ContactFooter from './components/ContactFooter';
import PackageModal from './components/PackageModal';
import BookingModal from './components/BookingModal';
import TripPlannerModal from './components/TripPlannerModal';
import EscapesModal from './components/EscapesModal';
import ReservationsModal from './components/ReservationsModal';
import { TOUR_PACKAGES } from './data/travelData';

const STORAGE_KEY = 'shikhartrails_reservations_v1';

export default function App() {
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedDestinationId, setSelectedDestinationId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recommended');

  const [viewingPackage, setViewingPackage] = useState(null);
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    pkg: TOUR_PACKAGES[0],
  });
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isEscapesOpen, setIsEscapesOpen] = useState(false);
  const [isReservationsOpen, setIsReservationsOpen] = useState(false);

  const [reservations, setReservations] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota errors
    }
  }, [reservations]);

  const scrollToTours = () => {
    document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectDestination = (dest) => {
    setSelectedState(dest.state);
    setSelectedCategory('All');
    setSelectedDuration('All');
    setSelectedDestinationId(dest.id);
    setSearchQuery('');
    scrollToTours();
  };

  const handleOpenBooking = (pkg) => {
    setBookingState({ isOpen: true, pkg: pkg || TOUR_PACKAGES[0] });
  };

  const handleConfirmBooking = (reservation) => {
    setReservations((prev) => [reservation, ...prev]);
  };

  const handleCancelReservation = (id) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
        onOpenPlanner={() => setIsPlannerOpen(true)}
        onOpenReservations={() => setIsReservationsOpen(true)}
        reservationsCount={reservations.length}
      />

      <main>
        <Hero
          onOpenPlanner={() => setIsPlannerOpen(true)}
          onOpenEscapes={() => setIsEscapesOpen(true)}
        />

        <QuickFinderBar
          selectedState={selectedState}
          setSelectedState={(val) => {
            setSelectedState(val);
            setSelectedDestinationId(null);
          }}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDuration={selectedDuration}
          setSelectedDuration={setSelectedDuration}
          onFindTours={scrollToTours}
        />

        <DestinationsSection onSelectDestination={handleSelectDestination} />

        <ToursSection
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDuration={selectedDuration}
          setSelectedDuration={setSelectedDuration}
          selectedDestinationId={selectedDestinationId}
          setSelectedDestinationId={setSelectedDestinationId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onViewPackage={(pkg) => setViewingPackage(pkg)}
          onBookPackage={handleOpenBooking}
        />

        <AboutAndTrustSection onOpenPlanner={() => setIsPlannerOpen(true)} />
      </main>

      <ContactFooter />

      {/* Interactive Native <dialog> Modals */}
      <PackageModal
        pkg={viewingPackage}
        onClose={() => setViewingPackage(null)}
        onBook={(pkg) => handleOpenBooking(pkg)}
      />

      <BookingModal
        isOpen={bookingState.isOpen}
        initialPackage={bookingState.pkg}
        onClose={() => setBookingState((prev) => ({ ...prev, isOpen: false }))}
        onConfirmBooking={handleConfirmBooking}
      />

      <TripPlannerModal
        isOpen={isPlannerOpen}
        onClose={() => setIsPlannerOpen(false)}
      />

      <EscapesModal
        isOpen={isEscapesOpen}
        onClose={() => setIsEscapesOpen(false)}
        onBookPackage={(pkg) => handleOpenBooking(pkg)}
      />

      <ReservationsModal
        isOpen={isReservationsOpen}
        reservations={reservations}
        onClose={() => setIsReservationsOpen(false)}
        onCancelReservation={handleCancelReservation}
      />
    </div>
  );
}
