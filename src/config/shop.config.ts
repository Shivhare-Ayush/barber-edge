export interface BarberMember {
  id: string;
  name: string;
  title: string;
  specialty: string;
  avatar: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  tagline: string;
  durationMinutes: number;
  price: number;
  popular?: boolean;
  steps: [string, string, string, string];
}

export const SHOP_CONFIG = {
  name: "ATELIER & BLADE",
  tagline: "Precision Craft • Street Luxe",
  description: "A sophisticated editorial barber experience combining classic scissor craft with contemporary fade mastery.",
  phone: "(214) 555-0198",
  phoneRaw: "2145550198",
  address: "2408 Main Street, Suite 102",
  cityStateZip: "Dallas, TX 75226",
  coordinates: {
    lat: 32.7842,
    lng: -96.7831,
  },
  timeZone: "America/Chicago",
  hours: {
    monday: "Closed",
    tuesdayToFriday: "9:00 AM – 7:00 PM",
    saturday: "8:00 AM – 6:00 PM",
    sunday: "10:00 AM – 4:00 PM",
  },
  social: {
    instagram: "@atelierandblade",
    instagramUrl: "https://instagram.com",
  },
  barbers: [
    {
      id: "first_available",
      name: "First Available Master",
      title: "Fastest Booking",
      specialty: "Matched with next open chair",
      avatar: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "julian_ross",
      name: "Julian Ross",
      title: "Senior Craftsman",
      specialty: "High Skin Fades & Straight Razor Beard Sculpting",
      avatar: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=300&q=80",
    },
    {
      id: "marcus_vance",
      name: "Marcus Vance",
      title: "Master Stylist",
      specialty: "Textured Scissor Crops & Traditional Hot Towel",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    },
  ] as BarberMember[],
  services: [
    {
      id: "srv_signature_cut",
      name: "The Signature Atelier Cut",
      tagline: "Precision tailored haircut with hot lather neck shave",
      durationMinutes: 45,
      price: 55,
      popular: true,
      steps: [
        "Head Shape & Hairline Consultation",
        "Precision Scissor & Foil Blade Cut",
        "Hot Lather Straight Razor Finish",
        "Matte Styling Tonic & Scalp Massage",
      ],
    },
    {
      id: "srv_cut_beard",
      name: "The Full Atelier Experience",
      tagline: "Haircut, botanical hot towel steam, and sculpted beard design",
      durationMinutes: 65,
      price: 85,
      popular: false,
      steps: [
        "Architectural Consultation",
        "Tailored Fade or Classic Taper",
        "Dual Botanical Steam Towels & Beard Sculpt",
        "Cold Towel Pore Lock & Beard Elixir",
      ],
    },
    {
      id: "srv_beard_sculpt",
      name: "Beard Sculpt & Razor Edge",
      tagline: "Freehand clipper shaping, razor sharp lines, and conditioning",
      durationMinutes: 30,
      price: 40,
      popular: false,
      steps: [
        "Facial Structure Profile Analysis",
        "Freehand Bulk Reduction & Symmetry Fade",
        "Eucalyptus Steam Towel & Straight Edge",
        "Cedarwood Beard Balm Conditioning",
      ],
    },
    {
      id: "srv_buzz_taper",
      name: "Editorial Taper & Line",
      tagline: "Clean perimeter fade, crown blend, and razor sharp hairline",
      durationMinutes: 30,
      price: 45,
      popular: false,
      steps: [
        "Hairline Symmetry Mapping",
        "Zero-Gap Temple & Nape Taper",
        "Feather Straight Razor Lineup",
        "Cooling Aftershave Mist",
      ],
    },
  ] as ServiceItem[],
};
