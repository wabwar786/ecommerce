# TrustedCart Pakistan — SEO Ecommerce Comparison Website

Launch model: users compare trusted Pakistani ecommerce platforms in one responsive website, then checkout on the original platform through affiliate/deep links.

## Included

- Next.js App Router website
- Fully responsive layout
- SEO metadata, canonical URLs, sitemap.xml and robots.txt
- Product JSON-LD structured data
- Google AdSense Auto Ads script support
- Manual ad slot component for top/sidebar/in-content ads
- MySQL schema and seed data
- Product search, category pages, store pages and product comparison pages
- Outbound click tracking for affiliate reporting
- Admin JSON import API for product feeds
- Railway-ready `output: standalone`

## Install

```bash
npm install
cp .env.example .env.local
```

## Database

Create MySQL database and run:

```bash
mysql -u root -p < db/schema.sql
mysql -u root -p < db/seed.sql
```

Then set `.env.local` or Railway variables:

```env
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.pk
NEXT_PUBLIC_SITE_NAME=TrustedCart Pakistan
MYSQL_HOST=your-host
MYSQL_PORT=3306
MYSQL_DATABASE=trustedcart
MYSQL_USER=your-user
MYSQL_PASSWORD=your-password
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-yourid
NEXT_PUBLIC_AD_SLOT_TOP=your-slot-id
NEXT_PUBLIC_AD_SLOT_SIDEBAR=your-slot-id
NEXT_PUBLIC_AD_SLOT_IN_CONTENT=your-slot-id
ADMIN_SECRET=change-this-long-secret
```

## Run locally

```bash
npm run dev
```

Open: `http://localhost:3000`

## Build

```bash
npm run build
npm start
```

## Railway deploy

1. Push this folder to GitHub.
2. Create new Railway project from GitHub repo.
3. Add MySQL plugin or connect external MySQL.
4. Add all environment variables from `.env.example`.
5. Deploy.

## Google AdSense setup

1. First publish enough original content: product pages, comparison articles, privacy policy, terms and contact page.
2. Apply for AdSense.
3. After approval, paste your AdSense client ID into `NEXT_PUBLIC_ADSENSE_CLIENT`.
4. Add manual ad slot IDs in env variables.
5. Replace `public/ads.txt` with the official line from your AdSense account.

The layout already loads the AdSense Auto Ads script globally when `NEXT_PUBLIC_ADSENSE_CLIENT` is present.

## Product import API

Endpoint:

```bash
POST /api/admin/import
Header: x-admin-secret: YOUR_ADMIN_SECRET
Content-Type: application/json
```

Body example is available in `docs-import-example.json`.

## Important legal note

Do not scrape or auto-checkout on third-party websites without written permission. This starter is designed for safe affiliate/deep-link redirection. Users complete payment, delivery and returns on the original platform.
