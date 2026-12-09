import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE, getSeo } from '../../data/seo';
import { buildHead } from '../../utils/seoTags';

// Mounted once in MainLayout. On every route change it reads that page's entry from
// data/seo.js and updates the <title>, description, keywords, canonical, Open Graph / Twitter
// tags and JSON-LD structured data in <head>.
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const entry = getSeo(pathname);
    const head = buildHead(entry, SITE);

    document.documentElement.lang = SITE.lang;
    document.title = head.title;

    // remove what we added last time, plus any static copies from index.html (avoid duplicates)
    document.head
      .querySelectorAll(
        '[data-seo], meta[name="description"], meta[name="keywords"], meta[name="robots"], link[rel="canonical"]',
      )
      .forEach((el) => el.remove());

    head.tags.forEach((t) => {
      const el = document.createElement(t.tag);
      Object.entries(t.attrs).forEach(([k, v]) => el.setAttribute(k, v));
      el.setAttribute('data-seo', '1');
      document.head.appendChild(el);
    });

    head.jsonLd.forEach((data) => {
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.setAttribute('data-seo', '1');
      el.textContent = JSON.stringify(data);
      document.head.appendChild(el);
    });
  }, [pathname]);

  return null;
}
