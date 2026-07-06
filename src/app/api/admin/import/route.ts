import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

type ImportItem = {
  categoryName: string;
  categorySlug: string;
  storeSlug: string;
  productTitle: string;
  productSlug: string;
  description: string;
  imageUrl: string;
  brand?: string;
  price: number;
  salePrice?: number | null;
  currency?: string;
  stockStatus?: string;
  officialBadge?: string;
  affiliateUrl: string;
};

function cleanSlug(slug: string) {
  return String(slug || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export async function POST(req: NextRequest) {
  const secret = req.headers.get('x-admin-secret');
  if (!process.env.ADMIN_SECRET || secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const items: ImportItem[] = Array.isArray(body?.items) ? body.items : [];
  if (!items.length) {
    return NextResponse.json({ success: false, error: 'items array is required' }, { status: 400 });
  }

  let imported = 0;
  const errors: string[] = [];

  for (const raw of items) {
    try {
      const categorySlug = cleanSlug(raw.categorySlug || raw.categoryName);
      const productSlug = cleanSlug(raw.productSlug || raw.productTitle);
      const storeSlug = cleanSlug(raw.storeSlug);
      if (!categorySlug || !productSlug || !storeSlug || !raw.affiliateUrl) {
        throw new Error(`Missing required fields for ${raw.productTitle}`);
      }

      await query(`
        INSERT INTO categories (name, slug, description, is_active)
        VALUES (:name, :slug, :description, 1)
        ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), is_active=1
      `, {
        name: raw.categoryName,
        slug: categorySlug,
        description: `Compare ${raw.categoryName} products from trusted Pakistani ecommerce stores.`
      });

      const category = await query<{ id: number }>('SELECT id FROM categories WHERE slug = :slug LIMIT 1', { slug: categorySlug });
      const store = await query<{ id: number }>('SELECT id FROM stores WHERE slug = :slug LIMIT 1', { slug: storeSlug });
      if (!store[0]) throw new Error(`Store not found: ${storeSlug}. Add it in stores table first.`);

      await query(`
        INSERT INTO products (category_id, title, slug, description, image_url, brand, is_active)
        VALUES (:categoryId, :title, :slug, :description, :imageUrl, :brand, 1)
        ON DUPLICATE KEY UPDATE
          title=VALUES(title), description=VALUES(description), image_url=VALUES(image_url), brand=VALUES(brand), category_id=VALUES(category_id), is_active=1
      `, {
        categoryId: category[0].id,
        title: raw.productTitle,
        slug: productSlug,
        description: raw.description,
        imageUrl: raw.imageUrl || '/placeholder.svg',
        brand: raw.brand || null
      });

      const product = await query<{ id: number }>('SELECT id FROM products WHERE slug = :slug LIMIT 1', { slug: productSlug });

      await query(`
        INSERT INTO product_offers (product_id, store_id, price, sale_price, currency, stock_status, official_badge, affiliate_url, is_active, last_checked_at)
        VALUES (:productId, :storeId, :price, :salePrice, :currency, :stockStatus, :officialBadge, :affiliateUrl, 1, NOW())
        ON DUPLICATE KEY UPDATE
          price=VALUES(price), sale_price=VALUES(sale_price), currency=VALUES(currency), stock_status=VALUES(stock_status), official_badge=VALUES(official_badge), affiliate_url=VALUES(affiliate_url), is_active=1, last_checked_at=NOW()
      `, {
        productId: product[0].id,
        storeId: store[0].id,
        price: Number(raw.price || 0),
        salePrice: raw.salePrice || null,
        currency: raw.currency || 'PKR',
        stockStatus: raw.stockStatus || 'Check on store',
        officialBadge: raw.officialBadge || 'Official / verified link',
        affiliateUrl: raw.affiliateUrl
      });

      imported++;
    } catch (error) {
      errors.push(error instanceof Error ? error.message : 'Unknown error');
    }
  }

  return NextResponse.json({ success: true, imported, errors });
}
