import Link from 'next/link';
import AdSlot from '@/components/AdSlot';
import JsonLd from '@/components/JsonLd';
import ProductCard from '@/components/ProductCard';
import { getCategories, getHomeProducts, getStores } from '@/lib/queries';
import { absoluteUrl, site } from '@/lib/site';

export const revalidate = 300;

export default async function HomePage() {
  let products = [] as Awaited<ReturnType<typeof getHomeProducts>>;
  let stores = [] as Awaited<ReturnType<typeof getStores>>;
  let categories = [] as Awaited<ReturnType<typeof getCategories>>;

  try {
    [products, stores, categories] = await Promise.all([getHomeProducts(), getStores(), getCategories()]);
  } catch {
    products = [];
    stores = [];
    categories = [];
  }

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: site.name,
        url: site.url,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${site.url}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      }} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Pakistan trusted shopping search</span>
            <h1>Compare PriceOye, DarazMall, Naheed, Khaadi, Gul Ahmed, Sapphire and more in one place.</h1>
            <p>Users discover products here, compare trusted offers, then buy directly from the original platform. Safe MVP model for SEO, affiliate revenue and AdSense monetization.</p>
            <div className="hero-actions">
              <Link className="btn" href="/search">Start comparing</Link>
              <Link className="btn btn-light" href="/about">How it works</Link>
            </div>
          </div>
          <div className="hero-panel">
            <h2>Revenue channels</h2>
            <ul>
              <li>Affiliate/deep-link clicks</li>
              <li>Google AdSense after approval</li>
              <li>Sponsored store placements</li>
              <li>SEO traffic from product pages</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="container"><AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_TOP} layout="horizontal" /></div>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Trusted stores</span>
            <h2>Shortlisted platforms</h2>
          </div>
          <Link href="/search">View all products</Link>
        </div>
        <div className="store-grid">
          {stores.map((s) => (
            <Link href={`/stores/${s.slug}`} className="store-card" key={s.id}>
              <strong>{s.name}</strong>
              <span>{s.trust_badge}</span>
              <b>{s.trust_score}% trust filter</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Categories</span>
            <h2>Shop by category</h2>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <Link href={`/category/${c.slug}`} className="category-card" key={c.id}>
              <h3>{c.name}</h3>
              <p>{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Latest offers</span>
            <h2>Featured comparisons</h2>
          </div>
        </div>
        {products.length ? (
          <div className="product-grid">
            {products.map((p) => <ProductCard product={p} key={p.id} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h3>Database not connected yet</h3>
            <p>Import db/schema.sql and db/seed.sql, then add MySQL credentials in Railway environment variables.</p>
          </div>
        )}
      </section>
    </>
  );
}
