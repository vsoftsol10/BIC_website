import useReveal from '../../hooks/useReveal';
import { CAREER_HERO } from '../../data/careers';
import heroImg from '../../assets/images/career/career-hero.webp';

// Banner of the Career page. Animation (same as the Solution banner and the prototype): the picture and text
// together fade in while settling from a slight zoom (opacity 1.2s, scale 1.8s) as soon as the page opens.
// The photo is the first thing people see, so it is NOT lazy-loaded and is flagged high priority.
// The button scrolls to the openings (the section has id="openings"); it is a real link, so it also works
// with the keyboard and for search engines.
export default function CareerHero() {
  const { ref, className } = useReveal('', { early: true });

  const goToOpenings = (event) => {
    const target = document.getElementById('openings');
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section
      ref={ref}
      className={`${className} w-full overflow-hidden bg-white font-sans text-white`}
      aria-labelledby="career-title"
    >
      <div className="rv-tile rv-hero relative isolate flex items-center min-h-[520px] md:min-h-[580px] xl:min-h-[653px]">
        <img
          className="absolute inset-0 -z-10 size-full object-cover object-[62%_center] md:object-[70%_center] xl:object-center"
          src={heroImg}
          width="1440"
          height="614"
          fetchPriority="high"
          decoding="async"
          alt={CAREER_HERO.alt}
        />
        {/* soft shade so the white text stays readable on every screen size */}
        <div
          className="absolute inset-0 -z-10 max-md:bg-[rgba(6,35,58,0.55)] md:bg-[linear-gradient(90deg,rgba(6,35,58,0.5),rgba(6,35,58,0.18)_60%,rgba(6,35,58,0))]"
          aria-hidden="true"
        />

        <div className="relative w-full px-5 py-12 sm:px-8 md:py-14 xl:px-[15px] xl:py-0">
          <h1
            id="career-title"
            className="max-w-[560px] font-sora text-[30px] leading-[1.25] font-semibold [text-shadow:0_2px_10px_rgba(0,0,0,0.4)] sm:text-[34px] md:max-w-[600px] md:text-[38px] xl:max-w-[640px] xl:text-[45px] xl:leading-[57px]"
          >
            {CAREER_HERO.title}
          </h1>
          <p className="mt-4 max-w-[540px] text-lg leading-[1.4] font-semibold [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] md:mt-5 md:text-xl xl:mt-[18px] xl:max-w-[600px] xl:text-[26px] xl:leading-[33px]">
            {CAREER_HERO.text}
          </p>
          <a
            href="#openings"
            onClick={goToOpenings}
            className="mt-7 inline-flex h-[52px] items-center justify-center rounded-lg bg-[#0e97e8] px-8 font-sora text-lg font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-[0.92] focus-visible:brightness-[0.92] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white active:scale-[0.97] motion-reduce:transition-none md:mt-8 xl:mt-[34px] xl:h-[58px] xl:min-w-[310px] xl:text-[26px]"
          >
            {CAREER_HERO.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
