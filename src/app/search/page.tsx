import type { Metadata } from 'next';
import AdSlot from '@/components/AdSlot';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import { getCategories, getStores, searchProducts } from '@/lib/queries';
import { absoluteUrl, site } from '@/lib/site';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'Search Products',
  description: 'Search trusted Pakistani ecommerce products and compare offers from official stores.',
  alternates: { canonical: absoluteUrl('/search') }
};

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; store?: string }> }) {
  const params = await searchParams;
  const q = params.q || '';
  const category = params.category || '';
  const store = params.store || '';

  let products = [] as Awaited<ReturnType<typeof searchProducts>>;
  let categories = [] as Awaited<ReturnType<typeof getCategories>>;
  let stores = [] as Awaited<ReturnType<typeof getStores>>;

  try {
    [products, categories, stores] = await Promise.all([
      searchProducts(q, category, store),
      getCategories(),
      getStores()
    ]);
  } catch {
    products = [];
    categories = [];
    stores = [];
  }

  return (
    <section className="container section two-col-layout">
      <aside className="sidebar">
        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR} layout="sidebar" />
        <div className="filter-card">
          <h3>Categories</h3>
          <a href="/search">All categories</a>
          {categories.map((c) => <a key={c.id} href={`/search?category=${c.slug}`}>{c.name}</a>)}
        </div>
        <div className="filter-card">
          <h3>Stores</h3>
          {stores.map((s) => <a key={s.id} href={`/search?store=${s.slug}`}>{s.name}</a>)}
        </div>
      </aside>
      <div>
        <div className="search-page-head">
          <span className="eyebrow">Product search</span>
          <h1>{q ? `Search results for “${q}”` : 'Compare trusted ecommerce products'}</h1>
          <p>Prices and stock should always be confirmed on the original platform before checkout.</p>
          <SearchBar defaultValue={q} />
        </div>
        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_IN_CONTENT} layout="incontent" />
        {products.length ? (
          <div className="product-grid compact">
            {products.map((p) => <ProductCard product={p} key={p.id} />)}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Add more products in database or change your search filters.</p>
          </div>
        )}
      </div>
    </section>
  );
}
