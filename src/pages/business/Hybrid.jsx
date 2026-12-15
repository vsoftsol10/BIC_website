import { BUSINESS_PAGES } from '../../data/businessPages';
import WindHero from '../../components/business/WindHero'; // same banner layout as the Wind, Solar and Transmission pages
import BusinessService from '../../components/business/BusinessService';
import HomeCta from '../../components/home/HomeCta';
import hybridHero from '../../assets/images/business/hybrid-hero.png'; // the 3-photo collage (one picture)
import hybridService from '../../assets/images/business/hybridService.png'; // turbines + solar panels photo
import hybridBess from '../../assets/images/business/hybrid-bess.png'; // battery storage container + engineer
import hybridElectrical from '../../assets/images/business/hybrid-electrical.png'; // substation transformer + tower
import hybridEpc from '../../assets/images/business/hybrid-epc.png'; // engineers on site with the crane

// Business -> Ecotwist -> Renewable Energy Infrastructure (/business/hybrid).
const page = BUSINESS_PAGES.hybrid;

export default function Hybrid() {
  return (
    <>
      <WindHero
        titleLines={page.hero.titleLines}
        lines={page.hero.lines}
        image={hybridHero}
        alt={page.hero.alt}
      />
      {/* the pictures are in the same order as the service blocks in data/businessPages.js */}
      <BusinessService
        service={page.service}
        images={[hybridService, hybridService, hybridBess, hybridElectrical, hybridEpc]}
      />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}