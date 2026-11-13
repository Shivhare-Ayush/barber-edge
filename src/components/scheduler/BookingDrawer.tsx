import React, { useState } from "react";
import { X, CheckCircle, Calendar, Clock, User, ShieldCheck, Download } from "lucide-react";
import confetti from "canvas-confetti";
import type { ServiceItem, BarberMember } from "../../config/shop.config";
import { SHOP_CONFIG } from "../../config/shop.config";
import { formatShopDate } from "../../lib/timezone";
import { playConfirmationSnip, playTactileClick } from "../../lib/sound";

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  service: ServiceItem;
  barber: BarberMember;
  date: Date;
  timeSlot: string;
  soundEnabled: boolean;
}

export const BookingDrawer: React.FC<BookingDrawerProps> = ({
  isOpen,
  onClose,
  service,
  barber,
  date,
  timeSlot,
  soundEnabled,
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsSubmitting(true);
    if (soundEnabled) playTactileClick();

    // Fast optimistic confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
      if (soundEnabled) playConfirmationSnip();

      // Confetti burst
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ["#f59e0b", "#d97706", "#ffffff"],
      });
    }, 600);
  };

  const downloadIcs = () => {
    const title = `${service.name} @ ATELIER & BLADE`;
    const description = `Appointment with ${barber.name} at ATELIER & BLADE (${SHOP_CONFIG.address}). Total: $${service.price} (Pay in chair).`;
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Atelier & Blade//Barber Booking//EN
BEGIN:VEVENT
SUMMARY:${title}
DESCRIPTION:${description}
LOCATION:${SHOP_CONFIG.address}, ${SHOP_CONFIG.cityStateZip}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "atelier-blade-appointment.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-amber-400 font-mono font-medium">
              Frictionless Checkout
            </span>
            <h3 className="font-serif text-2xl font-bold text-zinc-100">
              {isConfirmed ? "Appointment Locked" : "Confirm Your Chair"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Confirmed State */}
        {isConfirmed ? (
          <div className="space-y-6 py-4 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-400 flex items-center justify-center mx-auto text-amber-400 shadow-[0_0_25px_rgba(217,119,6,0.4)]">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="font-serif text-2xl font-bold text-zinc-100">
                You're in the Chair, {name}
              </h4>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                An instant SMS confirmation has been dispatched to <span className="text-zinc-200 font-mono">{phone}</span>. No prepayment charged—pay in the chair.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 text-left space-y-2 text-xs">
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">Service:</span>
                <span className="font-semibold text-zinc-100">{service.name} (${service.price})</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">Craftsman:</span>
                <span className="font-semibold text-zinc-100">{barber.name}</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span className="text-zinc-500">Time:</span>
                <span className="font-semibold text-amber-400 font-mono">
                  {formatShopDate(date)} @ {timeSlot}
                </span>
              </div>
              <div className="flex justify-between text-zinc-300 pt-2 border-t border-zinc-800">
                <span className="text-zinc-500">Payment:</span>
                <span className="text-emerald-400 font-medium">Pay in Chair (Card / Cash / Apple Pay)</span>
              </div>
            </div>

            {/* Calendar & Dismiss Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={downloadIcs}
                className="w-full py-3.5 px-4 rounded-xl border border-amber-500/50 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Add to Apple / Google Calendar</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          /* Form Input State */
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Appointment Preview Pill */}
            <div className="p-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-zinc-200">
                <span className="font-serif font-bold text-sm text-zinc-100">{service.name}</span>
                <span className="font-mono text-amber-400 font-bold">${service.price}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-zinc-400 text-[11px]">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3 text-zinc-500" />
                  {barber.name}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-zinc-500" />
                  {formatShopDate(date)}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-400/90 font-mono">
                  <Clock className="w-3 h-3 text-zinc-500" />
                  {timeSlot}
                </span>
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Julian Hayes"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                  Mobile Number (For SMS Confirmation) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. (214) 555-0142"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1 font-mono">
                  Email (Optional for Calendar Invite)
                </label>
                <input
                  type="email"
                  placeholder="e.g. julian@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors text-sm"
                />
              </div>
            </div>

            {/* Pay in Chair Notice */}
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 text-xs">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              <div className="leading-relaxed text-[11px]">
                <strong className="font-semibold text-emerald-200">No Prepayment Required:</strong> Pay directly in the chair after your cut via Tap to Pay, Apple Pay, Card, or Cash.
              </div>
            </div>

            {/* Confirm Submit */}
            <button
              type="submit"
              disabled={isSubmitting || !name || !phone}
              className="btn-gold w-full py-4 rounded-xl text-zinc-950 font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_25px_rgba(217,119,6,0.35)]"
            >
              {isSubmitting ? "Locking Your Chair..." : `Confirm Booking ($${service.price} • Pay in Chair)`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
