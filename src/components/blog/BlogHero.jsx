import { useRef } from 'react';
import useReveal from '../../hooks/useReveal';
import useParallax from '../../hooks/useParallax';
import { BLOG_HERO } from '../../data/blog';
import heroImg from '../../assets/images/blog/blog-hero.webp';

// Top of the Blogs page: eyebrow + <h1> + intro text on the left, the big rounded photo on the right.
// Phones and tablets: text first, photo underneath. Desktop (lg+): side by side.
// Animation (same as the prototype): the text rises and fades in, the photo is revealed from its right edge
// with a slight zoom-out (.11s later) and drifts with a small scroll parallax.
// The photo is the first thing people see, so it is NOT lazy-loaded and is flagged high priority.
export default function BlogHero() {
  const { ref, className } = useReveal('', { early: true });
  const photoTile = useRef(null);
  useParallax(photoTile);

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="blog-title">
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-7 px-5 pt-8 pb-6 md:px-8 md:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_574px] xl:gap-0 xl:pt-[60px] xl:pr-[47px] xl:pb-5 xl:pl-9`}
      >
        <div className="rv-tile rv-up xl:pb-[3px]" style={{ '--d': '0s' }}>
          <p className="text-[15px] leading-snug font-medium text-[#df661a] sm:text-base md:text-lg xl:text-[20px]">
            {BLOG_HERO.eyebrow}
          </p>
          <h1
            id="blog-title"
            className="mt-3 font-sora text-[27px] leading-[1.25] font-bold text-[#0b354d] sm:text-[30px] md:mt-3.5 md:text-[34px] xl:mt-[17px] xl:max-w-[600px] xl:text-[38px] xl:leading-[48px]"
          >
            {BLOG_HERO.title}
          </h1>
          <p className="mt-3.5 max-w-[760px] text-[17px] leading-[1.5] text-[#4b4b4b] md:mt-4 md:text-xl lg:text-[21px] xl:mt-5 xl:max-w-none xl:text-[28px] xl:leading-[34px]">
            {BLOG_HERO.text}
          </p>
        </div>

        <div ref={photoTile} className="rv-tile rv-clip-r" style={{ '--d': '0.11s' }}>
          <img
            className="mx-auto block aspect-[574/568] w-full max-w-[574px] rounded-[18px] object-cover md:rounded-[24px] xl:rounded-[28px]"
            src={heroImg}
            alt={BLOG_HERO.alt}
            width="572"
            height="566"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
