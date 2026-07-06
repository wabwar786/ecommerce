import Link from 'next/link';
import { site } from '@/lib/site';
import { getCategories, getStores } from '@/lib/queries';
import SearchBar from './SearchBar';

export default async function Header() {
  let categories = [] as Awaited<ReturnType<typeof getCategories>>;
  let stores = [] as Awaited<ReturnType<typeof getStores>>;
  try {
    [categories, stores] = await Promise.all([getCategories(), getStores()]);
  } catch {
    categories = [];
    stores = [];
  }

  return (
    <header className="site-header">
      <div className="top-strip">
        <span>Trusted Pakistani shopping comparison</span>
        <span>Buy from original platforms only</span>
      </div>
      <div className="header-main container">
        <Link className="logo" href="/" aria-label={`${site.name} home`}>
          <span className="logo-mark">TC</span>
          <span>{site.name}</span>
        </Link>
        <SearchBar />
        <nav className="nav-links" aria-label="Main navigation">
          <Link href="/search">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
      <div className="nav-scroll container" aria-label="Stores and categories">
        {stores.map((s) => (
          <Link href={`/stores/${s.slug}`} key={`store-${s.id}`}>{s.name}</Link>
        ))}
        {categories.map((c) => (
          <Link href={`/category/${c.slug}`} key={`cat-${c.id}`}>{c.name}</Link>
        ))}
      </div>
    </header>
  );
}
