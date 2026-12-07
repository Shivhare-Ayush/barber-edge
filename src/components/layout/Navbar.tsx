import React, { useState, useEffect } from "react";
import { Scissors, Volume2, VolumeX, Menu, X, Phone } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import { playTactileClick } from "../../lib/sound";

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  { id: "craft", label: "The Craft" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Vault" },
  { id: "reviews", label: "Reviews" },
  { id: "location", label: "Studio" },
];

export const Navbar: React.FC<NavbarProps> = ({ soundEnabled, onToggleSound }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    if (soundEnabled) playTactileClick();
    setMobileMenuOpen(false);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Centered Floating Frosted-Glass Pill */}
      <div
        className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-5 rounded-full border transition-all duration-300 backdrop-blur-xl px-3 sm:px-5 py-2 max-w-full ${
          scrolled
            ? "bg-[var(--bg-surface)]/85 border-white/15 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.85)]"
            : "bg-[var(--bg-surface)]/65 border-white/10 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.65)]"
        }`}
      >
        {/* Brand Anchor */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (soundEnabled) playTactileClick();
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 group shrink-0"
          aria-label={`${SHOP_CONFIG.name} Home`}
        >
          <span className="w-7 h-7 rounded-full border border-[var(--accent-amber)]/50 bg-[var(--bg-primary)] flex items-center justify-center text-[var(--accent-gold)] group-hover:border-[var(--accent-gold)] transition-colors">
            <Scissors className="w-3.5 h-3.5" />
          </span>
          <span className="font-display font-bold tracking-[0.12em] sm:tracking-[0.18em] text-[11px] sm:text-sm text-[var(--text-primary)] whitespace-nowrap">
            {SHOP_CONFIG.name}
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="hover:text-[var(--accent-gold)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? "Mute interactive audio" : "Enable vintage audio effects"}
            aria-pressed={soundEnabled}
            className="w-8 h-8 rounded-full border border-white/10 bg-[var(--bg-primary)]/70 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-gold)] hover:border-[var(--accent-amber)]/50 transition-colors cursor-pointer"
            title={soundEnabled ? "Sound Effects: ON" : "Sound Effects: OFF"}
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("booking")}
            className="btn-gold px-4 py-1.5 rounded-full font-semibold text-[11px] uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
          >
            Book
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-8 h-8 rounded-full border border-white/10 bg-[var(--bg-primary)]/70 flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-amber)]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden mt-2.5 w-full max-w-xs rounded-2xl bg-[var(--bg-surface)]/95 backdrop-blur-xl border border-white/10 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.9)] p-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="w-full text-left px-4 py-2.5 rounded-xl text-xs uppercase tracking-[0.18em] text-[var(--text-primary)] hover:bg-white/5 hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <a
            href={`tel:${SHOP_CONFIG.phoneRaw}`}
            className="w-full px-4 py-2.5 rounded-xl text-xs uppercase tracking-[0.18em] text-[var(--accent-gold)] hover:bg-white/5 flex items-center gap-2 border-t border-white/10 mt-1 pt-3"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {SHOP_CONFIG.phone}</span>
          </a>
        </nav>
      )}
    </header>
  );
};
