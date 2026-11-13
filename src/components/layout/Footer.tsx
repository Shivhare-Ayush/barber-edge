import React from "react";
import { Scissors, Phone, MapPin, ArrowUp } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-zinc-900">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full border border-amber-500/40 bg-zinc-900 flex items-center justify-center text-amber-400">
                <Scissors className="w-3.5 h-3.5" />
              </div>
              <span className="font-display font-bold tracking-[0.2em] text-zinc-100">
                ATELIER <span className="text-amber-500">•</span> BLADE
              </span>
            </div>
            <p className="text-zinc-500 text-xs leading-relaxed font-light">
              Bespoke gentleman's grooming atelier located in Dallas, Texas. Tailored fades, traditional steam towels, and razor craft.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-zinc-200 uppercase tracking-widest text-[11px] font-semibold">
              The Experience
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#craft" className="hover:text-amber-400 transition-colors">
                  The Craft
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-amber-400 transition-colors">
                  Service Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors">
                  Haircut Lookbook
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-amber-400 transition-colors">
                  Client Reviews
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-amber-400 transition-colors">
                  Book Online
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-3">
            <h4 className="font-mono text-zinc-200 uppercase tracking-widest text-[11px] font-semibold">
              Operating Hours
            </h4>
            <ul className="space-y-1.5 text-zinc-500 font-mono text-[11px]">
              <li className="flex justify-between">
                <span>Tue – Fri:</span>
                <span className="text-zinc-300">9am – 7pm</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-zinc-300">8am – 6pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-zinc-300">10am – 4pm</span>
              </li>
              <li className="flex justify-between text-zinc-600">
                <span>Monday:</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-3">
            <h4 className="font-mono text-zinc-200 uppercase tracking-widest text-[11px] font-semibold">
              Direct Contact
            </h4>
            <div className="space-y-2 text-zinc-400">
              <a
                href={`tel:${SHOP_CONFIG.phoneRaw}`}
                className="flex items-center gap-2 hover:text-amber-400 transition-colors font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>{SHOP_CONFIG.phone}</span>
              </a>
              <div className="flex items-center gap-2 font-mono">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{SHOP_CONFIG.address}</span>
              </div>
              <a
                href={SHOP_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors pt-1"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>{SHOP_CONFIG.social.instagram}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-[11px]">
          <div>
            © {new Date().getFullYear()} ATELIER & BLADE. All rights reserved. Zero-overhead edge architecture.
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
