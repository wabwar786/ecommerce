import type { Metadata } from 'next';
import { absoluteUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy policy for ${site.name}.`,
  alternates: { canonical: absoluteUrl('/privacy') }
};

export default function PrivacyPage() {
  return (
    <section className="container section content-page">
      <h1>Privacy Policy</h1>
      <p>We may collect basic analytics, outbound click records and contact form details to improve the website and track affiliate performance.</p>
      <p>Google AdSense or other ad partners may use cookies to serve and measure ads after you enable those services.</p>
      <p>We do not process ecommerce payments on this portal. Payments, delivery and returns happen on the original store website.</p>
    </section>
  );
}
