CREATE DATABASE IF NOT EXISTS trustedcart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE trustedcart;

CREATE TABLE IF NOT EXISTS stores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(170) NOT NULL UNIQUE,
  website_url VARCHAR(500) NOT NULL,
  logo_url VARCHAR(800) NULL,
  trust_badge VARCHAR(120) NOT NULL DEFAULT 'Trusted platform',
  trust_score INT NOT NULL DEFAULT 80,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  slug VARCHAR(170) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT NOT NULL,
  title VARCHAR(250) NOT NULL,
  slug VARCHAR(280) NOT NULL UNIQUE,
  description TEXT NOT NULL,
  image_url VARCHAR(1000) NOT NULL,
  brand VARCHAR(150) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  meta_title VARCHAR(250) NULL,
  meta_description VARCHAR(320) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FULLTEXT KEY ft_products (title, description, brand),
  INDEX idx_products_category (category_id),
  CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id)
);

CREATE TABLE IF NOT EXISTS product_offers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_id INT NOT NULL,
  store_id INT NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  sale_price DECIMAL(12,2) NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'PKR',
  stock_status VARCHAR(80) NOT NULL DEFAULT 'Check on store',
  official_badge VARCHAR(120) NOT NULL DEFAULT 'Official / verified link',
  affiliate_url VARCHAR(1200) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_checked_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_offers_product (product_id),
  INDEX idx_offers_store (store_id),
  INDEX idx_offers_price (price, sale_price),
  UNIQUE KEY uq_offer_product_store (product_id, store_id),
  CONSTRAINT fk_offers_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  CONSTRAINT fk_offers_store FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS outbound_clicks (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  offer_id INT NOT NULL,
  product_id INT NOT NULL,
  store_id INT NOT NULL,
  ip_address VARCHAR(80) NULL,
  user_agent VARCHAR(600) NULL,
  referrer VARCHAR(1000) NULL,
  clicked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_clicks_date (clicked_at),
  INDEX idx_clicks_offer (offer_id),
  INDEX idx_clicks_store (store_id)
);

CREATE TABLE IF NOT EXISTS sponsored_slots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  placement VARCHAR(80) NOT NULL,
  image_url VARCHAR(1000) NULL,
  target_url VARCHAR(1200) NOT NULL,
  starts_at DATETIME NULL,
  ends_at DATETIME NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
