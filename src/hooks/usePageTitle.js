// The page title (and every other SEO tag) now comes from data/seo.js through <Seo /> in MainLayout.
// This hook is kept so existing pages that call usePageTitle('...') still work, but it must NOT set
// document.title itself: it runs after <Seo /> and would replace the keyword-rich SEO title
// (e.g. "Barani Group | Solar, Wind & Infrastructure EPC, Tamil Nadu") with a plain "Home | Barani Group".
export default function usePageTitle() {}
