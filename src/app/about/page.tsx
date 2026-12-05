import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'About Arvane Dental Clinic',
  description: `Learn about ${siteConfig.name} and ${siteConfig.doctor.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'About', item: '/about' },
        ]}
      />

      <section className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-22">
        <span className="inline-block rounded-full bg-teal-tint px-4 py-1 text-xs font-bold text-brand">
          ABOUT {siteConfig.shortName.toUpperCase()}
        </span>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {siteConfig.name} — Led by {siteConfig.doctor.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-base leading-[1.6] text-muted sm:text-lg">
          {siteConfig.doctor.bio}
        </p>

        <div className="mt-8 grid gap-5 rounded-2xl border border-border-crisp bg-stone p-8 sm:grid-cols-3">
          <div>
            <p className="tabular-nums font-display text-3xl font-bold text-brand">
              {siteConfig.socials.ratingValue} ★
            </p>
            <p className="mt-1 text-sm text-muted">
              {siteConfig.socials.reviewCount}+ Verified Reviews
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-ink">
              100% Upfront
            </p>
            <p className="mt-1 text-sm text-muted">
              Flat Package Pricing • Zero Hidden Fees
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-bold text-ink">
              {siteConfig.address.locality}
            </p>
            <p className="mt-1 text-sm text-muted">{siteConfig.address.city}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/#packages"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
          >
            View Packages &amp; Pricing
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border-crisp bg-canvas px-6 py-3 text-sm font-semibold text-ink hover:border-brand"
          >
            Contact Clinic
          </Link>
        </div>
      </section>
    </>
  );
}
