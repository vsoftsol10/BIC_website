// // Builds the <head> tags for a page. Used by the <Seo /> component in the browser and by
// // scripts/seo-postbuild.mjs at build time, so both always produce the same tags.
// // No React / browser code here on purpose.

// const abs = (site, p) => (/^https?:/.test(p) ? p : `${site.url.replace(/\/$/, '')}${p}`);

// export function buildHead(entry, site) {
//   const url = abs(site, entry.path === '/' ? '/' : entry.path);
//   const image = abs(site, site.ogImage);
//   const robots = entry.noindex
//     ? 'noindex, follow'
//     : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

//   const meta = (key, content, attr = 'name') => ({ tag: 'meta', attrs: { [attr]: key, content } });
//   const tags = [
//     meta('description', entry.description),
//     ...(entry.keywords && entry.keywords.length ? [meta('keywords', entry.keywords.join(', '))] : []),
//     meta('robots', robots),
//     meta('geo.region', site.geo.region),
//     meta('geo.placename', site.geo.placename),
//     ...(entry.noindex ? [] : [{ tag: 'link', attrs: { rel: 'canonical', href: url } }]),
//     meta('og:type', 'website', 'property'),
//     meta('og:site_name', site.name, 'property'),
//     meta('og:locale', site.locale, 'property'),
//     meta('og:title', entry.title, 'property'),
//     meta('og:description', entry.description, 'property'),
//     meta('og:url', url, 'property'),
//     meta('og:image', image, 'property'),
//     meta('og:image:width', String(site.ogImageSize[0]), 'property'),
//     meta('og:image:height', String(site.ogImageSize[1]), 'property'),
//     meta('twitter:card', 'summary_large_image'),
//     meta('twitter:title', entry.title),
//     meta('twitter:description', entry.description),
//     meta('twitter:image', image),
//   ];

//   return { title: entry.title, tags, jsonLd: buildJsonLd(entry, site, url) };
// }

// function organization(site) {
//   const a = site.address;
//   return {
//     '@type': 'Organization',
//     '@id': `${site.url.replace(/\/$/, '')}/#organization`,
//     name: site.name,
//     legalName: site.legalName,
//     url: site.url,
//     logo: abs(site, site.logo),
//     email: site.email,
//     telephone: site.phone,
//     address: {
//       '@type': 'PostalAddress',
//       streetAddress: a.street,
//       addressLocality: a.locality,
//       addressRegion: a.region,
//       postalCode: a.postalCode,
//       addressCountry: a.country,
//     },
//     areaServed: { '@type': 'AdministrativeArea', name: 'Tamil Nadu, India' },
//     ...(site.sameAs && site.sameAs.length ? { sameAs: site.sameAs } : {}),
//   };
// }

// function buildJsonLd(entry, site, url) {
//   const graph = [];
//   const base = site.url.replace(/\/$/, '');

//   if (entry.path === '/') {
//     graph.push(organization(site));
//     graph.push({
//       '@type': 'WebSite',
//       '@id': `${base}/#website`,
//       url: site.url,
//       name: site.name,
//       inLanguage: site.lang,
//       publisher: { '@id': `${base}/#organization` },
//     });
//   } else if (entry.path === '/about' || entry.path === '/contact' || entry.path === '/career' || entry.path === '/solar-projects' || entry.path === '/wind-projects' || entry.article) {
//     graph.push(organization(site));
//   }

//   if (entry.service) {
//     graph.push({
//       '@type': 'Service',
//       name: entry.name,
//       description: entry.description,
//       url,
//       provider: { '@id': `${base}/#organization` },
//       areaServed: { '@type': 'AdministrativeArea', name: 'Tamil Nadu, India' },
//       ...(entry.offers && entry.offers.length
//         ? {
//             hasOfferCatalog: {
//               '@type': 'OfferCatalog',
//               name: `${entry.name} services`,
//               itemListElement: entry.offers.map((name) => ({
//                 '@type': 'Offer',
//                 itemOffered: { '@type': 'Service', name },
//               })),
//             },
//           }
//         : {}),
//     });
//   }

//   if (entry.legal) {
//     graph.push(organization(site));
//     graph.push({
//       '@type': 'WebPage',
//       '@id': `${url}#webpage`,
//       url,
//       name: entry.title,
//       description: entry.description,
//       inLanguage: site.lang,
//       isPartOf: { '@type': 'WebSite', '@id': `${base}/#website`, url: site.url, name: site.name },
//       about: { '@id': `${base}/#organization` },
//       publisher: { '@id': `${base}/#organization` },
//       dateModified: entry.legal.dateModified,
//       breadcrumb: { '@id': `${url}#breadcrumb` },
//     });
//   }

//   if (entry.path === '/contact') {
//     graph.push({
//       '@type': 'ContactPage',
//       '@id': `${url}#webpage`,
//       name: entry.title,
//       url,
//       description: entry.description,
//       about: { '@id': `${base}/#organization` },
//     });
//   }

//   if (entry.article) {
//     const a = entry.article;
//     graph.push({
//       '@type': 'Blog',
//       '@id': `${url}#blog`,
//       url,
//       name: `${site.name} Blog`,
//       inLanguage: site.lang,
//       publisher: { '@id': `${base}/#organization` },
//       blogPost: [{ '@id': `${url}#article` }],
//     });
//     graph.push({
//       '@type': 'BlogPosting',
//       '@id': `${url}#article`,
//       mainEntityOfPage: { '@type': 'WebPage', '@id': url },
//       headline: a.headline,
//       description: entry.description,
//       image: [abs(site, site.ogImage)],
//       datePublished: a.datePublished,
//       dateModified: a.dateModified || a.datePublished,
//       inLanguage: site.lang,
//       articleSection: a.section,
//       keywords: (entry.keywords || []).join(', '),
//       author: { '@id': `${base}/#organization` },
//       publisher: { '@id': `${base}/#organization` },
//       ...(a.about ? { about: { '@type': 'Thing', name: a.about.name, sameAs: a.about.sameAs } } : {}),
//     });
//   }

//   if (entry.jobs && entry.jobs.length) {
//     graph.push({
//       '@type': 'CollectionPage',
//       '@id': `${url}#webpage`,
//       name: entry.title,
//       url,
//       description: entry.description,
//       inLanguage: site.lang,
//       about: { '@id': `${base}/#organization` },
//     });
//     entry.jobs.forEach((j) => {
//       graph.push({
//         '@type': 'JobPosting',
//         '@id': `${url}#job-${j.id}`,
//         title: j.title,
//         description: j.description,
//         datePosted: j.datePosted,
//         employmentType: j.employmentType,
//         directApply: true,
//         url: `${url}#openings`,
//         industry: 'Renewable energy and infrastructure',
//         hiringOrganization: { '@id': `${base}/#organization` },
//         jobLocation: {
//           '@type': 'Place',
//           address: {
//             '@type': 'PostalAddress',
//             addressLocality: j.location,
//             addressRegion: j.region,
//             addressCountry: site.address.country,
//           },
//         },
//         ...(j.monthsExperience
//           ? { experienceRequirements: { '@type': 'OccupationalExperienceRequirements', monthsOfExperience: j.monthsExperience } }
//           : {}),
//       });
//     });
//   }

//   if (entry.projects && entry.projects.items.length) {
//     graph.push({
//       '@type': 'CollectionPage',
//       '@id': `${url}#webpage`,
//       name: entry.title,
//       url,
//       description: entry.description,
//       inLanguage: site.lang,
//       about: { '@id': `${base}/#organization` },
//       mainEntity: { '@id': `${url}#projects` },
//     });
//     graph.push({
//       '@type': 'ItemList',
//       '@id': `${url}#projects`,
//       name: entry.projects.name,
//       numberOfItems: entry.projects.items.length,
//       itemListElement: entry.projects.items.map((it, i) => ({
//         '@type': 'ListItem',
//         position: i + 1,
//         item: {
//           '@type': 'Thing',
//           name: it.title,
//           description: `${it.capacity} ${entry.projects.kind} project for ${it.client.replace(/^M\/s\.\s*/, '')} at ${it.location}, ${it.period}.`,
//         },
//       })),
//     });
//   }

//   if (entry.itemList) {
//     graph.push({
//       '@type': 'ItemList',
//       name: entry.itemList.name,
//       itemListElement: entry.itemList.items.map((it, i) => ({
//         '@type': 'ListItem',
//         position: i + 1,
//         name: it.name,
//         url: abs(site, it.path),
//       })),
//     });
//   }

//   if (entry.path !== '/' && !entry.noindex) {
//     const crumbs = [{ name: 'Home', url: `${base}/` }];
//     if (entry.path.startsWith('/business/')) crumbs.push({ name: 'Business', url: `${base}/business` });
//     crumbs.push({ name: entry.name, url });
//     graph.push({
//       '@type': 'BreadcrumbList',
//       ...(entry.legal ? { '@id': `${url}#breadcrumb` } : {}),
//       itemListElement: crumbs.map((c, i) => ({
//         '@type': 'ListItem',
//         position: i + 1,
//         name: c.name,
//         item: c.url,
//       })),
//     });
//   }

//   return graph.length ? [{ '@context': 'https://schema.org', '@graph': graph }] : [];
// }

// const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// // HTML string version, for the build script
// export function headToHtml(head) {
//   const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
//   const lines = head.tags.map((t) => `    <${t.tag} ${attrs(t.attrs)} data-seo="1" />`);
//   head.jsonLd.forEach((j) => {
//     lines.push(
//       `    <script type="application/ld+json" data-seo="1">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`,
//     );
//   });
//   return lines.join('\n');
// }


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
  } else if (entry.path === '/about' || entry.path === '/contact' || entry.path === '/career' || entry.path === '/solar-projects' || entry.path === '/wind-projects' || entry.article) {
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
      ...(entry.offers && entry.offers.length
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `${entry.name} services`,
              itemListElement: entry.offers.map((name) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name },
              })),
            },
          }
        : {}),
    });
  }

  if (entry.legal) {
    graph.push(organization(site));
    graph.push({
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: entry.title,
      description: entry.description,
      inLanguage: site.lang,
      isPartOf: { '@type': 'WebSite', '@id': `${base}/#website`, url: site.url, name: site.name },
      about: { '@id': `${base}/#organization` },
      publisher: { '@id': `${base}/#organization` },
      dateModified: entry.legal.dateModified,
      breadcrumb: { '@id': `${url}#breadcrumb` },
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

  if (entry.article) {
    const a = entry.article;
    graph.push({
      '@type': 'Blog',
      '@id': `${url}#blog`,
      url,
      name: `${site.name} Blog`,
      inLanguage: site.lang,
      publisher: { '@id': `${base}/#organization` },
      blogPost: [{ '@id': `${url}#article` }],
    });
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: a.headline,
      description: entry.description,
      image: [abs(site, site.ogImage)],
      datePublished: a.datePublished,
      dateModified: a.dateModified || a.datePublished,
      inLanguage: site.lang,
      articleSection: a.section,
      keywords: (entry.keywords || []).join(', '),
      author: { '@id': `${base}/#organization` },
      publisher: { '@id': `${base}/#organization` },
      ...(a.about ? { about: { '@type': 'Thing', name: a.about.name, sameAs: a.about.sameAs } } : {}),
    });
  }

  if (entry.jobs && entry.jobs.length) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      name: entry.title,
      url,
      description: entry.description,
      inLanguage: site.lang,
      about: { '@id': `${base}/#organization` },
    });
    entry.jobs.forEach((j) => {
      graph.push({
        '@type': 'JobPosting',
        '@id': `${url}#job-${j.id}`,
        title: j.title,
        description: j.description,
        datePosted: j.datePosted,
        employmentType: j.employmentType,
        directApply: true,
        url: `${url}#openings`,
        industry: 'Renewable energy and infrastructure',
        hiringOrganization: { '@id': `${base}/#organization` },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: j.location,
            addressRegion: j.region,
            addressCountry: site.address.country,
          },
        },
        ...(j.monthsExperience
          ? { experienceRequirements: { '@type': 'OccupationalExperienceRequirements', monthsOfExperience: j.monthsExperience } }
          : {}),
      });
    });
  }

  if (entry.projects && entry.projects.items.length) {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      name: entry.title,
      url,
      description: entry.description,
      inLanguage: site.lang,
      about: { '@id': `${base}/#organization` },
      mainEntity: { '@id': `${url}#projects` },
    });
    graph.push({
      '@type': 'ItemList',
      '@id': `${url}#projects`,
      name: entry.projects.name,
      numberOfItems: entry.projects.items.length,
      itemListElement: entry.projects.items.map((it, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Thing',
          name: it.title,
          description: `${it.capacity} ${entry.projects.kind} project for ${it.client.replace(/^M\/s\.\s*/, '')} at ${it.location}, ${it.period}.`,
        },
      })),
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
      ...(entry.legal ? { '@id': `${url}#breadcrumb` } : {}),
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