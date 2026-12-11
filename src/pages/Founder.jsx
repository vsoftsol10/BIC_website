import usePageTitle from '../hooks/usePageTitle';
import FounderHero from '../components/founder/FounderHero';
import FounderMeet from '../components/founder/FounderMeet';
import FounderNetwork from '../components/founder/FounderNetwork';
import FounderTeam from '../components/founder/FounderTeam';
import HomeCta from '../components/home/HomeCta';


// Built section by section from the UI team's design.
export default function Founder() {
  usePageTitle('Founder & Leadership');
  return (
    <>
      <FounderHero />
      <FounderMeet />
      <FounderNetwork />
      <FounderTeam />
      <HomeCta reveal="clip-b" />
    </>
  );
}