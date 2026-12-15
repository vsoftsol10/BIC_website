import BusinessHero from './BusinessHero';
import RooftopServices from './RooftopServices';
import RooftopResidential from './RooftopResidential';
import HomeCta from '../home/HomeCta';
import { businessImage } from './images';

// Rooftop Solar page (B Square): banner with the three-photo collage, the five industrial service cards, the residential
// list with its photo and the closing "Let's build" band. One <h1>, then <h2> for the industrial and residential parts
// and an <h3> per service card. Content comes from data/businessPages.js ('rooftop'); SEO from data/seo.js.
export default function RooftopPage({ slug, page }) {
  const heroImages = Object.fromEntries(page.hero.images.map((h) => [h.image, businessImage(slug, h.image)]));
  return (
    <>
      <BusinessHero hero={page.hero} images={heroImages} />
      <RooftopServices section={page.industrial} />
      <RooftopResidential section={page.residential} image={businessImage(slug, page.residential.image)} />
      <HomeCta reveal="clip-b" />
    </>
  );
}
