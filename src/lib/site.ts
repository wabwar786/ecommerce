export const site = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'TrustedCart Pakistan',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.yourdomain.pk').replace(/\/$/, ''),
  description:
    'Compare trusted Pakistani e-commerce stores in one place and buy from official websites like PriceOye, DarazMall, Naheed, Khaadi, Gul Ahmed, Sapphire and foodpanda.',
  keywords: [
    'Pakistan ecommerce',
    'price comparison Pakistan',
    'DarazMall products',
    'PriceOye mobiles',
    'Khaadi official store',
    'Naheed online shopping',
    'Gul Ahmed Ideas',
    'Sapphire online'
  ]
};

export function absoluteUrl(path = '/') {
  if (path.startsWith('http')) return path;
  return `${site.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function money(amount: number, currency = 'PKR') {
  const symbol = currency === 'PKR' ? 'Rs' : currency;
  return `${symbol} ${Number(amount || 0).toLocaleString('en-PK')}`;
}

export function addUtm(url: string) {
  const utm = process.env.DEFAULT_AFFILIATE_UTM || 'utm_source=trustedcart&utm_medium=affiliate';
  if (!url || url === '#') return '#';
  return url.includes('?') ? `${url}&${utm}` : `${url}?${utm}`;
}
