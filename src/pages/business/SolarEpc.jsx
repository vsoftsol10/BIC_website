import { BUSINESS_PAGES } from '../../data/businessPages';
import WindHero from '../../components/business/WindHero'; // same banner layout as the Wind page
import BusinessService from '../../components/business/BusinessService';
import HomeCta from '../../components/home/HomeCta';
import solarHero from '../../assets/images/business/solar-hero.png'; // the 3-photo collage (one picture)
import solarPlanning from '../../assets/images/business/solar-planning.png'; // three engineers with a laptop
import solarProcurement from '../../assets/images/business/solar-procurement.png'; // two engineers near the truck
import solarCivil from '../../assets/images/business/solar-civil.png'; // workers on the construction site
import solarElectrical from '../../assets/images/business/solar-electrical.png'; // engineers at the electrical panel
import solarPower from '../../assets/images/business/solar-power.png'; // transmission towers

// Business -> BIC -> Solar Energy (/business/solar-epc).
const page = BUSINESS_PAGES['solar-epc'];

export default function SolarEpc() {
  return (
    <>
      <WindHero
        titleLines={page.hero.titleLines}
        lines={page.hero.lines}
        image={solarHero}
        alt={page.hero.alt}
      />
      {/* the pictures are in the same order as the service blocks in data/businessPages.js */}
      <BusinessService
        service={page.service}
        images={[solarPlanning, solarProcurement, solarCivil, solarElectrical, solarPower]}
      />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}