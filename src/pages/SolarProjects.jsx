import usePageTitle from '../hooks/usePageTitle';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectsIntro from '../components/projects/ProjectsIntro';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import HomeCta from '../components/home/HomeCta';
import { SOLAR_HERO, SOLAR_INTRO, SOLAR_PROJECTS } from '../data/solarProjects';

// Project photos: every .webp in assets/images/solar-projects, keyed by file name (solar-01 ...).
const files = import.meta.glob('../assets/images/solar-projects/*.webp', { eager: true, import: 'default' });
const IMAGES = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]));

// Solar Projects page: full-width video banner (same build as the Home hero), "Our Projects" heading, the project cards
// and the closing "Let's build" band (revealed top-to-bottom, like the prototype). One <h1>, one <h2>, one <h3> per project.
// Title, description, keywords, breadcrumb and project-list schema come from data/seo.js ('/solar-projects').
export default function SolarProjects() {
  usePageTitle('Solar Projects');
  return (
    <>
      <ProjectsHero
        title={SOLAR_HERO.title}
        text={SOLAR_HERO.text}
        video="/videos/solar-projects.mp4"
        mobileVideo="/videos/solar-projects-mobile.mp4"
        poster="/videos/solar-projects-poster.jpg"
        gridId="solar-projects-list"
        exploreLabel={SOLAR_HERO.explore}
        contactLabel={SOLAR_HERO.contact}
      />
      <ProjectsIntro title={SOLAR_INTRO.title} text={SOLAR_INTRO.text} id="solar-projects-title" />
      <ProjectsGrid
        projects={SOLAR_PROJECTS}
        images={IMAGES}
        id="solar-projects-list"
        labelledBy="solar-projects-title"
        altSuffix="solar power plant built by Barani Group"
      />
      <HomeCta reveal="clip-b" />
    </>
  );
}
