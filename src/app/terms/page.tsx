import type { Metadata } from 'next';
import { absoluteUrl, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms and Disclaimer',
  description: `Terms and disclaimer for ${site.name}.`,
  alternates: { canonical: absoluteUrl('/terms') }
};

export default function TermsPage() {
  return (
    <section className="container section content-page">
      <h1>Terms and Disclaimer</h1>
      <p>{site.name} is a comparison and redirection portal. We are not the seller, marketplace, courier, payment processor or warranty provider for products shown here.</p>
      <p>Prices, stock and offers may change. Users must verify final details on the original platform before purchase.</p>
      <p>Some links may be affiliate or sponsored links. This helps support the website without charging users extra.</p>
    </section>
  );
}
