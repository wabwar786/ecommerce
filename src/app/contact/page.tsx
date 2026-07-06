import type { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact the TrustedCart Pakistan team for partnerships, sponsored placements and product feed integration.',
  alternates: { canonical: absoluteUrl('/contact') }
};

export default function ContactPage() {
  return (
    <section className="container section content-page">
      <h1>Contact</h1>
      <p>For store partnerships, product feeds, sponsored listings or advertising, contact:</p>
      <div className="notice-box">
        <strong>Email:</strong> info@yourdomain.pk<br />
        <strong>WhatsApp:</strong> +92 300 0000000
      </div>
    </section>
  );
}
