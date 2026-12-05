'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#packages', label: 'Packages & Pricing' },
  { href: '/#addons', label: 'Add-Ons' },
  { href: '/#compare', label: 'Compare' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/#faqs', label: 'FAQs' },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-controls="pricing-mobile-menu"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-border-crisp bg-canvas text-ink hover:bg-stone focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div
          id="pricing-mobile-menu"
          className="absolute top-[72px] right-0 left-0 z-50 border-b border-border-crisp bg-canvas px-4 py-5 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  setOpen(false);
                }}
                className="flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold text-ink hover:bg-stone"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#lock-slot"
              onClick={() => {
                setOpen(false);
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-hover"
            >
              Book a Package
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
