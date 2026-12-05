import { Star } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function PackageReviewsSection() {
  return (
    <section id="reviews" className="bg-canvas px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[38px]">
            Verified package reviews
          </h2>
          <p className="text-sm font-semibold text-muted">
            {siteConfig.socials.ratingValue} ★ across {siteConfig.socials.reviewCount}+ Jaipur patients
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-border-crisp bg-canvas p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-stone px-3 py-1 text-xs font-semibold text-ink">
                  {review.bookedPackage}
                </span>

                <div
                  className="mt-4 flex items-center gap-0.5 text-amber"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>

                <p className="mt-3 text-[15px] leading-[1.6] text-ink">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border-crisp pt-4 text-xs">
                <span className="font-bold text-ink">{review.name}</span>
                <span className="text-muted">{review.date}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
