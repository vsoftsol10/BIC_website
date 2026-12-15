import { BUSINESS_PAGES } from '../../data/businessPages';
import WindHero from '../../components/business/WindHero';
import BusinessService from '../../components/business/BusinessService';
import HomeCta from '../../components/home/HomeCta';
import windHero from '../../assets/images/business/wind-hero.png'; // the 3-photo collage (one picture)
import windService from '../../assets/images/business/wind-service.png'; // turbines and two engineers
import windCivil from '../../assets/images/business/wind-civil.png'; // construction site with the crane
import windElectrical from '../../assets/images/business/wind-electrical.png'; // substation with an engineer
import windSupport from '../../assets/images/business/wind-support.png'; // team looking at a tablet

// Business -> BIC -> Wind Energy (/business/wind).
const page = BUSINESS_PAGES.wind;

export default function Wind() {
  return (
    <>
      <WindHero
        titleLines={page.hero.titleLines}
        lines={page.hero.lines}
        image={windHero}
        alt={page.hero.alt}
      />
      {/* the pictures are in the same order as the service blocks in data/businessPages.js */}
      <BusinessService
        service={page.service}
        images={[windService, windCivil, windElectrical, windSupport]}
      />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}