import React from "react";
import { Star, CheckCircle2, ExternalLink } from "lucide-react";
import { REVIEWS_CONFIG } from "../../config/reviews.config";

export const ReviewsWall: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[var(--bg-primary)] relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.02em]">
            Reputation on the Line
          </h2>
          <div className="flex items-center justify-center gap-2 pt-1 tabular-nums">
            <div className="flex" aria-label={`${REVIEWS_CONFIG.aggregateRating} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
              ))}
            </div>
            <span className="font-serif text-xl font-bold text-[var(--text-primary)] ml-1">
              {REVIEWS_CONFIG.aggregateRating.toFixed(1)}
            </span>
            <span className="text-xs text-[var(--text-muted)]">
              ({REVIEWS_CONFIG.totalReviews} Verified Google Reviews)
            </span>
          </div>
        </div>

        {/* Bento Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS_CONFIG.testimonials.map((rev) => (
            <div
              key={rev.id}
              className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-white/20 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--accent-gold)] text-[var(--accent-gold)]" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)] tabular-nums">{rev.date}</span>
                </div>

                <p className="text-[var(--text-primary)]/90 text-sm leading-relaxed font-light">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold text-sm text-[var(--text-primary)] flex items-center gap-1.5">
                    <span>{rev.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                    {rev.tag}
                  </div>
                </div>

                <span className="text-[11px] px-3 py-1 rounded-full bg-[var(--bg-card)] text-[var(--text-muted)] border border-[var(--border-subtle)] shrink-0">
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
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-gold)] transition-colors"
          >
            <span>Read all {REVIEWS_CONFIG.totalReviews} reviews on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
