import useReveal from '../../hooks/useReveal';

// Business page banner: green title + two-line paragraph on the left, the 3-photo collage on the right.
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
export default function BusinessHero({ title, lines, image, alt }) {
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