import useReveal from '../../hooks/useReveal';

// Top of a business page. This file supports BOTH banner designs (merged from two branches):
//  1) <BusinessHero hero={...} images={...} />        -> green title + text on the left, 3-photo collage built in code on the right
//  2) <BusinessHero title lines image alt />           -> green title + 2-line text on the left, ONE ready-made collage picture on the right
// It picks the design from the props it receives, so pages written for either one keep working.
// Once the team settles on one design, delete the other function below and the switch at the bottom.

// ---------- Design 1: three-photo collage (data/businessPages.js `hero`) ----------
// The big photo has a slanted left edge (cut with clip-path), the two small ones are stacked beside it.
// Animation: the whole band rises and fades in once, as soon as the page opens.
// Phones and tablets: text first, collage underneath. Desktop (lg+): side by side.
function CollageHero({ hero, images }) {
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

// ---------- Design 2: one ready-made collage picture ----------
// The collage is ONE picture (the slanted white edge on its left is part of the picture), so it keeps its own shape.
// Tablet/desktop (md+): built from the UI's proportions (UI screenshot = 607px wide), FULL WIDTH like the UI.
// --u is "one UI pixel" (screen width / 607). The collage (390u), the gaps AND the text sizes are a number of --u,
// so the whole banner scales together and always looks like the UI:
//   title 16.9u bold green, paragraph 9.5u grey in 2 fixed lines.
// The collage is wider than the text column on purpose: its white slanted corner sits behind the end of the
// title, so the title (kept above it with z-10) never covers a photo, and the collage can be bigger.
// The banner is at least 134u tall (the UI's height) and the text and collage sit in the middle of it.
// Phones: the text first (Home page sizes), the collage under it at full width.
// Font: Poppins. Animation: the text rises in, the collage fades in while settling from a slight zoom.
function PictureHero({ title, lines, image, alt }) {
  const { ref, className } = useReveal('', { early: true });

  return (
    <section
      ref={ref}
      className={`${className} w-full overflow-hidden bg-white font-poppins [--u:calc(min(100vw,2400px)/607)]`}
      aria-labelledby="bz-hero-title"
    >
      <div className="grid grid-cols-1 items-center gap-6 pt-8 md:min-h-[calc(var(--u)*134)] md:grid-cols-[1fr_calc(var(--u)*400)] md:gap-0 md:pt-[calc(var(--u)*23)] md:pr-[calc(var(--u)*4)] md:pb-[calc(var(--u)*10)]">
        <div className="rv-tile rv-up relative z-10 px-5 sm:px-8 md:px-0 md:pl-[calc(var(--u)*5)]">
          <h1
            id="bz-hero-title"
            className="text-[clamp(26px,7vw,32px)] leading-[1.2] font-bold text-[#54871d] sm:text-4xl md:text-[length:calc(var(--u)*16.9)] md:whitespace-nowrap"
          >
            {title}
          </h1>
          {/* the paragraph keeps the UI's 2 lines on tablet/desktop; on phones it simply wraps to fit the screen */}
          <p className="mt-3 text-base leading-[1.3] font-medium text-[#4a4a4a] md:mt-[calc(var(--u)*9)] md:text-[length:calc(var(--u)*9.5)]">
            {lines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </p>
        </div>

        <img
          className="rv-tile rv-hero block h-auto w-full"
          src={image}
          fetchPriority="high"
          decoding="async"
          alt={alt}
        />
      </div>
    </section>
  );
}

// Picks the design from the props: `hero` given -> design 1, otherwise design 2.
export default function BusinessHero(props) {
  return props.hero ? <CollageHero {...props} /> : <PictureHero {...props} />;
}