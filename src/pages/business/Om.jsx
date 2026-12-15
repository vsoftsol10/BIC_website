import { BUSINESS_PAGES } from '../../data/businessPages';
import WindHero from '../../components/business/WindHero'; // same banner layout as the Wind, Solar and Transmission pages
import BusinessService from '../../components/business/BusinessService';
import HomeCta from '../../components/home/HomeCta';
import omHero from '../../assets/images/business/om-hero.png'; // the 3-photo collage (one picture)
import omPlant from '../../assets/images/business/om-plant.png'; // engineer at the monitoring desk
import omPreventive from '../../assets/images/business/om-preventive.png'; // engineer with the tablet
import omCorrective from '../../assets/images/business/om-corrective.png'; // worker cleaning solar panels
import omCleaning from '../../assets/images/business/om-cleaning.png'; // engineers at the electrical panel
import omManpower from '../../assets/images/business/om-manpower.png'; // team with tablets beside solar panels
import omHsse from '../../assets/images/business/om-hsse.png'; // safety team with safety signs

// Business -> B Square -> Operations & Maintenance (/business/om).
const page = BUSINESS_PAGES.om;

export default function Om() {
  return (
    <>
      <WindHero
        titleLines={page.hero.titleLines}
        lines={page.hero.lines}
        image={omHero}
        alt={page.hero.alt}
        imageMotion="up"
      />
      {/* the pictures are in the same order as the service blocks in data/businessPages.js */}
      <BusinessService
        service={page.service}
        images={[omPlant, omPreventive, omCorrective, omCleaning, omManpower, omHsse]}
      />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}