import BusinessHero from './BusinessHero';
import BusinessIntro from './BusinessIntro';
import BusinessFeature from './BusinessFeature';
import HomeCta from '../home/HomeCta';
import { businessImage } from './images';

// Full business page: banner with collage, "Our Service" line, one photo + list row per feature and the closing
// "Let's build" band (revealed top-to-bottom, like the prototype). One <h1>, then <h2> for the intro and every feature.
// Content comes from data/businessPages.js; SEO from data/seo.js.
export default function BusinessPage({ slug, page }) {
  const pick = (name) => businessImage(slug, name);
  const heroImages = Object.fromEntries(page.hero.images.map((h) => [h.image, pick(h.image)]));

  return (
    <>
      <BusinessHero hero={page.hero} images={heroImages} />
      <BusinessIntro intro={page.intro} soft={Boolean(page.softText)} />
      {page.features.map((f) => (
        <BusinessFeature key={f.id} feature={f} image={pick(f.image)} soft={Boolean(page.softText)} />
      ))}
      <HomeCta reveal="clip-b" />
    </>
  );
}
