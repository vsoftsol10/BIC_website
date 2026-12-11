import useReveal from '../../hooks/useReveal';
import { ABOUT_WHY } from '../../data/about';
import collage from '../../assets/images/about/why-choose.png'; // replace this file with your collage picture (same name)

// "Why Choose US": text on the left, the collage picture on the right (about half the width, as in the UI).
// Tablet/desktop (md+): font sizes are a share of the section width (cqw) and the heading / paragraph keep the UI's exact
// line breaks. Smaller screens: text wraps naturally and the picture goes under it.
// Animation (same as the prototype): the text rises in first, then the collage rises in right after it.
export default function AboutWhyChoose() {
  const { ref, className } = useReveal();

  return (
    <section className="w-full overflow-hidden bg-white font-sans" aria-labelledby="ab-why-title">
      <div
        ref={ref}
        className={`${className} @container mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_51%] md:gap-[2%] md:px-[2%] md:py-[3cqw]`}
      >
        {/* left: text rises up and fades in */}
        <div className="rv-tile rv-up md:pl-0" style={{ '--d': '0s' }}>
          <p className="text-base font-semibold text-[#77ae43] md:text-[max(12px,1.7cqw)]">{ABOUT_WHY.eyebrow}</p>
          <h2
            id="ab-why-title"
            className="mt-3 text-2xl leading-[1.3] font-semibold text-navy md:mt-[1.4cqw] md:text-[max(18px,2.7cqw)]"
          >
            {ABOUT_WHY.titleLines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </h2>
          <p className="mt-4 text-[15px] leading-[1.4] text-[#444] md:mt-[1.6cqw] md:text-[max(11px,1.5cqw)] md:leading-[1.3]">
            {ABOUT_WHY.lines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </p>
        </div>

        {/* right: the collage rises and fades in right after the text (prototype: both sides use the same rise) */}
        <div className="rv-tile rv-up" style={{ '--d': '0.11s' }}>
          <img
            className="block h-auto w-full"
            src={collage}
            alt={ABOUT_WHY.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}