export interface ReviewTestimonial {
  id: string;
  author: string;
  tag: string;
  rating: number;
  date: string;
  comment: string;
  service: string;
}

export const REVIEWS_CONFIG = {
  aggregateRating: 5.0,
  totalReviews: 184,
  googleMapsUrl: "https://maps.google.com",
  testimonials: [
    {
      id: "rev-1",
      author: "Dominic Thorne",
      tag: "Local Guide • 42 reviews",
      rating: 5,
      date: "2 days ago",
      comment: "Best skin fade in the city hands down. Julian took the time to study my hair growth pattern before touching the shears. The straight razor hot towel finish felt like a 5-star hotel service.",
      service: "The Signature Atelier Cut",
    },
    {
      id: "rev-2",
      author: "Alexander Hayes",
      tag: "Verified Client",
      rating: 5,
      date: "1 week ago",
      comment: "The speakeasy vibe is unmatched. No chaotic clippers buzzing in your ear, just curated vinyl, top-tier whiskey, and surgical scissor craft. Worth every single dollar.",
      service: "The Full Atelier Experience",
    },
    {
      id: "rev-3",
      author: "Marcus Sterling",
      tag: "Verified Client",
      rating: 5,
      date: "2 weeks ago",
      comment: "Booking took 15 seconds with no prepayment friction. Got in the chair exactly on time, walked out looking sharper than I ever have for my wedding rehearsal.",
      service: "The Signature Atelier Cut",
    },
    {
      id: "rev-4",
      author: "Christian Vance",
      tag: "Local Guide • 19 reviews",
      rating: 5,
      date: "3 weeks ago",
      comment: "If you have a thick beard that other barbers butcher, go to Marcus. His symmetry mapping and botanical steam treatment completely restored my beard shape.",
      service: "Beard Sculpt & Razor Edge",
    },
  ] as ReviewTestimonial[],
};
