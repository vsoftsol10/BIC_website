import useReveal from '../../hooks/useReveal';
import { BLOG_BENEFITS } from '../../data/blog';
import BlogIcon from './BlogIcons';

// "Key Benefits": a green label, a heading and a row of three cards. Three parts, each rising and fading in
// on its own like the prototype (label and heading are short bands, so they start as soon as they show).
// The three cards come in together, one step after the other (0 / .11 / .22 s).
// Phones: one column. Tablets: two columns (the last card sits centred). Desktop (lg+): three in a row.
export default function BlogBenefits() {
  const { ref: labelRef, className: labelClass } = useReveal('', { early: true });
  const { ref: titleRef, className: titleClass } = useReveal('', { early: true });
  const { ref: cardsRef, className: cardsClass } = useReveal();

  return (
    <section className="w-full overflow-hidden pb-8 font-sans xl:pb-10" aria-labelledby="blog-benefits-title">
      <div ref={labelRef} className={labelClass}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <p className="px-5 pt-8 text-center font-sora text-lg leading-snug font-semibold text-brand-dark md:pt-10 xl:pt-[26px] xl:text-[22px]">
            {BLOG_BENEFITS.eyebrow}
          </p>
        </div>
      </div>

      <div ref={titleRef} className={titleClass}>
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <h2
            id="blog-benefits-title"
            className="mx-auto max-w-[1100px] px-5 pt-2 text-center text-[22px] leading-[1.3] font-medium text-navy md:px-8 md:text-[26px] xl:pt-[18px] xl:text-[32px]"
          >
            {BLOG_BENEFITS.title}
          </h2>
        </div>
      </div>

      <div ref={cardsRef} className={cardsClass}>
        <ul className="mx-auto mt-6 grid max-w-[1440px] list-none grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-3 lg:gap-4 xl:mt-[37px] xl:gap-5 xl:px-[25px]">
          {BLOG_BENEFITS.items.map((item, i) => (
            <li
              key={item.title}
              className="rv-tile rv-up flex flex-col items-center rounded-lg border border-[#a2a2a2] bg-white px-4 pt-4 pb-6 text-center last:sm:col-span-2 last:sm:mx-auto last:sm:w-[calc(50%-0.5rem)] last:lg:col-span-1 last:lg:mx-0 last:lg:w-auto xl:min-h-[250px] xl:px-2.5 xl:pt-[11px] xl:pb-0"
              style={{ '--d': `${(i * 0.11).toFixed(2)}s` }}
            >
              <span className="relative block size-[76px] shrink-0 rounded-full border-2 border-[#ee6510] xl:size-[90px] [&>svg]:absolute [&>svg]:-top-0.5 [&>svg]:-left-0.5 [&>svg]:block [&>svg]:size-[76px] xl:[&>svg]:size-[90px]">
                <BlogIcon name={item.icon} />
              </span>
              <h3 className="mt-4 font-sora text-lg leading-snug font-bold text-[#0b354d] xl:mt-4 xl:text-[22px] xl:leading-7">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[440px] text-base leading-normal font-medium text-[#4b4b4b] xl:mt-3.5 xl:max-w-none xl:text-[20px] xl:leading-6">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
