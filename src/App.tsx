import { useState } from "react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroPortal } from "./components/hero/HeroPortal";
import { TransformationShowcase } from "./components/showcase/TransformationShowcase";
import { HaircutVault } from "./components/vault/HaircutVault";
import { ServiceMenu } from "./components/services/ServiceMenu";
import { SchedulerSection } from "./components/scheduler/SchedulerSection";
import { BookingDrawer } from "./components/scheduler/BookingDrawer";
import { ReviewsWall } from "./components/reviews/ReviewsWall";
import { LocationMap } from "./components/location/LocationMap";
import { SHOP_CONFIG } from "./config/shop.config";
import type { ServiceItem, BarberMember } from "./config/shop.config";
import { FEATURES_CONFIG } from "./config/features.config";

export function App() {
  const [soundEnabled, setSoundEnabled] = useState(FEATURES_CONFIG.SOUND_EFFECTS_DEFAULT);
  const [selectedService, setSelectedService] = useState<ServiceItem>(SHOP_CONFIG.services[0]);
  
  // Booking Drawer State
  const [appointment, setAppointment] = useState<{
    barber: BarberMember;
    date: Date;
    timeSlot: string;
  } | null>(null);

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const handleHeroBookClick = () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSlotSelect = (barber: BarberMember, date: Date, timeSlot: string) => {
    setAppointment({ barber, date, timeSlot });
  };

  return (
    <div className="min-h-screen bg-[#121214] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top Navbar */}
      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* 1. Hero with 1:1 locked asset & 2.5D ambient drift */}
        <HeroPortal
          soundEnabled={soundEnabled}
          onBookClick={handleHeroBookClick}
        />

        {/* 2. Before / After Transformation Slider with strict pan-y */}
        <TransformationShowcase
          soundEnabled={soundEnabled}
        />

        {/* 3. Haircut Vault Bento Lookbook */}
        <HaircutVault
          soundEnabled={soundEnabled}
        />

        {/* 4. Service Protocol Menu */}
        <ServiceMenu
          soundEnabled={soundEnabled}
          selectedServiceId={selectedService.id}
          onSelectService={setSelectedService}
        />

        {/* 5. Real-Time Scheduler & Grouped Time Slots */}
        <SchedulerSection
          key={selectedService.id}
          soundEnabled={soundEnabled}
          selectedService={selectedService}
          onSlotSelect={handleSlotSelect}
        />

        {/* 6. Client Reviews Wall */}
        <ReviewsWall />

        {/* 7. Location Coordinates & 1-Tap Directions */}
        <LocationMap />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fast Checkout Drawer (Pay in Chair) */}
      {appointment && (
        <BookingDrawer
          {...appointment}
          onClose={() => setAppointment(null)}
          service={selectedService}
          soundEnabled={soundEnabled}
        />
      )}
    </div>
  );
}

export default App;
