import { NextRequest, NextResponse } from 'next/server';
import { addUtm } from '@/lib/site';
import { getOfferById, trackClick } from '@/lib/queries';

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const offerId = Number(id);
  if (!offerId) return NextResponse.redirect(new URL('/search', req.url));

  const offer = await getOfferById(offerId).catch(() => null);
  if (!offer?.affiliate_url) return NextResponse.redirect(new URL('/search', req.url));

  const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip');
  const userAgent = req.headers.get('user-agent');
  const referrer = req.headers.get('referer');

  await trackClick({
    offerId: offer.id,
    productId: offer.product_id,
    storeId: offer.store_id,
    ip,
    userAgent,
    referrer
  }).catch(() => null);

  return NextResponse.redirect(addUtm(offer.affiliate_url), 302);
}
