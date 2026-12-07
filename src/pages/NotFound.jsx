import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="page not-found">
      <h1>404</h1>
      <p>Sorry, we couldn&apos;t find that page.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </section>
  );
}
