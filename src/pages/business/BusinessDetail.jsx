import { Navigate, useLocation } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import { businessServices } from '../../data/businessServices';
import Land from './Land';
import Wind from './Wind';
import SolarEpc from './SolarEpc';
import Hybrid from './Hybrid';
import Transmission from './Transmission';
import Om from './Om';

// The business pages that are built, by slug. Add the next ones here as their designs are shared
// (create the page file in this folder, import it, and add it below).
const PAGES = {
  land: Land,
  wind: Wind,
  'solar-epc': SolarEpc,
  hybrid: Hybrid,
  transmission: Transmission,
  om: Om,
};

// One entry point for all 8 business pages: sets the page title from data/businessServices.js and shows the
// built page for that slug. Pages that are not built yet still show the TODO.
// The routes in AppRoutes are fixed paths (/business/land, /business/wind ...) with no ":slug" part, so the
// slug is read from the end of the URL (useParams would return nothing here).
export default function BusinessDetail() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/+$/, '').split('/').pop();
  const service = businessServices.find((s) => s.slug === slug);
  usePageTitle(service?.title);

  if (!service) return <Navigate to="/404" replace />;

  const Page = PAGES[slug];
  if (Page) return <Page />;

  return (
    <section className="page">
      <h1>{service.title}</h1>
      <p>TODO: build this page from the design.</p>
    </section>
  );
}