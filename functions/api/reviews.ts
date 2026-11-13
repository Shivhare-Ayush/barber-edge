export const onRequestGet = async () => {
  const reviews = [
    {
      author: "Dominic Thorne",
      rating: 5,
      date: "2 days ago",
      comment: "Best skin fade in the city hands down. Julian took the time to study my hair growth pattern before touching the shears. The straight razor hot towel finish felt like a 5-star hotel service.",
      service: "The Signature Atelier Cut",
    },
    {
      author: "Alexander Hayes",
      rating: 5,
      date: "1 week ago",
      comment: "The speakeasy vibe is unmatched. No chaotic clippers buzzing in your ear, just curated vinyl, top-tier whiskey, and surgical scissor craft. Worth every single dollar.",
      service: "The Full Atelier Experience",
    },
    {
      author: "Marcus Sterling",
      rating: 5,
      date: "2 weeks ago",
      comment: "Booking took 15 seconds with no prepayment friction. Got in the chair exactly on time, walked out looking sharper than I ever have for my wedding rehearsal.",
      service: "The Signature Atelier Cut",
    },
  ];

  return new Response(
    JSON.stringify({
      status: "success",
      rating: 5.0,
      totalCount: 184,
      reviews,
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=86400", // 24h cache
      },
    }
  );
};
