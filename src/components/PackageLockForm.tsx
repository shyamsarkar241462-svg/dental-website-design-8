'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

const allPackageOptions = siteConfig.packageGroups.flatMap((group) =>
  group.tiers.map((tier) => `${tier.tierLabel} (${tier.price})`),
);

export function PackageLockForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPkg, setSelectedPkg] = useState(
    allPackageOptions[1] ?? 'Signature Laser Brightening (₹7,499)',
  );

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = `Hi ${siteConfig.name}, I'd like to lock my package price:\n• Package: ${selectedPkg}\n• Name: ${name.trim() || 'Guest'}\n• Phone: ${phone.trim() || 'Not provided'}`;
    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border-crisp bg-canvas p-6 sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
        Lock Your Package Price
      </h2>
      <p className="mt-1.5 text-sm text-muted">
        Zero advance payment required. Pay at the clinic after your visit.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="lock-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Full Name
          </label>
          <input
            id="lock-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="e.g. Priya Mathur"
            className="min-h-[48px] w-full rounded-xl border border-border-crisp bg-stone px-4 py-3 text-base text-ink placeholder:text-gray-500 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lock-phone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            WhatsApp / Mobile Number
          </label>
          <input
            id="lock-phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
            }}
            placeholder="e.g. 98290XXXXX"
            className="min-h-[48px] w-full rounded-xl border border-border-crisp bg-stone px-4 py-3 text-base text-ink placeholder:text-gray-500 focus:border-brand focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="lock-package"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted"
          >
            Select Package
          </label>
          <select
            id="lock-package"
            name="package"
            value={selectedPkg}
            onChange={(e) => {
              setSelectedPkg(e.target.value);
            }}
            className="min-h-[48px] w-full rounded-xl border border-border-crisp bg-stone px-4 py-3 text-base text-ink focus:border-brand focus:bg-white focus:outline-none"
          >
            {allPackageOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
        >
          <span>Lock My Package Price</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
