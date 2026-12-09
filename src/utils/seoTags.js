// Builds the <head> tags for a page. Used by the <Seo /> component in the browser and by
// scripts/seo-postbuild.mjs at build time, so both always produce the same tags.
// No React / browser code here on purpose.

const abs = (site, p) => (/^https?:/.test(p) ? p : `${site.url.replace(/\/$/, '')}${p}`);

export function buildHead(entry, site) {
  const url = abs(site, entry.path === '/' ? '/' : entry.path);
  const image = abs(site, site.ogImage);
  const robots = entry.noindex
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const meta = (key, content, attr = 'name') => ({ tag: 'meta', attrs: { [attr]: key, content } });
  const tags = [
    meta('description', entry.description),
    ...(entry.keywords && entry.keywords.length ? [meta('keywords', entry.keywords.join(', '))] : []),
    meta('robots', robots),
    meta('geo.region', site.geo.region),
    meta('geo.placename', site.geo.placename),
    ...(entry.noindex ? [] : [{ tag: 'link', attrs: { rel: 'canonical', href: url } }]),
    meta('og:type', 'website', 'property'),
    meta('og:site_name', site.name, 'property'),
    meta('og:locale', site.locale, 'property'),
    meta('og:title', entry.title, 'property'),
    meta('og:description', entry.description, 'property'),
    meta('og:url', url, 'property'),
    meta('og:image', image, 'property'),
    meta('og:image:width', String(site.ogImageSize[0]), 'property'),
    meta('og:image:height', String(site.ogImageSize[1]), 'property'),
    meta('twitter:card', 'summary_large_image'),
    meta('twitter:title', entry.title),
    meta('twitter:description', entry.description),
    meta('twitter:image', image),
  ];

  return { title: entry.title, tags, jsonLd: buildJsonLd(entry, site, url) };
}

function organization(site) {
  const a = site.address;
  return {
    '@type': 'Organization',
    '@id': `${site.url.replace(/\/$/, '')}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: abs(site, site.logo),
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: { '@type': 'AdministrativeArea', name: 'Tamil Nadu, India' },
    ...(site.sameAs && site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

function buildJsonLd(entry, site, url) {
  const graph = [];
  const base = site.url.replace(/\/$/, '');

  if (entry.path === '/') {
    graph.push(organization(site));
    graph.push({
      '@type': 'WebSite',
      '@id': `${base}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: site.lang,
      publisher: { '@id': `${base}/#organization` },
    });
  } else if (entry.path === '/about' || entry.path === '/contact') {
    graph.push(organization(site));
  }

  if (entry.service) {
    graph.push({
      '@type': 'Service',
      name: entry.name,
      description: entry.description,
      url,
      provider: { '@id': `${base}/#organization` },
      areaServed: { '@type': 'AdministrativeArea', name: 'Tamil Nadu, India' },
    });
  }

  if (entry.path === '/contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${url}#webpage`,
      name: entry.title,
      url,
      description: entry.description,
      about: { '@id': `${base}/#organization` },
    });
  }

  if (entry.itemList) {
    graph.push({
      '@type': 'ItemList',
      name: entry.itemList.name,
      itemListElement: entry.itemList.items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: it.name,
        url: abs(site, it.path),
      })),
    });
  }

  if (entry.path !== '/' && !entry.noindex) {
    const crumbs = [{ name: 'Home', url: `${base}/` }];
    if (entry.path.startsWith('/business/')) crumbs.push({ name: 'Business', url: `${base}/business` });
    crumbs.push({ name: entry.name, url });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    });
  }

  return graph.length ? [{ '@context': 'https://schema.org', '@graph': graph }] : [];
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// HTML string version, for the build script
export function headToHtml(head) {
  const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
  const lines = head.tags.map((t) => `    <${t.tag} ${attrs(t.attrs)} data-seo="1" />`);
  head.jsonLd.forEach((j) => {
    lines.push(
      `    <script type="application/ld+json" data-seo="1">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`,
    );
  });
  return lines.join('\n');
}
