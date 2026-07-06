'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Props = {
  slot?: string;
  label?: string;
  layout?: 'horizontal' | 'sidebar' | 'incontent';
};

export default function AdSlot({ slot, label = 'Advertisement', layout = 'horizontal' }: Props) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    try {
      if (client && slot) {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
      }
    } catch {
      // Ad blockers or non-approved AdSense state can throw. We fail silently.
    }
  }, [client, slot]);

  if (!client || !slot) {
    return (
      <div className={`ad-placeholder ad-${layout}`}>
        <span>{label}</span>
        <small>Ad slot ready. Add AdSense client and slot ID in .env.</small>
      </div>
    );
  }

  return (
    <div className={`ad-wrap ad-${layout}`} aria-label={label}>
      <span className="ad-label">{label}</span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
