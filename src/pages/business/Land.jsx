import { BUSINESS_PAGES } from '../../data/businessPages';
import BusinessHero from '../../components/business/BusinessHero';
import BusinessService from '../../components/business/BusinessService';
import HomeCta from '../../components/home/HomeCta';
import landHero from '../../assets/images/business/land-hero.png'; // the 3-photo collage (one picture)
import landService from '../../assets/images/business/land-service.png'; // the surveyor photo
import landAggregation from '../../assets/images/business/land-aggregation.png'; // the green farmland aerial photo
import landLegal from '../../assets/images/business/land-legal.png'; // the blueprints + scales of justice photo
import landStatutory from '../../assets/images/business/land-statutory.png'; // the government building photo
import landRenewable from '../../assets/images/business/land-renewable.png'; // the wind turbines + solar panels photo

// Business -> BIC -> Land Development (/business/land).
// Built section by section from the UI team's design; the page title is set by BusinessDetail.
const page = BUSINESS_PAGES.land;

export default function Land() {
  return (
    <>
      <BusinessHero title={page.hero.title} lines={page.hero.lines} image={landHero} alt={page.hero.alt} />
      {/* the pictures are in the same order as the service blocks in data/businessPages.js */}
      <BusinessService
        service={page.service}
        images={[landService, landAggregation, landLegal, landStatutory, landRenewable]}
      />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}