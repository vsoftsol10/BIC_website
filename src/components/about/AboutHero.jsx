import useReveal from '../../hooks/useReveal';
import { ABOUT_HERO } from '../../data/about';
import CountUp from './CountUp';
import heroImg from '../../assets/images/about/hero.png'; // replace this file with the final banner photo (same name)

// About page banner, built from the UI's proportions.
// Tablet/desktop (md+): the banner height --hh follows the UI's shape (width / 2.29) but never taller than the
// screen, and EVERYTHING inside (text position, font sizes, stats card) is a share of --hh. So it always looks
// like the UI, and the stats card + its labels are never cut off.
//   About Us starts 29% down, the paragraph ends ~70% down, the stats card is the bottom 20.6% and right 52.6%.
// Phones: simple stacked layout (text on top, stats card at the bottom).
// Animation: the photo + text fade in while settling from a slight zoom; the stats card then rises in and its
// numbers count up from 0 (see CountUp.jsx).
export default function AboutHero() {
  const { ref, className } = useReveal('', { early: true });

  return (
    <section ref={ref} className={`${className} w-full overflow-hidden bg-white font-sans`} aria-labelledby="ab-hero-title">
      <div className="rv-tile rv-hero relative isolate flex min-h-[480px] flex-col justify-between overflow-hidden [--hh:480px] md:block md:h-[var(--hh)] md:min-h-0 md:[--hh:max(340px,min(calc(100vw_/_2.29),calc(100svh_-_72px)))] lg:[--hh:max(340px,min(calc(100vw_/_2.29),calc(100svh_-_85px)))] xl:[--hh:max(340px,min(calc(100vw_/_2.29),calc(100svh_-_99px)))] xl:rounded-tl-[14px]">
        <img
          className="absolute inset-0 -z-10 size-full object-cover"
          src={heroImg}
          fetchPriority="high"
          decoding="async"
          alt={ABOUT_HERO.alt}
        />
        {/* soft shade so the white text stays readable */}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(6,35,58,0.45),rgba(6,35,58,0.12)_70%,rgba(6,35,58,0))]"
          aria-hidden="true"
        />

        {/* text block: starts 29% down the banner on md+ (as in the UI) */}
        <div className="px-5 pt-20 text-left text-white sm:px-8 md:absolute md:inset-x-0 md:top-[29%] md:pt-0 md:pr-0 md:pl-[1.1%]">
          <p className="text-base font-semibold md:text-[length:calc(var(--hh)*0.038)] md:leading-[1.2]">{ABOUT_HERO.eyebrow}</p>
          {/* "Purpose." is always on its own line, exactly like the UI */}
          <h1
            id="ab-hero-title"
            className="mt-3 font-sora text-[24px] leading-[1.2] font-semibold [text-shadow:0_2px_10px_rgba(0,0,0,0.35)] sm:text-[34px] md:mt-[calc(var(--hh)*0.032)] md:text-[length:calc(var(--hh)*0.071)] md:leading-[1.3]"
          >
            <span className="sm:whitespace-nowrap">{ABOUT_HERO.title}</span>{' '}
            <span className="block text-[#8cff1a]">{ABOUT_HERO.highlight}</span>
          </h1>
          {/* the paragraph keeps the UI's 3 lines on tablet/desktop; on phones it simply wraps to fit the screen */}
          <p className="mt-4 text-base leading-[1.4] font-medium [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] md:mt-[calc(var(--hh)*0.029)] md:text-[length:calc(var(--hh)*0.042)] md:leading-[1.2]">
            {ABOUT_HERO.lines.map((line) => (
              <span key={line} className="sm:block sm:whitespace-nowrap">{line} </span>
            ))}
          </p>
        </div>

        {/* stats card: bottom-right corner, top-left corner rounded; counts spread evenly across it */}
        <div className="mt-8 flex justify-end md:absolute md:right-0 md:bottom-0 md:mt-0 md:h-[20.6%] md:w-[52.6%]">
          <dl
            className="rv-tile rv-up grid w-full grid-cols-3 gap-2 rounded-tl-[28px] bg-white px-4 py-5 text-center sm:px-8 md:h-full md:items-center md:gap-0 md:rounded-tl-[calc(var(--hh)*0.07)] md:px-[2.5%] md:py-0"
            style={{ '--d': '0.25s' }}
          >
            {ABOUT_HERO.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[11px] font-medium text-[#222] sm:text-sm md:mt-[calc(var(--hh)*0.012)] md:text-[length:calc(var(--hh)*0.034)] md:leading-tight">{s.label}</dt>
                <dd className="font-sora text-2xl font-semibold text-navy sm:text-3xl md:text-[length:calc(var(--hh)*0.074)] md:leading-none">
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}