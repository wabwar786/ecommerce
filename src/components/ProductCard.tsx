import Image from 'next/image';
import Link from 'next/link';
import { money } from '@/lib/site';
import { Product } from '@/lib/types';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-image">
        <Image src={product.image_url || '/placeholder.svg'} alt={product.title} width={500} height={380} />
      </Link>
      <div className="product-body">
        <Link href={`/category/${product.category_slug}`} className="pill">{product.category_name}</Link>
        <h3><Link href={`/product/${product.slug}`}>{product.title}</Link></h3>
        <p>{product.description}</p>
        <div className="product-meta">
          <strong>From {money(Number(product.min_price), product.currency)}</strong>
          <span>{product.available_offers} trusted offer{Number(product.available_offers) > 1 ? 's' : ''}</span>
        </div>
        <Link className="btn btn-outline" href={`/product/${product.slug}`}>Compare offers</Link>
      </div>
    </article>
  );
}
