import React, { useState, useEffect } from "react";
import { X, ZoomIn, Scissors } from "lucide-react";
import { playTactileClick } from "../../lib/sound";

interface HaircutVaultProps {
  soundEnabled: boolean;
}

interface VaultItem {
  id: string;
  title: string;
  category: "skin_fade" | "low_taper" | "beard_sculpt" | "scissor_work";
  categoryLabel: string;
  barber: string;
  imageUrl: string;
  description: string;
}

const VAULT_ITEMS: VaultItem[] = [
  {
    id: "vault-1",
    title: "Mid Drop Fade & Textured Crop",
    category: "skin_fade",
    categoryLabel: "Skin Fade",
    barber: "Julian Ross",
    imageUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=800&q=80",
    description: "Zero-gap foil fade dropped below the occipital bone with matte clay separation on top.",
  },
  {
    id: "vault-2",
    title: "Editorial Scissor Flow & Natural Nape",
    category: "scissor_work",
    categoryLabel: "Scissor Work",
    barber: "Marcus Vance",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    description: "Pure Japanese steel shears craft, tailored layer taper, styled with sea salt tonic.",
  },
  {
    id: "vault-3",
    title: "Low Temple Taper & Razor Beard Line",
    category: "low_taper",
    categoryLabel: "Low Taper",
    barber: "Julian Ross",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    description: "Discreet blowout taper preserving dense dark corners with surgical cheek line geometry.",
  },
  {
    id: "vault-4",
    title: "Full Beard Architecture & Steam Treatment",
    category: "beard_sculpt",
    categoryLabel: "Beard Sculpt",
    barber: "Marcus Vance",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    description: "Freehand symmetry reduction finished with warm botanical towel and sandalwood oil.",
  },
  {
    id: "vault-5",
    title: "Classic Gentleman's Side Part & Foil Blend",
    category: "skin_fade",
    categoryLabel: "Skin Fade",
    barber: "Julian Ross",
    imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    description: "High-contrast boardroom taper with razor etched clean parting line.",
  },
];

type CategoryFilter = "all" | "skin_fade" | "low_taper" | "beard_sculpt" | "scissor_work";

interface BentoCardProps {
  item: VaultItem;
  onOpen: (item: VaultItem) => void;
}

const BentoTiltCard: React.FC<BentoCardProps> = ({ item, onOpen }) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, ix: 0, iy: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: relY * 7,
      ry: relX * -7,
      ix: relX * -8,
      iy: relY * -8,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, ix: 0, iy: 0 });

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className="group relative rounded-2xl overflow-hidden bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-amber)]/60 text-left cursor-pointer will-change-transform"
    >
      <div className="aspect-[4/5] w-full overflow-hidden relative">
        <img
          src={item.imageUrl}
          alt={item.title}
          style={{
            transform: `translate3d(${tilt.ix}px, ${tilt.iy}px, 0) scale(1.04)`,
            transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/35 to-transparent opacity-85" />

        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--border-subtle)] text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
            {item.categoryLabel}
          </span>
        </div>

        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[var(--bg-primary)]/85 backdrop-blur-md border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity">
          <ZoomIn className="w-4 h-4" />
        </div>

        <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-[var(--accent-gold)]">
            <Scissors className="w-3 h-3" />
            <span>Cut by {item.barber}</span>
          </div>
          <h3 className="font-serif text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
            {item.title}
          </h3>
          <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </button>
  );
};

export const HaircutVault: React.FC<HaircutVaultProps> = ({ soundEnabled }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [lightboxItem, setLightboxItem] = useState<VaultItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const filteredItems =
    activeFilter === "all"
      ? VAULT_ITEMS
      : VAULT_ITEMS.filter((item) => item.category === activeFilter);

  const handleFilterClick = (filter: CategoryFilter) => {
    if (soundEnabled) playTactileClick();
    setActiveFilter(filter);
  };

  const openLightbox = (item: VaultItem) => {
    if (soundEnabled) playTactileClick();
    setLightboxItem(item);
  };

  return (
    <section id="gallery" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
              The Haircut Vault
            </h2>
            <p className="text-[var(--text-muted)] text-sm sm:text-base max-w-xl">
              Authentic client cuts captured under studio lighting. Every haircut is balanced against individual bone structure.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter haircuts by category">
            {[
              { id: "all", label: "All Cuts" },
              { id: "skin_fade", label: "Skin Fades" },
              { id: "low_taper", label: "Low Tapers" },
              { id: "beard_sculpt", label: "Beard Sculpt" },
              { id: "scissor_work", label: "Scissor Work" },
            ].map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleFilterClick(f.id as CategoryFilter)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent-gold)] text-zinc-950 font-bold"
                      : "bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <BentoTiltCard key={item.id} item={item} onOpen={openLightbox} />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[0_24px_60px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              aria-label="Close lookbook preview"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[var(--bg-primary)]/90 border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/5] max-h-[65vh] w-full bg-[var(--bg-primary)] overflow-hidden">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 space-y-2 bg-[var(--bg-surface)]">
              <div className="text-xs uppercase tracking-widest text-[var(--accent-gold)]">
                {lightboxItem.categoryLabel} • Crafted by {lightboxItem.barber}
              </div>
              <h3 className="font-serif text-2xl font-bold text-[var(--text-primary)]">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
