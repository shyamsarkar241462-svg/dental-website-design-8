import Link from 'next/link';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to book one of your transparent dental packages.`,
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center gap-2.5 border-t border-border-crisp bg-canvas px-3 md:hidden">
      <Link
        href="/#packages"
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-border-crisp bg-stone text-sm font-semibold text-ink"
      >
        <span>View Packages</span>
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </Link>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] flex-[1.2] items-center justify-center gap-2 rounded-xl bg-brand text-sm font-semibold text-white hover:bg-brand-hover"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Book on WhatsApp</span>
      </a>
    </div>
  );
}
