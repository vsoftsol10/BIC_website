import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal';
import { FOUNDER_HERO } from '../../data/founder';
import heroImg from '../../assets/images/founder/founderhero.png'; // replace this file with the final banner photo (same name)

// Founder & Leadership banner, built from the UI's proportions (UI screenshot = 980px wide).
// Tablet/desktop (md+): --u is "one UI pixel" (screen width / 980). The banner height, text position, gaps and
// button boxes are a number of --u, so the banner looks like the UI at any width.
// FONT SIZES: exactly the same as the Home page hero (Hero.jsx), so both pages match:
//   headline  clamp(25px,7.4vw,32px) -> sm 36px -> lg 40px -> xl 45px
//   paragraph 16px -> md 18px -> xl 24px
//   buttons   17px -> md 18px -> xl 25px
// Font: Poppins (same as the Home page hero).
// Background: the photo with the same dark blue layer as the Home page hero, rgba(14,64,96,0.66).
// To make it lighter or darker, change the last number (0.66): lower = lighter, higher = darker.
// Phones: simple stacked layout (text wraps to fit, buttons wrap if needed).
// Animation: the whole band fades in while settling from a slight zoom; the buttons then rise in.
export default function FounderHero() {
  const { ref, className } = useReveal('', { early: true });

  return (
    <section
      ref={ref}
      className={`${className} w-full overflow-hidden bg-white font-poppins text-white`}
      aria-labelledby="fd-hero-title"
    >
      <div className="rv-tile rv-hero relative isolate flex min-h-[420px] items-center overflow-hidden [--u:calc(min(100vw,1600px)/980)] md:h-[calc(var(--u)*330)] md:min-h-0">
        <img
          className="absolute inset-0 -z-10 size-full object-cover"
          src={heroImg}
          fetchPriority="high"
          decoding="async"
          alt={FOUNDER_HERO.alt}
        />
        {/* dark blue layer over the photo, same as the Home page hero */}
        <div className="absolute inset-0 -z-10 bg-[rgba(14,64,96,0.66)]" aria-hidden="true" />

        <div className="w-full px-5 py-12 text-left sm:px-8 md:py-0 md:pr-0 md:pl-[calc(var(--u)*7)]">
          {/* headline: same sizes as the Home hero; one line from lg up (it wraps on smaller screens so it never overflows) */}
          <h1
            id="fd-hero-title"
            className="text-[clamp(25px,7.4vw,32px)] leading-tight font-semibold sm:text-4xl lg:text-[40px] lg:whitespace-nowrap xl:text-[45px]"
          >
            {FOUNDER_HERO.title}
          </h1>

          {/* paragraph: same sizes as the Home hero; keeps the UI's 2 lines on tablet/desktop, wraps on phones */}
          <p className="mt-4 text-base leading-[1.4] font-medium md:mt-[calc(var(--u)*18)] md:text-lg xl:text-[24px] xl:leading-[1.3]">
            {FOUNDER_HERO.lines.map((line) => (
              <span key={line} className="md:block md:whitespace-nowrap">{line} </span>
            ))}
          </p>

          {/* buttons: text sizes same as the Home hero; the boxes follow the UI size and grow if the text needs more room */}
          <div
            className="rv-tile rv-up mt-7 flex flex-wrap items-center gap-4 md:mt-[calc(var(--u)*28)] md:flex-nowrap md:gap-[calc(var(--u)*15)]"
            style={{ '--d': '0.25s' }}
          >
            <Link
              to={FOUNDER_HERO.primaryCta.to}
              className="inline-flex h-[44px] items-center justify-center rounded-[2px] border-[1.5px] border-[#0094da] px-5 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#0094da]/30 focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:transition-none md:h-auto md:min-h-[calc(var(--u)*38)] md:min-w-[calc(var(--u)*203)] md:px-[calc(var(--u)*10)] md:py-[calc(var(--u)*4)] md:text-lg xl:text-[25px]"
            >
              {FOUNDER_HERO.primaryCta.label}
            </Link>
            <Link
              to={FOUNDER_HERO.secondaryCta.to}
              className="inline-flex h-[46px] min-w-[150px] items-center justify-center rounded-lg bg-[#0094da] px-8 text-[17px] font-semibold text-white transition-colors duration-200 hover:bg-[#007bb8] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-white motion-reduce:transition-none md:h-auto md:min-h-[calc(var(--u)*40)] md:min-w-[calc(var(--u)*224)] md:rounded-[calc(var(--u)*8)] md:px-[calc(var(--u)*10)] md:py-[calc(var(--u)*4)] md:text-lg xl:text-[25px]"
            >
              {FOUNDER_HERO.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
