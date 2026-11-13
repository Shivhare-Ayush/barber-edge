import React from "react";
import { Star, MessageSquareQuote, CheckCircle2, ExternalLink } from "lucide-react";
import { REVIEWS_CONFIG } from "../../config/reviews.config";

export const ReviewsWall: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#121214] relative border-t border-zinc-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-amber-500/30 text-amber-300 text-xs tracking-widest uppercase">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Client Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight">
            Reputation on the Line
          </h2>
          <div className="flex items-center justify-center gap-2 text-amber-400 pt-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-serif text-xl font-bold text-zinc-100 ml-1">
              {REVIEWS_CONFIG.aggregateRating.toFixed(1)}
            </span>
            <span className="text-xs text-zinc-500">
              ({REVIEWS_CONFIG.totalReviews} Verified Google Reviews)
            </span>
          </div>
        </div>

        {/* Bento Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS_CONFIG.testimonials.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Stars & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-zinc-500 font-mono">{rev.date}</span>
                </div>

                {/* Comment */}
                <p className="text-zinc-300 text-sm leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Service Badge */}
              <div className="pt-4 border-t border-zinc-800/70 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm text-zinc-100 flex items-center gap-1.5">
                    <span>{rev.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-500" />
                  </div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-wider font-mono">
                    {rev.tag}
                  </div>
                </div>

                <span className="text-[11px] px-3 py-1 rounded-full bg-zinc-800/80 text-zinc-400 border border-zinc-700/60 font-mono">
                  {rev.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google Profile Outbound */}
        <div className="mt-12 text-center">
          <a
            href={REVIEWS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-amber-400 transition-colors font-mono"
          >
            <span>Read all 184 reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
