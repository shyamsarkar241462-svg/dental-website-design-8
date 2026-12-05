'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { type PackageCategoryKey, siteConfig } from '@/config/site';

export function PackagesShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<PackageCategoryKey>('Whitening & Smile');

  const currentGroup =
    siteConfig.packageGroups.find((g) => g.category === activeCategory) ??
    siteConfig.packageGroups[0];

  if (!currentGroup) {
    return null;
  }

  return (
    <section id="packages" className="bg-canvas px-4 pt-12 pb-16 md:px-8 md:pt-16 md:pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Centered Value-First Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-tint px-4 py-1.5 text-xs font-bold text-brand">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.hero.pill}</span>
          </div>

          <h1 className="mt-4 font-display text-[34px] leading-[1.06] font-bold tracking-[-0.03em] text-ink sm:text-[46px] lg:text-[54px]">
            {siteConfig.hero.headline}
          </h1>

          <p className="mx-auto mt-4 max-w-[56ch] text-base leading-[1.6] text-muted">
            {siteConfig.hero.subheadline}
          </p>

          {/* Interactive Category Toggle */}
          <div
            className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-border-crisp bg-stone p-1.5"
            role="tablist"
            aria-label="Dental package categories"
          >
            {siteConfig.packageGroups.map((group) => {
              const isActive = group.category === activeCategory;
              return (
                <button
                  key={group.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(group.category);
                  }}
                  className={`min-h-[44px] rounded-full px-5 py-2 text-xs font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm ${
                    isActive
                      ? 'bg-brand text-white'
                      : 'text-ink hover:bg-white/70'
                  }`}
                >
                  {group.category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Tier Price Anchoring Grid */}
        <div
          key={activeCategory}
          className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-3"
        >
          {currentGroup.tiers.map((tier) => {
            const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
              `Hi ${siteConfig.name}, I want to book the "${tier.tierLabel}" (${tier.price}) under ${activeCategory}.`,
            )}`;

            if (tier.isFeatured) {
              return (
                <article
                  key={tier.id}
                  className="shadow-anchor relative rounded-3xl bg-anchor-dark p-7 text-white sm:p-8 lg:-translate-y-3"
                >
                  <div className="mb-4 inline-flex items-center rounded-full bg-amber px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-anchor-dark">
                    ★ MOST POPULAR · BEST VALUE
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white">
                    {tier.tierLabel}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-300">{tier.subtitle}</p>

                  <div className="mt-6 flex flex-wrap items-baseline gap-3">
                    <span className="tabular-nums font-display text-[42px] leading-none font-bold text-white sm:text-[46px]">
                      {tier.price}
                    </span>
                    {tier.originalPrice && (
                      <span className="tabular-nums text-lg text-slate-400 line-through">
                        {tier.originalPrice}
                      </span>
                    )}
                    {tier.savingsBadge && (
                      <span className="rounded-full bg-amber px-2.5 py-0.5 text-xs font-bold text-anchor-dark">
                        {tier.savingsBadge}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-[15px] text-slate-100">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              );
            }

            return (
              <article
                key={tier.id}
                className="rounded-2xl border border-border-crisp bg-canvas p-7 transition-colors hover:border-brand sm:p-8"
              >
                <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
                  {tier.tierLabel}
                </h2>
                <p className="mt-1.5 text-sm text-muted">{tier.subtitle}</p>

                <div className="mt-6">
                  <span className="tabular-nums font-display text-[38px] leading-none font-bold text-ink sm:text-[42px]">
                    {tier.price}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 border-t border-border-crisp pt-6 text-[15px] text-muted">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-ink bg-canvas px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
