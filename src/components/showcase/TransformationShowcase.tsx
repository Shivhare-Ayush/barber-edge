import React, { useState, useRef, useCallback } from "react";
import { Sparkles, MoveHorizontal } from "lucide-react";
import { playTactileClick } from "../../lib/sound";

interface TransformationShowcaseProps {
  soundEnabled: boolean;
}

export const TransformationShowcase: React.FC<TransformationShowcaseProps> = ({ soundEnabled }) => {
  const [sliderPos, setSliderPos] = useState<number>(50); // percentage 0 - 100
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
    <section id="craft" className="py-24 bg-[#121214] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Transformation</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
            Before & After Precision
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Drag the divider to inspect the architectural symmetry, seamless foil fade gradient, and sharp razor finish.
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
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.7)] touch-pan-y"
            style={{ touchAction: "pan-y" }}
          >
            {/* Background Layer: "AFTER" (Clean Cut) */}
            <div className="absolute inset-0 w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1200&q=80"
                alt="After: Tailored skin taper fade and sculpted beard"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-4 right-4 px-3 py-1.5 rounded-md bg-zinc-950/80 backdrop-blur-md border border-amber-500/40 text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
                After: Sculpted & Tailored
              </div>
            </div>

            {/* Foreground Layer: "BEFORE" (Clipped via left percentage) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80"
                alt="Before: Overgrown hair and untamed beard"
                className="w-full h-full object-cover object-center filter grayscale-[30%] brightness-90"
              />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-md bg-zinc-950/80 backdrop-blur-md border border-zinc-700 text-[11px] font-semibold tracking-wider text-zinc-300 uppercase">
                Before: 6 Weeks Growth
              </div>
            </div>

            {/* Vertical Divider Line with Amber Glow */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-400 via-amber-200 to-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              {/* Drag Pill Handle */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-zinc-950 border-2 border-amber-400 flex items-center justify-center text-amber-300 shadow-[0_0_20px_rgba(217,119,6,0.6)]">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Hidden native slider for screen-reader & keyboard accessibility */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              aria-label="Before and after transformation slider"
              className="sr-only"
            />
          </div>

          {/* Interactive Hint */}
          <div className="mt-4 flex items-center justify-between text-xs text-zinc-500 px-2 font-mono">
            <span>← Slide to inspect Before</span>
            <span className="text-amber-500/80 font-medium tracking-wide">Touch-Protected 2D Gesture</span>
            <span>Slide to inspect After →</span>
          </div>
        </div>
      </div>
    </section>
  );
};
