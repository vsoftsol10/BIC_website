import { Navigate, useParams } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import { businessServices } from '../../data/businessServices';

// One shared template for all 8 business pages, filled from data/businessServices.js
export default function BusinessDetail() {
  const { slug } = useParams();
  const service = businessServices.find((s) => s.slug === slug);
  usePageTitle(service?.title);

  if (!service) return <Navigate to="/404" replace />;

  return (
    <section className="page">
      <h1>{service.title}</h1>
      <p>TODO: build this page from the design.</p>
    </section>
  );
}
