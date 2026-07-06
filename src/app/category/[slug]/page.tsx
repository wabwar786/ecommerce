import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { getCategoryBySlug, searchProducts } from '@/lib/queries';
import { absoluteUrl } from '@/lib/site';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug).catch(() => null);
  if (!category) return { title: 'Category not found' };
  return {
    title: `${category.name} price comparison in Pakistan`,
    description: category.description,
    alternates: { canonical: absoluteUrl(`/category/${category.slug}`) }
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug).catch(() => null);
  if (!category) notFound();
  const products = await searchProducts('', slug, '').catch(() => []);

  return (
    <section className="container section">
      <div className="page-title-card">
        <span className="eyebrow">Category</span>
        <h1>{category.name}</h1>
        <p>{category.description}</p>
      </div>
      <div className="product-grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
}
