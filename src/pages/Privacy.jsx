import usePageTitle from '../hooks/usePageTitle';
import LegalPage from '../components/legal/LegalPage';
import { PRIVACY } from '../data/legal';

// Privacy Policy page. Wording lives in data/legal.js; layout is the shared LegalPage.
// Title, description and breadcrumb come from data/seo.js ('/privacy').
export default function Privacy() {
  usePageTitle('Privacy Policy');
  return (
    <LegalPage
        doc={PRIVACY}
        id="privacy-title"
        related={{
          heading: 'Related pages',
          links: [
            { label: 'Terms & Conditions', to: '/terms' },
            { label: 'Contact Us', to: '/contact' },
            { label: 'About Barani Group', to: '/about' },
          ],
        }}
    />
  );
}
