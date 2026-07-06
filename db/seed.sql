USE trustedcart;

INSERT INTO stores (name, slug, website_url, trust_badge, trust_score) VALUES
('PriceOye.pk', 'priceoye', 'https://priceoye.pk', 'Electronics specialist', 90),
('foodpanda / pandamart', 'foodpanda-pandamart', 'https://www.foodpanda.pk', 'Food and grocery delivery', 88),
('Naheed.pk', 'naheed', 'https://www.naheed.pk', 'Established supermarket', 86),
('Khaadi Official Store', 'khaadi', 'https://pk.khaadi.com', 'Official fashion brand', 86),
('Gul Ahmed / Ideas', 'gul-ahmed-ideas', 'https://www.gulahmedshop.com', 'Official clothing and home textile', 85),
('Sapphire Official Store', 'sapphire', 'https://pk.sapphireonline.pk', 'Official fashion brand', 84),
('Daraz.pk DarazMall', 'darazmall', 'https://www.daraz.pk', 'DarazMall / verified sellers only', 82)
ON DUPLICATE KEY UPDATE name=VALUES(name), website_url=VALUES(website_url), trust_badge=VALUES(trust_badge), trust_score=VALUES(trust_score);

INSERT INTO categories (name, slug, description, sort_order) VALUES
('Mobiles & Electronics', 'mobiles-electronics', 'Compare trusted mobile phones, gadgets and electronics offers in Pakistan.', 1),
('Grocery & Daily Essentials', 'grocery-daily-essentials', 'Compare grocery and daily-use products from trusted stores.', 2),
('Fashion & Clothing', 'fashion-clothing', 'Compare official fashion stores including Khaadi, Sapphire and Gul Ahmed.', 3),
('Beauty & Personal Care', 'beauty-personal-care', 'Compare beauty, skincare and personal care products from trusted stores.', 4),
('Food Delivery', 'food-delivery', 'Discover food and quick-commerce links from trusted delivery platforms.', 5)
ON DUPLICATE KEY UPDATE name=VALUES(name), description=VALUES(description), sort_order=VALUES(sort_order);

INSERT INTO products (category_id, title, slug, description, image_url, brand) VALUES
((SELECT id FROM categories WHERE slug='mobiles-electronics'), 'Samsung Galaxy A56 5G', 'samsung-galaxy-a56-5g-price-pakistan', 'Compare Samsung Galaxy A56 5G price from trusted Pakistani ecommerce stores.', '/placeholder.svg', 'Samsung'),
((SELECT id FROM categories WHERE slug='mobiles-electronics'), 'Apple iPhone 16 Pro', 'apple-iphone-16-pro-price-pakistan', 'Compare iPhone 16 Pro offers from trusted sellers and official/verified stores.', '/placeholder.svg', 'Apple'),
((SELECT id FROM categories WHERE slug='grocery-daily-essentials'), 'Surf Excel Washing Powder 1kg', 'surf-excel-washing-powder-1kg-price-pakistan', 'Compare daily essentials and grocery offers from trusted platforms.', '/placeholder.svg', 'Surf Excel'),
((SELECT id FROM categories WHERE slug='fashion-clothing'), 'Khaadi Women Unstitched Lawn Suit', 'khaadi-women-unstitched-lawn-suit', 'Compare Khaadi official fashion products and seasonal collections.', '/placeholder.svg', 'Khaadi'),
((SELECT id FROM categories WHERE slug='fashion-clothing'), 'Gul Ahmed Ideas Cotton Suit', 'gul-ahmed-ideas-cotton-suit', 'Compare Gul Ahmed Ideas official clothing and fabric offers.', '/placeholder.svg', 'Gul Ahmed'),
((SELECT id FROM categories WHERE slug='fashion-clothing'), 'Sapphire Women Ready To Wear Kurta', 'sapphire-women-ready-to-wear-kurta', 'Compare Sapphire official fashion products and ready-to-wear offers.', '/placeholder.svg', 'Sapphire'),
((SELECT id FROM categories WHERE slug='beauty-personal-care'), 'Dove Shampoo 360ml', 'dove-shampoo-360ml-price-pakistan', 'Compare beauty and personal care products from trusted ecommerce stores.', '/placeholder.svg', 'Dove')
ON DUPLICATE KEY UPDATE title=VALUES(title), description=VALUES(description), image_url=VALUES(image_url), brand=VALUES(brand);

INSERT INTO product_offers (product_id, store_id, price, sale_price, currency, stock_status, official_badge, affiliate_url, last_checked_at) VALUES
((SELECT id FROM products WHERE slug='samsung-galaxy-a56-5g-price-pakistan'), (SELECT id FROM stores WHERE slug='priceoye'), 139999, 136999, 'PKR', 'Check on store', 'Trusted electronics store', 'https://priceoye.pk', NOW()),
((SELECT id FROM products WHERE slug='samsung-galaxy-a56-5g-price-pakistan'), (SELECT id FROM stores WHERE slug='darazmall'), 142500, NULL, 'PKR', 'Check DarazMall seller', 'DarazMall / verified only', 'https://www.daraz.pk', NOW()),
((SELECT id FROM products WHERE slug='apple-iphone-16-pro-price-pakistan'), (SELECT id FROM stores WHERE slug='priceoye'), 489999, NULL, 'PKR', 'Check on store', 'Trusted electronics store', 'https://priceoye.pk', NOW()),
((SELECT id FROM products WHERE slug='apple-iphone-16-pro-price-pakistan'), (SELECT id FROM stores WHERE slug='darazmall'), 499999, NULL, 'PKR', 'Check DarazMall seller', 'DarazMall / verified only', 'https://www.daraz.pk', NOW()),
((SELECT id FROM products WHERE slug='surf-excel-washing-powder-1kg-price-pakistan'), (SELECT id FROM stores WHERE slug='naheed'), 980, NULL, 'PKR', 'Check on store', 'Trusted supermarket', 'https://www.naheed.pk', NOW()),
((SELECT id FROM products WHERE slug='surf-excel-washing-powder-1kg-price-pakistan'), (SELECT id FROM stores WHERE slug='foodpanda-pandamart'), 995, NULL, 'PKR', 'Check city availability', 'pandamart availability varies', 'https://www.foodpanda.pk/groceries', NOW()),
((SELECT id FROM products WHERE slug='khaadi-women-unstitched-lawn-suit'), (SELECT id FROM stores WHERE slug='khaadi'), 5990, NULL, 'PKR', 'Check on official store', 'Official store', 'https://pk.khaadi.com', NOW()),
((SELECT id FROM products WHERE slug='gul-ahmed-ideas-cotton-suit'), (SELECT id FROM stores WHERE slug='gul-ahmed-ideas'), 5490, NULL, 'PKR', 'Check on official store', 'Official store', 'https://www.gulahmedshop.com', NOW()),
((SELECT id FROM products WHERE slug='sapphire-women-ready-to-wear-kurta'), (SELECT id FROM stores WHERE slug='sapphire'), 4990, NULL, 'PKR', 'Check on official store', 'Official store', 'https://pk.sapphireonline.pk', NOW()),
((SELECT id FROM products WHERE slug='dove-shampoo-360ml-price-pakistan'), (SELECT id FROM stores WHERE slug='naheed'), 850, NULL, 'PKR', 'Check on store', 'Trusted supermarket', 'https://www.naheed.pk', NOW()),
((SELECT id FROM products WHERE slug='dove-shampoo-360ml-price-pakistan'), (SELECT id FROM stores WHERE slug='darazmall'), 875, NULL, 'PKR', 'Check DarazMall seller', 'DarazMall / verified only', 'https://www.daraz.pk', NOW())
ON DUPLICATE KEY UPDATE
  price=VALUES(price),
  sale_price=VALUES(sale_price),
  currency=VALUES(currency),
  stock_status=VALUES(stock_status),
  official_badge=VALUES(official_badge),
  affiliate_url=VALUES(affiliate_url),
  last_checked_at=VALUES(last_checked_at),
  is_active=1;
