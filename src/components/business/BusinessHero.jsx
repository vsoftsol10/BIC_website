import useReveal from '../../hooks/useReveal';

// Top of a business page: green title and short text on the left, a three-photo collage on the right.
// The big photo has a slanted left edge (cut with clip-path), the two small ones are stacked beside it.
// Animation (same as the prototype): the whole band rises and fades in once, as soon as the page opens.
// Phones and tablets: text first, collage underneath. Desktop (lg+): side by side.
export default function BusinessHero({ hero, images }) {
  const { ref, className } = useReveal();
  const [big, top, bottom] = hero.images;
  // Proportions of the collage differ a little from page to page (set in data/businessPages.js, `hero.collage`).
  const { left = 475, right = 332, slant = 35.2 } = hero.collage || {};

  return (
    <section ref={ref} className={`${className} w-full overflow-hidden font-sans`} aria-labelledby="business-title">
      <div className="rv-tile rv-up mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-7 px-5 pt-8 pb-8 md:px-8 md:pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-8 xl:grid-cols-[600px_1fr] xl:gap-[18px] xl:px-4 xl:pt-[54px] xl:pb-[84px]">
        <div>
          <h1
            id="business-title"
            className="font-sora text-[28px] leading-[1.25] font-bold text-[#54881b] sm:text-[32px] md:text-[36px] lg:text-[32px] xl:text-[40px] xl:leading-[50px]"
          >
            {hero.title}
          </h1>
          <p className="mt-5 max-w-[560px] text-lg leading-[1.45] text-[#474747] md:text-xl lg:text-lg xl:mt-[50px] xl:max-w-none xl:text-[24px] xl:leading-[29px]">
            {hero.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>
        </div>

        <div
          className="grid aspect-[811/317] grid-rows-2 gap-[3px] overflow-hidden"
          style={{ gridTemplateColumns: `${left}fr ${right}fr` }}
        >
          <img
            className="row-span-2 block size-full object-cover"
            style={{ clipPath: `polygon(${slant}% 0, 100% 0, 100% 100%, 0 100%)` }}
            src={images[big.image]}
            width={left}
            height="318"
            fetchPriority="high"
            decoding="async"
            alt={big.alt}
          />
          <img className="block size-full object-cover" src={images[top.image]} width="332" height="158" fetchPriority="high" decoding="async" alt={top.alt} />
          <img className="block size-full object-cover" src={images[bottom.image]} width="332" height="156" decoding="async" alt={bottom.alt} />
        </div>
      </div>
    </section>
  );
}
