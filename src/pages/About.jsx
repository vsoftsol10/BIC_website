import usePageTitle from '../hooks/usePageTitle';
import AboutHero from '../components/about/AboutHero';
import AboutJourney from '../components/about/AboutJourney';
import AboutWhyChoose from '../components/about/AboutWhyChoose';
import HomeCta from '../components/home/HomeCta';

// Built section by section from the UI team's design.
export default function About() {
  usePageTitle('About Us');
  return (
    <>
      <AboutHero />
      <AboutJourney />
      <AboutWhyChoose />
      {/* shared closing band, built by the Home page owner: reused as it is (not copied).
          reveal="clip-b": on this page it wipes in from top to bottom, like the prototype */}
      <HomeCta reveal="clip-b" />
    </>
  );
}