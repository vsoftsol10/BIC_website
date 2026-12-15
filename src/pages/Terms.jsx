import usePageTitle from '../hooks/usePageTitle';
import LegalPage from '../components/legal/LegalPage';
import { TERMS } from '../data/legal';

// Terms & Conditions page. Wording lives in data/legal.js; layout is the shared LegalPage.
// Title, description and breadcrumb come from data/seo.js ('/terms').
export default function Terms() {
  usePageTitle('Terms & Conditions');
  return (
    <LegalPage
        doc={TERMS}
        id="terms-title"
        related={{
          heading: 'Related pages',
          links: [
            { label: 'Privacy Policy', to: '/privacy' },
            { label: 'Contact Us', to: '/contact' },
            { label: 'About Barani Group', to: '/about' },
          ],
        }}
    />
  );
}
