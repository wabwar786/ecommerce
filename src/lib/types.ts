export type Store = {
  id: number;
  name: string;
  slug: string;
  website_url: string;
  logo_url?: string | null;
  trust_badge: string;
  trust_score: number;
  is_active: number;
};

export type Product = {
  id: number;
  title: string;
  slug: string;
  description: string;
  category_slug: string;
  category_name: string;
  image_url: string;
  brand?: string | null;
  min_price: number;
  currency: string;
  available_offers: number;
  updated_at?: string;
};

export type Offer = {
  id: number;
  product_id: number;
  store_id: number;
  store_name: string;
  store_slug: string;
  trust_badge: string;
  trust_score: number;
  price: number;
  sale_price?: number | null;
  currency: string;
  stock_status: string;
  official_badge: string;
  affiliate_url: string;
  last_checked_at?: string | null;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string;
};
