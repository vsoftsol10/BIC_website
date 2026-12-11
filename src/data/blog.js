// Text for the Blogs page. Edit the wording here only (page layout lives in components/blog/).
// SEO title / description / keywords / article schema for this page are in data/seo.js ('/blog').
// `alt` texts are plain, honest descriptions of each photo: screen readers and Google Images use them.

export const BLOG_HERO = {
  eyebrow: 'Blog Solar Energy',
  title: 'Harness the Power of the Sun for a Brighter Future',
  text:
    'Solar energy is a clean and renewable source of power that converts sunlight into electricity. It helps businesses and communities reduce energy costs, improve power reliability, and move towards a more sustainable future.',
  alt: 'Solar panel and wind turbines on a green island held in an open hand, showing clean renewable energy',
};

export const BLOG_STORY = {
  title: 'How Does Solar Energy Work?',
  text:
    'Solar panels capture sunlight through photovoltaic (PV) cells and convert it into direct current (DC) electricity. An inverter then converts this electricity into alternating current (AC), which can power homes, businesses, and industrial facilities.',
  images: {
    rooftop: 'Commercial building with rooftop solar panels generating clean electricity',
    inverter: 'Solar inverter and electrical panel mounted on a wall',
    worker: 'Engineer in a safety helmet and high-visibility vest installing a solar panel',
  },
};

export const BLOG_BENEFITS = {
  eyebrow: 'Key Benefits',
  title: 'Discover the benefits of clean and reliable solar energy',
  items: [
    {
      icon: 'sun',
      title: 'Clean & Renewable Energy',
      text: 'Harness natural sunlight to generate electricity while reducing dependence on conventional energy sources.',
    },
    {
      icon: 'wallet',
      title: 'Reduced Energy Costs',
      text: 'Generate your own electricity and reduce dependence on grid power, helping manage long-term operational expenses.',
    },
    {
      icon: 'leaf',
      title: 'Sustainable Future',
      text: 'Reduce your carbon footprint and contribute to a cleaner environment through renewable energy adoption.',
    },
  ],
};
