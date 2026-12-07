import React, { useState, useEffect } from "react";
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
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  // Reset confirmation state whenever a new slot/date/service is opened
  useEffect(() => {
    if (isOpen) {
      setIsConfirmed(false);
      setErrorMsg(null);
    }
  }, [isOpen, timeSlot, date, service.id, barber.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name so your barber knows who to expect.");
      return;
    }
    if (digits.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number for SMS confirmation.");
      return;
    }

    setErrorMsg(null);
    setIsSubmitting(true);
    if (soundEnabled) playTactileClick();

    setTimeout(() => {
      setIsSubmitting(false);
      setIsConfirmed(true);
      if (soundEnabled) playConfirmationSnip();

      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        confetti({
          particleCount: 70,
          spread: 55,
          origin: { y: 0.6 },
          colors: ["#f59e0b", "#d97706", "#ffffff"],
        });
      }
    }, 500);
  };

  const downloadIcs = () => {
    const title = `${service.name} @ ${SHOP_CONFIG.name}`;
    const description = `Appointment with ${barber.name} at ${SHOP_CONFIG.name} (${SHOP_CONFIG.address}). Total: $${service.price} (Pay in chair).`;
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
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isConfirmed ? "Appointment Confirmed" : "Confirm Your Chair"}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(0,0,0,0.9)] p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
              {isConfirmed ? "Appointment Locked" : "Confirm Your Chair"}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close booking drawer"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isConfirmed ? (
          <div className="space-y-6 py-4 text-center">
            <div className="w-16 h-16 rounded-full bg-[var(--accent-amber)]/15 border-2 border-[var(--accent-gold)] flex items-center justify-center mx-auto text-[var(--accent-gold)]">
              <CheckCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h4 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                You're in the Chair, {name.trim()}
              </h4>
              <p className="text-xs text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
                Preview confirmation for <span className="text-[var(--text-primary)] tabular-nums">{phone}</span>. Live SMS notifications activate once Square is connected.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-left space-y-2 text-xs tabular-nums">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Service:</span>
                <span className="font-semibold text-[var(--text-primary)]">{service.name} (${service.price})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Craftsman:</span>
                <span className="font-semibold text-[var(--text-primary)]">{barber.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Time:</span>
                <span className="font-semibold text-[var(--accent-gold)]">
                  {formatShopDate(date, SHOP_CONFIG.timeZone)} @ {timeSlot}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[var(--border-subtle)]">
                <span className="text-[var(--text-muted)]">Payment:</span>
                <span className="text-emerald-400 font-medium">Pay in Chair (Card / Cash / Apple Pay)</span>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={downloadIcs}
                className="w-full py-3.5 px-4 rounded-xl border border-[var(--accent-amber)]/50 bg-[var(--accent-amber)]/10 hover:bg-[var(--accent-amber)]/20 text-[var(--accent-gold)] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Add to Apple / Google Calendar</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 rounded-xl bg-[var(--bg-card)] hover:bg-white/10 text-[var(--text-muted)] text-xs uppercase tracking-widest transition-colors cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-1.5 text-xs tabular-nums">
              <div className="flex items-center justify-between">
                <span className="font-serif font-bold text-sm text-[var(--text-primary)]">{service.name}</span>
                <span className="text-[var(--accent-gold)] font-bold">${service.price}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[var(--text-muted)] text-[11px]">
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {barber.name}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatShopDate(date, SHOP_CONFIG.timeZone)}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1 text-[var(--accent-gold)]">
                  <Clock className="w-3 h-3" />
                  {timeSlot}
                </span>
              </div>
            </div>

            {errorMsg && (
              <div role="alert" className="p-3 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs">
                {errorMsg}
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label htmlFor="booking-name" className="block text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="e.g. Julian Hayes"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:border-[var(--accent-gold)] transition-colors text-sm"
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className="block text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Mobile Number (For SMS Confirmation) *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  placeholder="e.g. (214) 555-0142"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:border-[var(--accent-gold)] transition-colors text-sm tabular-nums"
                />
              </div>

              <div>
                <label htmlFor="booking-email" className="block text-xs uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Email (Optional for Calendar Invite)
                </label>
                <input
                  id="booking-email"
                  type="email"
                  placeholder="e.g. julian@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder-zinc-500 focus:outline-none focus:border-[var(--accent-gold)] transition-colors text-sm"
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 text-xs">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400 mt-0.5" />
              <div className="leading-relaxed text-[11px]">
                <strong className="font-semibold text-emerald-200">No Prepayment Required:</strong> Pay directly in the chair after your cut via Tap to Pay, Apple Pay, Card, or Cash.
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-gold w-full py-4 rounded-xl font-bold text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Locking Your Chair..." : `Confirm Booking ($${service.price} • Pay in Chair)`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
