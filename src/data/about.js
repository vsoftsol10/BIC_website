// Text for the About Us page. Edit the wording here only (layout lives in components/about/).
// SEO title / description / keywords for this page are in data/seo.js ('/about').
// NOTE: copy below is draft wording built from the Home page text, replace with the client's final content.

export const ABOUT_HERO = {
  eyebrow: 'About Us',
  title: 'Driven by Vision. United by',
  highlight: 'Purpose.',
  // The UI breaks the paragraph into these exact lines (one string per line).
  lines: [
    'We bring diverse businesses together through',
    'shared values, commitment and a vision for',
    'sustainable growth.',
  ],
  alt: 'Rows of solar panels in a solar farm under a blue sky',
  stats: [
    { value: '100 +', label: 'Projects Executed' },
    { value: '20 +', label: 'Skilled Professionals' },
    { value: '50+', label: 'Project Locations' },
  ],
};

// "Our Journey" timeline. Cards go left, right, left, right down the line, in this order.
export const ABOUT_JOURNEY = {
  eyebrow: 'Our Journey',
  title: 'From a strong beginning to a sustainable future',
  items: [
    {
      title: 'Our Vision',
      text: 'To become a leading integrated renewable energy and infrastructure group in India, creating lasting value through innovation, responsible development and sustainable growth',
    },
    {
      title: 'Our Mission',
      text: 'To provide reliable and innovative energy and infrastructure solutions through quality engineering, responsible execution, strong partnerships and a commitment to safety and sustainability.',
    },
    {
      title: 'Our Values',
      text: 'Our values shape the way we work, build relationships and deliver every project. They reflect our commitment to integrity, quality, innovation and sustainable growth.',
    },
    {
      title: 'Our Guiding Principles',
      text: 'Our guiding principles reflect who we are and how we work. They shape our decisions, strengthen our relationships and drive our commitment to quality, integrity, innovation and sustainable business growth.',
    },
  ],
};

// "Why Choose US" section: text on the left, one collage picture (the 4 photos + labels are inside the image) on the right.
// Heading and paragraph are split into the UI's exact lines (one string per line).
export const ABOUT_WHY = {
  eyebrow: 'Why Choose US',
  titleLines: ['Different Businesses. One', 'Commitment to Excellence.'],
  lines: [
    'At Barani Group, we believe that lasting success comes from',
    'strong values, customer trust and a commitment to quality.',
    'Across our diverse business divisions, we focus on delivering',
    'value, building meaningful relationships and creating',
    'opportunities for sustainable growth',
  ],
  alt: 'Four photos: an experienced team of engineers on site, end-to-end solar solutions, sustainable long-term focus with wind turbines and a young plant, and strong land development expertise',
};
