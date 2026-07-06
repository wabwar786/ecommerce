import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AdSlot from '@/components/AdSlot';
import JsonLd from '@/components/JsonLd';
import OfferTable from '@/components/OfferTable';
import { getOffersByProductId, getProductBySlug } from '@/lib/queries';
import { absoluteUrl, money, site } from '@/lib/site';

export const revalidate = 120;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) return { title: 'Product not found' };
  return {
    title: `${product.title} Price in Pakistan`,
    description: `Compare ${product.title} offers from trusted Pakistani stores. Starting from ${money(Number(product.min_price), product.currency)}.`,
    alternates: { canonical: absoluteUrl(`/product/${product.slug}`) },
    openGraph: {
      title: `${product.title} Price in Pakistan`,
      description: product.description,
      url: absoluteUrl(`/product/${product.slug}`),
      images: product.image_url ? [{ url: product.image_url }] : undefined
    }
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) notFound();
  const offers = await getOffersByProductId(product.id).catch(() => []);

  const productJson = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.image_url,
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: Number(product.min_price),
      priceCurrency: product.currency,
      offerCount: offers.length,
      url: absoluteUrl(`/product/${product.slug}`)
    }
  };

  return (
    <section className="container section">
      <JsonLd data={productJson} />
      <div className="product-detail-grid">
        <div className="detail-image-card">
          <Image src={product.image_url || '/placeholder.svg'} alt={product.title} width={900} height={650} priority />
        </div>
        <div className="detail-info">
          <a className="pill" href={`/category/${product.category_slug}`}>{product.category_name}</a>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <div className="price-box">
            <span>Starting price</span>
            <strong>{money(Number(product.min_price), product.currency)}</strong>
            <small>{offers.length} offer{offers.length === 1 ? '' : 's'} from trusted stores</small>
          </div>
          <div className="notice-box">
            <strong>Safe checkout rule:</strong> This portal does not take payment. Click “Buy from store” and complete payment only on the official platform.
          </div>
        </div>
      </div>
      <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_IN_CONTENT} layout="incontent" />
      <div className="section-head offers-head">
        <div>
          <span className="eyebrow">Compare trusted offers</span>
          <h2>Available stores</h2>
        </div>
      </div>
      <OfferTable offers={offers} />
    </section>
  );
}
