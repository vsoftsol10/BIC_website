import { useEffect } from 'react';

const SITE_NAME = 'Barani Group';

// Gives every page its own browser-tab title (full SEO meta comes in the SEO step).
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
