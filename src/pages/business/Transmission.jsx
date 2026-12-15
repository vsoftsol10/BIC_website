import { BUSINESS_PAGES } from '../../data/businessPages';
import WindHero from '../../components/business/WindHero'; // same banner layout as the Wind and Solar pages
import TransmissionWorks from '../../components/business/TransmissionWorks';
import TransmissionConstruction from '../../components/business/TransmissionConstruction';
import TransmissionRoads from '../../components/business/TransmissionRoads';
import HomeCta from '../../components/home/HomeCta'; // shared closing band from the Home page
import transmissionHero from '../../assets/images/business/transmission-hero.png'; // the 3-photo collage (one picture)
import transmissionCivil from '../../assets/images/business/transmission-civil.png'; // workers with the excavator
import transmissionMcr from '../../assets/images/business/transmission-mcr.png'; // Main Control Room building
import transmissionElectrical from '../../assets/images/business/transmission-electrical.png'; // tower + substation collage
import transmissionRoads from '../../assets/images/business/transmission-roads.png'; // road with solar panels
import transmissionWall from '../../assets/images/business/transmission-wall.png'; // compound wall

// Business -> Infrastructure & Construction (/business/transmission).
const page = BUSINESS_PAGES.transmission;

export default function Transmission() {
  return (
    <>
      <WindHero
        titleLines={page.hero.titleLines}
        lines={page.hero.lines}
        image={transmissionHero}
        alt={page.hero.alt}
        imageWidth={347}
        padTop={3.5}
        padBottom={12}
        imageMotion="up"
      />
      <TransmissionWorks works={page.works} />
      {/* the pictures are in the same order as the rows / cards in data/businessPages.js */}
      <TransmissionConstruction
        construction={page.construction}
        images={[transmissionCivil, transmissionMcr, transmissionElectrical]}
      />
      <TransmissionRoads roads={page.roads} images={[transmissionRoads, transmissionWall]} />
      {/* shared closing band from the Home page: reused as it is (not copied) */}
      <HomeCta />
    </>
  );
}