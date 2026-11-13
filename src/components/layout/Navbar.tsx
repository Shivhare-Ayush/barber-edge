import React, { useState, useEffect } from "react";
import { Scissors, Volume2, VolumeX, Clock, Phone } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import { playTactileClick } from "../../lib/sound";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ soundEnabled, onToggleSound }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (soundEnabled) playTactileClick();
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#121214]/90 backdrop-blur-md border-b border-zinc-800/80 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-full border border-amber-500/40 bg-zinc-900 flex items-center justify-center text-amber-400 group-hover:border-amber-400 transition-colors shadow-[0_0_12px_rgba(217,119,6,0.2)]">
            <Scissors className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.2em] text-sm sm:text-base text-zinc-100 group-hover:text-amber-300 transition-colors">
              ATELIER <span className="text-amber-500">•</span> BLADE
            </span>
            <span className="text-[9px] tracking-[0.25em] text-zinc-500 uppercase">Dallas, Texas</span>
          </div>
        </div>

        {/* Desktop Links & Status */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest text-zinc-400">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-[11px] text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <Clock className="w-3 h-3 text-zinc-500" />
            <span>Open Today: 9 AM – 7 PM</span>
          </div>

          <button
            onClick={() => scrollToSection("craft")}
            className="hover:text-amber-300 transition-colors"
          >
            The Craft
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="hover:text-amber-300 transition-colors"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="hover:text-amber-300 transition-colors"
          >
            Haircut Vault
          </button>
          <button
            onClick={() => scrollToSection("reviews")}
            className="hover:text-amber-300 transition-colors"
          >
            Reviews
          </button>
          <button
            onClick={() => scrollToSection("location")}
            className="hover:text-amber-300 transition-colors"
          >
            Studio
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Subtle sound toggle */}
          <button
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute interactive audio" : "Enable vintage audio effects"}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-amber-300 hover:border-amber-500/40 transition-all"
            title={soundEnabled ? "Sound Effects: ON" : "Sound Effects: OFF (Click to enable)"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Quick Call */}
          <a
            href={`tel:${SHOP_CONFIG.phoneRaw}`}
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-amber-300 hover:border-amber-500/40 transition-all sm:hidden"
            aria-label="Call studio"
          >
            <Phone className="w-4 h-4" />
          </a>

          {/* Primary CTA */}
          <button
            onClick={() => scrollToSection("booking")}
            className="btn-gold px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-zinc-950 font-semibold text-xs uppercase tracking-widest cursor-pointer"
          >
            Book Experience
          </button>
        </div>
      </div>
    </header>
  );
};
