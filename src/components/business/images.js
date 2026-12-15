// Photos for the business pages: every .webp in assets/images/business/<slug>/, keyed by "<slug>/<file name>".
const files = import.meta.glob('../../assets/images/business/*/*.webp', { eager: true, import: 'default' });
const IMAGES = Object.fromEntries(
  Object.entries(files).map(([path, url]) => {
    const [slug, file] = path.split('/').slice(-2);
    return [`${slug}/${file.replace('.webp', '')}`, url];
  }),
);

export const businessImage = (slug, name) => IMAGES[`${slug}/${name}`];
