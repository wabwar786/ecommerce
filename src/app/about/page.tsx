import type { Metadata } from 'next';
import { absoluteUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn how TrustedCart Pakistan compares trusted ecommerce offers and redirects buyers to official platforms.',
  alternates: { canonical: absoluteUrl('/about') }
};

export default function AboutPage() {
  return (
    <section className="container section content-page">
      <h1>About {site.name}</h1>
      <p>{site.name} is a product discovery and comparison portal for trusted Pakistani ecommerce platforms.</p>
      <p>Our recommended MVP model is safe: users search products here, compare offers, then complete checkout on the official platform such as PriceOye, DarazMall, Naheed, Khaadi, Gul Ahmed, Sapphire or foodpanda/pandamart.</p>
      <h2>Why this model?</h2>
      <p>Universal checkout requires official partner APIs and business agreements. Until then, affiliate/deep-link redirection is safer, easier to launch and more SEO-friendly.</p>
    </section>
  );
}
