import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { getStoreBySlug, searchProducts } from '@/lib/queries';
import { absoluteUrl } from '@/lib/site';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const store = await getStoreBySlug(slug).catch(() => null);
  if (!store) return { title: 'Store not found' };
  return {
    title: `${store.name} products and trusted offers`,
    description: `Compare trusted products from ${store.name}. Buy directly from original platform through safe redirect links.`,
    alternates: { canonical: absoluteUrl(`/stores/${store.slug}`) }
  };
}

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = await getStoreBySlug(slug).catch(() => null);
  if (!store) notFound();
  const products = await searchProducts('', '', slug).catch(() => []);

  return (
    <section className="container section">
      <div className="page-title-card">
        <span className="eyebrow">Trusted store</span>
        <h1>{store.name}</h1>
        <p>{store.trust_badge}. We send users to the original platform for purchase, delivery, warranty and support.</p>
        <strong>{store.trust_score}% trust filter</strong>
      </div>
      <div className="product-grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
