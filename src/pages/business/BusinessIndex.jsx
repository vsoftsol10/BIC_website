import { Link } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import { businessServices } from '../../data/businessServices';

export default function BusinessIndex() {
  usePageTitle('Business');
  return (
    <section className="page">
      <h1>Our Business</h1>
      <ul>
        {businessServices.map((s) => (
          <li key={s.slug}>
            <Link to={`/business/${s.slug}`}>{s.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
