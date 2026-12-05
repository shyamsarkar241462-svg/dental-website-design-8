import { Clock, MapPin, Phone } from 'lucide-react';
import { MapFacade } from '@/components/MapFacade';
import { PackageLockForm } from '@/components/PackageLockForm';
import { siteConfig } from '@/config/site';

export function QuickSlotLockSection() {
  return (
    <section id="lock-slot" className="bg-stone px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="lg:col-span-6">
          <PackageLockForm />
        </div>

        <div className="space-y-5 lg:col-span-6">
          <MapFacade />

          <div className="space-y-4 rounded-2xl border border-border-crisp bg-canvas p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  Clinic Address
                </h3>
                <p className="mt-0.5 text-sm text-muted">
                  {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                  {siteConfig.address.city} {siteConfig.address.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-border-crisp pt-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  Open Timings
                </h3>
                <ul className="mt-0.5 space-y-1 text-sm text-muted">
                  {siteConfig.openingHours.map((slot) => (
                    <li key={slot.label}>{slot.label}</li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-border-crisp bg-stone px-4 py-2.5 text-sm font-bold text-ink hover:border-brand hover:text-brand"
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              Call Clinic: {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
