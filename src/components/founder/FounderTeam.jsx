import useReveal from '../../hooks/useReveal';
import { FOUNDER_TEAM } from '../../data/founder';
import teamPhoto from '../../assets/images/founder/team.png'; // save the team photo with this name (or change the import)

// "Our Team": text on the left, the team photo on the right (centred against each other, as in the UI).
// Desktop (lg+): built from the UI's proportions (UI screenshot = 1158px wide). --u is "one UI pixel"
// (screen width / 1158); the photo (527 x 255u), the gaps and the spacing are a number of --u.
// Phones / tablet: the text first, the photo under it.
// FONT SIZES: same as the Home page:
//   title    clamp(30px,8vw,40px) -> 44px -> 52px      (Home "Our Clients" title)
//   tagline  17px -> md 24px -> xl 28px                (Home "Our Clients" subtitle)
//   paragraph 16px -> md 17px -> xl 20px, line height 1.3 (Home "Who We Are" paragraph)
// Font: Poppins (same as the rest of the Founder page).
// Animation: the text rises in, then the photo wipes in from the right.
export default function FounderTeam() {
  const { ref, className } = useReveal();

  return (
    <section
      className="mx-auto w-full max-w-[1600px] overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,1600px)/1158)] sm:px-8 lg:py-0 lg:pt-[calc(var(--u)*32)] lg:pr-[calc(var(--u)*31)] lg:pb-[calc(var(--u)*39)] lg:pl-[calc(var(--u)*30)]"
      aria-labelledby="fd-team-title"
    >
      <div
        ref={ref}
        className={`${className} grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_calc(var(--u)*527)] lg:gap-[calc(var(--u)*20)]`}
      >
        <div className="rv-tile rv-up" style={{ '--d': '0s' }}>
          <h2
            id="fd-team-title"
            className="text-[clamp(30px,8vw,40px)] leading-[1.2] font-bold text-[#639c27] md:text-[44px] xl:text-[52px]"
          >
            {FOUNDER_TEAM.title}
          </h2>
          <p className="mt-3 text-[17px] leading-snug text-black md:text-2xl lg:mt-[calc(var(--u)*10)] lg:pl-[calc(var(--u)*6)] xl:text-[28px]">
            {FOUNDER_TEAM.tagline}
          </p>
          {/* the paragraph keeps the UI's 3 lines on wide screens; on narrow ones it simply wraps */}
          <p className="mt-5 text-base leading-[1.3] font-medium text-[#4a4a4a] md:text-[17px] lg:mt-[calc(var(--u)*32)] xl:text-[20px]">
            {FOUNDER_TEAM.lines.map((line) => (
              <span key={line} className="lg:block">{line} </span>
            ))}
          </p>
        </div>

        <img
          className="rv-tile rv-clip-r aspect-[2/1] w-full rounded-xl object-cover lg:aspect-auto lg:h-[calc(var(--u)*255)] lg:rounded-[calc(var(--u)*12)]"
          style={{ '--d': '0.11s' }}
          src={teamPhoto}
          loading="lazy"
          decoding="async"
          alt={FOUNDER_TEAM.alt}
        />
      </div>
    </section>
  );
}