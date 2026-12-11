import usePageTitle from '../hooks/usePageTitle';
import ProjectsHero from '../components/projects/ProjectsHero';
import ProjectsIntro from '../components/projects/ProjectsIntro';
import ProjectsGrid from '../components/projects/ProjectsGrid';
import HomeCta from '../components/home/HomeCta';
import { WIND_HERO, WIND_INTRO, WIND_PROJECTS } from '../data/windProjects';
import heroImg from '../assets/images/wind-projects/wind-hero.webp';

// Project photos: every .webp in assets/images/wind-projects, keyed by file name (wind-01 ...). The banner picture
// (wind-hero) is imported separately above and is not a project card.
const files = import.meta.glob('../assets/images/wind-projects/wind-[0-9]*.webp', { eager: true, import: 'default' });
const IMAGES = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]));

// Wind Projects page: same build as the Solar Projects page, with the prototype's still picture in the banner.
// One <h1>, one <h2>, one <h3> per project, then the closing "Let's build" band (revealed top-to-bottom, like the prototype).
// Title, description, keywords, breadcrumb and project-list schema come from data/seo.js ('/wind-projects').
export default function WindProjects() {
  usePageTitle('Wind Projects');
  return (
    <>
      <ProjectsHero
        title={WIND_HERO.title}
        text={WIND_HERO.text}
        image={heroImg}
        imageAlt={WIND_HERO.alt}
        gridId="wind-projects-list"
        exploreLabel={WIND_HERO.explore}
        contactLabel={WIND_HERO.contact}
      />
      <ProjectsIntro title={WIND_INTRO.title} text={WIND_INTRO.text} id="wind-projects-title" />
      <ProjectsGrid
        projects={WIND_PROJECTS}
        images={IMAGES}
        id="wind-projects-list"
        labelledBy="wind-projects-title"
        altSuffix="wind power project built by Barani Group"
      />
      <HomeCta reveal="clip-b" />
    </>
  );
}
