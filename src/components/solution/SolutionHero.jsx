import useReveal from '../../hooks/useReveal';
import { SOLUTION_HERO } from '../../data/solution';
import heroImg from '../../assets/images/solution/hero.webp';

// Banner of the Solution page. Animation (same as the prototype): the whole band, picture and text
// together, fades in and settles from a slight zoom (opacity 1.2s, scale 1.8s) as soon as the page opens.
export default function SolutionHero() {
  const { ref, className } = useReveal('', { early: true });

  return (
    <section
      ref={ref}
      className={`${className} w-full overflow-hidden bg-white font-sans text-white`}
      aria-labelledby="sol-hero-title"
    >
      <div className="rv-tile rv-hero relative isolate flex items-center min-h-[520px] md:min-h-[580px] xl:min-h-[653px]">
        <img
          className="absolute inset-0 -z-10 size-full object-cover object-[28%_center] md:object-center"
          src={heroImg}
          width="1451"
          height="518"
          fetchPriority="high"
          decoding="async"
          alt={SOLUTION_HERO.alt}
        />
        {/* soft shade so the white text stays readable on every screen size */}
        <div
          className="absolute inset-0 -z-10 max-md:bg-[rgba(6,35,58,0.5)] md:bg-[linear-gradient(90deg,rgba(6,35,58,0.5),rgba(6,35,58,0.18)_65%,rgba(6,35,58,0))]"
          aria-hidden="true"
        />

        <div className="relative w-full px-5 py-12 sm:px-8 md:py-14 xl:px-4 xl:py-0">
          <p className="text-lg md:text-xl xl:text-[24px]">{SOLUTION_HERO.eyebrow}</p>
          <h1
            id="sol-hero-title"
            className="mt-3 max-w-[560px] font-sora text-[28px] leading-[1.25] font-bold [text-shadow:0_2px_10px_rgba(0,0,0,0.4)] sm:text-[32px] md:mt-4 md:max-w-[640px] md:text-[34px] xl:mt-[10px] xl:max-w-[760px] xl:text-[45px] xl:leading-[57px]"
          >
            {SOLUTION_HERO.title}
          </h1>
          <p className="mt-4 max-w-[600px] text-base leading-[1.4] font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] sm:text-lg md:mt-5 md:max-w-[700px] md:text-xl xl:mt-10 xl:max-w-[890px] xl:text-[24px] xl:leading-[31px]">
            {SOLUTION_HERO.text}
          </p>
        </div>
      </div>
    </section>
  );
}
