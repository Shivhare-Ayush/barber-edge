import React, { useRef, useEffect } from "react";
import { Star, ShieldCheck, ChevronDown } from "lucide-react";
import { SHOP_CONFIG } from "../../config/shop.config";
import { REVIEWS_CONFIG } from "../../config/reviews.config";
import { playTactileClick } from "../../lib/sound";

interface HeroPortalProps {
  soundEnabled: boolean;
  onBookClick: () => void;
}

export const HeroPortal: React.FC<HeroPortalProps> = ({ soundEnabled, onBookClick }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      targetX = (e.clientX - rect.left) / rect.width - 0.5;
      targetY = (e.clientY - rect.top) / rect.height - 0.5;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const animate = () => {
      // Smooth inertia damping (lerp: 0.05)
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      const rotateX = currentY * -8;
      const rotateY = currentX * 10;
      const translateX = currentX * 14;
      const translateY = currentY * 10;

      stage.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(3)}deg) rotateY(${rotateY.toFixed(3)}deg) translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    };

    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleCta = () => {
    if (soundEnabled) playTactileClick();
    onBookClick();
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen pt-24 pb-16 flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Ambient Speakeasy Studio Rim Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full blur-[130px] pointer-events-none opacity-25"
        style={{ backgroundColor: "var(--accent-amber)" }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center text-center">
        {/* Center-Stage Locked 1-to-1 Hero Visual */}
        <div
          ref={stageRef}
          className="relative w-full max-w-[540px] mb-8 will-change-transform"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-[0_28px_60px_-16px_rgba(0,0,0,0.85)] bg-[var(--bg-surface)]">
            <img
              src="/images/hero_razor_shears_studio.jpg"
              alt="Open straight razor with warm polished olivewood handle beside vintage stainless steel barber shears on dark slate"
              className="w-full h-auto max-h-[42vh] object-contain mx-auto block brightness-95 contrast-105"
              loading="eager"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)]/70 via-transparent to-transparent pointer-events-none"
            />
          </div>
        </div>

        {/* Centered Editorial Headline */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.02em] text-[var(--text-primary)] leading-[1.08] max-w-4xl">
          PRECISION CRAFT{" "}
          <span style={{ color: "var(--accent-gold)" }} aria-hidden="true">
            •
          </span>{" "}
          <span className="font-display whitespace-nowrap tracking-[0.06em]">STREET LUXE</span>
        </h1>

        {/* Concise Supporting Copy */}
        <p className="mt-5 text-[var(--text-muted)] text-base sm:text-lg max-w-[58ch] leading-relaxed font-light">
          {SHOP_CONFIG.description}
        </p>

        {/* Primary & Secondary Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleCta}
            className="btn-gold w-full sm:w-auto px-8 py-4 rounded-full font-bold text-xs uppercase tracking-[0.22em] cursor-pointer"
          >
            BOOK YOUR EXPERIENCE
          </button>

          <button
            type="button"
            onClick={() => {
              if (soundEnabled) playTactileClick();
              document.getElementById("craft")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full sm:w-auto px-7 py-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 hover:border-[var(--accent-amber)]/60 text-[var(--text-primary)] font-medium text-xs uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Explore The Craft</span>
            <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)]" />
          </button>
        </div>

        {/* Restrained Trust & Hours Metadata */}
        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-1.5">
            <div className="flex" aria-label={`${REVIEWS_CONFIG.aggregateRating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-[var(--accent-gold)] text-[var(--accent-gold)]"
                />
              ))}
            </div>
            <span className="font-semibold text-[var(--text-primary)] tabular-nums ml-1">
              {REVIEWS_CONFIG.aggregateRating.toFixed(1)}
            </span>
            <span className="tabular-nums">({REVIEWS_CONFIG.totalReviews}+ Reviews)</span>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Pay in Chair — No Prepayment Required</span>
          </div>

          <div className="tabular-nums">
            {SHOP_CONFIG.cityStateZip} • Tue–Fri {SHOP_CONFIG.hours.tuesdayToFriday}
          </div>
        </div>
      </div>
    </section>
  );
};
