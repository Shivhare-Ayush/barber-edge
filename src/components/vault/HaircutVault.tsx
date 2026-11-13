import React, { useState } from "react";
import { Camera, X, ZoomIn, Scissors } from "lucide-react";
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
  aspect: "tall" | "wide" | "square";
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
    aspect: "tall",
    description: "Zero-gap foil fade dropped below the occipital bone with matte clay separation on top.",
  },
  {
    id: "vault-2",
    title: "Editorial Scissor Flow & Natural Nape",
    category: "scissor_work",
    categoryLabel: "Scissor Work",
    barber: "Marcus Vance",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
    aspect: "square",
    description: "Pure Japanese steel shears craft, tailored layer taper, styled with sea salt tonic.",
  },
  {
    id: "vault-3",
    title: "Low Temple Taper & Razor Beard Line",
    category: "low_taper",
    categoryLabel: "Low Taper",
    barber: "Julian Ross",
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
    aspect: "square",
    description: "Discreet blowout taper preserving dense dark corners with surgical cheek line geometry.",
  },
  {
    id: "vault-4",
    title: "Full Beard Architecture & Steam Treatment",
    category: "beard_sculpt",
    categoryLabel: "Beard Sculpt",
    barber: "Marcus Vance",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    aspect: "tall",
    description: "Freehand symmetry reduction finished with warm botanical towel and sandalwood oil.",
  },
  {
    id: "vault-5",
    title: "Classic Gentleman's Side Part & Foil Blend",
    category: "skin_fade",
    categoryLabel: "Skin Fade",
    barber: "Julian Ross",
    imageUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80",
    aspect: "wide",
    description: "High-contrast boardroom taper with razor etched clean parting line.",
  },
];

type CategoryFilter = "all" | "skin_fade" | "low_taper" | "beard_sculpt" | "scissor_work";

export const HaircutVault: React.FC<HaircutVaultProps> = ({ soundEnabled }) => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>("all");
  const [lightboxItem, setLightboxItem] = useState<VaultItem | null>(null);

  const filteredItems = activeFilter === "all"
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
    <section id="gallery" className="py-24 bg-[#121214] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase">
              <Camera className="w-3.5 h-3.5" />
              <span>Artisanal Lookbook</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
              The Haircut Vault
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl">
              Authentic client cuts captured under studio lighting. Every haircut is balanced against individual bone structure.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Cuts" },
              { id: "skin_fade", label: "Skin Fades" },
              { id: "low_taper", label: "Low Tapers" },
              { id: "beard_sculpt", label: "Beard Sculpt" },
              { id: "scissor_work", label: "Scissor Work" },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => handleFilterClick(f.id as CategoryFilter)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all cursor-pointer ${
                  activeFilter === f.id
                    ? "bg-amber-500 text-zinc-950 font-bold shadow-[0_0_15px_rgba(217,119,6,0.35)]"
                    : "bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => openLightbox(item)}
              className="group relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/80 cursor-pointer transition-all duration-300 hover:border-amber-500/50 hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden relative">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-zinc-900/90 backdrop-blur-md border border-zinc-700/80 text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Zoom Icon on hover */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-zinc-900/80 backdrop-blur-md border border-zinc-700 flex items-center justify-center text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4 text-amber-400" />
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-amber-400/90 font-mono">
                    <Scissors className="w-3 h-3" />
                    <span>Cut by {item.barber}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-zinc-100 group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 shadow-2xl"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-zinc-900/90 border border-zinc-700 flex items-center justify-center text-zinc-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[4/5] w-full bg-zinc-900 overflow-hidden">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 space-y-2 bg-[#121214]">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-amber-400 font-mono">
                  {lightboxItem.categoryLabel} • Crafted by {lightboxItem.barber}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-zinc-100">
                {lightboxItem.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {lightboxItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
