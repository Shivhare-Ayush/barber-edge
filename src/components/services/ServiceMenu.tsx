import React from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import type { ServiceItem } from "../../config/shop.config";
import { playTactileClick } from "../../lib/sound";

interface ServiceMenuProps {
  soundEnabled: boolean;
  selectedServiceId: string;
  onSelectService: (service: ServiceItem) => void;
}

export const ServiceMenu: React.FC<ServiceMenuProps> = ({
  soundEnabled,
  selectedServiceId,
  onSelectService,
}) => {
  const handleSelect = (service: ServiceItem) => {
    if (soundEnabled) playTactileClick();
    onSelectService(service);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
            The Service Menu
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Every appointment is an uninterrupted 1-on-1 ritual. Transparent pricing, unhurried craft, and zero hidden upsells.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SHOP_CONFIG.services.map((service) => {
            const isSelected = selectedServiceId === service.id;
            return (
              <div
                key={service.id}
                className={`relative rounded-2xl p-6 sm:p-8 transition-colors duration-200 flex flex-col justify-between bg-[var(--bg-surface)] ${
                  isSelected
                    ? "border-2 border-[var(--accent-gold)] shadow-[0_16px_40px_-14px_rgba(217,119,6,0.28)]"
                    : service.popular
                    ? "border border-[var(--accent-amber)]/60"
                    : "border border-[var(--border-subtle)] hover:border-white/20"
                }`}
              >
                {/* Popular Pill */}
                {service.popular && (
                  <div className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-amber)] text-zinc-950 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Requested</span>
                  </div>
                )}

                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)] mb-1">
                        {service.name}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] font-light leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <div className="font-serif text-3xl font-bold text-[var(--accent-gold)]">
                        ${service.price}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {service.durationMinutes} mins
                      </div>
                    </div>
                  </div>

                  {/* 4-Step Protocol Sequence */}
                  <div className="mt-6 pt-6 border-t border-[var(--border-subtle)] space-y-3">
                    <div className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] font-medium">
                      What's Included in Your Ritual
                    </div>
                    <ul className="space-y-2.5">
                      {service.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                          <span className="w-4 h-4 rounded-full bg-[var(--accent-amber)]/15 border border-[var(--accent-amber)]/40 flex items-center justify-center text-[10px] text-[var(--accent-gold)] shrink-0 mt-0.5 tabular-nums">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Select Button */}
                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(service)}
                    className={`w-full py-3.5 px-6 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      isSelected
                        ? "btn-gold"
                        : "bg-[var(--bg-card)] hover:bg-[var(--accent-amber)] hover:text-zinc-950 text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    }`}
                  >
                    <span>{isSelected ? "Selected — Choose Time" : "Select & Choose Time"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
