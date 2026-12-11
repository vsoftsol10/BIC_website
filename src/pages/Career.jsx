import { useState } from 'react';
import usePageTitle from '../hooks/usePageTitle';
import CareerHero from '../components/career/CareerHero';
import CareerLearn from '../components/career/CareerLearn';
import CareerJobs from '../components/career/CareerJobs';
import CareerApply from '../components/career/CareerApply';

// Careers page. One <h1> (the banner), then <h2> sections: live-project learning, current openings (one <h3> per job)
// and the application form. Title, description, keywords, breadcrumb and JobPosting schema come from
// data/seo.js ('/career'); the wording and the openings are in data/careers.js.
// Pressing "Apply now" on a job fills the role and location in the form and scrolls to it.
export default function Career() {
  usePageTitle('Career');
  const [picked, setPicked] = useState(null);

  return (
    <>
      <CareerHero />
      <CareerLearn />
      <CareerJobs onApply={(job) => setPicked({ job, n: Date.now() })} />
      <CareerApply picked={picked} />
    </>
  );
}
