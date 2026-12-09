import usePageTitle from '../hooks/usePageTitle';
import Hero from '../components/home/Hero';
import WhoWeAre from '../components/home/WhoWeAre';
import WhyBarani from '../components/home/WhyBarani';
import HowWeWork from '../components/home/HowWeWork';
import OurClients from '../components/home/OurClients';
import Testimonials from '../components/home/Testimonials';
import HomeCta from '../components/home/HomeCta';

export default function Home() {
  usePageTitle('Home');
  return (
    <>
      <Hero />
      <WhoWeAre />
      <WhyBarani />
      <HowWeWork />
      <OurClients />
      <Testimonials />
      <HomeCta />
    </>
  );
}
