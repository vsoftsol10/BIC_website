import useReveal from '../../hooks/useReveal';
import { BLOG_STORY } from '../../data/blog';
import rooftopImg from '../../assets/images/blog/blog-rooftop.webp';
import inverterImg from '../../assets/images/blog/blog-inverter.webp';
import workerImg from '../../assets/images/blog/blog-worker.webp';

// "How Does Solar Energy Work?": a three-photo collage on the left, the text on the right.
// Phones and tablets: collage first, text underneath. Desktop (lg+): side by side.
// The collage keeps the prototype's proportions at every width: each photo is positioned in % of the
// 695 x 428 collage box, so it simply scales down on small screens.
// Animation (same as the prototype): collage and text rise and fade in together, the text .11s later.
const PHOTO = 'absolute block object-cover';

export default function BlogStory() {
  const { ref, className } = useReveal();
  const { images } = BLOG_STORY;

  return (
    <section className="w-full overflow-hidden font-sans" aria-labelledby="blog-how-title">
      <div
        ref={ref}
        className={`${className} mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-5 py-6 md:px-8 md:py-8 lg:grid-cols-2 lg:gap-8 xl:grid-cols-[695px_minmax(0,1fr)] xl:gap-[22px] xl:px-[47px] xl:pt-5 xl:pb-8`}
      >
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <div className="relative mx-auto aspect-[695/428] w-full max-w-[695px]">
            <img
              className={`${PHOTO} top-0 left-0 h-[48.83%] w-[53.09%] rounded-b-xl md:rounded-b-2xl xl:rounded-b-[20px]`}
              src={rooftopImg}
              alt={images.rooftop}
              width="365"
              height="206"
              loading="lazy"
              decoding="async"
            />
            <img
              className={`${PHOTO} bottom-0 left-0 h-[48.6%] w-[53.09%] rounded-t-xl md:rounded-t-2xl xl:rounded-t-[20px]`}
              src={inverterImg}
              alt={images.inverter}
              width="365"
              height="204"
              loading="lazy"
              decoding="async"
            />
            <img
              className={`${PHOTO} top-[19.16%] left-[54.5%] h-[67.06%] w-[45.47%] rounded-xl md:rounded-2xl xl:rounded-[20px]`}
              src={workerImg}
              alt={images.worker}
              width="312"
              height="283"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="rv-tile rv-up xl:pb-[2px]" style={{ '--d': '0.11s' }}>
          <h2
            id="blog-how-title"
            className="font-sora text-[24px] leading-[1.25] font-bold text-[#0b354d] sm:text-[28px] md:text-[32px] xl:text-[38px] xl:leading-[48px]"
          >
            {BLOG_STORY.title}
          </h2>
          <p className="mt-3 text-[17px] leading-[1.5] text-[#4b4b4b] md:mt-4 md:text-xl lg:text-[21px] xl:mt-5 xl:text-[28px] xl:leading-[34px]">
            {BLOG_STORY.text}
          </p>
        </div>
      </div>
    </section>
  );
}
