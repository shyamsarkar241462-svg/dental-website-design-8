'use client';

import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function MapFacade() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border-crisp bg-canvas">
      {loaded ? (
        <iframe
          src={siteConfig.googleMapsEmbedUrl}
          title={`${siteConfig.name} Location Map in ${siteConfig.address.locality}, ${siteConfig.address.city}`}
          loading="lazy"
          className="h-[220px] w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-[220px] flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-tint text-brand">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-ink">
              {siteConfig.address.locality}, {siteConfig.address.city} {siteConfig.address.postalCode}
            </p>
            <p className="mt-0.5 text-xs text-muted">{siteConfig.address.landmark}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setLoaded(true);
            }}
            className="min-h-[44px] rounded-xl border border-border-crisp bg-stone px-4 py-2 text-xs font-bold text-ink hover:bg-brand hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Load Studio Location Map
          </button>
        </div>
      )}
    </div>
  );
}
