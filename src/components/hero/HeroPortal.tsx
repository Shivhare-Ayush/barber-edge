import React, { useState, useRef, useEffect } from "react";
import { Star, ShieldCheck, ChevronDown, Sparkles } from "lucide-react";
import { playTactileClick } from "../../lib/sound";

interface HeroPortalProps {
  soundEnabled: boolean;
  onBookClick: () => void;
}

export const HeroPortal: React.FC<HeroPortalProps> = ({ soundEnabled, onBookClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Smooth mouse parallax interpolation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseenter", () => setIsHovering(true));
      container.addEventListener("mouseleave", () => {
        setIsHovering(false);
        setMousePos({ x: 0, y: 0 });
      });
    }

    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, []);

  const handleCta = () => {
    if (soundEnabled) playTactileClick();
    onBookClick();
  };

  // Parallax transform calculation
  const rotateX = isHovering ? mousePos.y * -12 : 0;
  const rotateY = isHovering ? mousePos.x * 16 : 0;
  const translateX = isHovering ? mousePos.x * 20 : 0;
  const translateY = isHovering ? mousePos.y * 14 : 0;

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#121214] bg-noise"
    >
      {/* Ambient warm amber background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text / Editorial Intro */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6">
            {/* Prestige Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zinc-900/90 border border-amber-500/30 text-xs tracking-wider text-amber-300 shadow-[0_0_15px_rgba(217,119,6,0.15)]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-medium uppercase tracking-[0.18em]">Speakeasy Atelier • Dallas, TX</span>
            </div>

            {/* Locked Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-100 leading-[1.08]">
              PRECISION CRAFT <br />
              <span className="text-gold-gradient font-display tracking-wider">
                • STREET LUXE
              </span>
            </h1>

            {/* Editorial Subheading */}
            <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed font-light">
              A sophisticated editorial barber experience, combining classic scissor craft with contemporary fade mastery. Zero SaaS friction, pure bespoke grooming.
            </p>

            {/* Social Proof Mini-Row */}
            <div className="flex flex-wrap items-center gap-6 py-2 border-y border-zinc-800/80 w-full max-w-lg">
              <div className="flex items-center gap-1.5 text-amber-400">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-sm text-zinc-200 ml-1">5.0</span>
                <span className="text-xs text-zinc-500">(180+ Reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero-Card "Pay in Chair" Booking</span>
              </div>
            </div>

            {/* Locked CTA Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button
                onClick={handleCta}
                className="btn-gold px-8 py-4 rounded-full text-zinc-950 font-bold text-xs uppercase tracking-[0.25em] flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(217,119,6,0.35)] cursor-pointer"
              >
                BOOK YOUR EXPERIENCE
              </button>

              <button
                onClick={() => {
                  if (soundEnabled) playTactileClick();
                  document.getElementById("craft")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 py-4 rounded-full border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-300 font-medium text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Explore The Craft</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
              </button>
            </div>
          </div>

          {/* Right Locked 1-to-1 Hero Asset with 2.5D Parallax */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Subtle outer glow frame */}
            <div className="relative w-full max-w-[480px] aspect-[4/5] rounded-2xl p-1 bg-gradient-to-b from-amber-500/20 via-zinc-800/40 to-transparent shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
              {/* Inner container with 3D tilt transform */}
              <div
                style={{
                  transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(${translateX}px, ${translateY}px, 0)`,
                  transition: isHovering ? "transform 0.1s ease-out" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="relative w-full h-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800/80 group"
              >
                {/* Canonical Locked Image */}
                <img
                  src="/images/hero_wooden_razor_shears_locked.jpg"
                  alt="Atelier straight razor with warm polished wooden handle crossed over vintage barber shears"
                  className="w-full h-full object-cover object-center filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="eager"
                />

                {/* Ambient warm amber gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-amber-950/20 pointer-events-none" />

                {/* Floating Studio Badge */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 shadow-xl flex items-center justify-between pointer-events-none">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-semibold">Master Tooling</div>
                    <div className="font-serif text-sm font-medium text-zinc-100">Damascus Steel & Olivewood Razor</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Service Baseline</div>
                    <div className="text-xs font-semibold text-zinc-300">Hot Lather & Tonic</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
