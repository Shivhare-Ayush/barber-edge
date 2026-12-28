import React, { useState } from "react";
import { Calendar, User, Clock } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import type { ServiceItem, BarberMember } from "../../config/shop.config";
import { formatShopDate, shopDayAnchor, shopSlotStart, minutesSinceMidnight } from "../../lib/timezone";
import { playTactileClick } from "../../lib/sound";

interface SchedulerSectionProps {
  soundEnabled: boolean;
  selectedService: ServiceItem;
  onSlotSelect: (barber: BarberMember, date: Date, timeSlot: string) => void;
}

interface TimeSlotCell {
  time: string;
  available: boolean;
}

const TIME_WINDOWS: Array<{ label: string; range: string; slots: string[] }> = [
  { label: "Morning", range: "9:00 AM – 12:00 PM", slots: ["9:00 AM", "9:45 AM", "10:30 AM", "11:15 AM"] },
  { label: "Afternoon", range: "12:00 PM – 3:00 PM", slots: ["12:00 PM", "12:45 PM", "1:30 PM", "2:15 PM"] },
  { label: "Late Day", range: "3:00 PM – 6:00 PM", slots: ["3:00 PM", "3:45 PM", "4:30 PM", "5:15 PM"] },
  { label: "Evening", range: "6:00 PM – 7:00 PM", slots: ["6:00 PM", "6:45 PM"] },
];

/**
 * Deterministic preview availability per date + barber + service so
 * Isaiah can see realistic booked/unavailable slots vs. open slots before Square is wired.
 */
function isSlotAvailablePreview(
  dateKey: string,
  barberId: string,
  serviceId: string,
  slot: string
): boolean {
  const seed = `${dateKey}-${barberId}-${serviceId}-${slot}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 997;
  }
  if (barberId === "first_available") {
    return hash % 5 !== 0; // ~80% open across all chairs
  }
  return hash % 3 !== 0; // ~67% open for a specific barber
}

export const SchedulerSection: React.FC<SchedulerSectionProps> = ({
  soundEnabled,
  selectedService,
  onSlotSelect,
}) => {
  const [selectedBarberId, setSelectedBarberId] = useState<string>(SHOP_CONFIG.barbers[0].id);

  // Build 7-day rolling shop-timezone calendar
  const [now] = useState(() => new Date());
  const [rollingDays] = useState(() => {
    const days: Array<{ date: Date; key: string; dayName: string; dayNumber: string; isToday: boolean; isClosed: boolean }> = [];
    const anchor = shopDayAnchor(now);
    const weekday = new Intl.DateTimeFormat("en-US", { timeZone: SHOP_CONFIG.timeZone, weekday: "short" });
    for (let i = 0; i < 7; i++) {
      const date = new Date(anchor.getTime() + i * 86400000);
      const dayName = weekday.format(date);
      const dayNumber = String(date.getUTCDate());
      const key = date.toISOString().slice(0, 10);
      days.push({ date, key, dayName, dayNumber, isToday: i === 0, isClosed: dayName === "Mon" });
    }
    return days;
  });

  const withinHours = (day: typeof rollingDays[number], slot: string) => {
    if (day.isClosed) return false;
    const { saturday, sunday, tuesdayToFriday } = SHOP_CONFIG.hours;
    const hours = day.dayName === "Sat" ? saturday : day.dayName === "Sun" ? sunday : tuesdayToFriday;
    const [open, close] = hours.split(/\s*[–-]\s*/).map(minutesSinceMidnight);
    const start = minutesSinceMidnight(slot);
    return start >= open && start + selectedService.durationMinutes <= close &&
      (!day.isToday || shopSlotStart(day.date, slot) > now);
  };

  const [selectedDateKey, setSelectedDateKey] = useState(() => {
    const firstOpenDay = rollingDays.find(day =>
      TIME_WINDOWS.some(group => group.slots.some(slot => withinHours(day, slot)))
    );
    return firstOpenDay?.key ?? rollingDays[0].key;
  });
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const activeDay = rollingDays.find((d) => d.key === selectedDateKey) || rollingDays[0];
  const activeBarber = SHOP_CONFIG.barbers.find((b) => b.id === selectedBarberId);

  const handleBarberChange = (id: string) => {
    if (soundEnabled) playTactileClick();
    setSelectedBarberId(id);
    setSelectedSlot(null);
  };

  const handleDateChange = (key: string, isClosed: boolean) => {
    if (isClosed) return;
    if (soundEnabled) playTactileClick();
    setSelectedDateKey(key);
    setSelectedSlot(null);
  };

  const handleTimeClick = (cell: TimeSlotCell) => {
    if (!cell.available || !activeBarber || activeDay.isClosed) return;
    if (soundEnabled) playTactileClick();
    setSelectedSlot(cell.time);
    onSlotSelect(activeBarber, activeDay.date, cell.time);
  };

  return (
    <section id="booking" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
            Select Your Chair
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed tabular-nums">
            Demo only. Preview{" "}
            <span className="text-[var(--accent-gold)] font-semibold">{selectedService.name}</span>{" "}
            (${selectedService.price} • {selectedService.durationMinutes} mins). Pay in chair — no card required.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-10">
          {/* Step 1: Barber Selector */}
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-[var(--accent-gold)]" />
              <span>1. Choose Your Craftsman</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" role="radiogroup" aria-label="Choose craftsman">
              {SHOP_CONFIG.barbers.map((barber) => {
                const isSelected = selectedBarberId === barber.id;
                return (
                  <button
                    key={barber.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleBarberChange(barber.id)}
                    className={`p-4 rounded-xl border text-left flex items-center gap-3.5 transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[var(--bg-surface)] border-[var(--accent-amber)]/80 shadow-[0_0_15px_rgba(217,119,6,0.15)]"
                        : "bg-[var(--bg-surface)]/50 border-[var(--border-subtle)] hover:border-white/20 text-[var(--text-muted)]"
                    }`}
                  >
                    <img
                      src={barber.avatar}
                      alt={barber.name}
                      className="w-11 h-11 rounded-full object-cover border border-[var(--accent-amber)]/40 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-serif font-bold text-sm text-[var(--text-primary)] truncate">
                        {barber.name}
                      </div>
                      <div className="text-[11px] text-[var(--accent-gold)] truncate">
                        {barber.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: §3.4 Rectangular Amber Date Strip */}
          <div className="space-y-4">
            <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
              <span>2. Select Date ({formatShopDate(activeDay.date, SHOP_CONFIG.timeZone)})</span>
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-3" role="radiogroup" aria-label="Select appointment date">
              {rollingDays.map((day) => {
                const isSelected = selectedDateKey === day.key && !day.isClosed;
                return (
                  <button
                    key={day.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={day.isClosed}
                    aria-label={`${day.dayName} ${day.dayNumber}${day.isClosed ? " Closed" : ""}`}
                    onClick={() => handleDateChange(day.key, day.isClosed)}
                    className={`flex flex-col items-center justify-center py-3 sm:px-3 rounded-lg border transition-colors tabular-nums ${
                      day.isClosed
                        ? "border-[var(--border-subtle)] bg-[var(--bg-surface)]/25 text-zinc-500 cursor-not-allowed"
                        : isSelected
                        ? "border-amber-500/80 bg-amber-500/10 text-white shadow-[0_0_15px_rgba(217,119,6,0.15)] cursor-pointer"
                        : "border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300 cursor-pointer"
                    }`}
                  >
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-medium">
                      {day.isToday ? "Today" : day.dayName}
                    </span>
                    <span className="font-serif text-lg sm:text-xl font-bold mt-0.5">
                      {day.dayNumber}
                    </span>
                    {day.isClosed && (
                      <span className="text-[9px] uppercase sm:tracking-wider mt-0.5">Closed</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Time-Aligned Matrix (Morning / Afternoon / Evening) */}
          <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-[var(--accent-gold)]" />
                <span>3. Select Arrival Window ({SHOP_CONFIG.timeZone.replace("_", " ")})</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-[var(--text-muted)]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)]" />
                  Open
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm border border-zinc-800 bg-zinc-950 opacity-50" />
                  Unavailable
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 divide-y divide-[var(--border-subtle)] overflow-hidden">
              {TIME_WINDOWS.map((windowGroup) => (
                <div
                  key={windowGroup.label}
                  className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center"
                >
                  <div className="sm:col-span-3">
                    <div className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-wider">
                      {windowGroup.label}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] tabular-nums">
                      {windowGroup.range}
                    </div>
                  </div>

                  <div className="sm:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {windowGroup.slots.map((slot) => {
                      const available =
                        withinHours(activeDay, slot) &&
                        isSlotAvailablePreview(
                          activeDay.key,
                          selectedBarberId,
                          selectedService.id,
                          slot
                        );
                      const isSlotSelected = selectedSlot === slot;

                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={!available}
                          aria-pressed={isSlotSelected}
                          onClick={() => handleTimeClick({ time: slot, available })}
                          className={`py-2.5 px-3 rounded-lg border text-xs font-medium tabular-nums transition-colors ${
                            !available
                              ? "border-zinc-800/60 bg-zinc-950/50 text-zinc-500 line-through cursor-not-allowed"
                              : isSlotSelected
                              ? "border-[var(--accent-gold)] bg-[var(--accent-amber)]/20 text-[var(--text-primary)] cursor-pointer"
                              : "border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--text-primary)] hover:border-amber-400 hover:text-amber-300 cursor-pointer"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
