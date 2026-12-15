import { Navigate, useLocation, useParams } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import { businessServices } from '../../data/businessServices';
import { BUSINESS_PAGES } from '../../data/businessPages';
import BusinessPage from '../../components/business/BusinessPage';
import RooftopPage from '../../components/business/RooftopPage';

// One shared template for all 8 business pages. A page with content in data/businessPages.js shows the full design
// (Solar EPC, Hybrid, Land, Security and Rooftop are done; Rooftop has its own layout, `kind: 'rooftop'`); the others keep the placeholder until their content is added there.
export default function BusinessDetail() {
  // The routes are written out one by one (/business/solar-epc ...), so there is no :slug param:
  // take the slug from the last part of the address instead (a :slug route would still work).
  const params = useParams();
  const { pathname } = useLocation();
  const slug = params.slug || pathname.replace(/\/+$/, '').split('/').pop();
  const service = businessServices.find((s) => s.slug === slug);
  usePageTitle(service?.title);

  if (!service) return <Navigate to="/404" replace />;

  const page = BUSINESS_PAGES[slug];
  if (page?.kind === 'rooftop') return <RooftopPage slug={slug} page={page} />;
  if (page) return <BusinessPage slug={slug} page={page} />;

  return (
    <section className="page">
      <h1>{service.title}</h1>
      <p>TODO: build this page from the design.</p>
    </section>
  );
}
