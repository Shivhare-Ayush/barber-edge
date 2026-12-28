import React, { useState, useRef, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";
import { playTactileClick } from "../../lib/sound";

interface TransformationShowcaseProps {
  soundEnabled: boolean;
}

export const TransformationShowcase: React.FC<TransformationShowcaseProps> = ({ soundEnabled }) => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percent);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
    if (soundEnabled) playTactileClick();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // no-op
      }
    }
  };

  return (
    <section id="craft" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
            Before & After Precision
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base leading-relaxed">
            Drag the divider or use arrow keys to inspect the architectural symmetry, seamless foil fade gradient, and razor finish.
          </p>
        </div>

        {/* 2D Flat Slider Container with strict pan-y gesture isolation */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-[var(--border-subtle)] shadow-[0_24px_50px_-16px_rgba(0,0,0,0.8)] touch-pan-y"
            style={{ touchAction: "pan-y" }}
          >
            {/* Background Layer: AFTER */}
            <div className="absolute inset-0 w-full h-full">
              <img
                draggable={false}
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80"
                alt="After: Tailored skin taper fade and sculpted beard"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-md bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--accent-amber)]/50 text-[11px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                After<span className="hidden sm:inline">: Sculpted & Tailored</span>
              </div>
            </div>

            {/* Foreground Layer: BEFORE */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
              }}
            >
              <img
                draggable={false}
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80"
                alt="Before: Overgrown hair and untamed beard"
                className="w-full h-full object-cover object-center filter grayscale-[30%] brightness-90"
              />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--border-subtle)] text-[11px] font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                Before<span className="hidden sm:inline">: 6 Weeks Growth</span>
              </div>
            </div>

            {/* Vertical Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] pointer-events-none"
              style={{
                left: `${sliderPos}%`,
                background: "linear-gradient(to bottom, var(--accent-gold), #fde68a, var(--accent-amber))",
              }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent-gold)] flex items-center justify-center text-[var(--accent-gold)] shadow-[0_8px_20px_rgba(0,0,0,0.85)]">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Accessible Keyboard Slider */}
            <input
              type="range"
              min="5"
              max="95"
              value={Math.round(sliderPos)}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after transformation comparison slider"
              className="sr-only"
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[var(--text-muted)] px-2 tabular-nums">
            <span>← <span className="hidden sm:inline">Slide to inspect </span>Before</span>
            <span className="text-[var(--accent-amber)] font-medium">
              {Math.round(sliderPos)}% Split
            </span>
            <span><span className="hidden sm:inline">Slide to inspect </span>After →</span>
          </div>
        </div>
      </div>
    </section>
  );
};
