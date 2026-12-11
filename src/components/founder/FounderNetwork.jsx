import useReveal from '../../hooks/useReveal';
import { FOUNDER_NETWORK } from '../../data/founder';
import infratech from '../../assets/images/founder/network-infratech.png'; // save each company's picture with these names
import bsquare from '../../assets/images/founder/network-bsquare.png'; // (or change the imports)
import security from '../../assets/images/founder/network-security.png';
import ecotwist from '../../assets/images/founder/network-ecotwist.png';

// "Our Business Network": title + four company cards.
// Desktop (lg+): built from the UI's proportions (UI screenshot = 1158px wide). --u is "one UI pixel"
// (screen width / 1158); the cards, pictures and spacing are a number of --u (each card's exact spacing is in
// data/founder.js), so it keeps the UI's shape. Tablet: two cards per row. Phones: one per row.
// FONT SIZES: same as the Home page:
//   title  clamp(30px,8vw,40px) -> 44px -> 52px   (Home "Our Clients" title)
//   card title 19px -> xl 18px, semibold            (Home "Why Barani" card titles)
//   card text  14px -> xl 12px                      (Home small card text)
// Font: Poppins (same as the rest of the Founder page).
// Animation: the title rises in, then the cards rise in one after the other (0.11s apart).
const IMAGES = { infratech, bsquare, security, ecotwist };

export default function FounderNetwork() {
  const { ref, className } = useReveal();

  return (
    <section
      className="mx-auto w-full max-w-[1600px] overflow-hidden bg-white px-5 py-10 font-poppins [--u:calc(min(100vw,1600px)/1158)] sm:px-8 lg:px-[calc(var(--u)*10)] lg:pt-[calc(var(--u)*12)] lg:pb-0"
      aria-labelledby="fd-network-title"
    >
      <div ref={ref} className={className}>
        <h2
          id="fd-network-title"
          className="rv-tile rv-up text-center text-[clamp(30px,8vw,40px)] leading-[1.2] font-bold text-[#639c27] md:text-[44px] xl:text-[52px]"
        >
          {FOUNDER_NETWORK.title}
        </h2>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[calc(var(--u)*30)] lg:grid-cols-4 lg:items-start lg:gap-[calc(var(--u)*9.5)]">
          {FOUNDER_NETWORK.items.map((it, i) => (
            <li
              key={it.key}
              className="rv-tile rv-up rounded-lg border border-[#ddd] bg-white p-3 lg:min-h-[calc(var(--u)*var(--h))] lg:rounded-[calc(var(--u)*10)] lg:p-0"
              style={{
                '--d': `${i * 0.11}s`,
                '--h': it.ui.h,
                '--it': it.ui.imgTop,
                '--ih': it.ui.imgH,
                '--tt': it.ui.titleTop,
                '--dg': it.ui.descGap,
              }}
            >
              <img
                className="aspect-[2/1] w-full rounded-[3px] object-cover lg:mx-[calc(var(--u)*15)] lg:mt-[calc(var(--u)*var(--it))] lg:aspect-auto lg:h-[calc(var(--u)*var(--ih))] lg:w-[calc(100%-var(--u)*30)]"
                src={IMAGES[it.key]}
                loading="lazy"
                decoding="async"
                alt={it.alt}
              />

              <h3
                className={`mt-3 text-[19px] leading-[1.25] font-semibold text-black xl:text-[18px] lg:mt-[calc(var(--u)*var(--tt))] ${
                  it.ui.titleAlign === 'center' ? 'text-center' : 'text-left lg:pl-[calc(var(--u)*12)]'
                }`}
              >
                {it.titleLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h3>

              <p className="mt-1.5 text-sm leading-[1.25] text-[#202020] lg:mt-[calc(var(--u)*var(--dg))] lg:pr-[calc(var(--u)*8)] lg:pb-[calc(var(--u)*14)] lg:pl-[calc(var(--u)*10)] xl:text-xs">
                {it.descLines.map((line) => (
                  <span key={line} className="lg:block">{line} </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}