import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="bg-anchor-dark px-4 pt-14 pb-24 text-white md:px-8 md:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              {siteConfig.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Packages
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Localities Served
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              {siteConfig.localities.map((loc) => (
                <li key={loc.slug}>
                  <Link href={`/locations/${loc.slug}`} className="hover:text-white">
                    Dentist in {loc.name}, {loc.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="hover:text-white">
                  About {siteConfig.doctor.name}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Policies &amp; Contact
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-200">
              <li>100% Upfront Pricing • Zero Hidden Fees</li>
              <li>
                {siteConfig.address.street}, {siteConfig.address.locality},{' '}
                {siteConfig.address.city} {siteConfig.address.postalCode}
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`} className="font-bold text-white underline">
                  {siteConfig.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-xs text-slate-300 sm:text-left">
          © {siteConfig.name} • {siteConfig.doctor.name} ({siteConfig.doctor.registrationNumber})
        </p>
      </div>
    </footer>
  );
}
