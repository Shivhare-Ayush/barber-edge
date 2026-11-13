import React, { useState } from "react";
import { Calendar, User, Clock, ChevronRight } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import type { ServiceItem, BarberMember } from "../../config/shop.config";
import { formatShopDate, getDayPillDetails } from "../../lib/timezone";
import { playTactileClick } from "../../lib/sound";

interface SchedulerSectionProps {
  soundEnabled: boolean;
  selectedService: ServiceItem;
  onSlotSelect: (barber: BarberMember, date: Date, timeSlot: string) => void;
}

export const SchedulerSection: React.FC<SchedulerSectionProps> = ({
  soundEnabled,
  selectedService,
  onSlotSelect,
}) => {
  const [selectedBarberId, setSelectedBarberId] = useState<string>("first_available");
  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);

  // Generate rolling 7 days starting from today
  const rollingDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d;
  });

  const activeDate = rollingDays[selectedDateIndex];
  const activeBarber =
    SHOP_CONFIG.barbers.find((b) => b.id === selectedBarberId) || SHOP_CONFIG.barbers[0];

  // Grouped time slots
  const morningSlots = ["9:00 AM", "9:45 AM", "10:30 AM", "11:15 AM"];
  const afternoonSlots = ["12:00 PM", "12:45 PM", "1:30 PM", "2:15 PM", "3:00 PM", "3:45 PM"];
  const eveningSlots = ["4:30 PM", "5:15 PM", "6:00 PM", "6:45 PM"];

  const handleBarberChange = (id: string) => {
    if (soundEnabled) playTactileClick();
    setSelectedBarberId(id);
  };

  const handleDateChange = (idx: number) => {
    if (soundEnabled) playTactileClick();
    setSelectedDateIndex(idx);
  };

  const handleTimeClick = (time: string) => {
    if (soundEnabled) playTactileClick();
    onSlotSelect(activeBarber, activeDate, time);
  };

  return (
    <section id="booking" className="py-24 bg-[#121214] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase">
            <Calendar className="w-3.5 h-3.5" />
            <span>Real-Time Availability</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
            Select Your Chair
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Booking for <span className="text-amber-400 font-semibold">{selectedService.name}</span> (${selectedService.price} • {selectedService.durationMinutes} mins). Instant SMS confirmation.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-10">
          {/* 1. Barber Selector Pills */}
          <div className="space-y-4">
            <label className="text-xs uppercase tracking-widest text-zinc-400 font-mono font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-amber-400" />
              <span>Step 1: Choose Your Craftsman</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {SHOP_CONFIG.barbers.map((barber) => {
                const isSelected = selectedBarberId === barber.id;
                return (
                  <button
                    key={barber.id}
                    onClick={() => handleBarberChange(barber.id)}
                    className={`p-4 rounded-xl border text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-zinc-900 border-amber-500/80 shadow-[0_0_20px_rgba(217,119,6,0.2)]"
                        : "bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 text-zinc-400"
                    }`}
                  >
                    <img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-12 h-12 rounded-full object-cover border border-amber-500/40 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-serif font-bold text-sm text-zinc-100 truncate">
                        {barber.name}
                      </div>
                      <div className="text-[11px] text-amber-400/90 font-mono truncate">
                        {barber.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Clean 7-Day Rectangular Date Strip */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs uppercase tracking-widest text-zinc-400 font-mono font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Step 2: Select Date ({formatShopDate(activeDate)})</span>
              </label>
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-3 overflow-x-auto pb-2">
              {rollingDays.map((date, idx) => {
                const { dayName, dayNumber, isToday } = getDayPillDetails(date);
                const isSelected = selectedDateIndex === idx;

                return (
                  <button
                    key={idx}
                    onClick={() => handleDateChange(idx)}
                    className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "border-amber-500 bg-amber-500/10 text-white shadow-[0_0_18px_rgba(217,119,6,0.3)] ring-1 ring-amber-400"
                        : "border-zinc-800/80 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                  >
                    <span className="text-[11px] uppercase tracking-wider font-medium">
                      {isToday ? "Today" : dayName}
                    </span>
                    <span className="font-serif text-lg sm:text-2xl font-bold mt-1 text-zinc-100">
                      {dayNumber}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Grouped Timesheet Matrix (Anti-Chip Fatigue) */}
          <div className="space-y-6 pt-4 border-t border-zinc-800/80">
            <label className="text-xs uppercase tracking-widest text-zinc-400 font-mono font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>Step 3: Select Arrival Window</span>
            </label>

            {/* Morning */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                <span>Morning (9:00 AM – 12:00 PM)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {morningSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleTimeClick(slot)}
                    className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-200 text-zinc-200 font-mono text-xs font-medium transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <span>{slot}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-amber-400 transition-colors" />
                  </button>
                ))}
              </div>
            </div>

            {/* Afternoon */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>Afternoon (12:00 PM – 4:00 PM)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {afternoonSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleTimeClick(slot)}
                    className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-200 text-zinc-200 font-mono text-xs font-medium transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <span>{slot}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-amber-400 transition-colors" />
                  </button>
                ))}
              </div>
            </div>

            {/* Evening */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span>Evening (4:00 PM – 7:00 PM)</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {eveningSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => handleTimeClick(slot)}
                    className="p-3 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:border-amber-500 hover:bg-amber-500/10 hover:text-amber-200 text-zinc-200 font-mono text-xs font-medium transition-all flex items-center justify-between cursor-pointer group"
                  >
                    <span>{slot}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-600 group-hover:text-amber-400 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
