import usePageTitle from '../hooks/usePageTitle';
import BlogHero from '../components/blog/BlogHero';
import BlogStory from '../components/blog/BlogStory';
import BlogBenefits from '../components/blog/BlogBenefits';

// Blogs page. One <article> (one <h1>, then <h2> sections and <h3> cards) so search engines read it as a single
// piece of content. Title, description, keywords and the BlogPosting schema come from data/seo.js ('/blog').
export default function Blog() {
  usePageTitle('Blogs');
  return (
    <article aria-labelledby="blog-title">
      <BlogHero />
      <BlogStory />
      <BlogBenefits />
    </article>
  );
}
