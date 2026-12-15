import { Navigate, useLocation, useParams } from 'react-router-dom';
import usePageTitle from '../../hooks/usePageTitle';
import { businessServices } from '../../data/businessServices';
import { BUSINESS_PAGES_COLLAGE } from '../../data/businessPagesCollage';
import BusinessPage from '../../components/business/BusinessPage';
import RooftopPage from '../../components/business/RooftopPage';
import Land from './Land';
import Wind from './Wind';
import SolarEpc from './SolarEpc';
import Hybrid from './Hybrid';
import Transmission from './Transmission';
import Om from './Om';

// Two ways of building a business page live side by side (merged from two branches):
//  1) PAGES: one page file per slug in this folder (one ready-made hero picture + service blocks).
//     Content: data/businessPages.js. Built: land, wind, solar-epc, hybrid, transmission, om.
//  2) data-driven "collage" pages: BusinessPage / RooftopPage read the slug from data/businessPagesCollage.js.
//     Built: solar-epc, hybrid, land, security, rooftop (rooftop has its own layout, `kind: 'rooftop'`).
// Some slugs exist in both (land, solar-epc, hybrid). Those use design 1 (PAGES) unless the slug is listed
// in COLLAGE_OVERRIDE below, e.g. const COLLAGE_OVERRIDE = ['land'];
// Slugs that exist only in design 2 (security, rooftop) always use it.
const PAGES = {
  land: Land,
  wind: Wind,
  'solar-epc': SolarEpc,
  hybrid: Hybrid,
  transmission: Transmission,
  om: Om,
};
const COLLAGE_OVERRIDE = [];

// One entry point for all 8 business pages: sets the page title from data/businessServices.js and shows the
// built page for that slug. Pages that are not built yet still show the TODO.
export default function BusinessDetail() {
  // The routes are written out one by one (/business/solar-epc ...), so there is no :slug param:
  // take the slug from the last part of the address instead (a :slug route would still work).
  const params = useParams();
  const { pathname } = useLocation();
  const slug = params.slug || pathname.replace(/\/+$/, '').split('/').pop();
  const service = businessServices.find((s) => s.slug === slug);
  usePageTitle(service?.title);

  if (!service) return <Navigate to="/404" replace />;

  const Page = PAGES[slug];
  const collage = BUSINESS_PAGES_COLLAGE[slug];
  if (collage && (!Page || COLLAGE_OVERRIDE.includes(slug))) {
    if (collage.kind === 'rooftop') return <RooftopPage slug={slug} page={collage} />;
    return <BusinessPage slug={slug} page={collage} />;
  }
  if (Page) return <Page />;

  return (
    <section className="page">
      <h1>{service.title}</h1>
      <p>TODO: build this page from the design.</p>
    </section>
  );
}