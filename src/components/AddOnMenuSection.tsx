import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function AddOnMenuSection() {
  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like a custom dental combo rate using your add-on menu.`,
  )}`;

  return (
    <section id="addons" className="bg-stone px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[28px] font-bold tracking-tight text-ink md:text-[38px]">
              Transparent Add-On Menu
            </h2>
            <p className="mt-2 text-base text-muted">
              Pair any single procedure with your package—no surprise add-on billing.
            </p>
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-canvas px-4 py-2.5 text-sm font-semibold text-brand border border-border-crisp hover:border-brand"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Ask Custom Combo Rate
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {siteConfig.addOnMenu.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 rounded-2xl border border-border-crisp bg-canvas px-5 py-4"
            >
              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  {item.name}
                </h3>
                <p className="mt-0.5 text-xs text-muted">{item.duration}</p>
              </div>
              <span className="tabular-nums shrink-0 rounded-full bg-teal-tint px-3.5 py-1 text-sm font-bold text-brand">
                {item.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
