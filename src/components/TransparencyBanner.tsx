import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function TransparencyBanner() {
  return (
    <section className="bg-canvas px-4 py-8 md:px-8 md:py-12">
      <div className="mx-auto max-w-7xl rounded-2xl border border-brand/20 bg-teal-tint p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-md">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              NO HIDDEN CHARGES GUARANTEE
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
              Pay the exact price listed on this page
            </h2>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:max-w-2xl">
            {siteConfig.transparencyPromises.map((promise) => (
              <li
                key={promise}
                className="flex items-start gap-2.5 rounded-xl bg-canvas p-4 border border-brand/10 text-sm font-medium text-ink"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                  aria-hidden="true"
                />
                <span>{promise}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
