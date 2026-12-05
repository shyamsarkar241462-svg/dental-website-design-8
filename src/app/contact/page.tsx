import type { Metadata } from 'next';
import { MapFacade } from '@/components/MapFacade';
import { PackageLockForm } from '@/components/PackageLockForm';
import { BookingEmbed } from '@/components/agency/BookingEmbed';
import { BreadcrumbSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  title: 'Contact & Package Booking',
  description: `Lock a transparent dental package with ${siteConfig.doctor.name} at ${siteConfig.name} in ${siteConfig.address.locality}, ${siteConfig.address.city}.`,
  canonicalPath: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', item: '/' },
          { name: 'Contact', item: '/contact' },
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-22">
        <span className="inline-block rounded-full bg-teal-tint px-4 py-1 text-xs font-bold text-brand">
          VISIT {siteConfig.shortName.toUpperCase()}
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          Contact {siteConfig.name}
        </h1>
        <p className="mt-2 text-base text-muted">
          Lock your package price online and pay at the clinic after your consultation.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-crisp bg-stone p-7">
              <h2 className="font-display text-2xl font-bold text-ink">Clinic Details</h2>
              <dl className="mt-4 space-y-3 text-sm text-muted">
                <div>
                  <dt className="font-bold text-ink">Address</dt>
                  <dd>
                    {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                    {siteConfig.address.city}, {siteConfig.address.state}{' '}
                    {siteConfig.address.postalCode}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-ink">Phone</dt>
                  <dd>
                    <a href={`tel:${siteConfig.phone}`} className="font-bold text-brand underline">
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-ink">Timings</dt>
                  <dd className="space-y-1">
                    {siteConfig.openingHours.map((slot) => (
                      <p key={slot.label}>{slot.label}</p>
                    ))}
                  </dd>
                </div>
              </dl>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm font-bold text-brand underline"
              >
                Open {siteConfig.name} in Google Maps →
              </a>
            </div>

            <PackageLockForm />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <MapFacade />
            <BookingEmbed url={siteConfig.bookingUrl} />
          </div>
        </div>
      </section>
    </>
  );
}
