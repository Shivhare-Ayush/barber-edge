import React from "react";
import { MapPin, Navigation, Clock, Phone, ExternalLink } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";

export const LocationMap: React.FC = () => {
  const query = encodeURIComponent(`${SHOP_CONFIG.name} ${SHOP_CONFIG.address} ${SHOP_CONFIG.cityStateZip}`);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
  const appleMapsUrl = `https://maps.apple.com/?q=${query}&ll=${SHOP_CONFIG.coordinates.lat},${SHOP_CONFIG.coordinates.lng}`;
  const wazeUrl = `https://www.waze.com/ul?ll=${SHOP_CONFIG.coordinates.lat},${SHOP_CONFIG.coordinates.lng}&navigate=yes`;

  return (
    <section id="location" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Studio Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
                The Atelier
              </h2>
              <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
                Tucked into the historic warehouse district of Dallas. Reserved street parking and complimentary refreshments for all patrons.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <div>
                  <div className="font-serif font-bold text-[var(--text-primary)]">{SHOP_CONFIG.address}</div>
                  <div className="text-[var(--text-muted)] text-xs">{SHOP_CONFIG.cityStateZip}</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs w-full tabular-nums">
                  <div className="font-semibold text-[var(--text-primary)]">Operating Hours</div>
                  <div className="text-[var(--text-muted)] flex justify-between gap-6">
                    <span>Tue – Fri:</span>
                    <span className="text-[var(--text-primary)]">{SHOP_CONFIG.hours.tuesdayToFriday}</span>
                  </div>
                  <div className="text-[var(--text-muted)] flex justify-between gap-6">
                    <span>Saturday:</span>
                    <span className="text-[var(--text-primary)]">{SHOP_CONFIG.hours.saturday}</span>
                  </div>
                  <div className="text-[var(--text-muted)] flex justify-between gap-6">
                    <span>Sunday:</span>
                    <span className="text-[var(--text-primary)]">{SHOP_CONFIG.hours.sunday}</span>
                  </div>
                  <div className="text-zinc-500 flex justify-between gap-6">
                    <span>Monday:</span>
                    <span>{SHOP_CONFIG.hours.monday}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <Phone className="w-5 h-5 text-[var(--accent-gold)]" />
                  <span className="text-xs text-[var(--text-primary)] tabular-nums">{SHOP_CONFIG.phone}</span>
                </div>
                <a
                  href={`tel:${SHOP_CONFIG.phoneRaw}`}
                  className="text-xs text-[var(--accent-gold)] uppercase tracking-widest font-medium hover:underline"
                >
                  Call Front Desk
                </a>
              </div>
            </div>

            {/* 1-Tap Navigation Actions */}
            <div className="space-y-2">
              <div className="text-xs uppercase tracking-widest text-[var(--text-muted)] font-medium flex items-center gap-2">
                <Navigation className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>1-Tap Directions</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={appleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-amber)]/60 hover:text-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-medium text-center transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Apple Maps</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" />
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-amber)]/60 hover:text-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-medium text-center transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" />
                </a>

                <a
                  href={wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-amber)]/60 hover:text-[var(--accent-gold)] text-[var(--text-primary)] text-xs font-medium text-center transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Waze</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
              </div>
            </div>
          </div>

          {/* Dark-Mode Styled Map Container */}
          <div className="lg:col-span-7 h-[420px] rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.8)] relative">
            <iframe
              title={`${SHOP_CONFIG.name} Studio Location`}
              src={`https://maps.google.com/maps?q=${SHOP_CONFIG.coordinates.lat},${SHOP_CONFIG.coordinates.lng}&z=15&output=embed`}
              className="w-full h-full filter invert-[90%] hue-rotate-180 contrast-125 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
