import useReveal from '../../hooks/useReveal';

// Banner used by the Wind, Solar and Transmission pages. Sizes are in "UI pixels" (--u = screen width / 607).
// Defaults match the Wind/Solar banner; the Transmission page passes its own values.
export default function WindHero({
  titleLines,
  lines,
  image,
  alt,
  imageWidth = 338, // width of the collage
  padTop = 23, // space between the header and the banner
  padBottom = 10,
  imageMotion = 'hero', // 'hero' = fade + slight zoom, 'up' = rise + fade (same as the text)
}) {
  const { ref, className } = useReveal('', { early: true });
  const imgMotion = imageMotion === 'up' ? 'rv-up' : 'rv-hero';

  return (
    <section
      ref={ref}
      className={`${className} w-full overflow-hidden bg-white font-poppins [--u:calc(min(100vw,2400px)/607)]`}
      style={{ '--hero-w': imageWidth, '--hero-pt': padTop, '--hero-pb': padBottom }}
      aria-labelledby="wind-hero-title"
    >
      <div className="grid grid-cols-1 items-center gap-6 pt-8 md:grid-cols-[minmax(0,1fr)_calc(var(--u)*var(--hero-w))] md:gap-0 md:pt-[calc(var(--u)*var(--hero-pt))] md:pb-[calc(var(--u)*var(--hero-pb))]">
        <div className="rv-tile rv-up relative z-10 px-5 sm:px-8 md:px-0 md:pl-[calc(var(--u)*4)]">
          <h1
            id="wind-hero-title"
            className="text-[clamp(26px,7vw,32px)] leading-[1.2] font-bold text-[#54871d] sm:text-4xl md:text-[length:calc(var(--u)*16.9)]"
          >
            {titleLines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </h1>
          <p className="mt-3 text-base leading-[1.3] font-medium text-[#4a4a4a] md:mt-[calc(var(--u)*8)] md:text-[length:calc(var(--u)*9.8)]">
            {lines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </p>
        </div>

        <img
          className={`rv-tile ${imgMotion} block h-auto w-full`}
          src={image}
          fetchPriority="high"
          decoding="async"
          alt={alt}
        />
      </div>
    </section>
  );
}