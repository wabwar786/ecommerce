import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>{site.name}</h3>
          <p>One SEO-friendly product discovery portal for trusted Pakistani ecommerce stores. We redirect buyers to official platforms for final checkout.</p>
        </div>
        <div>
          <h4>Pages</h4>
          <Link href="/search">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Legal</h4>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <div>
          <h4>Revenue Model</h4>
          <p>Affiliate clicks, sponsored placements, comparison traffic and Google AdSense after approval.</p>
        </div>
      </div>
      <div className="container copyright">© {new Date().getFullYear()} {site.name}. Product prices should be verified on original store before purchase.</div>
    </footer>
  );
}
