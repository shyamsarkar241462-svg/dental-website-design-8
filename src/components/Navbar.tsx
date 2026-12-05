import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { MobileMenu } from '@/components/MobileMenu';
import { siteConfig } from '@/config/site';

const navLinks = [
  { href: '/#packages', label: 'Packages & Pricing' },
  { href: '/#addons', label: 'Add-Ons' },
  { href: '/#compare', label: 'Compare' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Value Banner (36px) */}
      <div className="min-h-[36px] bg-anchor-dark px-4 py-1.5 text-center text-xs font-medium text-white">
        <p className="mx-auto flex max-w-7xl items-center justify-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
          <span className="truncate">{siteConfig.valueBanner}</span>
        </p>
      </div>

      {/* Clean Commercial Navbar (72px) */}
      <div className="h-[72px] border-b border-border-crisp bg-canvas/90 px-4 backdrop-blur-md md:px-8">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4">
          <Link
            href="/"
            className="flex min-h-[44px] items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            <span className="font-display text-xl font-bold tracking-tight text-ink">
              {siteConfig.shortName}
            </span>
            <span className="hidden rounded-full bg-teal-tint px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand sm:inline-block">
              Rate Card
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-2 py-2 text-sm font-semibold text-muted transition-colors hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#lock-slot"
              className="hidden min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink md:inline-flex"
            >
              Book a Package
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  );
}
