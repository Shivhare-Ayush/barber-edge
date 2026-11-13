import React from "react";
import { Scissors, Sparkles, ArrowRight } from "lucide-react";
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
    <section id="services" className="py-24 bg-[#121214] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase">
            <Scissors className="w-3.5 h-3.5" />
            <span>Service Protocol</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
            The Service Menu
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Every appointment is an uninterrupted 1-on-1 ritual. Transparent pricing, no rushed 15-minute cuts, and zero hidden upsells.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SHOP_CONFIG.services.map((service) => {
            const isSelected = selectedServiceId === service.id;
            return (
              <div
                key={service.id}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between ${
                  service.popular
                    ? "bg-zinc-900/90 border-2 border-amber-500/70 shadow-[0_10px_35px_rgba(217,119,6,0.18)]"
                    : "bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700"
                } ${isSelected ? "ring-2 ring-amber-400 bg-zinc-900" : ""}`}
              >
                {/* Popular Pill */}
                {service.popular && (
                  <div className="absolute -top-3.5 left-8 px-4 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-zinc-950 font-bold text-[10px] uppercase tracking-widest flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Requested</span>
                  </div>
                )}

                <div>
                  {/* Top Details & Price */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-zinc-100 mb-1">
                        {service.name}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {service.tagline}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-serif text-3xl font-bold text-amber-400">
                        ${service.price}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-mono">
                        {service.durationMinutes} mins
                      </div>
                    </div>
                  </div>

                  {/* 4-Step Protocol Sequence */}
                  <div className="mt-6 pt-6 border-t border-zinc-800/80 space-y-3">
                    <div className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-medium">
                      What's Included in Your Ritual:
                    </div>
                    <ul className="space-y-2.5">
                      {service.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                          <span className="w-4 h-4 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-[10px] text-amber-400 shrink-0 mt-0.5">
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
                    onClick={() => handleSelect(service)}
                    className={`w-full py-3.5 px-6 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-amber-400 text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.5)]"
                        : "bg-zinc-800/80 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 border border-zinc-700/60"
                    }`}
                  >
                    <span>{isSelected ? "Service Selected" : "Select & Choose Time"}</span>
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
