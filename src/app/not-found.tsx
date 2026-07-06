import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container section empty-state">
      <h1>Page not found</h1>
      <p>The page you are looking for is not available.</p>
      <Link className="btn" href="/">Go home</Link>
    </section>
  );
}
