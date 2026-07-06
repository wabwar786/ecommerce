import { NextRequest, NextResponse } from 'next/server';
import { searchProducts } from '@/lib/queries';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';
  const store = searchParams.get('store') || '';

  try {
    const products = await searchProducts(q, category, store);
    return NextResponse.json({ success: true, products });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Unable to load products' }, { status: 500 });
  }
}
