import usePageTitle from '../hooks/usePageTitle';
import SolutionHero from '../components/solution/SolutionHero';
import SolutionPaths from '../components/solution/SolutionPaths';
import SolutionFeature from '../components/solution/SolutionFeature';
import HomeCta from '../components/home/HomeCta';
import { SOLUTION_FEATURES } from '../data/solution';
import solarIpp from '../assets/images/solution/solar-ipp.webp';
import landPromotion from '../assets/images/solution/land-promotion.webp';

const IMAGES = { 'solar-ipp': solarIpp, 'land-promotion': landPromotion };

export default function Solution() {
  usePageTitle('Solution');
  return (
    <>
      <SolutionHero />
      <SolutionPaths />
      {SOLUTION_FEATURES.map((f) => (
        <SolutionFeature key={f.id} {...f} image={IMAGES[f.id]} />
      ))}
      {/* the closing band is revealed top-to-bottom on this page (clip-b), fade on Home */}
      <HomeCta reveal="clip-b" />
    </>
  );
}
