import { query } from './db';
import { Category, Offer, Product, Store } from './types';

const productSelect = `
  SELECT
    p.id,
    p.title,
    p.slug,
    p.description,
    c.slug AS category_slug,
    c.name AS category_name,
    p.image_url,
    p.brand,
    MIN(COALESCE(o.sale_price, o.price)) AS min_price,
    COALESCE(MIN(o.currency), 'PKR') AS currency,
    COUNT(o.id) AS available_offers,
    MAX(o.updated_at) AS updated_at
  FROM products p
  INNER JOIN categories c ON c.id = p.category_id
  INNER JOIN product_offers o ON o.product_id = p.id AND o.is_active = 1
  INNER JOIN stores s ON s.id = o.store_id AND s.is_active = 1
`;

export async function getHomeProducts() {
  return query<Product>(`${productSelect}
    WHERE p.is_active = 1
    GROUP BY p.id
    ORDER BY MAX(o.updated_at) DESC
    LIMIT 12
  `);
}

export async function searchProducts(search?: string, category?: string, store?: string) {
  const where = ['p.is_active = 1'];
  const params: Record<string, unknown> = {};

  if (search) {
    where.push('(p.title LIKE :search OR p.brand LIKE :search OR p.description LIKE :search OR c.name LIKE :search)');
    params.search = `%${search}%`;
  }
  if (category) {
    where.push('c.slug = :category');
    params.category = category;
  }
  if (store) {
    where.push('s.slug = :store');
    params.store = store;
  }

  return query<Product>(`${productSelect}
    WHERE ${where.join(' AND ')}
    GROUP BY p.id
    ORDER BY min_price ASC, available_offers DESC
    LIMIT 60
  `, params);
}

export async function getProductBySlug(slug: string) {
  const rows = await query<Product>(`${productSelect}
    WHERE p.is_active = 1 AND p.slug = :slug
    GROUP BY p.id
    LIMIT 1
  `, { slug });
  return rows[0] || null;
}

export async function getOffersByProductId(productId: number) {
  return query<Offer>(`
    SELECT
      o.id,
      o.product_id,
      o.store_id,
      s.name AS store_name,
      s.slug AS store_slug,
      s.trust_badge,
      s.trust_score,
      o.price,
      o.sale_price,
      o.currency,
      o.stock_status,
      o.official_badge,
      o.affiliate_url,
      o.last_checked_at
    FROM product_offers o
    INNER JOIN stores s ON s.id = o.store_id
    WHERE o.product_id = :productId AND o.is_active = 1 AND s.is_active = 1
    ORDER BY COALESCE(o.sale_price, o.price) ASC
  `, { productId });
}

export async function getOfferById(id: number) {
  const rows = await query<Offer>(`
    SELECT
      o.id,
      o.product_id,
      o.store_id,
      s.name AS store_name,
      s.slug AS store_slug,
      s.trust_badge,
      s.trust_score,
      o.price,
      o.sale_price,
      o.currency,
      o.stock_status,
      o.official_badge,
      o.affiliate_url
    FROM product_offers o
    INNER JOIN stores s ON s.id = o.store_id
    WHERE o.id = :id AND o.is_active = 1
    LIMIT 1
  `, { id });
  return rows[0] || null;
}

export async function trackClick(input: {
  offerId: number;
  productId: number;
  storeId: number;
  ip?: string | null;
  userAgent?: string | null;
  referrer?: string | null;
}) {
  await query(`
    INSERT INTO outbound_clicks (offer_id, product_id, store_id, ip_address, user_agent, referrer)
    VALUES (:offerId, :productId, :storeId, :ip, :userAgent, :referrer)
  `, input);
}

export async function getStores() {
  return query<Store>(`
    SELECT id, name, slug, website_url, logo_url, trust_badge, trust_score, is_active
    FROM stores
    WHERE is_active = 1
    ORDER BY trust_score DESC, name ASC
  `);
}

export async function getStoreBySlug(slug: string) {
  const rows = await query<Store>(`
    SELECT id, name, slug, website_url, logo_url, trust_badge, trust_score, is_active
    FROM stores
    WHERE slug = :slug AND is_active = 1
    LIMIT 1
  `, { slug });
  return rows[0] || null;
}

export async function getCategories() {
  return query<Category>(`
    SELECT id, name, slug, description
    FROM categories
    WHERE is_active = 1
    ORDER BY sort_order ASC, name ASC
  `);
}

export async function getCategoryBySlug(slug: string) {
  const rows = await query<Category>(`
    SELECT id, name, slug, description
    FROM categories
    WHERE slug = :slug AND is_active = 1
    LIMIT 1
  `, { slug });
  return rows[0] || null;
}
